// =================================
// CART STORAGE
// =================================

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

// =================================
// SAVE CART
// =================================

function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();
}

// =================================
// UPDATE CART COUNT
// =================================

function updateCartCount(){

    const cartCount =
    document.getElementById(
        "cart-count"
    );

    if(!cartCount) return;

    const totalItems =
    cart.reduce(
    (sum,item)=>
    sum + item.quantity,
    0
    );

    cartCount.textContent =
    totalItems;
}

// =================================
// ADD TO CART
// =================================

function addToCart(
    productId,
    quantity = 1
){

    const product =
    products.find(
    item =>
    item.id === productId
    );

    if(!product) return;

    const existingItem =
    cart.find(
    item =>
    item.id === productId
    );

    if(existingItem){

        existingItem.quantity +=
        quantity;

    }else{

        cart.push({

            id:product.id,

            name:product.name,

            price:product.price,

            imageUrl:
            product.imageUrl,

            quantity:quantity

        });

    }

    saveCart();

    alert(
    product.name +
    " added to cart!"
    );

    const badge =
    document.getElementById(
    "cart-count"
    );

    if(badge){

        badge.classList.add(
        "cart-bounce"
        );

        setTimeout(()=>{

            badge.classList.remove(
            "cart-bounce"
            );

        },600);
    }
}

// =================================
// REMOVE FROM CART
// =================================

function removeFromCart(id){

    cart =
    cart.filter(
    item =>
    item.id !== id
    );

    saveCart();

    if(
    typeof renderCart
    === "function"
    ){

        renderCart();
    }
}

// =================================
// INCREASE QUANTITY
// =================================

function increaseQuantity(id){

    const item =
    cart.find(
    item =>
    item.id === id
    );

    if(item){

        item.quantity++;

        saveCart();

        if(
        typeof renderCart
        === "function"
        ){

            renderCart();
        }
    }
}

// =================================
// DECREASE QUANTITY
// =================================

function decreaseQuantity(id){

    const item =
    cart.find(
    item =>
    item.id === id
    );

    if(item){

        if(
        item.quantity > 1
        ){

            item.quantity--;

        }

        saveCart();

        if(
        typeof renderCart
        === "function"
        ){

            renderCart();
        }
    }
}

// =================================
// CALCULATE TOTAL
// =================================

function getCartSubtotal(){

    return cart.reduce(
    (total,item)=>

    total +
    (
    item.price *
    item.quantity
    ),

    0

    );
}

function getTax(){

    return getCartSubtotal()
    * 0.10;
}

function getGrandTotal(){

    return (
    getCartSubtotal()
    + getTax()
    );
}

// =================================
// CLEAR CART
// =================================

function clearCart(){

    cart = [];

    saveCart();
}

// =================================
// GET CART ITEMS
// =================================

function getCartItems(){

    return cart;
}

// =================================
// INITIAL LOAD
// =================================

document.addEventListener(
"DOMContentLoaded",
function(){

    updateCartCount();

});