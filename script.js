let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* MAHSULOTLARNI CHIQARISH */
function renderProducts() {
  const box = document.getElementById("products");
  if (!box) return;

  box.innerHTML = "";
  products.forEach((p, index) => {
    box.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>Narxi: ${p.price} so‘m</p>
        <button onclick="addToCart(${index})">🛒 Savatchaga</button>
      </div>
    `;
  });
}

/* ADMIN: RASM BILAN QO‘SHISH */
function addProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const imageInput = document.getElementById("image");

  if (!name || !price || imageInput.files.length === 0) {
    alert("Hamma maydonlarni to‘ldir!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {
    products.push({
      name: name,
      price: price,
      image: reader.result
    });

    localStorage.setItem("products", JSON.stringify(products));
    alert("Mahsulot qo‘shildi ✅");

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    imageInput.value = "";
  };

  reader.readAsDataURL(imageInput.files[0]);
}

/* SAVATCHA */
function addToCart(index) {
  cart.push(products[index]);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const cartBox = document.getElementById("cart");
  const totalBox = document.getElementById("total");
  if (!cartBox) return;

  cartBox.innerHTML = "";
  let total = 0;
  let message = "🧾 Buyurtma:%0A";

  cart.forEach((item, i) => {
    total += Number(item.price);
    message += `${i+1}) ${item.name} - ${item.price} so‘m%0A`;

    cartBox.innerHTML += `
      <p>
        ${item.name} — ${item.price} so‘m
        <button onclick="removeFromCart(${i})">❌</button>
      </p>
    `;
  });

  message += `Jami: ${total} so‘m`;

  totalBox.innerHTML = `
    <b>Jami: ${total} so‘m</b><br><br>

    <a href="tel:+998998411011">📞 Qo‘ng‘iroq qilish</a><br><br>

    <a href="https://wa.me/998998411011?text=${message}" target="_blank">
      📲 WhatsApp orqali buyurtma
    </a>
  `;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderProducts();
renderCart();
