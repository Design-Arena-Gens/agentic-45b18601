const accordion = document.querySelector("[data-accordion]");

if (accordion) {
  accordion.addEventListener("click", (event) => {
    const trigger = event.target.closest(".accordion__trigger");
    if (!trigger) return;
    const item = trigger.parentElement;
    const content = trigger.nextElementSibling;
    const isOpen = item.classList.contains("is-open");

    accordion.querySelectorAll(".accordion__item").forEach((entry) => {
      entry.classList.remove("is-open");
      const panel = entry.querySelector(".accordion__content");
      if (panel) panel.style.maxHeight = "0px";
    });

    if (!isOpen) {
      item.classList.add("is-open");
      content.style.maxHeight = `${content.scrollHeight}px`;
    }
  });

  accordion.querySelectorAll(".accordion__item").forEach((item) => {
    if (item.classList.contains("is-open")) {
      const panel = item.querySelector(".accordion__content");
      if (panel) panel.style.maxHeight = `${panel.scrollHeight}px`;
    }
  });
}

const carousel = document.querySelector("[data-carousel]");

if (carousel) {
  let index = 0;
  const items = [...carousel.children];
  const ticks = 6000;

  const advance = () => {
    items.forEach((item, i) => {
      item.style.opacity = i === index ? "1" : "0.4";
      item.style.transform = i === index ? "translateY(-8px)" : "translateY(0)";
    });
    index = (index + 1) % items.length;
  };

  advance();
  setInterval(advance, ticks);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".card, .step-card, .review, .offer-card").forEach((el) => {
  observer.observe(el);
});
