import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { getDelegatedAssessments } from "./delegatedApi";

export const useDelegatedAssessments = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getDelegatedAssessments();

      const safeData = Array.isArray(res.data) ? res.data : [];
      setData(safeData);
      setFilteredData(safeData);
    } catch {
      toast.error("Failed to load delegated assessments");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredData(data);
      return;
    }

    const q = search.toLowerCase();
    setFilteredData(
      data.filter((item) =>
        `${item.productId?.productCode}
         ${item.productId?.productName}
         ${item.componentCode}
         ${item.assignedTo?.email}`
          .toLowerCase()
          .includes(q)
      )
    );
  }, [search, data]);

  return { loading, filteredData, search, setSearch };
};
