import { useEffect, useState } from "react";
import { fetchNotifications } from "../api/notifications";
import { Log } from "../middleware/logger";

export function useNotifications({ page, limit, notification_type } = {}) {
  const [notifications, setNotifications] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchNotifications({ page, limit, notification_type });
        setNotifications(data.notifications || []);
        // calculate totalPages from response if available, else estimate
        setTotalPages(data.totalPages || Math.ceil((data.total || data.notifications?.length || 10) / (limit || 10)));
        Log("frontend", "info", "api", "Notifications fetched successfully");
      } catch (err) {
        setError(err.message);
        Log("frontend", "error", "api", err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [page, limit, notification_type]);

  return { notifications, totalPages, loading, error };
}