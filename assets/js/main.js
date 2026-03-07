const toggle = document.querySelector(".toggle");
const search = document.querySelector(".search");
const searchBtn = document.querySelector(".search-btn");
const input = document.getElementById("searchInput");

const data = [
    "JavaScript Tutorial",
    "Three.js Animation",
    "UI Design Trends",
    "CSS Glassmorphism",
    "CSS Tricks",
    "Space Science",
    "AI Technology",
    "Frontend Development",
    "3D WebGL Effects",
];

toggle.addEventListener("click", () => {
    search.classList.toggle("active");
});

/* category chips */

const chips = document.querySelectorAll(".chip");

chips.forEach((chip) => {
    chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));

        chip.classList.add("active");
    });
});

/* search action */

searchBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const query = document.querySelector(".search-box input").value;

    const category = document.getElementById("category").value;

    const subcategory = document.getElementById("subcategory").value;

    console.log({
        query,
        category,
        subcategory,
    });

    /* here you can call API or search function */
});

/* accordion */

document.querySelectorAll(".accordion-header").forEach((header) => {
    header.addEventListener("click", () => {
        const body = header.nextElementSibling;

        if (body.style.maxHeight) {
            body.style.maxHeight = null;
        } else {
            body.style.maxHeight = body.scrollHeight + "px";
        }
    });
});

/* live search */

input.addEventListener("keyup", () => {
    const query = input.value.toLowerCase();

    results.innerHTML = "";

    if (query.length === 0) {
        results.classList.remove("active");
        return;
    }

    const filtered = data.filter((item) => item.toLowerCase().includes(query));

    filtered.forEach((item) => {
        const div = document.createElement("div");

        div.className = "result-item";

        div.textContent = item;

        results.appendChild(div);
    });

    results.classList.add("active");
});
