const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());

const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhYXJ0aGliMjAwNEBnbWFpbC5jb20iLCJleHAiOjE3Nzg5MzYwMjAsImlhdCI6MTc3ODkzNTEyMCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImEwMTY1YzY0LTE3ZTYtNDhmOC1iZjNmLWIwODJlZjRjMDRkOSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFhcnRoaSIsInN1YiI6ImQ3YmQ5NTVhLTE2OTItNDUzNC1hOWY3LTM4ZjVjZjg3NDlhMCJ9LCJlbWFpbCI6ImFhcnRoaWIyMDA0QGdtYWlsLmNvbSIsIm5hbWUiOiJhYXJ0aGkiLCJyb2xsTm8iOiIyMm1pczA0ODEiLCJhY2Nlc3NDb2RlIjoiU2ZGdVdnIiwiY2xpZW50SUQiOiJkN2JkOTU1YS0xNjkyLTQ1MzQtYTlmNy0zOGY1Y2Y4NzQ5YTAiLCJjbGllbnRTZWNyZXQiOiJOdUVzdkNnQnpDQm1XbWpZIn0.krWrofGtJ9itaL9A_EmNW97ooslSnZ4VLcJb5OctgLw";

app.get("/notifications", async (req, res) => {

  try {

    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`
        }
      }
    );

    res.json(response.data);

  } catch (error) {

    console.log(error.response?.data);

    res.status(500).json({
      error: "Failed to fetch notifications"
    });
  }
});

app.listen(3001, () => {

  console.log(
    "Backend running on port 3001"
  );
});