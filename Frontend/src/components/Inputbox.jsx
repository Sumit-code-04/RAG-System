import React, { useState } from 'react';

function Inputbox({onSend}){

  const [inputText, setInputText] = useState(""); 
  
    const handleAction = () => {
      if (!inputText.trim()) return; 
  
      onSend(inputText); 
      setInputText("");  
    };

  return(
      <div id="input-container" className="input-container">
        <input 
          className="chat-input" 
          placeholder="Type your message here..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAction()}
        />
        <button className="send-btn" onClick={handleAction}>
          Send
        </button>
      </div>
  );
}

export default Inputbox