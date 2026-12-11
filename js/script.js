
/* =========================================
   LOADER
========================================= */





window.addEventListener("load", function () {
    setTimeout(function () {
        const loader = document.getElementById("loader");

        if (loader) {
            loader.style.transition = "opacity 0.5s ease";
            loader.style.opacity = "0";

            setTimeout(function () {
                loader.style.display = "none";
            }, 500);
        }
    }, 2500);
});



/* =========================================
   MOBILE MENU
========================================= */

function toggleMenu() {

    const nav =
        document.getElementById("navMenu");

    nav.classList.toggle("show");

}


/* =========================================
   SEARCH
========================================= */

function openSearch() {

    const overlay =
        document.getElementById("searchOverlay");

    overlay.classList.add("show");

    setTimeout(() => {

        const input =
            document.getElementById("searchInput");

        if (input) {

            input.focus();

        }

    }, 300);

}


function closeSearch() {

    const overlay =
        document.getElementById("searchOverlay");

    overlay.classList.remove("show");

}


/* =========================================
   CART
========================================= */

let cart = [];


function addToCart(name, price) {

    const existing =
        cart.find(item => item.name === name);


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            name: name,

            price: price,

            quantity: 1

        });

    }


    updateCart();

    openCart();

}


function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


function updateCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const cartTotal =
        document.getElementById("cartTotal");


    if (!cartItems) return;


    let total = 0;

    let count = 0;


    cart.forEach(item => {

        total +=
            item.price * item.quantity;

        count += item.quantity;

    });


    cartCount.textContent = count;


    cartTotal.textContent =
        "₹" + total.toLocaleString("en-IN");


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-cart-shopping"></i>

                <h4>Your cart is empty</h4>

                <p>
                    Add birds or bird-care products
                    to continue.
                </p>

            </div>

        `;

        return;

    }


    cartItems.innerHTML = "";


    cart.forEach((item, index) => {

        const div =
            document.createElement("div");

        div.className = "cart-item";


        div.innerHTML = `

            <div>

                <strong>
                    ${item.name}
                </strong>

                <span>
                    ₹${item.price.toLocaleString("en-IN")}
                    × ${item.quantity}
                </span>

            </div>

            <button
                class="remove-item"
                onclick="removeFromCart(${index})">

                <i class="fa-solid fa-trash"></i>

            </button>

        `;


        cartItems.appendChild(div);

    });

}


function openCart() {

    document
        .getElementById("cartSidebar")
        .classList.add("show");


    document
        .getElementById("cartOverlay")
        .classList.add("show");

}


function closeCart() {

    document
        .getElementById("cartSidebar")
        .classList.remove("show");


    document
        .getElementById("cartOverlay")
        .classList.remove("show");

}


/* =========================================
   CHECKOUT
========================================= */

function checkout() {

    if (cart.length === 0) {

        alert(
            "Your cart is empty."
        );

        return;

    }


    alert(

        "Thank you! Checkout will be connected to the secure order system in the next version."

    );

}


/* =========================================
   WISHLIST
========================================= */

function toggleWishlist(button) {

    const icon =
        button.querySelector("i");


    if (icon.classList.contains("fa-regular")) {

        icon.classList.remove("fa-regular");

        icon.classList.add("fa-solid");

    } else {

        icon.classList.remove("fa-solid");

        icon.classList.add("fa-regular");

    }

}


/* =========================================
   SEARCH ESCAPE
========================================= */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeSearch();

        closeCart();

    }

});


/* =========================================
   SEARCH INPUT
========================================= */

const searchInput =
    document.getElementById("searchInput");


if (searchInput) {

    searchInput.addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                const query =
                    searchInput.value.trim();


                if (query.length > 0) {

                    alert(
                        "Search system will find: " +
                        query
                    );

                }

            }

        }
    );

}
























