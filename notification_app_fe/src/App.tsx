import { useEffect, useState } from "react";
import Log from "./middleware/logger";

type Notification = {
  ID: string;
  Type: string;
  Message: string;
  Timestamp: string;
};

function App() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState("All");

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJqYWhuYXZpbTE4MkBnbWFpbC5jb20iLCJleHAiOjE3Nzg5MzUxMjksImlhdCI6MTc3ODkzNDIyOSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjMwZDkyMDI3LTZjMWEtNGRmNy05OTIzLWFjYTE0ZThiMDUyZiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im1hbm5lcmkgamFobmF2aSIsInN1YiI6IjY4NWI0MTUwLWMzYTYtNDlmOS04ZWE0LWU4ZWU4NGQzOWZhYiJ9LCJlbWFpbCI6ImphaG5hdmltMTgyQGdtYWlsLmNvbSIsIm5hbWUiOiJtYW5uZXJpIGphaG5hdmkiLCJyb2xsTm8iOiIyMm1pYTEwNDciLCJhY2Nlc3NDb2RlIjoiU2ZGdVdnIiwiY2xpZW50SUQiOiI2ODViNDE1MC1jM2E2LTQ5ZjktOGVhNC1lOGVlODRkMzlmYWIiLCJjbGllbnRTZWNyZXQiOiJBclVQc1puRk5EQlVFVWhhIn0.InSqZHu3bgYgQqZURNASm6fppf_0zrZbagVwXvIIweU";

  useEffect(() => {
    fetchNotifications();
    Log("frontend", "info", "page", "App Loaded");
  }, []);

  const fetchNotifications = async () => {
    try {
      Log("frontend", "info", "api", "Fetching notifications");

      const response = await fetch(
        "http://4.224.186.213/evaluation-service/notifications",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      let sorted = data.notifications.sort(
        (a: Notification, b: Notification) => {
          const priority: any = {
            Placement: 3,
            Result: 2,
            Event: 1,
          };

          return priority[b.Type] - priority[a.Type];
        }
      );

      setNotifications(sorted.slice(0, 10));

      Log("frontend", "info", "api", "Notifications fetched");
    } catch (error) {
      Log("frontend", "error", "api", "API fetch failed");
      console.log(error);
    }
  };

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter((item) => item.Type === filter);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Campus Notifications</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button onClick={() => setFilter("All")}>All</button>

        <button
          onClick={() => {
            setFilter("Placement");
            Log("frontend", "info", "component", "Placement filter clicked");
          }}
          style={{ marginLeft: "10px" }}
        >
          Placement
        </button>

        <button
          onClick={() => {
            setFilter("Result");
            Log("frontend", "info", "component", "Result filter clicked");
          }}
          style={{ marginLeft: "10px" }}
        >
          Result
        </button>

        <button
          onClick={() => {
            setFilter("Event");
            Log("frontend", "info", "component", "Event filter clicked");
          }}
          style={{ marginLeft: "10px" }}
        >
          Event
        </button>
      </div>

      {filteredNotifications.map((item) => (
        <div
          key={item.ID}
          style={{
            border: "1px solid gray",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <h2>{item.Type}</h2>
          <p>{item.Message}</p>
          <small>{item.Timestamp}</small>
        </div>
      ))}
    </div>
  );
}

export default App;