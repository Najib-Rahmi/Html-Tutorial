document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("search");
  const tagCards = document.querySelectorAll(".tag-card");

  searchInput.addEventListener("input", function () {
    const query = searchInput.value.toLowerCase();
    tagCards.forEach((card) => {
      const lis = card.querySelectorAll("li");
      let hasMatch = false;
      lis.forEach((li) => {
        if (li.textContent.toLowerCase().includes(query)) {
          hasMatch = true;
        }
      });
      if (hasMatch) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
