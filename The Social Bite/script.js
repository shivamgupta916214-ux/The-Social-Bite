
// ===============================
// 1. FOOD SEARCH FUNCTIONALITY
// ===============================

const searchBar = document.querySelector(".search-bar");
const foodItems = document.querySelectorAll(".food-list");

searchBar.addEventListener("input", function () {

    const searchValue = searchBar.value.toLowerCase();

    foodItems.forEach(function (food) {

        const foodName = food.querySelector("h3").textContent.toLowerCase();

        if (foodName.includes(searchValue)) {
            food.style.display = "block";
        } else {
            food.style.display = "none";
        }

    });

});


// ===============================
// 2. FOOD CATEGORY FILTER
// ===============================

function filterFood(category) {

    foodItems.forEach(function (food) {

        if (category === "all") {
            food.style.display = "block";
        }

        else if (food.classList.contains(category)) {
            food.style.display = "block";
        }

        else {
            food.style.display = "none";
        }

    });

    // Clear search when category changes
    searchBar.value = "";

}


// ===============================
// 3. ADD TO CART
// ===============================

let cart = [];

const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const foodCard = button.parentElement;

        const foodName = foodCard.querySelector("h3").textContent;

        const foodPrice = Number(
            foodCard.querySelector("span").textContent.replace("₹", "")
        );

        const existingItem = cart.find(item => item.name === foodName);

        if (existingItem) {
            existingItem.quantity++;
        }

        else {
            cart.push({
                name: foodName,
                price: foodPrice,
                quantity: 1
            });
        }

        alert(foodName + " added to cart!");

        updateCart();

    });

});


// ===============================
// 4. UPDATE CART
// ===============================

function updateCart() {

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(function (item) {

        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;

    });

    console.log("Total Items:", totalItems);
    console.log("Total Price: ₹", totalPrice);

}


// ===============================
// 5. TOGGLE CART
// ===============================

function toggleCart() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let cartMessage = "Your Shopping Cart:\n\n";

    let total = 0;

    cart.forEach(function (item) {

        let itemTotal = item.price * item.quantity;

        cartMessage += item.name +
            " x " + item.quantity +
            " = ₹" + itemTotal + "\n";

        total += itemTotal;

    });

    cartMessage += "\nTotal Amount: ₹" + total;

    alert(cartMessage);

}
