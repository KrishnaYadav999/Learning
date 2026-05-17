import { useEffect, useMemo, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import api from "./api";

const PAGE_SIZE = 25;

export const usePendingAssessments = () => {
    const navigate = useNavigate();

    
  /* =========================
     USER CONTEXT (delegated check)
  ========================= */
  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  }, []);

  const isDelegatedUser = user?.isDelegatedUser === true;

  /* =========================
     STATE
  ========================= */
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [productModal, setProductModal] = useState(null);
  const [statusModal, setStatusModal] = useState(null);
  const [assignRow, setAssignRow] = useState(null);

  /* =========================
     FETCH DATA
  ========================= */
  const fetchPendingAssessments = useCallback(async () => {
    try {
      setLoading(true);

      let delegatedSet = new Set();

      // 🔹 only internal users need delegated list
      if (!isDelegatedUser) {
        const delegatedRes = await api.get("/assign/delegated");
        delegatedSet = new Set(
          (delegatedRes.data || []).map(
            (d) => `${d.productId?._id}-${d.componentCode}`
          )
        );
      }

      // 🔹 get products
      const productsRes = await api.get("/products");
      const products = Array.isArray(productsRes.data)
        ? productsRes.data
        : [];

      /* -------------------------
         FLATTEN COMPONENTS
      ------------------------- */
      const flattened = [];

      for (const product of products) {
        for (const component of product.components || []) {
          const key = `${product._id}-${component.code}`;

          // 🔹 hide already delegated (internal view only)
          if (!isDelegatedUser && delegatedSet.has(key)) continue;

          if (component.status !== "Pending" &&
              component.status !== "Assigned" &&
              component.status !== "Started") {
            continue;
          }

          flattened.push({
            rowKey: key,

            // ids
            assignmentId: component.assignmentId || null,
            productId: product._id,
            componentId: component._id,

            // product
            productName: product.productName,
            productCode: product.productCode,

            // component
            componentName: component.name,
            componentCode: component.code,

            // metrics
            weightPerUnit: component.weightPerUnit,
            costPerUnit: component.costPerUnit,
            salePerUnit: component.salePerUnit,
            volumeUnitPerYear: component.volumeUnitPerYear,

            // supplier
            supplierName: component.supplierName,
            email: component.email,

            status: component.status || "Pending",
            ragStatus: component.ragStatus || "TBA",
          });
        }
      }

      setRows(flattened);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch pending assessments");
    } finally {
      setLoading(false);
    }
  }, [isDelegatedUser]);

  useEffect(() => {
    fetchPendingAssessments();
  }, [fetchPendingAssessments]);

  /* =========================
     SEARCH
  ========================= */
  const filteredRows = useMemo(() => {
    const query = search.toLowerCase();

    return rows.filter((r) =>
      `${r.productName} ${r.componentName} ${r.productCode} ${r.componentCode}`
        .toLowerCase()
        .includes(query)
    );
  }, [rows, search]);

  /* =========================
     PAGINATION
  ========================= */
  const totalPages = Math.max(
    1,
    Math.ceil(filteredRows.length / PAGE_SIZE)
  );

  const paginatedRows = useMemo(
    () =>
      filteredRows.slice(
        (page - 1) * PAGE_SIZE,
        page * PAGE_SIZE
      ),
    [filteredRows, page]
  );

  useEffect(() => {
    setPage(1);
  }, [search]);

  /* =========================
     ACTION HANDLERS
  ========================= */

  // 🔹 after assignment remove row
  const handleAssigned = useCallback((productId, componentCode) => {
    setRows((prev) =>
      prev.filter(
        (r) =>
          !(
            r.productId === productId &&
            r.componentCode === componentCode
          )
      )
    );
  }, []);

  // 🔹 delete component
  const handleDelete = useCallback(async (row) => {
    if (!window.confirm("Delete this component permanently?")) return;

    try {
      await api.delete(
        `/products/delete-component/${row.productId}/${row.componentId}`
      );

      toast.success("Component deleted");

      setRows((prev) =>
        prev.filter((r) => r.rowKey !== row.rowKey)
      );
    } catch (error) {
      toast.error("Delete failed");
    }
  }, []);

  // 🔹 start assessment (only when assignment exists)
const handleStart = useCallback(async (row) => {
  if (!row.assignmentId) {
    toast.error("Assignment not found");
    return;
  }

  if (row.status !== "Assigned") return;

  try {
    await api.put(`/assign/${row.assignmentId}/start`);

    toast.success("Assessment started");

    // ✅ Navigate to assessment page
    navigate(`/assessment/${row.productId}`);

  } catch {
    toast.error("Failed to start assessment");
  }
}, [navigate]);


  /* =========================
     RETURN
  ========================= */
  return {
    loading,

    // table
    paginatedRows,
    totalPages,
    page,
    setPage,

    // search
    search,
    setSearch,

    // modals
    productModal,
    setProductModal,
    statusModal,
    setStatusModal,
    assignRow,
    setAssignRow,

    // actions
    handleAssigned,
    handleDelete,
    handleStart,

    // refresh
    refresh: fetchPendingAssessments,
  };
};
