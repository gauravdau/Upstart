// Task 01 - HTTP server and routing (built-in http module, no install needed)
//
// Documented routes:
//   GET /          -> welcome message
//   GET /about     -> info about this API
//   GET /time      -> current server time
//   GET /users     -> sample list of users
//   anything else  -> 404 JSON error

const http = require("http");

const PORT = process.env.PORT || 3000;

const routes = {
  "/": () => ({ message: "Welcome to my server" }),
  "/about": () => ({ name: "Task 01 API", version: "1.0.0" }),
  "/time": () => ({ time: new Date().toISOString() }),
  "/users": () => ({
    users: [
      { id: 1, name: "Asha" },
      { id: 2, name: "Ravi" },
    ],
  }),
};

function sendJSON(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const path = req.url.split("?")[0];

  if (req.method !== "GET") {
    return sendJSON(res, 405, { error: "Method Not Allowed" });
  }

  const handler = routes[path];
  if (handler) {
    return sendJSON(res, 200, handler());
  }

  // 404 handler
  sendJSON(res, 404, { error: "Not Found", path });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
