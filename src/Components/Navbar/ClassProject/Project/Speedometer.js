import React, { useState } from 'react'
import "../ClassStyle.css";

function Speedometer() {
    const [speed, setSpeed] = useState(0);

    const speedincrement = () => {
        (speed >= 200 ? alert("over the 200") : setSpeed(pre => pre + 10))
    }

    const speeddecrement = () => {
        (speed === 0 ? alert("Zero mph") : setSpeed(pre => pre - 10))
    }

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #06b6d4 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif"
        }}>
            <h1 style={{
                color: "white",
                fontSize: "36px",
                fontWeight: "700",
                marginBottom: "30px",
                textShadow: "0 4px 12px rgba(0,0,0,0.3)",
                background: "linear-gradient(135deg, #fff, #e2e8f0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
            }}>
                SPEEDOMETER
            </h1>

            <div style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginBottom: "30px"
            }}>
                <img 
                    style={{
                        width: "300px",
                        height: "300px",
                        borderRadius: "50%",
                        boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
                        filter: "drop-shadow(0 10px 20px rgba(59,130,246,0.4))"
                    }} 
                    src="./images/Speedometer.png" 
                    alt="Speedometer" 
                />
                
                <div style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "120px",
                    height: "120px",
                    background: `conic-gradient(red 0deg, yellow ${speed * 1.8}deg, green ${speed * 1.8}deg 360deg)`,
                    borderRadius: "50%",
                    border: "8px solid white",
                    boxShadow: "0 0 30px rgba(255,255,255,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    fontWeight: "bold",
                    color: "white",
                    textShadow: "0 2px 4px rgba(0,0,0,0.5)"
                }}>
                    {speed}
                </div>
            </div>

            <h3 style={{
                color: "white",
                fontSize: "28px",
                marginBottom: "10px",
                fontWeight: "600",
                textShadow: "0 2px 8px rgba(0,0,0,0.3)"
            }}>
                Speed is <span style={{color: "#fbbf24", fontSize: "32px", fontWeight: "700"}}>{speed}</span> mph
            </h3>

            <p style={{
                color: "rgba(255,255,255,0.9)",
                fontSize: "16px",
                marginBottom: "30px",
                maxWidth: "400px"
            }}>
                Min Limit is 0mph, Max Limit is 200mph
            </p>

            <div style={{
                display: "flex",
                gap: "20px",
                flexWrap: "wrap",
                justifyContent: "center"
            }}>
                <button 
                    onClick={speedincrement}
                    style={{
                        background: "linear-gradient(135deg, #10b981, #059669)",
                        color: "white",
                        border: "none",
                        borderRadius: "50px",
                        padding: "16px 32px",
                        fontSize: "18px",
                        fontWeight: "600",
                        cursor: "pointer",
                        boxShadow: "0 10px 25px rgba(16,185,129,0.4)",
                        transition: "all 0.3s ease",
                        minWidth: "140px"
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = "translateY(-3px)";
                        e.target.style.boxShadow = "0 15px 35px rgba(16,185,129,0.6)";
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = "translateY(0)";
                        e.target.style.boxShadow = "0 10px 25px rgba(16,185,129,0.4)";
                    }}
                >
                    Accelerate
                </button>

                <button 
                    onClick={speeddecrement}
                    style={{
                        background: "linear-gradient(135deg, #ef4444, #dc2626)",
                        color: "white",
                        border: "none",
                        borderRadius: "50px",
                        padding: "16px 32px",
                        fontSize: "18px",
                        fontWeight: "600",
                        cursor: "pointer",
                        boxShadow: "0 10px 25px rgba(239,68,68,0.4)",
                        transition: "all 0.3s ease",
                        minWidth: "140px"
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = "translateY(-3px)";
                        e.target.style.boxShadow = "0 15px 35px rgba(239,68,68,0.6)";
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = "translateY(0)";
                        e.target.style.boxShadow = "0 10px 25px rgba(239,68,68,0.4)";
                    }}
                >
                    Apply Brake
                </button>
            </div>
        </div>
    )
}

export default Speedometer