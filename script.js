const menuData = {
  coffee: [
    ["Flat White", "Двойной эспрессо, бархатное молоко", "290 ₽"],
    ["Velluto Latte", "Фирменный латте с ванилью и ноткой кардамона", "340 ₽"],
    ["Batch Brew", "Фильтр дня, зерно от локальных обжарщиков", "260 ₽"],
    ["Espresso Tonic", "Эспрессо, тоник и свежий цитрус", "360 ₽"]
  ],
  bakery: [
    ["Butter Croissant", "Слоёный круассан на французском сливочном масле", "240 ₽"],
    ["Pistachio Roll", "Нежная начинка из фисташки и ванильная глазурь", "320 ₽"],
    ["Almond Pain", "Миндальный крем, хрустящие лепестки", "290 ₽"],
    ["Basque Cheesecake", "Сливочный чизкейк с карамельной корочкой", "350 ₽"]
  ],
  seasonal: [
    ["Orange Blossom", "Латте с апельсиновым цветом и мёдом", "370 ₽"],
    ["Maple Cappuccino", "Капучино с кленовым сиропом", "350 ₽"],
    ["Citrus Cold Brew", "Колд брю, цитрус и лёгкая сладость", "390 ₽"],
    ["Pear Danish", "Слоёная выпечка с грушей и корицей", "330 ₽"]
  ]
};

const menuTabs = document.querySelectorAll(".menu-tab");
const menuItems = document.querySelector(".menu-items");

function renderMenu(category) {
  if (!menuItems || !menuData[category]) return;
  menuItems.innerHTML = menuData[category].map(([name, description, price]) => `
    <article class="menu-item">
      <div><h3>${name}</h3><p>${description}</p></div>
      <strong>${price}</strong>
    </article>
  `).join("") + '<p class="menu-footnote">* Меню и цены представлены для концепции вымышленной кофейни.</p>';
}

menuTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    menuTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderMenu(tab.dataset.category);
  });
});

const toggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (toggle && navigation) {
  toggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Открыть меню");
    });
  });
}

const revealTargets = document.querySelectorAll(
  ".section-kicker, .story-grid, .story-image, .menu-intro, .menu-layout, .quote-band, .space-heading, .gallery figure, .visit-content"
);
revealTargets.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}
