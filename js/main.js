
fetch('components/header.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('header').innerHTML = data;
  });

fetch('components/heroBanner.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('hero').innerHTML = data;
    console.log('Hero banner loaded successfully.', data);
  });

fetch('components/footer.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('footer-container').innerHTML = data;
    });

fetch('components/featured_products.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('featured-products').innerHTML = data;
    });

fetch('components/benefits.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('benefits').innerHTML = data;
    });

fetch('components/reviews.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('reviews').innerHTML = data;
    }); 
    
