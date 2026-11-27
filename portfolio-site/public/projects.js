const dialog = document.querySelector("#project-view");

if (typeof dialog.showModal === "function") {
  const cards = [...document.querySelectorAll(".featured [data-project]")];
  const switches = [...dialog.querySelectorAll("[data-show-project]")];
  const content = document.querySelector("#project-view-content");
  const template = document.querySelector("#project-view-template");
  let selected = -1;
  let opener;

  function showProject(index) {
    if (dialog.open && selected === index) return;

    const card = cards[index];
    const cover = card.querySelector(".cover");
    const info = card.querySelector(".project-info");
    const panel = template.content.cloneNode(true);
    const frame = panel.querySelector(".view-art");
    const destination = info.querySelector(".text-link");
    const action = panel.querySelector(".button");

    frame.className = cover.className + " view-art";
    frame.append(...[...cover.children].map(element => element.cloneNode(true)));
    panel.querySelector(".category").textContent = card.querySelector(".category").textContent;
    panel.querySelector("h2").textContent = card.querySelector("h3").textContent;
    panel.querySelector(".view-description").textContent = info.querySelector("p").textContent;
    action.href = destination.href;
    action.textContent = destination.textContent;
    panel.firstElementChild.dataset.direction = dialog.open && index < selected ? "back" : "forward";

    content.replaceChildren(panel);
    selected = index;
    for (const button of switches) {
      button.setAttribute("aria-pressed", String(button.dataset.showProject === card.dataset.project));
    }
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  cards.forEach((card, index) => {
    const cover = card.querySelector(".cover");
    const title = card.querySelector("h3").textContent;
    cover.dataset.preview = "İncele";
    cover.setAttribute("aria-haspopup", "dialog");
    cover.setAttribute("aria-label", title + " proje önizlemesini aç");
    cover.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = cover;
      showProject(index);
    });
  });

  for (const button of switches) {
    button.addEventListener("click", () => {
      const index = cards.findIndex(card => card.dataset.project === button.dataset.showProject);
      showProject(index);
    });
  }

  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));
}
