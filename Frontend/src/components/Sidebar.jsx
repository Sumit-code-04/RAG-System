import React, { useState } from 'react';
import newchat from '../assets/newchat icon.png';
import sidedoor from '../assets/sidebar1.png';
import DocumentPanel from "./DocumentPanel";

function Sidebar({ history, onSessionSelect, deleteSession, clearChat }) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState(null);

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      
      {/* HEADER */}
      <div className="sidebar-head">
        <div 
          className="sidedoor" 
          onClick={() => setCollapsed(!collapsed)}
        >
          <img src={sidedoor} alt="Menu" />
        </div>

        {!collapsed && (
          <div className="newchat" onClick={clearChat}>
            <img src={newchat} alt="" />
            <span>New chat</span>
          </div>
        )}
      </div>

       <DocumentPanel />
       
      {/* HISTORY */}
      {!collapsed && (
        <div className="history-list">
          <p className="history-label">Recent Chats</p>

          {history.map((item) => (
            <div 
              key={item.session_id} 
              className={`recent-item-wrapper ${
                activeId === item.session_id ? "active" : ""
              }`}
            >
              <div
                className="recent-item"
                onClick={() => {
                  setActiveId(item.session_id);
                  onSessionSelect(item.session_id);
                }}
              >
                <p>{item.title || "Untitled Chat"}</p>
              </div>

              <button 
                className="del-btn"
                onClick={() => deleteSession(item.session_id)}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Sidebar;