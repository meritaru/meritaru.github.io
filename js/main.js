(() => {
  const list = document.querySelector("#link-list");
  const count = document.querySelector("#link-count");
  const links = Array.isArray(window.SOCIAL_LINKS) ? window.SOCIAL_LINKS : [];

  count.textContent = String(links.length).padStart(2, "0");

  if (links.length === 0) {
    const message = document.createElement("p");
    message.className = "loading-message";
    message.textContent = "リンクはまだ登録されていません。";
    list.replaceChildren(message);
    return;
  }

  const fragment = document.createDocumentFragment();

  links.forEach((item, index) => {
    const anchor = document.createElement("a");
    anchor.className = "link-card";
    anchor.href = item.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";

    const number = document.createElement("span");
    number.className = "link-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const content = document.createElement("span");
    const name = document.createElement("span");
    name.className = "link-name";
    name.textContent = item.name;

    const description = document.createElement("span");
    description.className = "link-description";
    description.textContent = item.description || "";

    content.append(name, description);

    const arrow = document.createElement("span");
    arrow.className = "link-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    anchor.append(number, content, arrow);
    fragment.append(anchor);
  });

  list.replaceChildren(fragment);
})();
