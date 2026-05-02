const { response } = require("express");

const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhczcwMDdAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMDc2NywiaWF0IjoxNzc3Njk5ODY3LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNzUyOGNkZDMtNWYxNC00YTllLWE3ZDYtYzlkNTM4MWYwM2EwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYXJtYWFuaXQgc2luZ2giLCJzdWIiOiIwYmU2MzRiZi0yN2ViLTQ1NmMtODc3My0wYzEzYzVmYWRhNWMifSwiZW1haWwiOiJhczcwMDdAc3JtaXN0LmVkdS5pbiIsIm5hbWUiOiJhcm1hYW5pdCBzaW5naCIsInJvbGxObyI6InJhMjMxMTAzMDAxMDI2NCIsImFjY2Vzc0NvZGUiOiJRa2JweEgiLCJjbGllbnRJRCI6IjBiZTYzNGJmLTI3ZWItNDU2Yy04NzczLTBjMTNjNWZhZGE1YyIsImNsaWVudFNlY3JldCI6ImptWGtKRGNVVnZHTmhEWGYifQ.hIVsLJjfqpidbkktIDdJK3wDIC9QnuHKZMkbDDf0pQI";

async function Log(stack, level, packageName, message) {
  try {
    const response = await fetch(
      "http://20.207.122.201/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          level: level,
          package: packageName,
          message: message,
          stack: stack,
        }),
      },
    );
  } catch (error) {
    console.error("Error logging to evaluation service:", error);
  }
}
