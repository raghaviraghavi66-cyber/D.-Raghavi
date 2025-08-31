// Dark Mode Toggle

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

});

// Load Projects Dynamically

const projects = [

    { title: "Portfolio Website", desc: "A personal website showcasing my skills." },

    { title: "Quiz App", desc: "Interactive quiz using JavaScript." },

    { title: "To-Do List", desc: "A simple to-do app with local storage." }

];

const projectList = document.getElementById("projectList");

projects.forEach(project => {

    const div = document.createElement("div");

    div.classList.add("project");

    div.innerHTML = `<h3>${project.title}</h3><p>${project.desc}</p>`;

    projectList.appendChild(div);

});

// Contact Form Submission (Just an Alert)

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for contacting me, your message has been sent!");

});