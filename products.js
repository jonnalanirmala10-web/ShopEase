// =================================
// PRODUCT DATA
// =================================

const products = [

{
    id:1,
    name:"Wireless Headphones",
    price:2499,
    category:"Electronics",
    imageUrl:"images/headphones.jpg",
    description:"Premium noise cancelling wireless headphones.",
    rating:4.6
},

{
    id:2,
    name:"Smart Watch",
    price:3999,
    category:"Electronics",
    imageUrl:"images/smartwatch.jpg",
    description:"AMOLED display smartwatch with fitness tracking.",
    rating:4.5
},

{
    id:3,
    name:"Gaming Mouse",
    price:1499,
    category:"Electronics",
    imageUrl:"images/gaming-mouse.jpg",
    description:"RGB gaming mouse with adjustable DPI.",
    rating:4.4
},

{
    id:4,
    name:"Bluetooth Speaker",
    price:1999,
    category:"Electronics",
    imageUrl:"images/speaker.jpg",
    description:"Portable speaker with powerful bass.",
    rating:4.3
},

{
    id:5,
    name:"Laptop Backpack",
    price:1299,
    category:"Accessories",
    imageUrl:"images/backpack.jpg",
    description:"Water resistant laptop backpack.",
    rating:4.5
},

{
    id:6,
    name:"Running Shoes",
    price:2999,
    category:"Fashion",
    imageUrl:"images/shoes.jpg",
    description:"Comfortable running shoes for daily wear.",
    rating:4.7
},

{
    id:7,
    name:"Men's Casual Shirt",
    price:999,
    category:"Fashion",
    imageUrl:"images/shirt.jpg",
    description:"Premium cotton casual shirt.",
    rating:4.4
},

{
    id:8,
    name:"Women's Handbag",
    price:1799,
    category:"Fashion",
    imageUrl:"images/handbag.jpg",
    description:"Stylish handbag for every occasion.",
    rating:4.6
},

{
    id:9,
    name:"Desk Lamp",
    price:799,
    category:"Home",
    imageUrl:"images/lamp.jpg",
    description:"LED desk lamp with adjustable brightness.",
    rating:4.3
},

{
    id:10,
    name:"Coffee Maker",
    price:3499,
    category:"Home",
    imageUrl:"images/coffee-maker.jpg",
    description:"Automatic coffee maker for fresh coffee.",
    rating:4.5
},

{
    id:11,
    name:"Office Chair",
    price:5999,
    category:"Home",
    imageUrl:"images/chair.jpg",
    description:"Ergonomic office chair with lumbar support.",
    rating:4.8
},

{
    id:12,
    name:"Study Table",
    price:4999,
    category:"Home",
    imageUrl:"images/table.jpg",
    description:"Modern study table with storage.",
    rating:4.5
},

{
    id:13,
    name:"Yoga Mat",
    price:999,
    category:"Sports",
    imageUrl:"images/yoga-mat.jpg",
    description:"Anti-slip yoga mat.",
    rating:4.4
},

{
    id:14,
    name:"Football",
    price:799,
    category:"Sports",
    imageUrl:"images/football.jpg",
    description:"Professional quality football.",
    rating:4.2
},

{
    id:15,
    name:"Cricket Bat",
    price:2499,
    category:"Sports",
    imageUrl:"images/cricket-bat.jpg",
    description:"Premium English willow cricket bat.",
    rating:4.7
},

{
    id:16,
    name:"Dumbbells Set",
    price:1999,
    category:"Sports",
    imageUrl:"images/dumbbells.jpg",
    description:"Adjustable dumbbells for home workouts.",
    rating:4.5
},

{
    id:17,
    name:"Wireless Keyboard",
    price:1499,
    category:"Electronics",
    imageUrl:"images/keyboard.jpg",
    description:"Slim wireless keyboard.",
    rating:4.4
},

{
    id:18,
    name:"Full HD Monitor",
    price:8999,
    category:"Electronics",
    imageUrl:"images/monitor.jpg",
    description:"24-inch Full HD monitor.",
    rating:4.7
},

{
    id:19,
    name:"Power Bank",
    price:1299,
    category:"Electronics",
    imageUrl:"images/powerbank.jpg",
    description:"10000mAh fast charging power bank.",
    rating:4.5
},

{
    id:20,
    name:"Water Bottle",
    price:399,
    category:"Accessories",
    imageUrl:"images/bottle.jpg",
    description:"Insulated stainless steel bottle.",
    rating:4.3
}

];

// =================================
// PRODUCT RENDERING
// =================================

const productsContainer =
document.getElementById("productsContainer");

function displayProducts(productArray){

    if(!productsContainer) return;

    productsContainer.innerHTML = "";

    productArray.forEach(product=>{

        productsContainer.innerHTML += `

        <div class="product-card">

            <img
                src="${product.imageUrl}"
                alt="${product.name}">

            <h3>
                ${product.name}
            </h3>

            <p class="price">
                ₹${product.price}
            </p>

            <p>
                ⭐ ${product.rating}
            </p>

            <a
            href="product-detail.html?id=${product.id}"
            class="card-btn">

            View Details

            </a>

        </div>

        `;
    });
}

// =================================
// INITIAL LOAD
// =================================

displayProducts(products);

// =================================
// CATEGORY FILTER
// =================================

const categoryFilter =
document.getElementById("categoryFilter");

if(categoryFilter){

categoryFilter.addEventListener(
"change",
function(){

    if(this.value === "all"){

        displayProducts(products);
        return;
    }

    const filteredProducts =
    products.filter(product =>
    product.category === this.value);

    displayProducts(filteredProducts);

});
}

// =================================
// PRICE SORT
// =================================

const sortProducts =
document.getElementById("sortProducts");

if(sortProducts){

sortProducts.addEventListener(
"change",
function(){

    let sortedProducts =
    [...products];

    if(this.value === "low-high"){

        sortedProducts.sort(
        (a,b)=>a.price-b.price);

    }

    if(this.value === "high-low"){

        sortedProducts.sort(
        (a,b)=>b.price-a.price);

    }

    displayProducts(sortedProducts);

});
}

// =================================
// SEARCH
// =================================

const searchInput =
document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener(
"keyup",
function(){

    const searchTerm =
    this.value.toLowerCase();

    const filteredProducts =
    products.filter(product =>

    product.name
    .toLowerCase()
    .includes(searchTerm)

    );

    displayProducts(filteredProducts);

});
}