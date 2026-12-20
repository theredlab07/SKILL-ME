
console.log("Portfolio JavaScript loaded successfully!");

// Project data
const projects = [
    {
        title: "EvalMind",
        description: "A multi-agent AI concept designed to evaluate projects, provide feedback and suggest improvements.",
        tags: ["AI/ML", "Concept"],
        link: "#"
    },
    {
        title: "Automatic License Plate Recognition",
        description: "A computer vision project concept to identify vehicle license plates and extract their characters.",
        tags: ["AI/ML"],
        link: "#"
    },
    {
        title: "Commutewise - AgentX Hackathon",
        description: "A multimodal journey optimizer concept combining public transport and third-party ride services.",
        tags: ["Hackathon", "Concept"],
        link: "#"
    }
];

// Select HTML elements
const projectContainer = document.querySelector("#project-container");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Generate project cards
function renderProjects(filter = "All") {

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(project => project.tags.includes(filter));

    projectContainer.innerHTML = "";

    filteredProjects.forEach((project, index) => {

        const card = `
            <article class="card">
                <span class="project-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tags">
                    ${project.tags.map(tag =>
                        `<span class="project-tag">${tag}</span>`
                    ).join("")}
                </div>

                <a href="${project.link}">Explore Project ↗</a>
            </article>
        `;

        projectContainer.innerHTML += card;
    });
}

// Display all projects initially
renderProjects();

// Filter button functionality
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        renderProjects(selectedFilter);

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
    });

});

// Mobile menu functionality
menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

// Close menu when a navigation link is clicked
navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});
