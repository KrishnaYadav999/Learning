import { useEffect, useMemo, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import api from "./api";

const PAGE_SIZE = 25;

export const useDelegatedPendingAssessments = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [productModal, setProductModal] = useState(null);
  const [statusModal, setStatusModal] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);

      const res = await api.get("/assign/pending");

      console.log("🟢 RAW RESPONSE:", res.data);

      const mapped = (res.data || [])
        .filter((a) => a.status !== "Completed")
        .map((a) => {
          const product = a.productId;

          console.log("🔵 PRODUCT:", product);

          // ✅ MATCH COMPONENT BY CODE
          const component = product?.components?.find(
            (c) => String(c.code) === String(a.componentCode),
          );

          console.log("🟣 MATCHED COMPONENT:", component);

          return {
            rowKey: a._id,
            assignmentId: a._id,

            productId: product?._id,

            productName: product?.productName ?? "-",
            productCode: product?.productCode ?? "-",

            componentName: component?.name ?? a.componentCode,
            componentCode: component?.code ?? a.componentCode,

            status: a.status,
            ragStatus: component?.ragStatus ?? "TBA",

            // ✅ NOW REAL DATA WILL COME
            weightPerUnit: component?.weightPerUnit ?? "-",
            costPerUnit: component?.costPerUnit ?? "-",
            salePerUnit: component?.salePerUnit ?? "-",
            volumeUnitPerYear: component?.volumeUnitPerYear ?? "-",

            supplierName: component?.supplierName ?? "-",
            email: component?.email ?? "-",
          };
        });

      console.log("✅ FINAL ROWS:", mapped);

      setRows(mapped);
    } catch (err) {
      console.error("❌ ERROR:", err);
      toast.error("Failed to fetch delegated pending");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filteredRows = useMemo(() => {
    const q = search.toLowerCase();
    return rows.filter((r) =>
      `${r.productName} ${r.componentCode}`.toLowerCase().includes(q),
    );
  }, [rows, search]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));

  const paginatedRows = filteredRows.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const handleStart = useCallback(
    async (row) => {
      if (!row.assignmentId) {
        toast.error("Assignment not found");
        return;
      }

      if (row.status !== "Assigned" && row.status !== "Started") return;

      try {
        await api.put(`/assign/${row.assignmentId}/start`);

        toast.success("Assessment started");

        // ✅ Redirect to assessment page
        navigate(`/assessment/${row.productId}`);
      } catch {
        toast.error("Start failed");
      }
    },
    [navigate],
  );

  const handleDelete = () => {
    toast.error("Delegated user cannot delete");
  };

  return {
    loading,
    paginatedRows,

    page,
    setPage,
    totalPages,

    search,
    setSearch,

    productModal,
    setProductModal,
    statusModal,
    setStatusModal,

    assignRow: null,
    setAssignRow: () => {},

    handleAssigned: () => {},
    handleDelete,
    handleStart,

    refresh: fetchData,
  };
};
