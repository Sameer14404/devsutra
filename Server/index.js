const http = require("http");
const express = require("express");
const pty = require("node-pty");
const { Server: SocketServer } = require("socket.io");
const os = require("os");

const app = express();
const server = http.createServer(app);

const io = new SocketServer(server, {
  cors: {
    origin: "*"
  }
});

let shell = os.platform() === "win32" ? "powershell.exe" : "bash";

let ptyProcess = pty.spawn(shell, [], {
  name: "xterm-color",
  cols: 80,
  rows: 30,
  cwd: process.cwd(), // Fixed
  env: process.env
});

ptyProcess.onData(data => {
  io.emit("terminal-output", data); // Now io is defined
});

io.on("connection", socket => {
  console.log("A user connected:", socket.id);

  socket.on("terminal-input", data => {
    ptyProcess.write(data);
  });
});

server.listen(9000, () => {
  console.log("Server running on port 9000");
});
