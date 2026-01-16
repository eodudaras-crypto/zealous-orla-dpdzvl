// Replace ENTIRE contents of app/page.tsx
function GAAHome() {
  const teams = ["Dublin", "Kerry", "Mayo", "Galway", "Tyrone", "Armagh"];

  return (
    <div
      style={{
        padding: "2rem",
        maxWidth: "600px",
        margin: "0 auto",
        fontFamily: "system-ui",
      }}
    >
      <h1 style={{ color: "#1e40af" }}>🏈 GAA Last Man Standing</h1>
      <p style={{ color: "#6b7280" }}>
        <strong>Divisions 1 & 2</strong> | Round 1 |
        <span style={{ color: "#ef4444" }}>Deadline: Sat 12:00</span>
      </p>

      <section style={{ margin: "2rem 0" }}>
        <h2>Fixtures</h2>
        <select style={{ width: "100%", padding: "0.5rem" }}>
          <option>Dublin vs Meath</option>
          <option>Kerry vs Galway</option>
          <option>Mayo vs Roscommon</option>
        </select>
      </section>

      <section style={{ marginBottom: "2rem" }}>
        <h2>Your Pick</h2>
        <div style={{ display: "flex", gap: "1rem" }}>
          <select style={{ flex: 1, padding: "0.5rem" }}>
            <option>Select team...</option>
            {teams.map((team) => (
              <option key={team}>{team}</option>
            ))}
          </select>
          <button
            style={{
              padding: "0.5rem 1rem",
              background: "#1e40af",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Submit
          </button>
        </div>
      </section>

      <section>
        <h2>Standings (8/12 alive)</h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={{ padding: "0.75rem", textAlign: "left" }}>Player</th>
              <th style={{ padding: "0.75rem", textAlign: "left" }}>Pick</th>
              <th style={{ padding: "0.75rem", textAlign: "left" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ background: "#eff6ff" }}>
              <td style={{ padding: "0.75rem" }}>
                <strong>You</strong>
              </td>
              <td style={{ padding: "0.75rem" }}>-</td>
              <td style={{ padding: "0.75rem" }}>⏳ Pending</td>
            </tr>
            <tr>
              <td style={{ padding: "0.75rem" }}>John</td>
              <td style={{ padding: "0.75rem" }}>Dublin</td>
              <td style={{ padding: "0.75rem" }}>
                <span style={{ color: "#10b981" }}>✅ Alive</span>
              </td>
            </tr>
            <tr style={{ background: "#fef2f2" }}>
              <td style={{ padding: "0.75rem" }}>Mary</td>
              <td style={{ padding: "0.75rem" }}>Meath</td>
              <td style={{ padding: "0.75rem" }}>
                <span style={{ color: "#ef4444" }}>❌ Out</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default GAAHome;
