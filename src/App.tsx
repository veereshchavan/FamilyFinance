function App() {
  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial"
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1>🏠 FamilyFinance</h1>

        <h2>Welcome Veeresh 👋</h2>

        <p>Your Personal Family Wealth Platform</p>

        <button
          style={{
            background: "#2563eb",
            color: "white",
            padding: "12px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          Enter Dashboard
        </button>
      </div>
    </div>
  );
}

export default App;