import { useState } from "react";
import {
  Alert, Badge, Box, CircularProgress,
  Divider, Pagination, Stack, Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { NotificationCard } from "../components/NotificationCard";
import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [viewedIds, setViewedIds] = useState(() => {
    const stored = localStorage.getItem("viewedIds");
    return stored ? new Set(JSON.parse(stored)) : new Set();
  });

  const { notifications, totalPages, loading, error } = useNotifications({
    page,
    limit: 10,
    notification_type: filter === "All" ? undefined : filter,
  });

  const unreadCount = notifications.filter((n) => !viewedIds.has(n.ID)).length;

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setPage(1);
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
    // mark all current as viewed when user pages
    const updated = new Set(viewedIds);
    notifications.forEach((n) => updated.add(n.ID));
    setViewedIds(updated);
    localStorage.setItem("viewedIds", JSON.stringify([...updated]));
  };

  // mark notifications as viewed after 2s on screen
  useState(() => {
    if (notifications.length === 0) return;
    const timer = setTimeout(() => {
      const updated = new Set(viewedIds);
      notifications.forEach((n) => updated.add(n.ID));
      setViewedIds(updated);
      localStorage.setItem("viewedIds", JSON.stringify([...updated]));
    }, 2000);
    return () => clearTimeout(timer);
  }, [notifications]);

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 4 }}>
      <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
        <Badge badgeContent={unreadCount} color="primary" max={99}>
          <NotificationsIcon sx={{ fontSize: 28 }} />
        </Badge>
        <Typography variant="h5" fontWeight={700}>
          Notifications
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ mb: 3 }}>
        <NotificationFilter value={filter} onChange={handleFilterChange} />
      </Box>

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">Failed to load notifications: {error}</Alert>
      )}

      {!loading && !error && notifications.length === 0 && (
        <Alert severity="info">No notifications found.</Alert>
      )}

      {!loading && !error && notifications.length > 0 && (
        <Stack spacing={1.5}>
          {notifications.map((n) => (
            <NotificationCard
              key={n.ID}
              notification={n}
              viewed={viewedIds.has(n.ID)}
            />
          ))}
        </Stack>
      )}

      {!loading && totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
}