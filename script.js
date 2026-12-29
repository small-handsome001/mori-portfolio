const config = window.SITE_CONFIG;
const root = document.documentElement;
const dialog = document.querySelector("#project-dialog");
const dialogClose = dialog?.querySelector(".project-dialog-close");
let lastTrigger;

function getPath(path) {
  return path.split(".").reduce((value, key) => value?.[key], config);
}
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}
function setExternalLink(link, href) {
  link.href = href || "#";
  if (href && /^https?:/i.test(href)) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }
}
function bindText() {
  document.querySelectorAll("[data-bind]").forEach((element) => {
    const value = getPath(element.dataset.bind);
    if (value !== undefined && value !== null) element.textContent = value;
  });
}
function renderHero() {
  const image = document.querySelector("#hero-art");
  image.src = config.hero.art;
  image.alt = config.hero.artAlt;
  document.querySelector("#hero-art-number").textContent = config.hero.artNumber;
  document.querySelector("#hero-art-caption").textContent = config.hero.artCaption;
}
function renderWorks() {
  const target = document.querySelector("#works-catalog");
  config.projects.items.forEach((project, index) => {
    const link = createElement("button", "catalog-row" + (index === 0 ? " catalog-feature" : ""));
    link.type = "button";
    link.append(createImage(project.cover, project.title));
    link.append(createElement("span", "catalog-no", project.number));
    const copy = createElement("div");
    copy.append(createElement("h3", "", project.title));
    copy.append(createElement("p", "", project.description));
    link.append(copy);
    link.append(createElement("b", "", "↗"));
    link.addEventListener("click", () => openDialog(project, link));
    target.append(link);
  });
}
function createImage(src, alt) {
  const image = createElement("img");
  image.src = src;
  image.alt = alt;
  return image;
}
function renderCharacters() {
  const target = document.querySelector("#character-blend");
  config.characters.forEach((character, index) => {
    const article = createElement("article", "character-sheet " + character.className);
    const imageWrap = createElement("div", "character-sheet-image");
    imageWrap.append(createImage(character.image, character.alt));
    const copy = createElement("div", "character-sheet-copy");
    copy.append(createElement("p", "", character.number));
    const title = createElement("h3", "", character.name);
    title.append(createElement("em", "", character.latin));
    copy.append(title);
    copy.append(createElement("span", "", character.description));
    copy.append(createElement("div", "character-rule"));
    copy.append(createElement("small", "", character.tags));
    if (index === 0) {
      article.append(imageWrap, copy);
    } else {
      article.append(copy, imageWrap);
    }
    target.append(article);
  });
}
function renderCommission() {
  const process = document.querySelector("#commission-process");
  config.commission.process.forEach((step, index) => {
    const item = createElement("li");
    item.append(createElement("span", "", String(index + 1).padStart(2, "0")));
    item.append(document.createTextNode(step));
    process.append(item);
  });
  const prices = document.querySelector("#commission-prices");
  config.commission.prices.forEach((item) => {
    const row = createElement("div");
    row.append(createElement("dt", "", item.name));
    row.append(createElement("dd", "", item.price));
    prices.append(row);
  });
}
function renderContact() {
  const target = document.querySelector("#contact-links");
  config.contact.links.forEach((item) => {
    const link = createElement("a", "line-link", item.label);
    setExternalLink(link, item.href);
    link.append(createElement("span", "", "→"));
    target.append(link);
  });
}
function openDialog(project, trigger) {
  lastTrigger = trigger;
  document.querySelector("#project-dialog-image").src = project.cover;
  document.querySelector("#project-dialog-image").alt = project.title;
  document.querySelector("#project-dialog-title").textContent = project.title;
  document.querySelector("#project-dialog-detail").textContent = project.detail;
  const link = document.querySelector("#project-dialog-link");
  link.textContent = "返回作品集";
  link.href = "#works";
  dialog.hidden = false;
  dialogClose.focus();
}
function closeDialog() {
  if (!dialog || dialog.hidden) return;
  dialog.hidden = true;
  lastTrigger?.focus();
}
function setupDialog() {
  dialog?.addEventListener("click", (event) => {
    if (event.target.matches("[data-dialog-close]")) closeDialog();
  });
  dialogClose?.addEventListener("click", closeDialog);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDialog();
  });
}
function setupNav() {
  const links = [...document.querySelectorAll("nav a")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => link.classList.toggle("is-active", link.hash === "#" + entry.target.id));
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
  sections.forEach((section) => observer.observe(section));
}
document.title = config.brand.title;
document.querySelector('meta[name="description"]').content = config.brand.description;
bindText();
renderHero();
renderWorks();
renderCharacters();
renderCommission();
renderContact();
setupDialog();
setupNav();
document.querySelector("#year").textContent = new Date().getFullYear();
