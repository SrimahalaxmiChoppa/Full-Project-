// Navigation Switching
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");

navLinks.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        navLinks.forEach(nav => nav.classList.remove("active"));
        sections.forEach(section => section.classList.remove("active"));
        link.classList.add("active");
        const targetId = link.getAttribute("href").substring(1);
        document.getElementById(targetId).classList.add("active");
    });
});

// To-Do List Functionality
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

addTaskBtn.addEventListener("click", () => {
    const task = taskInput.value.trim();
    if (task === "") return;
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    taskInput.value = "";
});

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${task}
            <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        `;
        taskList.appendChild(li);
    });
}

function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

// Product Data with Images
const products = [
    { name: "Smartphone", category: "electronics", price: 15000, rating: 4.5, img:"/box4_image.jpg" },
    { name: "Laptop", category: "electronics", price: 55000, rating: 4.8, img: "/IMG_COM_202509101521214814.jpg" },
    { name: "T-Shirt", category: "fashion", price: 500, rating: 4.2, img: "/IMG_COM_202509101521213433.jpg" },
    { name: "Novel", category: "books", price: 300, rating: 4.7, img: "/IMG_COM_202509101521212082.jpg" },
    { name: "Jeans", category: "fashion", price: 1200, rating: 4.3, img: "/IMG_COM_202509101521210021.jpg" },
    { name: "Headphones", category: "electronics", price: 2000, rating: 4.4, img: "/IMG_COM_202509101521207170.jpg" },
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const sortOptions = document.getElementById("sortOptions");

function renderProducts(filteredProducts) {
    productList.innerHTML = "";
    filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: ₹${product.price}</p>
            <p>Rating: ⭐ ${product.rating}</p>
        `;
        productList.appendChild(card);
    });
}

renderProducts(products);

// Filtering & Sorting
categoryFilter.addEventListener("change", applyFilters);
sortOptions.addEventListener("change", applyFilters);

function applyFilters() {
    let filtered = [...products];

    const selectedCategory = categoryFilter.value;
    if (selectedCategory !== "all") {
        filtered = filtered.filter(product => product.category === selectedCategory);
    }

    const sortBy = sortOptions.value;
    if (sortBy === "priceLowHigh") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHighLow") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "ratingHighLow") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    renderProducts(filtered);
}