const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function setupNav() {
  const toggle = $(".nav-toggle");
  const nav = $("#site-nav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  };

  toggle.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
}

function setupCurrentSection() {
  const links = $$("#site-nav a");
  const map = new Map();

  links.forEach((link) => {
    const id = link.getAttribute("href")?.slice(1);
    const section = id && document.getElementById(id);
    if (section) map.set(section, link);
  });

  if (!map.size || !("IntersectionObserver" in window)) return;

  const visible = new Map();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.set(entry.target, entry.intersectionRect.height);
        else visible.delete(entry.target);
      });

      let current = null;
      let best = 0;
      visible.forEach((height, section) => {
        if (height >= best) {
          best = height;
          current = section;
        }
      });

      links.forEach((link) => link.removeAttribute("aria-current"));
      if (current) map.get(current)?.setAttribute("aria-current", "location");
    },
    { rootMargin: "-40% 0px -45% 0px", threshold: [0, 0.25, 0.6] }
  );

  map.forEach((_, section) => observer.observe(section));
}

function setupOrigins() {
  const nodes = $$(".node");
  const panels = $$("[data-origin-panel]");

  const show = (id) => {
    nodes.forEach((node) => {
      node.setAttribute("aria-pressed", String(node.dataset.origin === id));
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.originPanel !== id;
    });
  };

  nodes.forEach((node) => {
    node.addEventListener("click", (event) => {
      const id = node.dataset.origin;
      show(id);
      if (event.detail !== 0) return;
      const heading = $(`[data-origin-panel="${id}"] h3`);
      heading?.focus();
    });
  });
}

function setupEvents() {
  const dialog = $("#event-dialog");
  const body = $("#event-dialog-body");
  if (!dialog || !body) return;

  $$("[data-event]").forEach((button) => {
    button.addEventListener("click", () => {
      const template = document.getElementById(`tpl-${button.dataset.event}`);
      if (!template) return;
      body.replaceChildren(template.content.cloneNode(true));
      if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
    });
  });

  dialog.addEventListener("click", (event) => {
    const thumb = event.target.closest("[data-photo]");
    if (thumb) {
      const img = $("img", thumb);
      const main = $(".gallery-main", body);
      if (!img || !main) return;
      main.src = img.src;
      main.alt = img.alt || main.alt;
      $$("[data-photo]", body).forEach((item) => {
        item.setAttribute("aria-pressed", String(item === thumb));
      });
      return;
    }
    if (event.target === dialog) dialog.close();
  });

  $("#event-close")?.addEventListener("click", () => dialog.close());
}

function setupPapers() {
  const tabs = $$('[role="tab"]');
  const panels = $$('[role="tabpanel"]');
  if (!tabs.length) return;

  const select = (tab) => {
    tabs.forEach((item) => {
      const on = item === tab;
      item.setAttribute("aria-selected", String(on));
      item.tabIndex = on ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== tab.getAttribute("aria-controls");
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (event) => {
      const key = event.key;
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(key)) return;
      event.preventDefault();
      let next = index;
      if (key === "ArrowRight") next = (index + 1) % tabs.length;
      if (key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (key === "Home") next = 0;
      if (key === "End") next = tabs.length - 1;
      tabs[next].focus();
      select(tabs[next]);
    });
  });
}

function setupForms() {
  $$("form[data-prototype]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const success = document.getElementById(form.dataset.success);
      form.hidden = true;
      if (success) success.hidden = false;
    });
  });

  $$("[data-reset]").forEach((button) => {
    button.addEventListener("click", () => {
      const form = document.getElementById(button.dataset.reset);
      if (!form) return;
      const success = document.getElementById(form.dataset.success);
      form.reset();
      form.hidden = false;
      if (success) success.hidden = true;
      form.querySelector("input, select, textarea")?.focus();
    });
  });
}

setupNav();
setupCurrentSection();
setupOrigins();
setupEvents();
setupPapers();
setupForms();
