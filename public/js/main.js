// Check if sidebar was previously collapsed
if (localStorage.getItem("sidebarCollapsed") === "yes") {
  const sidebar = document.getElementById('sidebarId');
  if (sidebar) {
    sidebar.classList.add("collapsed");
  }
}

// Toggle sidebar function
const toggleSidebar = () => {
  const sidebar = document.getElementById('sidebarId');
  if (!sidebar) return;
  
  if (sidebar.classList.contains("collapsed")) {
    sidebar.classList.remove("collapsed");
    localStorage.setItem("sidebarCollapsed", "no");
  } else {
    sidebar.classList.add("collapsed");
    localStorage.setItem("sidebarCollapsed", "yes");
  }
};