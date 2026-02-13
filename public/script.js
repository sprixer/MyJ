let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    document.getElementById("cart-count").innerText = cart.length;
}

function addToCart(name, price) {
    cart.push({ name, price });
    saveCart();
    updateCartCount();
    alert("Producto agregado ✅");
}

function showCart() {
    const modal = document.getElementById("cart-modal");
    const itemsDiv = document.getElementById("cart-items");
    const totalSpan = document.getElementById("cart-total");

    itemsDiv.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        itemsDiv.innerHTML += `
            <div class="cart-item">
                ${item.name} - $${item.price.toLocaleString()}
                <button onclick="removeItem(${index})">❌</button>
            </div>
        `;
    });

    totalSpan.innerText = total.toLocaleString();
    modal.style.display = "flex";
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    showCart();
    updateCartCount();
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function orderCart() {
    if (cart.length === 0) {
        alert("Carrito vacío");
        return;
    }

    let total = 0;
    let message = "Hola quiero ordenar:\n";

    cart.forEach(item => {
        total += item.price;
        message += `• ${item.name} - $${item.price.toLocaleString()}\n`;
    });

    message += `Total: $${total.toLocaleString()} COP`;

    // 🔥 Guardar en base de datos
    fetch("/guardar-pedido", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            cliente: "Pedido WhatsApp",
            productos: cart,
            total: total
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Pedido guardado en BD");

        // 📲 Abrir WhatsApp después de guardar
        const phone = "573506160635";
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);

        cart = [];
        updateCart();
    })
    .catch(error => {
        console.error("Error:", error);
        alert("Error guardando pedido ❌");
    });
}


function orderSingle(name, price){
    const message = `Hola quiero pedir ${name} por $${price.toLocaleString()} COP`;
    const phone = "573506160635";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
}

updateCartCount();

function payWithNequi() {
    if(cart.length === 0){
        alert("Carrito vacío");
        return;
    }

    let total = 0;
    cart.forEach(item => total += item.price);

    const nequiNumber = "3022601879"; // TU NUMERO NEQUI

    const message = `Hola ya realicé el pago por Nequi por valor de $${total.toLocaleString()} COP. Adjuntó comprobante.`;

    const confirmPayment = `
        Vas a pagar $${total.toLocaleString()} COP

        Número Nequi:
        ${nequiNumber}
        Nombre
        Barrio y Direccion
        Efectivo o transferencia

        Si el Pago es por tranferencia envía el comprobante por WhatsApp.

    `;

    alert(confirmPayment);

    window.open(`https://wa.me/573506160635?text=${encodeURIComponent(message)}`);
}
document.addEventListener("DOMContentLoaded", function() {

    const products = [
        {
            name:"Hamburguesa Clásica",
            price:10000,
            img:"img/clasica.jpg"
        },
        {
            name:"Perro caliente",
            price:5000,
            img:"img/perro.jpg"
        },
        {
            name:"Salchipapa",
            price:10500,
            img:"img/salchipapa.jpg"
        },
        {
            name:"Combo hamburguesa + papas",
            price:20000,
            img:"img/combo.jpg"
        },
        {
            name:"Arepa Rellena",
            price:10000,
            img:"img/arepas.jpg"
        },
        {
            name:"Hamburguesa premium",
            price:20000,
            img:"img/hamburguesa.jpg"

        },   
           
    
       
    

        

    ];

    const container = document.querySelector(".products");

    products.forEach(p => {
        container.innerHTML += `
            <div class="product">
                <img src="${p.img}">
                <h3>${p.name}</h3>
                <p>$${p.price.toLocaleString()} COP</p>
                <button onclick="addToCart('${p.name}', ${p.price})">Agregar</button>
                <button class="whatsapp-btn" onclick="orderSingle('${p.name}', ${p.price})">WhatsApp</button>
            </div>
        `;
    });

});
