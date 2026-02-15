let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ================= ADD TO CART ================= */
function addToCart(name, price, image) {
    const existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

/* ================= BUTTON CLICK LISTENER ================= */
document.addEventListener("click", function (e) {
    if (e.target.classList.contains("add-cart-btn")) {
        const name = e.target.dataset.name?.trim();   // remove accidental spaces
        const price = Number(e.target.dataset.price) || 0;
        const image = e.target.dataset.image;

        console.log("Adding to cart:", name, price, image); // debug
        addToCart(name, price, image);
    }
});

/* ================= UPDATE CART COUNT ================= */
function updateCartCount() {
    const countElement = document.getElementById("cart-count");
    if (!countElement) return;

    let totalItems = 0;
    cart.forEach(item => totalItems += item.quantity);
    countElement.textContent = totalItems;
}
updateCartCount();

/* ================= DISPLAY CART PAGE ================= */
if (document.getElementById("cart-items")) {
    const cartContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const shippingSelect = document.getElementById("shipping");
    const shippingCostElement = document.getElementById("shipping-cost");
    const grandTotalElement = document.getElementById("grand-total");
    const paymentSelect = document.getElementById("payment");
    const paymentDisplay = document.getElementById("payment-display");
    const buyBtn = document.getElementById("buy-btn");
    const successPopup = document.getElementById("success-popup");

    function displayCart() {
        cartContainer.innerHTML = "";
        let total = 0;

        cart.forEach(item => {
            total += item.price * item.quantity;
            cartContainer.innerHTML += `
                <div class="cart-item">
                   <img src="${fixImagePath(item.image)}" width="80">
                    <p>${item.name}</p>
                    <p>Rs. ${item.price}</p>
                    <p>Qty: ${item.quantity}</p>
                </div>
            `;
        });

        totalElement.textContent = total;
        updateGrandTotal();
    }

    function updateGrandTotal() {
        const shippingCost = Number(shippingSelect.value) || 0;
        const total = Number(totalElement.textContent) || 0;

        shippingCostElement.textContent = shippingCost;
        grandTotalElement.textContent = total + shippingCost;
    }

    shippingSelect.addEventListener("change", updateGrandTotal);
    paymentSelect.addEventListener("change", () => {
        paymentDisplay.textContent = "Selected Payment: " + paymentSelect.value;
    });

    buyBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Cart is empty!");
            return;
        }
        if (!paymentSelect.value) {
            alert("Please select payment method!");
            return;
        }

        successPopup.style.display = "block";
        cart = [];
        localStorage.removeItem("cart");

        setTimeout(() => window.location.reload(), 2000);
    });
    function fixImagePath(path) {

    // If image already starts with "../" → leave it
    if (path.startsWith("../")) {
        return path;
    }

    // If image starts with "./" → convert to correct path
    if (path.startsWith("./")) {
        return "../" + path.replace("./", "");
    }

    // If image starts with "/" → leave it
    if (path.startsWith("/")) {
        return path;
    }

    // Default fallback
    return "../" + path;
}


    displayCart();
}
