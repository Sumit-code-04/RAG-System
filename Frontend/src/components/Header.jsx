import React, { useState, useEffect } from 'react';

function Header() {
  const [storageStatus, setStorageStatus] = useState("Checking...");

  useEffect(() => {
    // Poll the backend every 30s for disk space info
    const checkSpace = async () => {
      try {
        const res = await fetch('http://127.0.0.1:8000/health');
        const data = await res.json();
        setStorageStatus(data.free_gb > 1 ? "Storage: OK" : "Storage: LOW");
      } catch { setStorageStatus("Offline"); }
    };
    checkSpace();
  }, []);

  return (
    <header className="header">
      <div className="header-left">
        <h1>Offline RAG-System</h1>
        <span className="status-badge">{storageStatus}</span>
      </div>
    </header>
  );
}
export default Header;