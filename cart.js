let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItemsContainer = document.querySelector(".cart-items");
const cartTotalElement = document.querySelector(".cart-total");

function renderCart() {
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
        cartTotalElement.textContent = "Total: $0";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p>$${item.price}</p>
                    <input type="number" min="1" value="${item.quantity}" data-index="${index}" class="quantity-input">
                    <button class="remove-btn" data-index="${index}">Remove</button>
                </div>
            </div>
        `;
    });

    cartTotalElement.textContent = `Total: $${total}`;
    attachEventListeners();
}

function attachEventListeners() {
    document.querySelectorAll(".quantity-input").forEach(input => {
        input.addEventListener("change", (e) => {
            let index = e.target.getAttribute("data-index");
            cart[index].quantity = parseInt(e.target.value);
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();
        });
    });

    document.querySelectorAll(".remove-btn").forEach(button => {
        button.addEventListener("click", (e) => {
            let index = e.target.getAttribute("data-index");
            cart.splice(index, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();
        });
    });
}

renderCart();
