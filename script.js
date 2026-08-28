const productContainer = document.querySelector(".apicard");
const searchInput = document.querySelector("#search");
const categoryButtons = document.querySelectorAll(".category-btn");
const lowToHighBtn = document.querySelector("#lowToHigh");
const highToLowBtn = document.querySelector("#highToLow");
const totalProducts = document.querySelector("#totalProducts");

let allProducts = [];
let currentCategory = "all";

// Fetch API
fetch("https://fakestoreapi.com/products")
  .then((response) => response.json())
  .then((data) => {
    // slice()
    allProducts = data.slice(0, 20);

    totalProducts.textContent = `Total Products: ${allProducts.length}`;

    displayProducts(allProducts);
  })
  .catch((error) => {
    productContainer.innerHTML = "<p>Products could not be loaded.</p>";
  });

// Display Products
function displayProducts(products) {
  productContainer.innerHTML = "";

  totalProducts.textContent = `Total Products: ${products.length}`;

  if (products.length === 0) {
    productContainer.innerHTML = "<p>No products found.</p>";

    return;
  }

  // forEach()
  products.forEach((product) => {
    // DOM Creation
    const card = document.createElement("div");
    card.classList.add("product-card");

    // Image
    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.title;

    // Title
    const title = document.createElement("h3");
    title.textContent = product.title;

    // Category
    const category = document.createElement("p");
    category.textContent = `Category: ${product.category}`;

    // Description
    const description = document.createElement("p");
    description.textContent = product.description;

    // Price
    const price = document.createElement("p");
    price.textContent = `$${product.price}`;

    // Add To Cart Button
    const button = document.createElement("button");
    button.textContent = "Add to Cart";

    // addEventListener()
    button.addEventListener("click", () => {
      alert(`${product.title} added to cart!`);
    });

    // Append Elements
    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(category);
    card.appendChild(description);
    card.appendChild(price);
    card.appendChild(button);

    productContainer.appendChild(card);
  });
}

// Search
searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase();

  let filteredProducts = allProducts;

  // filter()
  if (currentCategory !== "all") {
    filteredProducts = filteredProducts.filter((product) =>
      product.category.toLowerCase().includes(currentCategory),
    );
  }

  // includes()
  if (searchValue !== "") {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.title.toLowerCase().includes(searchValue) ||
        product.description.toLowerCase().includes(searchValue) ||
        product.category.toLowerCase().includes(searchValue),
    );
  }

  displayProducts(filteredProducts);
});

// Category Filter
categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    let filteredProducts = allProducts;

    // filter()
    if (currentCategory !== "all") {
      filteredProducts = allProducts.filter((product) =>
        product.category.toLowerCase().includes(currentCategory),
      );
    }

    // Search + Category
    const searchValue = searchInput.value.toLowerCase();

    if (searchValue !== "") {
      filteredProducts = filteredProducts.filter(
        (product) =>
          product.title.toLowerCase().includes(searchValue) ||
          product.description.toLowerCase().includes(searchValue) ||
          product.category.toLowerCase().includes(searchValue),
      );
    }

    displayProducts(filteredProducts);
  });
});

// Low → High
lowToHighBtn.addEventListener("click", () => {
  let sortedProducts = [...allProducts];

  // sort()
  sortedProducts.sort((a, b) => a.price - b.price);

  displayProducts(sortedProducts);
});

// High → Low
highToLowBtn.addEventListener("click", () => {
  let sortedProducts = [...allProducts];

  // sort()
  sortedProducts.sort((a, b) => b.price - a.price);

  displayProducts(sortedProducts);
});
