document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("search");
  const tagCards = document.querySelectorAll(".tag-card");

  searchInput.addEventListener("input", function () {
    const query = searchInput.value.toLowerCase();
    tagCards.forEach((card) => {
      const tagName = card.querySelector("h3").textContent.toLowerCase();
      const description = card.querySelector("p").textContent.toLowerCase();
      if (tagName.includes(query) || description.includes(query)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
