module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#0a0b0d", panel: "#111317", line: "#23262d", gold: "#d9ab4f", long: "#3ddc97", short: "#ff5d6c", mute: "#9aa0ab" },
    fontFamily: { display: ["var(--f-display)", "serif"], mono: ["var(--f-mono)", "monospace"], sans: ["var(--f-sans)", "var(--f-khmer)", "sans-serif"] }
  } }, plugins: []
};
