import { useEffect, useState } from "react";
import {
  getSummary,
  getCategoryBreakdown,
} from "../api/analyticsApi";

export const useAnalytics = (month) => {
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);

      const [summaryRes, categoryRes] = await Promise.all([
        getSummary(month),
        getCategoryBreakdown(month),
      ]);

      setSummary(summaryRes);
      setCategories(categoryRes);

    } catch (err) {
      console.error("Analytics error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (month) fetchAnalytics();
  }, [month]);

  return { summary, categories, loading };
};