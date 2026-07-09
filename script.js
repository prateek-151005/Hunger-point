const buttons = document.querySelectorAll(".add-cart");

const cartCount = document.getElementById("cart-count");

let cart = [];
let totalItems = 0;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const foodName = button.dataset.name;
    const foodPrice = Number(button.dataset.price);

    cart.push({
      name: foodName,
      price: foodPrice,
    });

    totalItems++;

    cartCount.textContent = totalItems;

    alert(foodName + " added to cart!");
  });
});

console.log(cart);

const orderBtn = document.getElementById("order-btn");

orderBtn.addEventListener("click", function () {
  document.getElementById("menu").scrollIntoView({
    behavior: "smooth",
  });
});
