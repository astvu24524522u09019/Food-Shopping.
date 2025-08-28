    const btnCart = document.querySelector('#card-icon');
        const Cart = document.querySelector('.cart');
        const btnClose = document.querySelector('#cart-close');
        const cartContent = document.querySelector('.cart-content');
        const cartCount = document.querySelector('.cart-count');
        const totalPriceElement = document.querySelector('.total-price');
        const btnBuy = document.querySelector('.btn-buy');

        // Open Cart
        btnCart.addEventListener('click', () => {
            Cart.classList.add('cart-active');
        });

        // Close Cart
        btnClose.addEventListener('click', () => {
            Cart.classList.remove('cart-active');
        });

        document.addEventListener('DOMContentLoaded', loadFood);

        function loadFood() {
            let addCartButtons = document.querySelectorAll('.add-cart');
            addCartButtons.forEach((btn) => {
                btn.addEventListener('click', addCartItem);
            });

            loadContent();
        }

        function loadContent() {
            // Remove food items from cart
            let btnRemove = document.querySelectorAll('.cart-remove');
            btnRemove.forEach((btn) => {
                btn.addEventListener('click', removeItem);
            });

            // Change quantity
            let qtyElements = document.querySelectorAll('.cart-quantity');
            qtyElements.forEach((input) => {
                input.addEventListener('change', changeQty);
            });

            // Buy button
            btnBuy.addEventListener('click', buyOrder);

            updateTotal();
        }

        // Add item to cart
        function addCartItem() {
            let food = this.parentElement;
            let title = food.querySelector('.food-title').innerText;
            let price = food.querySelector('.food-price').innerText;
            let imgSrc = food.querySelector('.food-img').src;

            let cartItems = cartContent.querySelectorAll('.cart-food-title');
            for (let i = 0; i < cartItems.length; i++) {
                if (cartItems[i].innerText === title) {
                    let qtyElement = cartItems[i].parentElement.parentElement.querySelector('.cart-quantity');
                    qtyElement.value = parseInt(qtyElement.value) + 1;
                    updateTotal();
                    return;
                }
            }

            let cartBox = document.createElement('div');
            cartBox.classList.add('cart-box');
            cartBox.innerHTML = `
        <img src="${imgSrc}" class="cart-img">
        <div class="detail-box">
          <div class="cart-food-title">${title}</div>
          <div class="price-box">
            <div class="cart-price">${price}</div>
            <div class="cart-amt">${price}</div>
          </div>
          <input type="number" value="1" class="cart-quantity">
        </div>
        <ion-icon name="trash" class="cart-remove"></ion-icon>
      `;

            cartContent.appendChild(cartBox);
            loadContent();
        }

        // Remove item
        function removeItem() {
            if (confirm('Are you sure to remove this item?')) {
                this.parentElement.remove();
                updateTotal();
            }
        }

        // Change quantity
        function changeQty() {
            if (isNaN(this.value) || this.value < 1) {
                this.value = 1;
            }
            updateTotal();
        }

        // Update Total & Count
        function updateTotal() {
            let cartBoxes = document.querySelectorAll('.cart-box');
            let total = 0;
            cartBoxes.forEach((cartBox) => {
                let priceElement = cartBox.querySelector('.cart-price');
                let qtyElement = cartBox.querySelector('.cart-quantity');
                let price = parseFloat(priceElement.innerText.replace(/Rs\.?/i, ""));
                let qty = parseInt(qtyElement.value);
                let amt = price * qty;

                cartBox.querySelector('.cart-amt').innerText = "Rs." + amt;
                total += amt;
            });

            totalPriceElement.innerText = "Rs." + total;
            cartCount.innerText = cartBoxes.length;
        }

        // Place Order
        function buyOrder() {
            if (cartContent.children.length === 0) {
                alert("Your cart is empty!");
                return;
            }
            alert("Thank you for your order! Your food is on the way 🚀");
            cartContent.innerHTML = "";
            updateTotal();
        }
    