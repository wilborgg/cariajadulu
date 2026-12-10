try {
  document.documentElement.dataset.theme = localStorage.getItem("cari-aja-dulu:theme") === "dark" ? "dark" : "light";
} catch {
  document.documentElement.dataset.theme = "light";
}
document.querySelector('meta[name="theme-color"]')?.setAttribute(
  "content",
  document.documentElement.dataset.theme === "light" ? "#f7f7fb" : "#0b0b0f",
);
