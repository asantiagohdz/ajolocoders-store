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