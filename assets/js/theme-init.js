(() => {
  const key = "portfolio-theme";
  let saved;
  try { saved = localStorage.getItem(key); } catch (_) { /* Storage may be unavailable. */ }
  const dark = saved === "dark" || (saved !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? "#101d2a" : "#f8fafc";
})();
