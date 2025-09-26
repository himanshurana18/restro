import "./chat.scss";
import { useState } from "react";

function Chat() {
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const messages = [
    { id: 1, name: "Himanshu Rana", text: "Lorem ipsum dolor sit amet..." },
    { id: 2, name: "Himanshu Rana", text: "Lorem ipsum dolor sit amet..." },
    { id: 3, name: "Himanshu Rana", text: "Lorem ipsum dolor sit amet..." },
    { id: 4, name: "Himanshu Rana", text: "Lorem ipsum dolor sit amet..." },
    { id: 5, name: "Himanshu Rana", text: "Lorem ipsum dolor sit amet..." },
  ];

  const chatMessages = [
    { text: "Hello!", own: true },
    { text: "Hi there!", own: false },
    { text: "What's up?", own: true },
    { text: "Just chilling.", own: false },
    { text: "Cool!", own: true },
    { text: "Yup!", own: false },
  ];

  const handleOpenChat = (user) => {
    setSelectedUser(user);
    setChatOpen(true);
  };

  return (
    <div className="chat">
      <div className="messages">
        <h1>Messages</h1>
        {messages.map((msg) => (
          <div
            className="message"
            key={msg.id}
            onClick={() => handleOpenChat(msg.name)}
          >
            <img src="noavatar.jpg" alt="avatar" />
            <span>{msg.name}</span>
            <p>{msg.text}</p>
          </div>
        ))}
      </div>

      {chatOpen && (
        <div className="chatBox">
          <div className="top">
            <div className="user">
              <img src="noavatar.jpg" alt="User avatar" />
              {selectedUser}
            </div>
            <span className="close" onClick={() => setChatOpen(false)}>
              X
            </span>
          </div>

          <div className="center">
            {chatMessages.map((msg, i) => (
              <div className={`chatMessage ${msg.own ? "own" : ""}`} key={i}>
                <p>{msg.text}</p>
                <span>1 hour ago</span>
              </div>
            ))}
          </div>

          <div className="bottom">
            <textarea placeholder="Type your message..."></textarea>
            <button>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Chat;
