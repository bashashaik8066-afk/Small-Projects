import React, { useState } from "react";

function Feedback() {
  const [feed, setfeed] = useState(null); // Fixed: was undefined

  const emoji = ["😃", "😑", "😡"];

  const result = emoji.map((value, index) => (
    <button 
      key={index} 
      onClick={() => setfeed(value)}
      style={{
        width: "80px",
        height: "80px",
        borderRadius: "20px",
        border: "none",
        fontSize: "32px",
        cursor: "pointer",
        margin: "0 10px",
        transition: "all 0.3s ease",
        boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
        
        color: "white"
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = "scale(1.1)";
        e.target.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = "scale(1)";
        e.target.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
      }}
    >
      {value}
    </button>
  ));

  return (
    <div 
      style={{
        minHeight: "100vh",
       
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif"
      }}
    >
      <div 
        style={{
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          borderRadius: "24px",
          padding: "40px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
          border: "1px solid rgba(255,255,255,0.2)",
          width: "100%",
          maxWidth: "500px",
          textAlign: "center"
        }}
      >
        {feed ? (
          <>
            <div 
              style={{
                fontSize: "64px",
                marginBottom: "20px",
                animation: "bounce 0.6s ease"
              }}
            >
              {feed}
            </div>
            <p 
              style={{
                fontSize: "24px",
                color: "#059669",
                fontWeight: "600",
                margin: 0
              }}
            >
              Thank you for your feedback!
            </p>
          </>
        ) : (
          <>
            <h2 
              style={{
                color: "#1e293b",
                fontSize: "24px",
                marginBottom: "30px",
                lineHeight: "1.4"
              }}
            >
              How Satisfied are you with our Customer Support Performance?
            </h2>
            <div 
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "15px",
                flexWrap: "wrap"
              }}
            >
              {result}
            </div>
          </>
        )}
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-20px); }
          60% { transform: translateY(-10px); }
        }
        
        @media (max-width: 480px) {
          div[style*="padding: 40px"] {
            padding: 30px 20px !important;
            margin: 10px;
          }
        }
      `}</style>
    </div>
  );
}

export default Feedback;