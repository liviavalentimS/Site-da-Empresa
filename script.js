// PRODUTOS
// area: "f" = feminino, "m" = masculino. Use ["f", "m"] para peças unissex.
// img: caminho da foto. Sem foto, aparece o quadro "EM BREVE".
const products = [
    { id: 1, name: "Calça VITA", desc: "Peça demonstrativa · feminino", price: 139.90, area: ["f"], img: "img/calca-feminina.png" },
    { id: 2, name: "Vestido VITA", desc: "Peça demonstrativa · feminino", price: 159.90, area: ["f"], img: "img/vestido.png" },
    { id: 3, name: "Blusa VITA", desc: "Peça demonstrativa · feminino", price: 89.90, area: ["f"], img: "img/camisa-feminina.png" },
    { id: 4, name: "Bolsa VITA", desc: "Peça demonstrativa · acessório feminino", price: 129.90, area: ["f"], img: "img/bolsa-feminina.png" },
    { id: 5, name: "Brincos VITA", desc: "Peça demonstrativa · acessório feminino", price: 49.90, area: ["f"], img: "img/brincos.png" },
    { id: 6, name: "Faixa de cabelo VITA", desc: "Peça demonstrativa · acessório feminino", price: 39.90, area: ["f"], img: "img/tiaradecabelo.png" },
    { id: 7, name: "Calça VITA", desc: "Peça demonstrativa · masculino", price: 139.90, area: ["m"], img: "img/calca-masculina.png" },
    { id: 8, name: "Camiseta VITA", desc: "Peça demonstrativa · masculino", price: 99.90, area: ["m"], img: "img/camisetamasc.png" },
    { id: 9, name: "Bermuda VITA", desc: "Peça demonstrativa · masculino", price: 119.90, area: ["m"], img: "img/shorts-masc.png" },
    { id: 10, name: "Boné VITA", desc: "Peça demonstrativa · acessório masculino", price: 59.90, area: ["m"], img: "img/bone-masc.png" }
];

let cart = [];

function money(value) {
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// VITRINES
function renderProducts(listId, areaKey) {
    const list = document.getElementById(listId);
    if (!list) return;

    list.innerHTML = products
        .filter(p => p.area.includes(areaKey))
        .map(p => `
            <article class="product-card">
                ${p.img
                    ? `<div class="product-image has-photo"><img src="${p.img}" alt="${p.name} — ${p.desc}" loading="lazy"></div>`
                    : `<div class="product-image">
                        <span class="spark">✦</span>
                        <strong>EM BREVE</strong>
                        <small>foto do produto</small>
                    </div>`}
                <h3 class="product-name">${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                <p class="product-price">${money(p.price)}</p>
                <button onclick="addToCart(${p.id})">Adicionar à sacola</button>
            </article>
        `)
        .join("");
}

// SACOLA
function addToCart(id) {
    const item = cart.find(i => i.id === id);

    if (item) {
        item.qty += 1;
    } else {
        cart.push({ id, qty: 1 });
    }

    renderCart();
    openCart();
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    renderCart();
}

function renderCart() {
    const itemsBox = document.getElementById("cart-items");
    const totalBox = document.getElementById("cart-total");
    const countBox = document.getElementById("cart-count");

    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    const total = cart.reduce((sum, i) => {
        const p = products.find(prod => prod.id === i.id);
        return sum + p.price * i.qty;
    }, 0);

    countBox.textContent = count;
    totalBox.textContent = money(total);

    if (cart.length === 0) {
        itemsBox.innerHTML = "<p>Sua sacola está vazia.</p>";
        return;
    }

    itemsBox.innerHTML = cart.map(i => {
        const p = products.find(prod => prod.id === i.id);
        return `
            <div class="cart-item">
                <div>
                    <strong>${p.name}</strong>
                    <p>${p.desc}</p>
                    <p>${money(p.price)}</p>
                </div>
                <div class="qty">
                    <button onclick="changeQty(${i.id}, -1)" aria-label="Diminuir">−</button>
                    <span>${i.qty}</span>
                    <button onclick="changeQty(${i.id}, 1)" aria-label="Aumentar">+</button>
                </div>
            </div>
        `;
    }).join("");
}

function openCart() {
    document.getElementById("cart-panel").classList.add("open");
    document.getElementById("overlay").classList.add("open");
}

function closeCart() {
    document.getElementById("cart-panel").classList.remove("open");
    document.getElementById("overlay").classList.remove("open");
}

function checkout() {
    if (cart.length === 0) {
        alert("Sua sacola está vazia.");
        return;
    }
    alert("Esta é uma prévia demonstrativa. O pagamento ainda será configurado antes do lançamento.");
}

// INÍCIO
document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeCart();
});

renderProducts("list-feminino", "f");
renderProducts("list-masculino", "m");
renderCart();
document.getElementById("year").textContent = new Date().getFullYear();
