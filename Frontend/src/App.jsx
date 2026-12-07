import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import DocumentPanel from './components/DocumentPanel';

function App() {
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]); // From SQLite
  const [currentSessionId, setCurrentSessionId] = useState(`session_${Date.now()}`);
  const [isLoading, setIsLoading] = useState(false);

  // Load Sidebar History on Start
  useEffect(() => {
    fetchHistoryList();
  }, []);

  const fetchHistoryList = async () => {
    const res = await fetch(`http://127.0.0.1:8000/sessions`);
    const data = await res.json();
    setHistory(data);
  };

  const handleSendMessage = async (text) => {
    setMessages(prev => [...prev, { text, sender: 'user', type: 'text' }]);
    setIsLoading(true);

    // Detect image request
    const isImage = text.toLowerCase().startsWith("/imagine") || text.toLowerCase().includes("generate image");
    const endpoint = isImage ? "generate-image" : "chat";

    try {
      const response = await fetch(`http://127.0.0.1:8000/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, session_id: currentSessionId }),
      });
      
      const data = await response.json();
      
      if (isImage) {
        setMessages(prev => [...prev, { type: 'image', content: `data:image/png;base64,${data.image_base64}`, sender: 'bot' }]);
      } else {
        setMessages(prev => [...prev, { type: 'text', text: data.answer, sender: 'bot' }]);
      }
      fetchHistoryList(); // Refresh sidebar title
    } catch (err) {
      alert("Backend error - check storage or connection");
    } finally { setIsLoading(false); }
  };

  const handleFileUpload = async (file) => {
    setIsLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    const endpoint = file.type === "application/pdf" ? "upload-large-doc" : "ocr-upload";
    
    try {
      const res = await fetch(`http://127.0.0.1:8000/${endpoint}`, { method: "POST", body: formData });
      const data = await res.json();
      setMessages(prev => [...prev, { type: 'text', text: `System: ${data.message || data.extracted_text}`, sender: 'bot' }]);
    } catch (err) { console.error(err); }
    setIsLoading(false);
  };

  return (
    <div className="app-layout">
      <Sidebar 
        history={history} 
        onSessionSelect={(id) => setCurrentSessionId(id)} 
        clearChat={() => {setMessages([]); setCurrentSessionId(`session_${Date.now()}`)}}
      />
      <div className="main-content">
        <Header />
        
        <ChatWindow 
          messages={messages} 
          onSend={handleSendMessage} 
          onFileUpload={handleFileUpload}
          isLoading={isLoading} 
        />

      </div>
    </div>
  );
}
export default App;