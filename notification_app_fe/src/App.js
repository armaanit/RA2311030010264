import { useEffect, useState } from "react";
import { fetchNotifications } from "./api/notifications";
import { Log } from "./utils/logging";

export default function App() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        await Log("frontend", "info", "page", "App loaded - testing API");
        const data = await fetchNotifications();
        setNotifications(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notifications</h1>
      {notifications.map((n) => (
        <div
          key={n.ID}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "12px",
            marginBottom: "10px",
          }}
        >
          <p>
            <strong>Type:</strong> {n.Type}
          </p>
          <p>
            <strong>Message:</strong> {n.Message}
          </p>
          <p>
            <strong>Time:</strong> {n.Timestamp}
          </p>
        </div>
      ))}
    </div>
  );
}
