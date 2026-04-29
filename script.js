const revealItems = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const flakeButtons = document.querySelectorAll(".flake-chip");
const flakePreviewImage = document.querySelector("#flake-preview-image");
const flakePreviewName = document.querySelector("#flake-preview-name");

flakeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    flakeButtons.forEach((chip) => chip.classList.remove("is-active"));
    button.classList.add("is-active");

    flakePreviewImage.src = button.dataset.flakeImage;
    flakePreviewImage.alt = `${button.dataset.flakeName} flake sample`;
    flakePreviewName.textContent = button.dataset.flakeName;
  });
});
