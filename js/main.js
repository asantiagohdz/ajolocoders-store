fetch('components/header.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('header').innerHTML = data;
  });

 fetch('components/reviews.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('reviews').innerHTML = data;
  }); 
  