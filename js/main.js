fetch('components/header.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('header').innerHTML = data;
  });

  fetch('components/featured_products.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('featured-products').innerHTML = data;
  });