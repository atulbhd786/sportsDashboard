const toggleBtn = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const expandBtn = document.getElementById("expandBtn");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.add("hide");
  expandBtn.classList.remove("d-none"); // show arrow
});

expandBtn.addEventListener("click", () => {
  sidebar.classList.remove("hide");
  expandBtn.classList.add("d-none"); // hide arrow
});