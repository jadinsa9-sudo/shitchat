const response = await fetch('/messages');
const messages = await response.json();
console.log('all messages:', messages);

const chat = document.querySelector('.chat')

for (const message of messages) {
  console.log(message.message.text, "client");
  const newMessage = document.createElement('article')
  newMessage.textContent = message.username + ' - ' + message.message.text;
  newMessage.classList.add('message')
  chat.appendChild(newMessage)
}
