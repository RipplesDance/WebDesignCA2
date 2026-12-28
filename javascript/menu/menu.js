const filterBtns = document.querySelectorAll(".filter-btn");
const menuSections = document.querySelectorAll(".menu-section");
const productGrids = document.querySelectorAll(".product-grid");
const dairyCheckbox = document.querySelector("#exclude-milk");
const oatsCheckbox = document.querySelector("#exclude-oats");
const sortSelect = document.querySelector("#sort-menu");
const menuCount = document.querySelector("#menu-count");

let selectedCategory = "all";

function filterMenu() {
  const hideMilk = dairyCheckbox.checked;
  const hideOats = oatsCheckbox.checked;
  let totalCount = 0;

  menuSections.forEach(function (section) {
    const cards = section.querySelectorAll(".product-card");
    let sectionCount = 0;

    cards.forEach(function (card) {
      const matchCategory =
        selectedCategory === "all" || card.dataset.category === selectedCategory;

      let matchMilk = true;
      if (hideMilk && card.dataset.allergens.includes("milk")) {
        matchMilk = false;
      }

      let matchOats = true;
      if (hideOats && card.dataset.allergens.includes("oats")) {
        matchOats = false;
      }

      if (matchCategory && matchMilk && matchOats) {
        card.classList.remove("is-hidden");
        sectionCount++;
        totalCount++;
      } else {
        card.classList.add("is-hidden");
      }
    });

    if (sectionCount === 0) {
      section.classList.add("is-hidden");
    } else {
      section.classList.remove("is-hidden");
    }
  });

  menuCount.textContent = totalCount + " items";
}

function sortMenu() {
  const sortValue = sortSelect.value;

  productGrids.forEach(function (grid) {
    const cards = Array.from(grid.querySelectorAll(".product-card"));

    cards.sort(function (a, b) {
      if (sortValue === "price-low") {
        return Number(a.dataset.price) - Number(b.dataset.price);
      }
      if (sortValue === "price-high") {
        return Number(b.dataset.price) - Number(a.dataset.price);
      }
      if (sortValue === "name-az") {
        if (a.dataset.name < b.dataset.name) {
          return -1;
        }
        if (a.dataset.name > b.dataset.name) {
          return 1;
        }
        return 0;
      }
      return Number(a.dataset.order) - Number(b.dataset.order);
    });

    cards.forEach(function (card) {
      grid.appendChild(card);
    });
  });
}

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterBtns.forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");

    selectedCategory = btn.dataset.filter;
    filterMenu();
  });
});

dairyCheckbox.addEventListener("change", filterMenu);
oatsCheckbox.addEventListener("change", filterMenu);
sortSelect.addEventListener("change", sortMenu);
