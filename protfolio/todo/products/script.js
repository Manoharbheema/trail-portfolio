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