## Node.js MVC Chat App
A simple real-time chat application built with Node.js, Express, EJS, and Socket.io, following the MVC architecture.
This app allows multiple users to chat in real-time and identifies each message by the sender’s username.

#Features

Fully MVC structured:
routes/ → defines routes
controllers/ → handles logic
views/ → frontend (EJS)
public/ → frontend JS
Real-time chat using Socket.io
Username feature → know who sent which message
Supports multiple users in different browser tabs/windows
Minimal setup, ready to run

## How It Works (Flow)

User opens browser → Express route / → Controller → chat.ejs rendered.
User enters username → stored in frontend JS.
User sends message → { username, msg } sent via Socket.io to server.
Server broadcasts message → all connected clients receive.
Frontend appends message to chat list → shows username: message.

## Dependencies

Node.js
Express
Socket.io
EJS