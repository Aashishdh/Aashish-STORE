function renderProducts(products, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = ""; 

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <p class="product-name">${product.name}</p>
            <p class="product-price">Rs. ${product.price}</p>
            <button class="add-cart-btn"
                data-name="${product.name}"
                data-price="${product.price}"
                data-image="${product.image}">
                Add to cart
            </button>
        `;

        container.appendChild(card);
    });
}
