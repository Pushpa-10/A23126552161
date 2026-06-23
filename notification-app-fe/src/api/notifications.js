const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN;

export const fetchNotifications = async ({ page = 1, limit = 10, notification_type } = {}) => {
  const params = new URLSearchParams({ page, limit });
  if (notification_type && notification_type !== "All") {
    params.append("notification_type", notification_type);
  }

  const response = await fetch(
    `http://4.224.186.213/evaluation-service/notifications?${params.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch notifications");
  }

  return await response.json();
};