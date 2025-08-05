const modulesData = {
  "modules": [
    {
      "id": "dashboard",
      "name": "Dashboard",
      "icon": "bi bi-speedometer2",
      "subSections": [
        { "id": "overview", "name": "Overview" },
        { "id": "reports", "name": "Reports" },
        { "id": "analytics", "name": "Analytics" }
      ]
    },
    {
      "id": "customers",
      "name": "Customers",
      "icon": "bi bi-people-fill",
      "subSections": [
        { "id": "all-customers", "name": "All Customers" },
        { "id": "leads", "name": "Leads" },
        { "id": "accounts", "name": "Accounts" },
        { "id": "contacts", "name": "Contacts" }
      ]
    },
    {
      "id": "deals",
      "name": "Deals",
      "icon": "bi bi-cash-stack",
      "subSections": [
        { "id": "active-deals", "name": "Active Deals" },
        { "id": "closed-deals", "name": "Closed Deals" },
        { "id": "pipeline-view", "name": "Pipeline View" },
        { "id": "forecasting", "name": "Forecasting" }
      ]
    },
    {
      "id": "tasks",
      "name": "Tasks",
      "icon": "bi bi-check2-square",
      "subSections": [
        { "id": "my-tasks", "name": "My Tasks" },
        { "id": "team-tasks", "name": "Team Tasks" },
        { "id": "overdue-tasks", "name": "Overdue Tasks" },
        { "id": "calendar", "name": "Calendar" }
      ]
    },
    {
      "id": "campaigns",
      "name": "Campaigns",
      "icon": "bi bi-megaphone-fill",
      "subSections": [
        { "id": "active-campaigns", "name": "Active Campaigns" },
        { "id": "past-campaigns", "name": "Past Campaigns" },
        { "id": "templates", "name": "Templates" }
      ]
    },
    {
      "id": "support",
      "name": "Support",
      "icon": "bi bi-headset",
      "subSections": [
        { "id": "open-tickets", "name": "Open Tickets" },
        { "id": "resolved-tickets", "name": "Resolved Tickets" },
        { "id": "knowledge-base", "name": "Knowledge Base" }
      ]
    },
    {
      "id": "settings",
      "name": "Settings",
      "icon": "bi bi-gear-fill",
      "subSections": [
        { "id": "user-management", "name": "User Management" },
        { "id": "integrations", "name": "Integrations" },
        { "id": "preferences", "name": "Preferences" },
        { "id": "data-import-export", "name": "Data Import/Export" }
      ]
    }
  ]
};

const miniSidebar = document.getElementById("miniSidebar");
const subSidebar = document.getElementById("subSidebar");
const subList = document.getElementById("subList");
const searchInput = document.getElementById("searchInput");
const expandBtn = document.getElementById("expandBtn");
const mainContent = document.getElementById("mainContent");
const dragHandle = document.getElementById("dragHandle");

let isExpanded = false;

function renderIcons(filter = "") {
  miniSidebar.innerHTML = "";
  modulesData.modules.forEach(module => {
    if (module.name.toLowerCase().includes(filter) ||
        module.subSections.some(s => s.name.toLowerCase().includes(filter))) {

      const iconDiv = document.createElement("div");
      iconDiv.innerHTML = `<i class="${module.icon} fs-4"></i>`;
      iconDiv.title = module.name;

      iconDiv.addEventListener("click", () => {
        loadSubSections(module);
      });

      miniSidebar.appendChild(iconDiv);
    }
  });
}

function loadSubSections(module) {
  subSidebar.querySelector("h6").textContent = module.name;
  subList.innerHTML = "";

  module.subSections.forEach(sub => {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = sub.name;

    li.addEventListener("click", () => {
      document.getElementById("dataDisplay").innerHTML = `
        <h5>${module.name} → ${sub.name}</h5>
        <p>Data for <strong>${sub.name}</strong> will be displayed here.</p>
      `;
    });

    subList.appendChild(li);
  });
}

searchInput.addEventListener("input", (e) => {
  renderIcons(e.target.value.toLowerCase());
});

expandBtn.addEventListener("click", () => {
  isExpanded = !isExpanded;

  if (isExpanded) {
    miniSidebar.classList.add("hide");
    subSidebar.classList.add("hide");
    dragHandle.classList.add("hide");
    mainContent.style.width = "100%";
    expandBtn.innerHTML = `<i class="bi bi-arrow-left-right"></i>`;
  } else {
    miniSidebar.classList.remove("hide");
    subSidebar.classList.remove("hide");
    dragHandle.classList.remove("hide");
    mainContent.style.width = "auto";
    expandBtn.innerHTML = `<i class="bi bi-arrows-fullscreen"></i>`;
  }
});

let isDragging = false;

dragHandle.addEventListener("mousedown", () => {
  isDragging = true;
  document.body.style.cursor = "col-resize";
});

document.addEventListener("mousemove", (e) => {
  if (!isDragging) return;

  let newWidth = e.clientX - miniSidebar.offsetWidth;
  if (newWidth < 150) newWidth = 150;
  if (newWidth > 500) newWidth = 500;

  subSidebar.style.width = `${newWidth}px`;
});

document.addEventListener("mouseup", () => {
  isDragging = false;
  document.body.style.cursor = "default";
});

renderIcons();