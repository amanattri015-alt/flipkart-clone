const searchInput = document.getElementById("searchInput");
const products = document.querySelectorAll(".product");

searchInput.addEventListener("keyup", () => {
    let value = searchInput.value.toLowerCase();

    products.forEach((item) => {
        let text = item.innerText.toLowerCase();

        if (text.includes(value)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
});

let cartCount = 0;
const cartDisplay = document.querySelector(".fa-cart-shopping");

document.querySelectorAll(".add-cart").forEach(btn => {
    btn.addEventListener("click", () => {
        cartCount++;
        cartDisplay.innerText = ` ${cartCount}`;
    });
});

const images = [
    "images/item1.jpg",
    "images/item2.jpg",
    "images/item3.jpg"
];

let index = 0;
const hero = document.querySelector(".item-1");

setInterval(() => {
    index = (index + 1) % images.length;
    hero.style.backgroundImage = `url(${images[index]})`;
}, 2000);

const slider = document.querySelector(".slider");

let scrollAmount = 0;

function autoSlide() {
    scrollAmount += 1;

    slider.style.transform = `translateX(-${scrollAmount}px)`;

    if (scrollAmount >= slider.scrollWidth / 2) {
        scrollAmount = 0;
    }
}

setInterval(autoSlide, 20);