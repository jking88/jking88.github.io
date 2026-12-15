import { iconSvg } from "./icons.js";
import { profile, experience, projects, skills, links } from "../data/content.js";

/** Create an element with optional class and text. */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** Square logo tile: the image at `logo` if given, otherwise a monogram of `name`. */
function logoTile(name, logo) {
  const tile = el("span", logo ? "logo logo--image" : "logo");
  tile.setAttribute("aria-hidden", "true");
  if (logo) {
    const img = el("img");
    img.src = logo;
    img.alt = "";
    tile.append(img);
  } else {
    tile.textContent = name.trim().charAt(0).toUpperCase();
  }
  return tile;
}

/** Heading that pairs a logo tile with a name. */
function titleWithLogo(tag, className, name, logo) {
  const heading = el(tag, className);
  heading.append(logoTile(name, logo), el("span", "", name));
  return heading;
}

function tagList(items) {
  const list = el("ul", "tags");
  items.forEach((item) => list.append(el("li", "tag", item)));
  return list;
}

function renderProfile() {
  document.title = `${profile.name} — ${profile.role}`;
  document.getElementById("brand").textContent = profile.name;
  document.getElementById("hero-name").textContent = profile.name;
  document.getElementById("hero-role").textContent = profile.role;
  document.getElementById("hero-pitch").textContent = profile.pitch;
  document.getElementById("footer-text").textContent = profile.footer;
}

function bulletList(items) {
  const list = el("ul", "timeline__bullets");
  items.forEach((text) => list.append(el("li", "", text)));
  return list;
}

function stageList(stages) {
  const list = el("ul", "timeline__stages");
  stages.forEach(({ label, dates, bullets }) => {
    const item = el("li", "timeline__stage");
    const header = el("div", "timeline__stage-header");
    header.append(el("span", "timeline__stage-label", label));
    if (dates) header.append(el("span", "timeline__stage-dates", dates));
    item.append(header, bulletList(bullets));
    list.append(item);
  });
  return list;
}

function renderExperience() {
  const timeline = document.getElementById("timeline");
  experience.forEach((job) => {
    const item = el("li", "timeline__item reveal");
    // Every entry is shown as a list of stages; a single-role job is one stage with no dates.
    const stages = job.stages ?? [{ label: job.role, bullets: job.bullets }];

    item.append(el("p", "timeline__dates", job.dates), titleWithLogo("h3", "timeline__company", job.company, job.logo), stageList(stages));
    if (job.tech.length) item.append(tagList(job.tech));
    timeline.append(item);
  });
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  projects.forEach((project) => {
    const card = el("article", "card reveal");
    card.append(
      titleWithLogo("h3", "card__title", project.name, project.logo),
      el("p", "card__meta", project.dates),
      el("p", "card__text", project.description)
    );
    if (project.tech.length) card.append(tagList(project.tech));
    if (project.href) {
      const link = el("a", "card__link", "View project →");
      link.href = project.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.append(link);
    }
    grid.append(card);
  });
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  Object.entries(skills).forEach(([group, items]) => {
    const card = el("article", "card reveal");
    card.append(el("h3", "card__title", group), tagList(items));
    grid.append(card);
  });
}

/** Set up an anchor for `href`; external links open in a new tab. */
function linkTo(anchor, href) {
  anchor.href = href;
  if (href.startsWith("http")) {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }
  return anchor;
}

function renderLinks() {
  const list = document.getElementById("hero-links");
  links.filter(({ href }) => href).forEach(({ label, icon, href }) => {
    const anchor = linkTo(el("a", "icon-link"), href);
    anchor.setAttribute("aria-label", label);
    anchor.title = label;
    anchor.append(iconSvg(icon));
    const item = el("li");
    item.append(anchor);
    list.append(item);
  });
}

export function renderContent() {
  renderProfile();
  renderExperience();
  renderProjects();
  renderSkills();
  renderLinks();
}
