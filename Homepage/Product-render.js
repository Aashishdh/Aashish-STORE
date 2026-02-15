/* ================= FLASH SALE ================= */

const flashSaleContainer = document.getElementById("flash-sale");

flashSaleProducts.forEach(product => {
    flashSaleContainer.innerHTML += `
        <div class="product-card">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <p class="product-name">${product.name}</p>
            <p class="product-price">Rs. ${product.price}</p>
            <button class="add-cart-btn"
                data-name="${product.name}"
                data-price="${product.price}"
                data-image="${product.image}">
                Add to cart
            </button>
        </div>
    `;
});


/* ================= FEATURED PRODUCT ================= */

const featuredContainer = document.getElementById("featured-product");

featuredContainer.innerHTML = `
    <div class="featured-img">
        <img src="${featuredProduct.image}" alt="${featuredProduct.name}">
    </div>
    <p class="product-name">${featuredProduct.name}</p>
    <p class="product-price">Rs. ${featuredProduct.price}</p>
    <button class="add-cart-btn"
        data-name="${featuredProduct.name}"
        data-price="${featuredProduct.price}"
        data-image="${featuredProduct.image}">
        Add to cart
    </button>
`;


/* ================= JUST FOR YOU ================= */

const justForYouContainer = document.getElementById("just-for-you");

justForYouProducts.forEach(product => {
    justForYouContainer.innerHTML += `
        <div class="product-card small">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <p class="product-name">${product.name}</p>
            <p class="product-price">Rs. ${product.price}</p>
            <button class="add-cart-btn"
                data-name="${product.name}"
                data-price="${product.price}"
                data-image="${product.image}">
                Add to cart
            </button>
        </div>
    `;
});


/* ================= NEW ARRIVALS ================= */

const newArrivalsBox = document.getElementById("new-arrivals");

newArrivals.forEach(item => {
    newArrivalsBox.innerHTML += `
        <div class="arrival-card">
            <img src="${item.image}" alt="${item.name}">
            <p class="name">${item.name}</p>
            <p class="price">Rs. ${item.price}</p>
            <button class="add-cart-btn"
                data-name="${item.name}"
                data-price="${item.price}"
                data-image="${item.image}">
                Add to cart
            </button>
        </div>
    `;
});


/* ================= MUST TRY ================= */

const mustTryBox = document.getElementById("must-try");

mustTryProducts.forEach(item => {
    mustTryBox.innerHTML += `
        <div class="must-card">
            <img src="${item.image}" alt="${item.name}">
            <p class="name">${item.name}</p>
            <p class="price">Rs. ${item.price}</p>
            <button class="add-cart-btn"
                data-name="${item.name}"
                data-price="${item.price}"
                data-image="${item.image}">
                Add to cart
            </button>
        </div>
    `;
});

/* ================= SEARCH FUNCTION ================= */

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

if (searchBtn && searchInput) {

    searchBtn.addEventListener("click", searchProducts);

    searchInput.addEventListener("keyup", function (e) {
        if (e.key === "Enter") {
            searchProducts();
        }
    });

}

function searchProducts() {

    const keyword = searchInput.value.toLowerCase().trim();

    const allCards = document.querySelectorAll(
        ".product-card, .arrival-card, .must-card"
    );

    // If empty → show all
    if (keyword === "") {
        allCards.forEach(card => card.style.display = "block");
        return;
    }

    allCards.forEach(card => {

        const nameElement = card.querySelector(".product-name, .name");
        if (!nameElement) return;

        const productName = nameElement.textContent.toLowerCase();

        if (productName.includes(keyword)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}



