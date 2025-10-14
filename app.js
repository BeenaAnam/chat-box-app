const usernameSetup = document.getElementById("usernameSetup");
const usernameInput = document.getElementById("usernameInput");
const chatContainer = document.getElementById("chatContainer");
const chatMessages = document.getElementById("chatMessages");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const onlineUsersDiv = document.getElementById("onlineUsers");

let username = "";
let avatar = "";
let users = JSON.parse(localStorage.getItem("users")) || [];
let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];

const avatars = [
  "https://i.pravatar.cc/100?img=1",
  "https://i.pravatar.cc/100?img=2",
  "https://i.pravatar.cc/100?img=3",
  "https://i.pravatar.cc/100?img=4",
  "https://i.pravatar.cc/100?img=5",
  "https://i.pravatar.cc/100?img=6",
  "https://i.pravatar.cc/100?img=7",
  "https://i.pravatar.cc/100?img=8",
  "https://i.pravatar.cc/100?img=9",
  "https://i.pravatar.cc/100?img=10",
  "https://i.pravatar.cc/100?img=11"
];

function setUsername() {
  username = usernameInput.value.trim();
  if (username === "") return alert("Please enter your name!");

  avatar = avatars[Math.floor(Math.random() * avatars.length)];

  // Add user to local list if not exists
  if (!users.find(u => u.name === username)) {
    users.push({ name: username, avatar });
    localStorage.setItem("users", JSON.stringify(users));
  }

  usernameSetup.style.display = "none";
  chatContainer.style.display = "flex";
  updateOnlineUsers();
  displayMessages();
}

function getCurrentTime() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  return `${hours}:${minutes} ${ampm}`;
}

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  const message = { username, text, time: getCurrentTime() };
  messages.push(message);
  localStorage.setItem("chatMessages", JSON.stringify(messages));

  displayMessages();
  messageInput.value = "";
}

function displayMessages() {
  chatMessages.innerHTML = "";

  messages.forEach(msg => {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message");
    msgDiv.classList.add(msg.username === username ? "sent" : "received");

    const userData = users.find(u => u.name === msg.username);
    const userAvatar = userData ? userData.avatar : avatars[0];

    msgDiv.innerHTML = `
      <img src="${userAvatar}" class="avatar">
      <div class="message-bubble">
        <span class="username">${msg.username}</span>
        <div>${msg.text}</div>
        <div class="message-time">${msg.time}</div>
      </div>
    `;
    chatMessages.appendChild(msgDiv);
  });

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function updateOnlineUsers() {
  onlineUsersDiv.textContent = `Online: ${users.length}`;
}

// 🧹 Remove user when tab closes
window.addEventListener("beforeunload", () => {
  users = users.filter(u => u.name !== username);
  localStorage.setItem("users", JSON.stringify(users));
});

sendButton.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

    // const usernameSetup = document.getElementById("usernameSetup");
    // const usernameInput = document.getElementById("usernameInput");
    // const chatContainer = document.getElementById("chatContainer");
    // const chatMessages = document.getElementById("chatMessages");
    // const messageInput = document.getElementById("messageInput");
    // const sendButton = document.getElementById("sendButton");
    // const onlineUsersDiv = document.getElementById("onlineUsers");

    // let username = "";
    // let avatar = "";
    // let users = JSON.parse(localStorage.getItem("users")) || [];
    // let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];

    // const avatars = [
    //   "https://i.pravatar.cc/100?img=1",
    //   "https://i.pravatar.cc/100?img=2",
    //   "https://i.pravatar.cc/100?img=3",
    //   "https://i.pravatar.cc/100?img=4",
    //   "https://i.pravatar.cc/100?img=5",
    //   "https://i.pravatar.cc/100?img=6",
    //   "https://i.pravatar.cc/100?img=7",
    //   "https://i.pravatar.cc/100?img=8",
    //   "https://i.pravatar.cc/100?img=9",
    //   "https://i.pravatar.cc/100?img=10",
    //   "https://i.pravatar.cc/100?img=11"
    // ];

    // function setUsername() {
    //   username = usernameInput.value.trim();
    //   if (username === "") return alert("Please enter your name!");
      
    //   avatar = avatars[Math.floor(Math.random() * avatars.length)];

    //   // Add user to local list if not exists
    //   if (!users.find(u => u.name === username)) {
    //     users.push({ name: username, avatar });
    //     localStorage.setItem("users", JSON.stringify(users));
    //   }

    //   usernameSetup.style.display = "none";
    //   chatContainer.style.display = "flex";
    //   updateOnlineUsers();
    //   displayMessages();
    // }

    // function getCurrentTime() {
    //   const now = new Date();
    //   let hours = now.getHours();
    //   let minutes = now.getMinutes();
    //   const ampm = hours >= 12 ? "PM" : "AM";
    //   hours = hours % 12 || 12;
    //   minutes = minutes < 10 ? "0" + minutes : minutes;
    //   return `${hours}:${minutes} ${ampm}`;
    // }

    // function sendMessage() {
    //   const text = messageInput.value.trim();
    //   if (!text) return;

    //   const message = { username, text, time: getCurrentTime() };
    //   messages.push(message);
    //   localStorage.setItem("chatMessages", JSON.stringify(messages));

    //   displayMessages();
    //   messageInput.value = "";
    // }

    // function displayMessages() {
    //   chatMessages.innerHTML = "";

    //   messages.forEach(msg => {
    //     const msgDiv = document.createElement("div");
    //     msgDiv.classList.add("message");
    //     msgDiv.classList.add(msg.username === username ? "sent" : "received");

    //     const userData = users.find(u => u.name === msg.username);
    //     const userAvatar = userData ? userData.avatar : avatars[0];

    //     msgDiv.innerHTML = `
    //       <img src="${userAvatar}" class="avatar">
    //       <div class="message-bubble">
    //         <span class="username">${msg.username}</span>
    //         <div>${msg.text}</div>
    //         <div class="message-time">${msg.time}</div>
    //       </div>
    //     `;
    //     chatMessages.appendChild(msgDiv);
    //   });

    //   chatMessages.scrollTop = chatMessages.scrollHeight;
    // }

    // function updateOnlineUsers() {
    //   onlineUsersDiv.textContent = `Online: ${users.length}`;
    // }

    // sendButton.addEventListener("click", sendMessage);
    // messageInput.addEventListener("keypress", (e) => {
    //   if (e.key === "Enter") sendMessage();
    // });
