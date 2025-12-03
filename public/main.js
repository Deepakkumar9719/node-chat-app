const socket = io();

let username = ""; // Store username

function sendMessage() {
    const input = document.getElementById("m");

    // Get username if not set
    if(!username) {
        username = document.getElementById("username").value.trim();
        if(!username) {
            alert("Please enter your name first!");
            return;
        }
    }

    const msg = input.value;
    if(msg.trim() !== "") {
        // Send message + username
        socket.emit("chat message", { username, msg });
        input.value = "";
    }
}

// Receive messages from server
socket.on("chat message", function(data){
    const messages = document.getElementById("messages");
    const li = document.createElement("li");
    li.textContent = `${data.username}: ${data.msg}`;
    messages.appendChild(li);
});
