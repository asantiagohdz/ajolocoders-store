fetch("/components/header.html")
    .then((response) => response.text())
    .then((data) => {
        document.getElementById("header").innerHTML = data;
    });

fetch("/components/heroBanner.html")
    .then((response) => response.text())
    .then((data) => {
        document.getElementById("hero").innerHTML = data;
    });

fetch("/components/footer.html")
    .then((response) => response.text())
    .then((data) => {
        document.getElementById("footer-container").innerHTML = data;
    });

fetch("/components/featured_products.html")
    .then((response) => response.text())
    .then((data) => {
        document.getElementById("featured-products").innerHTML = data;
    });

fetch("/components/benefits.html")
    .then((response) => response.text())
    .then((data) => {
        document.getElementById("benefits").innerHTML = data;
    });

fetch("/components/reviews.html")
    .then((response) => response.text())
    .then((data) => {
        document.getElementById("reviews").innerHTML = data;
    });

// 03. CATEGORIES
fetch("components/categories.html")
    .then((response) => {
        if (!response.ok) {
            throw new Error("Error al cargar categorías");
        }
        return response.text();
    })
    .then((data) => {
        document.getElementById("categories").innerHTML = data;
    })
    .catch((error) => console.error(error));

fetch("components/login.html")
    .then((response) => response.text())
    .then((data) => {
        document.getElementById("forms").innerHTML = data;
    });
