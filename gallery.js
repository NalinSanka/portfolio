const filterButtons = Array.from(document.querySelectorAll(".mech-filters button"));
const mechGroups = Array.from(document.querySelectorAll(".mech-group"));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const { filter } = button.dataset;
    filterButtons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    mechGroups.forEach((group) => {
      group.hidden = filter !== "all" && group.dataset.group !== filter;
    });
  });
});

document.querySelectorAll(".mech-thumbs button").forEach((thumb) => {
  thumb.addEventListener("click", () => {
    const card = thumb.closest(".mech-card");
    const image = thumb.querySelector("img");
    const main = card.querySelector(".mech-main");
    main.src = image.getAttribute("src");
    const fullLink = card.querySelector(".mech-full");
    if (fullLink) fullLink.href = thumb.dataset.full || image.getAttribute("src");
    main.alt = thumb.getAttribute("aria-label").replace(/^Show /, "");
    card.querySelectorAll(".mech-thumbs button").forEach((other) => other.setAttribute("aria-pressed", String(other === thumb)));
  });
});
