import { useEffect, useState } from "react";
import { fetchNotifications } from "./api/notifications";
import { Log } from "./middleware/logger";

const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function App() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchNotifications();

        const sorted = data.notifications
          .sort((a, b) => {
            if (
              priorityMap[b.Type] !==
              priorityMap[a.Type]
            ) {
              return (
                priorityMap[b.Type] -
                priorityMap[a.Type]
              );
            }

            return (
              new Date(b.Timestamp) -
              new Date(a.Timestamp)
            );
          })
          .slice(0, 10);

        setNotifications(sorted);

        Log(
          "frontend",
          "info",
          "api",
          "Notifications fetched successfully"
        );
      } catch (error) {
        Log(
          "frontend",
          "error",
          "api",
          error.message
        );
      }
    };

    loadData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Top 10 Priority Notifications</h1>

      {notifications.map((item) => (
        <div
          key={item.ID}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{item.Type}</h3>
          <p>{item.Message}</p>
          <small>{item.Timestamp}</small>
        </div>
      ))}
    </div>
  );
}

export default App;