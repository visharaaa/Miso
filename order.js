// Toggle sub-options visibility based on selected payment method
function toggleSubOptions() {
    const onlinePayment = document.getElementById('online-payment').checked;
    const onDelivery = document.getElementById('on-delivery').checked;

    document.getElementById('online-payment-options').style.display = onlinePayment ? 'block' : 'none';
    document.getElementById('delivery-payment-options').style.display = onDelivery ? 'block' : 'none';
}

// Hide sub-options when page loads
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('online-payment-options').style.display = 'none';
    document.getElementById('delivery-payment-options').style.display = 'none';

    // Attach event listeners to the radio buttons
    document.querySelectorAll('input[name="payment-method"]').forEach((radio) => {
        radio.addEventListener('change', toggleSubOptions);
    });
});

// Update delivery fields based on sender details
const sameAsSenderCheckbox = document.getElementById('same-as-sender');
const shippingFields = {
    firstName: document.getElementById('shipping-first-name'),
    lastName: document.getElementById('shipping-last-name'),
    address: document.getElementById('shipping-address'),
    apartment: document.getElementById('shipping-apartment'),
    phone: document.getElementById('shipping-phone'),
};

const senderFields = {
    firstName: document.getElementById('first-name'),
    lastName: document.getElementById('last-name'),
    address: document.getElementById('address'),
    apartment: document.getElementById('apartment'),
    phone: document.getElementById('phone'),
};

function updateDeliveryFields() {
    if (sameAsSenderCheckbox.checked) {
        for (let key in shippingFields) {
            shippingFields[key].value = senderFields[key].value;
        }
    } else {
        for (let key in shippingFields) {
            shippingFields[key].value = '';
        }
    }
}

sameAsSenderCheckbox.addEventListener('change', updateDeliveryFields);

// Get all text and email input fields (including delivery section)
const inputs = document.querySelectorAll('input[type="text"], input[type="email"]');

// Validation rules
const validationRules = {
    "first-name": /^[A-Za-z\s]+$/,  
    "last-name": /^[A-Za-z\s]+$/,   
    "city": /^[A-Za-z\s]+$/,        
    "email": /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,  
    "phone": /^\d{10}$/,             
    "shipping-first-name": /^[A-Za-z\s]+$/, 
    "shipping-last-name": /^[A-Za-z\s]+$/,  
    "shipping-phone": /^\d{10}$/     
};

// Error messages
const errorMessages = {
    "first-name": "*First name should contain only letters",
    "last-name": "*Last name should contain only letters",
    "city": "*City should contain only letters",
    "email": "*Enter a valid email address",
    "phone": "*Phone number must be 10 digits",
    "shipping-first-name": "*First name should contain only letters",
    "shipping-last-name": "*Last name should contain only letters",
    "shipping-phone": "*Phone number must be 10 digits"
};

// Function to validate input
function validateInput(input) {
    const value = input.value.trim();
    const id = input.id;

    if (id === "apartment" || id === "shipping-apartment") return; // Skip optional fields

    let errorDiv = input.nextElementSibling;
    if (!errorDiv || !errorDiv.classList.contains("error-message")) {
        errorDiv = document.createElement("div");
        errorDiv.classList.add("error-message");
        input.parentNode.insertBefore(errorDiv, input.nextSibling);
    }

    if (value === "") {
        errorDiv.textContent = `*${input.placeholder} is required`;
        input.classList.add("invalid");
        errorDiv.style.display = "block";
    } else if (validationRules[id] && !validationRules[id].test(value)) {
        errorDiv.textContent = errorMessages[id];
        input.classList.add("invalid");
        errorDiv.style.display = "block";
    } else {
        input.classList.remove("invalid");
        errorDiv.style.display = "none";
    }
}

// Validate when switching between fields
inputs.forEach(input => {
    input.addEventListener('blur', () => validateInput(input));
});

// Function to check if all fields are valid
function isFormValid() {
    let isValid = true;

    document.querySelectorAll('input[type="text"], input[type="email"]').forEach(input => {
        const id = input.id;
        const value = input.value.trim();

        // Skip validation for apartment and additional instructions
        if (id === "apartment" || id === "shipping-apartment" || id === "more-instructions") {
            return;
        }

        if (value === "") {
            input.classList.add("invalid");
            isValid = false;
            let errorDiv = input.nextElementSibling;
            if (!errorDiv || !errorDiv.classList.contains("error-message")) {
                errorDiv = document.createElement("div");
                errorDiv.classList.add("error-message");
                input.parentNode.insertBefore(errorDiv, input.nextSibling);
            }
            errorDiv.textContent = `*${input.placeholder} is required`;
            errorDiv.style.display = "block";
        } else {
            input.classList.remove("invalid");
            let errorDiv = input.nextElementSibling;
            if (errorDiv && errorDiv.classList.contains("error-message")) {
                errorDiv.style.display = "none";
            }
            // Also perform the regex validation here for required fields
            if (validationRules[id] && !validationRules[id].test(value)) {
                if (errorMessages[id]) {
                    let errorDiv = input.nextElementSibling;
                    if (!errorDiv || !errorDiv.classList.contains("error-message")) {
                        errorDiv = document.createElement("div");
                        errorDiv.classList.add("error-message");
                        input.parentNode.insertBefore(errorDiv, input.nextSibling);
                    }
                    errorDiv.textContent = errorMessages[id];
                    errorDiv.style.display = "block";
                    input.classList.add("invalid");
                    isValid = false;
                }
            }
        }
    });

    // Validate phone numbers separately
    const phone = document.getElementById('phone');
    if (phone && phone.value.trim() !== "" && !/^\d{10}$/.test(phone.value.trim())) {
        phone.classList.add("invalid");
        isValid = false;
        let errorDiv = phone.nextElementSibling;
        if (!errorDiv || !errorDiv.classList.contains("error-message")) {
            errorDiv = document.createElement("div");
            errorDiv.classList.add("error-message");
            phone.parentNode.insertBefore(errorDiv, phone.nextSibling);
        }
        errorDiv.textContent = errorMessages["phone"];
        errorDiv.style.display = "block";
    } else if (phone) {
        phone.classList.remove("invalid");
        let errorDiv = phone.nextElementSibling;
        if (errorDiv && errorDiv.classList.contains("error-message")) {
            errorDiv.style.display = "none";
        }
    }

    const shippingPhone = document.getElementById('shipping-phone');
    if (shippingPhone && !document.getElementById("same-as-sender").checked && shippingPhone.value.trim() !== "" && !/^\d{10}$/.test(shippingPhone.value.trim())) {
        shippingPhone.classList.add("invalid");
        isValid = false;
        let errorDiv = shippingPhone.nextElementSibling;
        if (!errorDiv || !errorDiv.classList.contains("error-message")) {
            errorDiv = document.createElement("div");
            errorDiv.classList.add("error-message");
            shippingPhone.parentNode.insertBefore(errorDiv, shippingPhone.nextSibling);
        }
        errorDiv.textContent = errorMessages["shipping-phone"];
        errorDiv.style.display = "block";
    } else if (shippingPhone) {
        shippingPhone.classList.remove("invalid");
        let errorDiv = shippingPhone.nextElementSibling;
        if (errorDiv && errorDiv.classList.contains("error-message")) {
            errorDiv.style.display = "none";
        }
    }

    return isValid;
}

function showConfirmationMessage(event) {
    event.preventDefault(); // Prevent form from submitting 
    console.log("Submit button clicked");

    if (isFormValid()) {
        console.log("Form is valid!");

        // Hide the random success message container if it's being used
        const successMessage = document.getElementById('success-message');
        if (successMessage) {
            successMessage.style.display = 'none';
        }

        // Show the personalized order confirmation message
        const orderConfirmation = document.getElementById('order-confirmation');
        if (orderConfirmation) {
            orderConfirmation.style.display = 'block';

            // Clear the cart from sessionStorage
            sessionStorage.removeItem('cart');
            console.log("Cart cleared from sessionStorage"); 

            document.getElementById('orderForm').reset();

            // Redirect after 3 seconds 
            setTimeout(() => {
                window.location.href = "index.html"; 
            }, 3000);
        } else {
            console.error("Error: 'order-confirmation' element not found in the HTML.");
        }
    } else {
        console.log("Form is NOT valid!");
        // Show existing validation messages
        document.querySelectorAll('input[type="text"], input[type="email"]').forEach(input => {
            validateInput(input);
        });
        const orderConfirmation = document.getElementById('order-confirmation');
        if (orderConfirmation) {
            orderConfirmation.style.display = 'none';
        }
        const successMessage = document.getElementById('success-message');
        if (successMessage) {
            successMessage.style.display = 'none';
        }
    }
    console.log("End of showConfirmationMessage function");
}


// Attach submit event to the form
document.getElementById('orderForm').addEventListener('submit', showConfirmationMessage);

// DOMContentLoaded for cart details
document.addEventListener("DOMContentLoaded", function () {
    const cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    console.log(cart);

    const orderItemsContainer = document.getElementById('order-items');
    const orderShippingContainer = document.getElementById('order-shipping');
    const orderServiceChargeContainer = document.getElementById('order-service-charge');
    const orderSubtotalContainer = document.getElementById('order-subtotal');

    let totalAmount = 0;

    if (cart.length === 0) {
        orderItemsContainer.innerHTML = "<p>No items in your cart.</p>";
        orderShippingContainer.innerHTML = "";
        orderServiceChargeContainer.innerHTML = "";
        orderSubtotalContainer.innerHTML = "";
        return;
    }

    // Loop through cart items and display each in a row
    cart.forEach(item => {
        const cartItemDiv = document.createElement('div');
        cartItemDiv.classList.add('cart-item');
        cartItemDiv.innerHTML = `
            <div class="item-row">
                <div class="item-name">${item.name}</div>
                <div class="item-quantity">Qty: ${item.quantity}</div>
                <div class="item-price">LKR ${item.totalPrice}</div>
            </div>
        `;
        orderItemsContainer.appendChild(cartItemDiv);

        totalAmount += parseFloat(item.totalPrice); // Calculate total 
    });

    // Display shipping fee (fixed)
    const shippingFee = 400;
    orderShippingContainer.innerHTML = `LKR ${shippingFee}`;

    // Calculate service charge (10% of the total)
    const serviceCharge = (totalAmount * 0.10).toFixed(2);
    orderServiceChargeContainer.innerHTML = `LKR ${serviceCharge}`;

    // Calculate subtotal 
    const subtotal = totalAmount + shippingFee + parseFloat(serviceCharge);
    orderSubtotalContainer.innerHTML = `LKR ${subtotal.toFixed(2)}`;
});
