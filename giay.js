var menuItems = document.querySelectorAll(".menu-item");
var products = document.querySelectorAll(".product");
var addButtons = document.querySelectorAll(".btn-add");
var cartCount = document.getElementById("cart-count");
var viewAllBtn = document.getElementById("view-all");

var count = 0;

menuItems.forEach(function (item) {
  item.addEventListener("click", function (e) {
    e.preventDefault();

    menuItems.forEach(function (m) {
      m.classList.remove("active");
    });
    item.classList.add("active");

    var type = item.getAttribute("data-type");

    products.forEach(function (product) {
      if (type === "all" || product.getAttribute("data-type") === type) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });
});

viewAllBtn.addEventListener("click", function (e) {
  e.preventDefault();
  menuItems[0].click();
});

addButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    count++;
    cartCount.textContent = count;
    var name = btn.getAttribute("data-name");
    alert("Đã thêm " + name + " vào giỏ hàng!");
  });
});
