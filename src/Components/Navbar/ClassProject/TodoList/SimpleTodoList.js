import React, { useState } from 'react'

function SimpleTodoList() {
    const [data, setdata] = useState([
        {para: "this is react js"},
        {para: "react is Library"},
        {para: "react is Library"},
        {para: "react is Library"},
        {para: "react is Library"},
        {para: "react is Library"}
    ])

    const deletetoda = (id) => {
        const val = (data.filter((_, i) => i !== id))
        setdata(val)
    }

    return (
        <>
            <style jsx>{`
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                .todo-container {
                    width: 100%;
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
                }
                
                .todo-card {
                    
                    
                    border-radius: 24px;
                    padding: 40px;
                    width: 100%;
                    max-width: 600px;
                    text-align: center;
                }
                
                h1 {
                    color: #374151;
                    font-size: 32px;
                    font-weight: 700;
                    margin-bottom: 30px;
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
                
                .todo-item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 18px 24px;
                    margin-bottom: 12px;
                    background: white;
                    border-radius: 16px;
                    font-size: 18px;
                    color: #374151;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
                    transition: all 0.3s ease;
                }
                
                .todo-item:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
                }
                
                .delete-btn {
                    background: #ef4444;
                    color: white;
                    border: none;
                    border-radius: 10px;
                    padding: 8px 16px;
                    font-size: 14px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    margin-left: 20px;
                }
                
                .delete-btn:hover {
                    background: #dc2626;
                    transform: scale(1.05);
                }
                
                .delete-btn:active {
                    transform: scale(0.98);
                }
                
                @media (max-width: 480px) {
                    .todo-card {
                        padding: 30px 20px;
                        margin: 10px;
                    }
                    
                    h1 {
                        font-size: 26px;
                    }
                    
                    .todo-item {
                        flex-direction: column;
                        gap: 12px;
                        text-align: center;
                    }
                    
                    .delete-btn {
                        width: 100%;
                        margin-left: 0;
                        margin-top: 8px;
                    }
                }
            `}</style>

            <div className="todo-container">
                <div className="todo-card">
                    <h1>Simple Todos</h1>
                    
                    {data.map((value, ind) => (
                        <p key={ind} className="todo-item">
                            {value.para}
                            <button 
                                className="delete-btn"
                                onClick={() => deletetoda(ind)}
                            >
                                Delete
                            </button>
                        </p>
                    ))}
                </div>
            </div>
        </>
    )
}

export default SimpleTodoList