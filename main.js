const projects = [
  {
    index: "01",
    title: "Multi-Agent Job Finder",
    category: "agents",
    label: "Multi-Agent",
    desc: "Autonomous multi-agent job discovery, matching aur workflow automation pipeline.",
    stack: ["Python", "Agents", "FastAPI", "PostgreSQL"],
    url: "https://github.com/qubaasali-maker"
  },
  {
    index: "02",
    title: "Autonomous AI Code Auditor",
    category: "rag",
    label: "AI / RAG",
    desc: "LLM-driven repository auditing pipeline jo bugs, anti-patterns aur risky diffs catch karti hai.",
    stack: ["Python", "LLMs", "RAG", "Git"],
    url: "https://github.com/qubaasali-maker"
  },
  {
    index: "03",
    title: "OrderOps AI",
    category: "backend",
    label: "Backend",
    desc: "AI-powered operations management system jo order triage aur API workflows streamline karta hai.",
    stack: ["FastAPI", "PostgreSQL", "Docker"],
    url: "https://github.com/qubaasali-maker"
  },
  {
    index: "04",
    title: "Hospital Management System",
    category: "backend",
    label: "Backend",
    desc: "Structured backend APIs aur clinical operations records management system.",
    stack: ["Python", "REST APIs", "PostgreSQL"],
    url: "https://github.com/qubaasali-maker"
  },
  {
    index: "05",
    title: "Capstone & Hackathon Builds",
    category: "rag",
    label: "AI / RAG",
    desc: "Applied AI capstone architecture aur rapid hackathon prototypes.",
    stack: ["Python", "Embeddings", "Prompt Engineering"],
    url: "https://github.com/qubaasali-maker"
  }
];

const grid = document.getElementById("projects-grid");
const overlay = document.getElementById("drawer-overlay");
const drawer = document.getElementById("drawer");
const closeBtn = document.getElementById("close-drawer");
const navbar = document.getElementById("navbar");
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

function renderProjects(filter = "all") {
  grid.innerHTML = "";
  const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  list.forEach((p, i) => {
    const animClass = i % 2 === 0 ? "reveal-left" : "reveal-right";
    const card = document.createElement("article");
    card.className = `card ${animClass} reveal-visible`;
    card.innerHTML = `
      <div>
        <div class="card-top">
          <span class="card-index mono">${p.index} • ${p.label}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </div>
      <div class="tags">
        ${p.stack.map((t) => `<span class="tag mono">${t}</span>`).join("")}
      </div>
    `;
    card.addEventListener("click", () => openDrawer(p));
    grid.appendChild(card);
  });
}

function openDrawer(p) {
  document.getElementById("drawer-category").textContent = `${p.index} // ${p.label}`;
  document.getElementById("drawer-title").textContent = p.title;
  document.getElementById("drawer-desc").textContent = p.desc;
  document.getElementById("drawer-tags").innerHTML = p.stack
    .map((t) => `<span class="tag mono">${t}</span>`)
    .join("");
  document.getElementById("drawer-link").href = p.url;
  overlay.classList.add("open");
  drawer.classList.add("open");
}

function closeDrawer() {
  overlay.classList.remove("open");
  drawer.classList.remove("open");
}

overlay.addEventListener("click", closeDrawer);
closeBtn.addEventListener("click", closeDrawer);

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 24);
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal-left, .reveal-right, .reveal-up").forEach((el) => {
  observer.observe(el);
});

renderProjects();