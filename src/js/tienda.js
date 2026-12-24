fetch("/components/products_tienda.html")
    .then((response) => response.text())
    .then((data) => {
        document.getElementById("products_tienda").innerHTML = data;
    });

fetch("/components/filters.html")
    .then((response) => response.text())
    .then((data) => {
        document.getElementById("filters").innerHTML = data;
    });
