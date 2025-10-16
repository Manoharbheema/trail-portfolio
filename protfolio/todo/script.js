Perfect 🚀 You’re now on Task-4 (Full Project Implementation).
This has 3 sub-projects to prove your HTML + CSS + JavaScript skills:


---

✅ Task-4 Deliverables

1. Personal Portfolio Website

Objective: Showcase your skills & projects in a responsive multi-page site.

Pages/Sections: Home / About / Projects / Contact

Responsive with media queries

Modern styling with flex/grid



---

📄 portfolio/index.html

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>My Portfolio</title>
  <link rel="stylesheet" href="styles.css"/>
</head>
<body>
  <header>
    <nav>
      <h1>My Portfolio</h1>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <section id="about">
    <h2>About Me</h2>
    <p>I am a web developer passionate about building interactive, responsive applications using HTML, CSS, and JavaScript.</p>
  </section>

  <section id="projects">
    <h2>Projects</h2>
    <div class="project-grid">
      <div class="card">Task-2: Registration Form</div>
      <div class="card">Task-3: Responsive Carousel + API</div>
      <div class="card">Task-4: To-Do List App</div>
    </div>
  </section>

  <section id="contact">
    <h2>Contact</h2>
    <form id="contactForm">
      <input type="text" placeholder="Your Name" required>
      <input type="email" placeholder="Your Email" required>
      <textarea placeholder="Your Message"></textarea>
      <button type="submit">Send</button>
    </form>
  </section>

  <footer>
    <p>© 2025 My Name</p>
  </footer>
</body>
</html>

🎨 portfolio/styles.css

body { margin:0; font-family:sans-serif; line-height:1.6; }
header { background:#111827; color:white; padding:10px; }
nav { display:flex; justify-content:space-between; align-items:center; }
nav ul { list-style:none; display:flex; gap:15px; margin:0; padding:0; }
nav a { color:white; text-decoration:none; }

section { padding:40px; }
.project-grid { display:grid; gap:20px; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); }
.card { padding:20px; background:#f3f4f6; border-radius:8px; }

form { display:flex; flex-direction:column; gap:10px; max-width:400px; }
input, textarea { padding:10px; border:1px solid #ccc; border-radius:5px; }
button { padding:10px; background:#6366f1; color:white; border:none; border-radius:5px; cursor:pointer; }

/* Responsive nav */
@media (max-width:768px){ nav ul{flex-direction:column;} }


---

2. To-Do List with Local Storage

Objective: Save tasks so they persist after refresh.

📄 todo/index.html

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>To-Do App</title>
  <link rel="stylesheet" href="styles.css"/>
</head>
<body>
  <h1>My To-Do List</h1>
  <input id="taskInput" placeholder="Enter a task"/>
  <button id="addBtn">Add</button>
  <ul id="taskList"></ul>

  <script src="script.js"></script>
</body>
</html>

⚙ todo/script.js

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("taskInput");
  const addBtn = document.getElementById("addBtn");
  const taskList = document.getElementById("taskList");

  const loadTasks = () => JSON.parse(localStorage.getItem("tasks") || "[]");
  const saveTasks = (tasks) => localStorage.setItem("tasks", JSON.stringify(tasks));

  const render = () => {
    taskList.innerHTML = "";
    const tasks = loadTasks();
    tasks.forEach((task, i) => {
      const li = document.createElement("li");
      li.textContent = task;
      li.addEventListener("click", () => {
        tasks.splice(i,1);
        saveTasks(tasks);
        render();
      });
      taskList.appendChild(li);
    });
  };

  addBtn.addEventListener("click", () => {
    if (input.value.trim() === "") return;
    const tasks = loadTasks();
    tasks.push(input.value.trim());
    saveTasks(tasks);
    input.value = "";
    render();
  });

  render();
});

🎨 todo/styles.css

body { font-family:sans-serif; padding:20px; }
h1 { color:#6366f1; }
input { padding:8px; border:1px solid #ccc; border-radius:4px; }
button { padding:8px 12px; background:#22d3ee; border:none; border-radius:4px; cursor:pointer; }
ul { list-style:none; padding:0; }
li { background:#f3f4f6; margin:5px 0; padding:8px; border-radius:4px; cursor:pointer; }
li:hover { background:#d1d5db; }


---

3. Product Listing with Filter & Sort

Objective: Filter by category/price, sort by rating.

📄 products/index.html

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Product Listing</title>
  <link rel="stylesheet" href="styles.css"/>
</head>
<body>
  <h1>Product Store</h1>
  <div class="controls">
    <select id="filterCategory">
      <option value="all">All Categories</option>
      <option value="electronics">Electronics</option>
      <option value="clothing">Clothing</option>
    </select>
    <select id="sortBy">
      <option value="default">Sort By</option>
      <option value="price">Price</option>
      <option value="rating">Rating</option>
    </select>
  </div>
  <div id="productGrid"></div>

  <script src="script.js"></script>
</body>
</html>

⚙ products/script.js

const products = [
  {name:"Laptop", category:"electronics", price:900, rating:4.7},
  {name:"Shirt", category:"clothing", price:25, rating:4.2},
  {name:"Headphones", category:"electronics", price:120, rating:4.5},
  {name:"Jeans", category:"clothing", price:40, rating:4.0}
];

const grid = document.getElementById("productGrid");
const filterCategory = document.getElementById("filterCategory");
const sortBy = document.getElementById("sortBy");

function render(){
  let list = [...products];

  // filter
  if(filterCategory.value !== "all"){
    list = list.filter(p => p.category === filterCategory.value);
  }

  // sort
  if(sortBy.value === "price") list.sort((a,b)=>a.price-b.price);
  if(sortBy.value === "rating") list.sort((a,b)=>b.rating-a.rating);

  grid.innerHTML = list.map(p =>
    `<div class="card"><h3>${p.name}</h3>
     <p>Category: ${p.category}</p>
     <p>Price: $${p.price}</p>
     <p>Rating: ${p.rating}⭐</p></div>`
  ).join("");
}

filterCategory.addEventListener("change",render);
sortBy.addEventListener("change",render);

render();

🎨 products/styles.css

body { font-family:sans-serif; padding:20px; }
h1 { color:#22d3ee; }
.controls { margin-bottom:20px; }
#productGrid { display:grid; gap:15px; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); }
.card { padding:15px; background:#f3f4f6; border-radius:8px; }


---

🎯 Summary

✅ Task-4 includes 3 mini-projects:

1. Portfolio Website (responsive multi-page).


2. To-Do App with LocalStorage.


3. Product Listing with Filter/Sort.




---

👉 Do you want me to package these into 3 ready-to-download folders (zips) so you don’t need to copy-paste code?