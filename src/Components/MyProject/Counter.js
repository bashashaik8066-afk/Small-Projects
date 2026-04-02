import React, { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount((prevalue) => prevalue + 1);
  }

  function decrement() {
    setCount((prevalue) => prevalue - 1);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
        padding: "20px"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          textAlign: "center",
          padding: "30px"
        }}
      >
        <h3
          style={{
            color: "#7c3aed",
            fontSize: "32px",
            marginBottom: "20px"
          }}
        >
          Counter App
        </h3>

        <p
          style={{
            fontSize: "42px",
            color: "#ef4444",
            fontWeight: "bold",
            marginBottom: "25px"
          }}
        >
          {count}
        </p>

        <div>
          <button
            style={{
              padding: "10px 18px",
              margin: "8px",
              border: "none",
              borderRadius: "10px",
              backgroundColor: "#22c55e",
              color: "white",
              fontSize: "16px",
              cursor: "pointer"
            }}
            onClick={increment}
          >
            Increment
          </button>

          <button
            style={{
              padding: "10px 18px",
              margin: "8px",
              border: "none",
              borderRadius: "10px",
              backgroundColor: "#f97316",
              color: "white",
              fontSize: "16px",
              cursor: "pointer"
            }}
            onClick={decrement}
          >
            Decrement
          </button>

          <button
            style={{
              padding: "10px 18px",
              margin: "8px",
              border: "none",
              borderRadius: "10px",
              backgroundColor: "#3b82f6",
              color: "white",
              fontSize: "16px",
              cursor: "pointer"
            }}
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default Counter