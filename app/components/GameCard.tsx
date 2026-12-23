export default function GameCard() {
  return (
    <a
      href="/games/auto-rickshaw-rush.html"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "block",
        padding: "16px",
        border: "1px solid #444",
        borderRadius: "12px",
      }}
    >
      <h3>Auto Rickshaw Rush</h3>
      <p>A browser driving game built with JavaScript and Canvas.</p>
      <span>Play game →</span>
    </a>
  );
}
