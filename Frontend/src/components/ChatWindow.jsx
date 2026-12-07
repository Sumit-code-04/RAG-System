import React, { useState, useRef } from 'react';

function ChatWindow({ messages, onSend, onFileUpload, isLoading }) {
  const [inputText, setInputText] = useState("");
  const fileInputRef = useRef(null);

  const [preview, setPreview] = useState(null);
  const [liked, setLiked] = useState({});

  const toggleLike = (index) => {
  setLiked(prev => ({
    ...prev,
    [index]: !prev[index]
  }));
  };

  const handleAction = () => {
    if (!inputText.trim() || isLoading) return;
    onSend(inputText);
    setInputText("");
  };

  return (
    <div className="chat-area">
      <div id="chatDisplay" className="chatDisplay">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            <span className="label">{msg.sender === 'user' ? 'Me' : 'AI'}</span>
            <div className="content">
              {msg.type === 'text' && <p>{msg.text}</p>}
              {msg.type === 'image' && (
  <div className="image-box">
    
    {/* IMAGE */}
    <img 
      src={msg.content} 
      alt="AI Gen" 
      className="gen-img"
      onClick={() => setPreview(msg.content)}
    />

    {/* ACTIONS */}
    <div className="img-actions">
      
      {/* LIKE */}
      <button 
        className="like-btn"
        onClick={() => toggleLike(index)}
      >
        {liked[index] ? "❤️" : "🤍"}
      </button>

      {/* DOWNLOAD */}
      <a 
        href={msg.content} 
        download="ai-image.png"
        className="download-btn"
      >
        📥
      </a>

    </div>
  </div>
)}
            </div>
          </div>
        ))}
        {isLoading && <div className="loading-dots">AI is thinking...</div>}
      </div>

      {preview && (
  <div className="image-modal" onClick={() => setPreview(null)}>
    <img src={preview} alt="Preview" />
  </div>
   )}

      <div className="input-group">
        <input 
          type="file" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          onChange={(e) => onFileUpload(e.target.files[0])}
          accept=".pdf,.png,.jpeg,image/*"
        />
        <button className="attach-btn" onClick={() => fileInputRef.current.click()}>+</button>
        
        <input 
          className="chat-input" 
          placeholder="Ask about document or type '/imagine'..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAction()}
        />
        <button className="send-btn" onClick={handleAction} disabled={isLoading}>
          {isLoading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}
export default ChatWindow;