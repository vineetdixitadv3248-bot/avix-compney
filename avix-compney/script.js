
const WHATSAPP_NUMBER = "917014881875";

// All 16 products have WhatsApp ordering enabled
const products = [
    { name: "Paper Katana - Small", price: 80 },
    { name: "Paper Katana - Medium", price: 100 },
    { name: "Paper Katana - Large", price: 130 },

    { name: "Paper Ninja Star - Small", price: 20 },
    { name: "Paper Ninja Star - Medium", price: 30 },
    { name: "Paper Ninja Star - Large", price: 40 },

    { name: "Paper Kunai", price: 80 },
    { name: "Anime Room Decor", price: null },
    { name: "Wooden Display Stand", price: 180 },
    { name: "Decorative Paper Craft / Anime Sketch", price: 100 },
    { name: "Tengen Uzui Sword - Decorative Prop", price: 200 },
    { name: "Pokemon Cards", price: 30, unit: "per card" },
    { name: "Naruto Cards", price: 30, unit: "per card" },
    { name: "Double Kunai - Decorative Prop", price: 100 },
    { name: "Small Knife - Decorative Prop", price: 50 },
    { name: "Wooden Butterfly Knife - Decorative Prop", price: 200 }
];

const productsList = document.getElementById("products-list");

if (productsList) {
    productsList.innerHTML = "";

    products.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "product-card";

        const priceText = product.price === null
            ? "Contact for price"
            : "₹" + product.price + (product.unit ? " " + product.unit : "");

        const message = encodeURIComponent(
            "Hello AVIX CREATIVE STUDIO! I want to order: " +
            product.name +
            ". Price: " + priceText
        );

        const whatsappLink =
            "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message;

        card.innerHTML = `
            <h3>${product.name}</h3>

            <div class="product-prices">
                <p>
                    <span>Price</span>
                    <strong>${priceText}</strong>
                </p>
            </div>

            <a
                class="whatsapp-button"
                href="${whatsappLink}"
                target="_blank"
                rel="noopener noreferrer"
            >
                ORDER NOW ON WHATSAPP
            </a>
        `;

        productsList.appendChild(card);
    });
}



