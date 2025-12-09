const staticReviews = [
  {
    name: "Anshika Bisht",
    starCount: 5,
    date: "2 months ago",
    text:
      "Absolutely thrilled with the exceptional service provided by True Advertising Pvt Ltd! Their team was professional, responsive, and delivered outstanding results. From strategy to execution, they exceeded my expectations. Highly recommend."
  },
  {
    name: "Rishav Kumar",
    starCount: 5,
    date: "2 months ago",
    text:
      "True Advertising helped me achieve 6.5x revenue on my ad expenditure and optimized my SEO game in the e-commerce space."
  },
  {
    name: "Sweta Singh",
    starCount: 5,
    date: "2 months ago",
    text:
      "They really helped me grow my business with strategic planning and implementing profitable funnels for my skin clinic."
  },
  {
    name: "Paridhi Chauhan",
    starCount: 5,
    date: "2 months ago",
    text:
      "They created the best website for my business and significantly improved the website traffic."
  },
  {
    name: "Goni Sharma",
    starCount: 5,
    date: "2 months ago",
    text:
      "Top marketing agency in Delhi. They helped me digitalise my business online."
  },
  {
    name: "Abhinav Anand",
    starCount: 5,
    date: "1 month ago",
    text:
      "Highly recommended for any digital marketing needs."
  },
  {
    name: "Golu",
    starCount: 5,
    date: "1 month ago",
    text:
      "Amazing experience. Great support and services."
  }
];

// API → fallback to static
async function loadReviews() {
  try {
    const res = await fetch("YOUR_GOOGLE_PLACES_API_URL");
    if (!res.ok) throw new Error();

    const data = await res.json();
    return data.result.reviews.map(r => ({
      name: r.author_name,
      text: r.text,
      starCount: r.rating
    }));
  } catch {
    return staticReviews;
  }
}

function stars(count) {
  return "★".repeat(count) + "☆".repeat(5 - count);
}

function cardHTML({name, text, starCount}) {
  return `
    <div class="review-card" data-review>
      <div class="review-header">
        <div class="pfp">${name[0]}</div>
        <div>
          <strong>${name}</strong>
          <div class="stars">${stars(starCount)}</div>
        </div>
      </div>

      <p>${text.substring(0,140)}...</p>
      <span class="read-more" data-full="${text}">Read More</span>
    </div>`;
}

async function start() {
  const reviews = await loadReviews();
  const track = document.querySelector("[data-track]");

  reviews.forEach(r => track.insertAdjacentHTML("beforeend", cardHTML(r)));

  let index = 0;
  const cardWidth = document.querySelector(".review-card").offsetWidth + 20;

  document.querySelector("[data-btn='next']").onclick = () => slide(1);
  document.querySelector("[data-btn='prev']").onclick = () => slide(-1);

  function slide(dir) {
    index += dir;
    if (index >= reviews.length) index = 0;
    if (index < 0) index = reviews.length - 1;
    track.scrollTo({ left: index * cardWidth, behavior: "smooth" });
  }

  // Swipe on mobile
  let startX = 0;
  track.addEventListener("touchstart", e => startX = e.touches[0].clientX);
  track.addEventListener("touchend", e => {
    let end = e.changedTouches[0].clientX;
    if (startX - end > 50) slide(1);
    else if (end - startX > 50) slide(-1);
  });

  // Popup
  const popup = document.getElementById("review-popup");
  document.addEventListener("click", e => {
    if (e.target.classList.contains("read-more")) {
      popup.querySelector("[data-popup-name]").innerHTML =
        e.target.closest("[data-review]").querySelector("strong").innerHTML;

      popup.querySelector("[data-popup-stars]").innerHTML =
        e.target.closest("[data-review]").querySelector(".stars").innerHTML;

      popup.querySelector("[data-popup-text]").innerHTML =
        e.target.dataset.full;

      popup.classList.remove("hide");
    }
  });

  document.querySelector(".close-popup").onclick = () =>
    popup.classList.add("hide");

  popup.onclick = e => {
    if (e.target === popup) popup.classList.add("hide");
  };
}

start();