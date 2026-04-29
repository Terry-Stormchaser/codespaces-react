import { useState, useEffect } from 'react';
import { collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';
import './App.css';

const committees = ['General Assembly', 'Security Council', 'Economic and Social Council'];

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [username, setUsername] = useState('');
  const [selectedCommittee, setSelectedCommittee] = useState('');
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    if (selectedCommittee) {
      const q = query(collection(db, 'messages'), orderBy('timestamp'));
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const msgs = [];
        querySnapshot.forEach((doc) => {
          if (doc.data().room === selectedCommittee) {
            msgs.push({ id: doc.id, ...doc.data() });
          }
        });
        setMessages(msgs);
      });
      return unsubscribe;
    }
  }, [selectedCommittee]);

  const joinChat = () => {
    if (username.trim() && selectedCommittee) {
      setJoined(true);
    }
  };

  const sendMessage = async () => {
    if (input.trim() && username && selectedCommittee) {
      try {
        await addDoc(collection(db, 'messages'), {
          text: input,
          user: username,
          room: selectedCommittee,
          timestamp: new Date(),
        });
        setInput('');
      } catch (e) {
        console.error('Error adding document: ', e);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  if (!joined) {
    return (
      <div className="App">
        <h1>MUN Conference Chat Platform</h1>
        <div className="join-form">
          <input
            type="text"
            placeholder="Enter your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <select value={selectedCommittee} onChange={(e) => setSelectedCommittee(e.target.value)}>
            <option value="">Select Committee</option>
            {committees.map((committee) => (
              <option key={committee} value={committee}>{committee}</option>
            ))}
          </select>
          <button onClick={joinChat}>Join Chat</button>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <h1>MUN Chat - {selectedCommittee}</h1>
      <div className="chat-container">
        <div className="messages">
          {messages.map((msg) => (
            <div key={msg.id} className="message">
              <strong>{msg.user}:</strong> {msg.text} <span>{msg.timestamp.toDate().toLocaleTimeString()}</span>
            </div>
          ))}
        </div>
        <div className="input-container">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default App;
