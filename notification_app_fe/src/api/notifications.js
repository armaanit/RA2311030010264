import { Log } from "../utils/logging";

const BASE_URL = "http://20.207.122.201/evaluation-service/notifications";
const TOKEN =
  "eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhczcwMDdAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMDc2NywiaWF0IjoxNzc3Njk5ODY3LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNzUyOGNkZDMtNWYxNC00YTllLWE3ZDYtYzlkNTM4MWYwM2EwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYXJtYWFuaXQgc2luZ2giLCJzdWIiOiIwYmU2MzRiZi0yN2ViLTQ1NmMtODc3My0wYzEzYzVmYWRhNWMifSwiZW1haWwiOiJhczcwMDdAc3JtaXN0LmVkdS5pbiIsIm5hbWUiOiJhcm1hYW5pdCBzaW5naCIsInJvbGxObyI6InJhMjMxMTAzMDAxMDI2NCIsImFjY2Vzc0NvZGUiOiJRa2JweEgiLCJjbGllbnRJRCI6IjBiZTYzNGJmLTI3ZWItNDU2Yy04NzczLTBjMTNjNWZhZGE1YyIsImNsaWVudFNlY3JldCI6ImptWGtKRGNVVnZHTmhEWGYifQ";

export async function fetchNotifications(params = {}) {
  try {
    const url = new URL(BASE_URL);

    if (params.limit) url.searchParams.append("limit", params.limit);
    if (params.page) url.searchParams.append("page", params.page);
    if (params.notification_type)
      url.searchParams.append("notification_type", params.notification_type);

    await Log(
      "frontend",
      "info",
      "api",
      `Fetching notifications: ${JSON.stringify(params)}`,
    );

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      await Log(
        "frontend",
        "error",
        "api",
        `Fetch failed with status: ${response.status}`,
      );
      throw new Error("Failed to fetch notifications");
    }

    const data = await response.json();

    await Log(
      "frontend",
      "info",
      "api",
      `Fetched ${data.notifications.length} notifications`,
    );

    return data.notifications;
  } catch (error) {
    await Log(
      "frontend",
      "fatal",
      "api",
      `fetchNotifications error: ${error.message}`,
    );
    throw error;
  }
}
