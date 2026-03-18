// Sample activity data
let activities = [
  { name: "Read HTML Basics", description: "Learn about tags and structure", status: "Pending" },
  { name: "Practice CSS Styling", description: "Work on layouts and colors", status: "Pending" },
  { name: "Build JavaScript Functions", description: "Add interactivity", status: "Pending" }
];

// Render activities
function renderActivities() {
  const list = document.getElementById("activities");
  list.innerHTML = "";
  activities.forEach((activity, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${activity.name}</strong><br>
        <small>${activity.description}</small>
      </div>
      <div>
        <span>${activity.status}</span>
        ${activity.status === "Pending" ? 
          `<button onclick="markCompleted(${index})">Mark Completed</button>` : ""}
      </div>
    `;
    list.appendChild(li);
  });
  updateProgress();
}

// Mark activity as completed
function markCompleted(index) {
  activities[index].status = "Completed";
  renderActivities();
}

// Update progress summary
function updateProgress() {
  const completed = activities.filter(a => a.status === "Completed").length;
  const total = activities.length;
  document.getElementById("progress-text").textContent =
    `${completed} out of ${total} activities completed`;
}

// Navigation
function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.style.display = "none");
  document.getElementById(id).style.display = "block";
}

// Initialize
renderActivities();
showSection("activity-list");