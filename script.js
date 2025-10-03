// Course Data
const courses = [
  { id: 1, title: "HTML Basics", description: "Learn the structure of web pages." },
  { id: 2, title: "CSS Styling", description: "Make your websites look amazing." },
  { id: 3, title: "JavaScript Essentials", description: "Add interactivity to your websites." }
];

// Load saved completed courses
let completedCourses = JSON.parse(localStorage.getItem("completedCourses")) || [];

// Render courses
const courseList = document.getElementById("courseList");

courses.forEach(course => {
  const card = document.createElement("div");
  card.className = "course-card";

  card.innerHTML = `
    <h2>${course.title}</h2>
    <p>${course.description}</p>
    <button onclick="viewCourse(${course.id})">View Details</button>
    <button onclick="markCompleted(${course.id})" 
      ${completedCourses.includes(course.id) ? "disabled" : ""}>
      ${completedCourses.includes(course.id) ? "Completed" : "Mark as Completed"}
    </button>
  `;

  courseList.appendChild(card);
});

// View course details (simple alert for now)
function viewCourse(id) {
  const course = courses.find(c => c.id === id);
  alert(`Course: ${course.title}\n\nDescription: ${course.description}`);
}

// Mark as completed
function markCompleted(id) {
  if (!completedCourses.includes(id)) {
    completedCourses.push(id);
    localStorage.setItem("completedCourses", JSON.stringify(completedCourses));
    location.reload(); // refresh to update button state
  }
}
