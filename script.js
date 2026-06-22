const revealNodes = document.querySelectorAll(".reveal");

window.lucide?.createIcons();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.14 }
);

revealNodes.forEach((node) => observer.observe(node));

document.querySelectorAll("details").forEach((details) => {
  details.addEventListener("toggle", () => {
    if (!details.open) {
      return;
    }

    document.querySelectorAll("details[open]").forEach((item) => {
      if (item !== details) {
        item.open = false;
      }
    });
  });
});

const whyTabs = document.querySelectorAll(".why-tab");
const whyPanes = document.querySelectorAll(".why-pane");

whyTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedTab = tab.dataset.whyTab;

    whyTabs.forEach((item) => {
      const isSelected = item === tab;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-selected", String(isSelected));
    });

    whyPanes.forEach((pane) => {
      const isSelected = pane.dataset.whyPane === selectedTab;
      pane.classList.toggle("is-active", isSelected);
      pane.hidden = !isSelected;
    });
  });
});
