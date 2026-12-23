
const navLinks = document.querySelectorAll("nav a, .footer a");

const sections = {
    "home": ".hero",
    "about": ".about",
    "about us": ".about",
    "services": ".services",
    "our services": ".services",
    "adoption": ".adoption",
    "contact": ".footer",
    "contact us": ".footer"
};

navLinks.forEach(link => {

    link.addEventListener("click", function(e) {

        const text = this.textContent.trim().toLowerCase();
        const target = sections[text];

        if (target) {
            e.preventDefault();

            document.querySelector(target).scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});



function showPopup(title, message) {

    const oldPopup = document.querySelector(".custom-popup");

    if (oldPopup) oldPopup.remove();

    const popup = document.createElement("div");

    popup.className = "custom-popup";

    popup.innerHTML = `
        <div class="popup-content">

            <button class="popup-close">&times;</button>

            <h2>${title}</h2>

            <p>${message}</p>

            <button class="popup-ok">OK</button>

        </div>
    `;

    document.body.appendChild(popup);

    popup.querySelector(".popup-close").onclick = () => popup.remove();

    popup.querySelector(".popup-ok").onclick = () => popup.remove();

    popup.addEventListener("click", function(e) {
        if (e.target === popup) popup.remove();
    });

}




const loginBtn = document.querySelector(".login-btn");

loginBtn.addEventListener("click", function() {

    showPopup(
        "Welcome Back!",
        "Login functionality will be available soon."
    );

});




const signupBtn = document.querySelector(".signup-btn");

signupBtn.addEventListener("click", function() {

    showPopup(
        "Join Animal Welfare",
        "Thank you for your interest! Registration will be available soon."
    );

});




const donateBtns = document.querySelectorAll(".donate-btn, .button-2");

donateBtns.forEach(btn => {

    btn.addEventListener("click", function() {

        const oldPopup = document.querySelector(".custom-popup");
        if (oldPopup) oldPopup.remove();

        const popup = document.createElement("div");

        popup.className = "custom-popup";

        popup.innerHTML = `
            <div class="popup-content">

                <button class="popup-close">&times;</button>

                <h2>Support Animal Welfare ❤️</h2>

                <p>Your support can help animals get food, shelter and medical care.</p>

                <form class="donation-form">

                    <input type="text" placeholder="Your Name" required>

                    <input type="number" placeholder="Donation Amount (₹)" min="1" required>

                    <button type="submit">Continue</button>

                </form>

            </div>
        `;

        document.body.appendChild(popup);

        popup.querySelector(".popup-close").onclick = () => popup.remove();

        popup.querySelector(".donation-form").addEventListener("submit", function(e) {

            e.preventDefault();

            showPopup(
                "Thank You!",
                "Your donation details have been received in this demo."
            );

        });

    });

});


// 6. Adopt Now Buttons

const adoptBtns = document.querySelectorAll(".adopt-btn, .button-1");

adoptBtns.forEach(btn => {

    btn.addEventListener("click", function() {

        const card = this.closest(".pet-card");

        const petName = card
            ? card.querySelector("h3").textContent
            : "a loving pet";

        const oldPopup = document.querySelector(".custom-popup");
        if (oldPopup) oldPopup.remove();

        const popup = document.createElement("div");

        popup.className = "custom-popup";

        popup.innerHTML = `
            <div class="popup-content">

                <button class="popup-close">&times;</button>

                <h2>Adoption Request 🐾</h2>

                <p>You selected: <strong>${petName}</strong></p>

                <form class="adoption-form">

                    <input type="text" placeholder="Your Name" required>

                    <input type="email" placeholder="Your Email" required>

                    <input type="tel" placeholder="Phone Number" required>

                    <textarea placeholder="Why would you like to adopt?" required></textarea>

                    <button type="submit">Submit Request</button>

                </form>

            </div>
        `;

        document.body.appendChild(popup);

        popup.querySelector(".popup-close").onclick = () => popup.remove();

        popup.querySelector(".adoption-form").addEventListener("submit", function(e) {

            e.preventDefault();

            showPopup(
                "Request Submitted!",
                "Thank you for your interest in adopting " + petName + "."
            );

        });

    });

});



const learnBtn = document.querySelector(".about-btn");

learnBtn.addEventListener("click", function() {

    document.querySelector(".services").scrollIntoView({
        behavior: "smooth"
    });

});




const copyright = document.querySelector(".footer-bottom p");

if (copyright) {

    copyright.textContent =
        `© ${new Date().getFullYear()} Animal Welfare. All Rights Reserved.`;

}




const topBtn = document.createElement("button");

topBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

topBtn.className = "scroll-top";

topBtn.title = "Go to top";

document.body.appendChild(topBtn);

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topBtn.style.display = "flex";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


document.querySelectorAll(".social-icons a").forEach(link => {

    link.addEventListener("click", function(e) {

        if (this.getAttribute("href") === "#") {

            e.preventDefault();

            showPopup(
                "Follow Us",
                "Our social media pages will be available soon."
            );

        }

    });

});


document.querySelectorAll(".adopt-btn, .button-1").forEach(function(btn) {

    btn.addEventListener("click", function() {

        const petCard = this.closest(".pet-card");

        let petName = "Pet";

        if (petCard) {
            petName = petCard.querySelector("h3").textContent;
        }

        alert("Thank you for choosing to adopt " + petName + "!");

    });

});


document.querySelectorAll(".donate-btn, .button-2").forEach(function(btn) {

    btn.addEventListener("click", function() {

        let amount = prompt("Enter donation amount (₹):");

        if (amount === null) {
            return;
        }

        amount = Number(amount);

        if (amount > 0 && Number.isFinite(amount)) {

            alert("Thank you for supporting Animal Welfare! ❤️\nDonation Amount: ₹" + amount);

        } else {

            alert("Please enter a valid donation amount.");

        }

    });

});





console.log("Welcome to Animal Welfare Website!");
console.log("JavaScript Loaded Successfully!");
