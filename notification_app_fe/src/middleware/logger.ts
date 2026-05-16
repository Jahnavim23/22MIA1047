const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJqYWhuYXZpbTE4MkBnbWFpbC5jb20iLCJleHAiOjE3Nzg5MzUxMjksImlhdCI6MTc3ODkzNDIyOSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjMwZDkyMDI3LTZjMWEtNGRmNy05OTIzLWFjYTE0ZThiMDUyZiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im1hbm5lcmkgamFobmF2aSIsInN1YiI6IjY4NWI0MTUwLWMzYTYtNDlmOS04ZWE0LWU4ZWU4NGQzOWZhYiJ9LCJlbWFpbCI6ImphaG5hdmltMTgyQGdtYWlsLmNvbSIsIm5hbWUiOiJtYW5uZXJpIGphaG5hdmkiLCJyb2xsTm8iOiIyMm1pYTEwNDciLCJhY2Nlc3NDb2RlIjoiU2ZGdVdnIiwiY2xpZW50SUQiOiI2ODViNDE1MC1jM2E2LTQ5ZjktOGVhNC1lOGVlODRkMzlmYWIiLCJjbGllbnRTZWNyZXQiOiJBclVQc1puRk5EQlVFVWhhIn0.InSqZHu3bgYgQqZURNASm6fppf_0zrZbagVwXvIIweU";

const Log = async (
  stack: string,
  level: string,
  packageName: string,
  message: string
) => {
  try {
    const response = await fetch(
      "http://4.224.186.213/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          stack,
          level,
          package: packageName,
          message,
        }),
      }
    );

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};

export default Log;