const socket = io('http://localhost:5500', {
  withCredentials: true,
  transports: ['websocket', 'polling']
});
  
  const nicknameInput = document.getElementById('nickname-input');
  const joinBtn = document.getElementById('join-btn');
  const chatRoom = document.getElementById('chatroom');
  const nicknameSetup = document.getElementById('nickname-setup');
  const messageInput = document.getElementById('message-input');
  const sendBtn = document.getElementById('send-btn');
  const chatBox = document.getElementById('chat-box');
  const leaveBtn = document.getElementById('leave-btn');
  
  let nickname = 'Anonymous';
  
  // Join the chat
  joinBtn.addEventListener('click', () => {
    const input = nicknameInput.value.trim();
    nickname = input !== '' ? input : 'Anonymous';
    nicknameSetup.classList.add('hidden');
    chatRoom.classList.remove('hidden');
  
    socket.emit('join', nickname);
  });
  
  // Leave chat
  leaveBtn.addEventListener('click', () => {
    location.reload(); // simple reset
  });
  
  // Send message
  sendBtn.addEventListener('click', () => {
    const message = messageInput.value.trim();
    if (message !== '') {
      socket.emit('sendMessage', message);
      messageInput.value = '';
    }
  });
  
  // Listen for incoming messages (from self or others)
  socket.on('chatMessage', (data) => {
    const isSelf = data.sender === nickname;
    appendMessage(`${isSelf ? 'You' : data.sender}: ${data.text}`, isSelf);
  });
  
  // Add message to chat
  function appendMessage(text, isSelf) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');
    msgDiv.classList.add(isSelf ? 'self' : 'other');
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // auto-scroll
  }
  

  const logo=document.querySelector('.logo');

logo.addEventListener('click',()=>{
    window.location.reload();
})