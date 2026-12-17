try {
  document.documentElement.dataset.theme = localStorage.getItem("cari-aja-dulu:theme") === "light" ? "light" : "dark";
} catch {
  document.documentElement.dataset.theme = "dark";
}
try {
  document.documentElement.lang = localStorage.getItem("cari-aja-dulu:locale") === "en" ? "en" : "id";
} catch {
  document.documentElement.lang = "id";
}
document.querySelector('meta[name="theme-color"]')?.setAttribute(
  "content",
  document.documentElement.dataset.theme === "light" ? "#f7f6ff" : "#171329",
);
