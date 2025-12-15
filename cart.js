let cart = []; // Global scope cart variable

document.addEventListener("DOMContentLoaded", function () {
    // Menu and Cart Initialization
    const menu = document.querySelector(".dropdown-menu");
    const toggleBtn = document.querySelector(".toggle-btn"); 
    const closeBtn = document.querySelector(".close-btn");
    const cartBtn = document.getElementById('cart-btn');
    const cartPopup = document.getElementById('cart-popup');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    // ✅ Load cart from sessionStorage (not from localStorage)
    const storedCart = JSON.parse(sessionStorage.getItem('cart'));
    if (storedCart) {
        cart = storedCart;
        updateCart(); // <- show the cart items immediately
    }

    // Menu Toggle
    toggleBtn.addEventListener("click", function () {
        menu.classList.toggle("open");
    });

    closeBtn.addEventListener("click", function () {
        menu.classList.remove("open");
    });

    document.addEventListener("click", function (event) {
        if (!menu.contains(event.target) && !toggleBtn.contains(event.target)) {
            menu.classList.remove("open");
        }
    });

    cartBtn.addEventListener('click', () => {
        cartPopup.classList.toggle('hidden');
    });

    closeCartBtn.addEventListener('click', () => {
        cartPopup.classList.add('hidden');
    });

    fetch('menu.xml')
        .then(response => response.text())
        .then(data => {
            let parser = new DOMParser();
            let xmlDoc = parser.parseFromString(data, "application/xml");
            let menuDiv = document.getElementById("menu");
            let categories = xmlDoc.getElementsByTagName("category");

            for (let i = 0; i < categories.length; i++) {
                let categoryName = categories[i].getAttribute("name");
                let items = categories[i].getElementsByTagName("item");
                let categoryDiv = document.createElement("div");
                categoryDiv.classList.add("category");
                categoryDiv.id = categoryName.toLowerCase().replace(/\s+/g, '');

                let categoryTitle = document.createElement("h2");
                categoryTitle.textContent = categoryName;
                categoryDiv.appendChild(categoryTitle);

                let itemsContainer = document.createElement("div");
                itemsContainer.classList.add("category-items");

                for (let j = 0; j < items.length; j++) {
                    let name = items[j].getElementsByTagName("name")[0].textContent;
                    let price = items[j].getElementsByTagName("price")[0].textContent;
                    let description = items[j].getElementsByTagName("description")[0].textContent;
                    let image = items[j].getElementsByTagName("image")[0].textContent;

                    let itemDiv = document.createElement("div");
                    itemDiv.classList.add("menu-card");

                    itemDiv.innerHTML = `
                    <img src="${image}" alt="${name}" class="menu-image">
                    <div class="heading-with-lines">
                        <h3>${name}</h3>
                    </div>
                    <p>${description}</p>
                    <button class="price-button">Price: LKR ${price}</button>
                    <div class="quantity-selector">
                        <button class="minus">-</button>
                        <span class="quantity">1</span>
                        <button class="plus">+</button>
                    </div>
                    <button class="add-to-cart">Add to Cart</button>
                `;
                    itemsContainer.appendChild(itemDiv);
                }

                categoryDiv.appendChild(itemsContainer);
                menuDiv.appendChild(categoryDiv);
            }

            attachQuantityEventListeners();
            attachAddToCartListeners();
        })
        .catch(error => console.error("Error loading XML file:", error));

    function attachAddToCartListeners() {
        const addToCartButtons = document.querySelectorAll('.add-to-cart');

        addToCartButtons.forEach(button => {
            button.addEventListener('click', function () {
                const menuCard = button.closest('.menu-card');
                const itemName = menuCard.querySelector('h3').textContent;
                const itemPrice = parseFloat(menuCard.querySelector('.price-button').textContent.replace('Price: LKR ', '').replace(',', ''));
                const itemQuantity = parseInt(menuCard.querySelector('.quantity').textContent, 10);

                const existingItem = cart.find(item => item.name === itemName);
                if (existingItem) {
                    existingItem.quantity += itemQuantity;
                    existingItem.totalPrice = (existingItem.quantity * existingItem.unitPrice).toFixed(2);
                } else {
                    const newItem = {
                        name: itemName,
                        unitPrice: itemPrice / itemQuantity,
                        quantity: itemQuantity,
                        totalPrice: itemPrice.toFixed(2)
                    };
                    cart.push(newItem);
                }

                saveCart(); // Save to sessionStorage
                updateCart();
                cartPopup.classList.remove('hidden'); 
            });
        });
    }

    // Save to sessionStorage
    function saveCart() {
        sessionStorage.setItem("cart", JSON.stringify(cart));
    }

    function updateCart() {
        cartItemsContainer.innerHTML = '';
        let totalAmount = 0;
    
        cart.forEach(item => {
            totalAmount += parseFloat(item.totalPrice);
    
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
    
            cartItem.innerHTML = `
            <div class="cart-item-content">
                <div class="item-name">${item.name}</div>
                <div class="item-quantity">
                    <button class="minus">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="plus">+</button>
                </div>
                <button class="remove-item"><i class="fas fa-trash"></i></button>
                <div class="item-price">LKR ${item.totalPrice}</div>
            </div>
            `;

            cartItemsContainer.appendChild(cartItem);
    
            cartItem.querySelector('.minus').addEventListener('click', () => updateQuantity(item.name, -1));
            cartItem.querySelector('.plus').addEventListener('click', () => updateQuantity(item.name, 1));
            cartItem.querySelector('.remove-item').addEventListener('click', () => removeItem(item.name));
        });
    
        cartTotal.textContent = totalAmount.toFixed(2);
    }

    function updateQuantity(name, delta) {
        const item = cart.find(i => i.name === name);
        if (!item) return;
        item.quantity = Math.max(1, item.quantity + delta);
        item.totalPrice = (item.unitPrice * item.quantity).toFixed(2);
        saveCart();
        updateCart();
    }

    function removeItem(name) {
        cart = cart.filter(i => i.name !== name);
        saveCart();
        updateCart();
    }

    function attachQuantityEventListeners() {
        const menuCards = document.querySelectorAll('.menu-card');

        menuCards.forEach(card => {
            const priceButton = card.querySelector('.price-button'); 
            const quantityDisplay = card.querySelector('.quantity');
            const minusButton = card.querySelector('.minus');
            const plusButton = card.querySelector('.plus');

            let basePrice = parseFloat(priceButton.textContent.replace('Price: LKR ', '').replace(',', ''));
            if (isNaN(basePrice)) {
                console.error('Invalid price value for item:', card);
                return;
            }

            const maxQty = 10;
            const minQty = 1;

            function updatePriceAndQuantity(newQty) {
                newQty = Math.max(minQty, Math.min(maxQty, newQty));
                quantityDisplay.textContent = newQty;
                const newPrice = (basePrice * newQty).toFixed(2);
                priceButton.textContent = `Price: LKR ${newPrice}`;
            }

            updatePriceAndQuantity(1);

            minusButton.addEventListener('click', () => {
                let quantity = parseInt(quantityDisplay.textContent, 10);
                updatePriceAndQuantity(quantity - 1);
            });

            plusButton.addEventListener('click', () => {
                let quantity = parseInt(quantityDisplay.textContent, 10);
                updatePriceAndQuantity(quantity + 1);
            });
        });
    }

    
    const checkoutButton = document.querySelector('.checkout-btn');

    checkoutButton.addEventListener('click', function() {
        // Get the cart items from sessionStorage (not localStorage)
        const cartItems = JSON.parse(sessionStorage.getItem('cart')) || [];
    
        if (cartItems.length > 0) {
            // If there are items in the cart, redirect to fill order form 
            window.location.href = 'testform.html';
        } else {
            // If the cart is empty, alert the user
            alert('Your cart is empty. Please add items before checking out.');
        }
    });
    



})




