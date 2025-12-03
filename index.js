const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const webRoutes = require("./routes/web");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Make io accessible in controllers if needed
app.set("io", io);

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", webRoutes);

// Socket.io logic
io.on("connection", (socket) => {
    console.log("A user connected");

    // data will be {username, msg}
    socket.on("chat message", (data) => {
        io.emit("chat message", data); 
    });

    socket.on("disconnect", () => {
        console.log("A user disconnected");
    });
});;

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
