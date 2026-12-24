const reviewsList = document.getElementById("reviewsList");
const reviewDialog = document.getElementById("reviewDialog");
const reviewForm = document.getElementById("reviewForm");

const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);

function updateReviewsSummary() {
    const cards = reviewsList.querySelectorAll(".review-card");
    let sum = 0;
    cards.forEach((card) => (sum += Number(card.dataset.rating)));
    const average = cards.length ? sum / cards.length : 0;

    const avgEl = document.getElementById("reviewsAverage");
    const avgStarsEl = document.getElementById("reviewsAverageStars");
    if (avgEl) avgEl.textContent = average.toFixed(1);
    if (avgStarsEl) avgStarsEl.textContent = stars(Math.round(average));
}

reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("reviewName").value.trim();
    const rating = Number(document.getElementById("reviewRating").value);
    const comment = document.getElementById("reviewComment").value.trim();
    const photoFile = document.getElementById("fPhoto").files[0];

    const card = document
        .getElementById("reviewCardTemplate")
        .content.firstElementChild.cloneNode(true);
    card.dataset.rating = rating;
    card.querySelector(".review-name").textContent = name;
    card.querySelector(".reviews-stars").textContent = stars(rating);
    card.querySelector(".review-comment").textContent = comment;

    const photo = card.querySelector(".photo");
    photo.alt = "Foto de " + name;
    if (photoFile) {
        photo.src = URL.createObjectURL(photoFile);
    }

    reviewsList.prepend(card);
    reviewForm.reset();
    document.getElementById("closeReviewForm").click();
    updateReviewsSummary();
});

updateReviewsSummary();
