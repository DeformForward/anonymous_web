"use strict";

for (const gallery of document.querySelectorAll("[data-gallery]")) {
  const picker = gallery.querySelector(".picker");
  const select = picker.querySelector("select");
  const clips = Array.from(gallery.querySelectorAll(".clip"));
  const options = Array.from(select.options);

  // Build interactive pill bar + prev/next controls
  const controls = document.createElement("div");
  controls.className = "gallery-controls";

  const tabs = document.createElement("div");
  tabs.className = "scene-tabs";
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", picker.querySelector("span")?.textContent || "Select scene");

  const buttons = options.map((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "scene-tab";
    btn.setAttribute("role", "tab");
    btn.dataset.value = opt.value;
    btn.textContent = opt.textContent;
    btn.addEventListener("click", () => {
      select.value = opt.value;
      showSelection();
    });
    tabs.appendChild(btn);
    return btn;
  });

  const nav = document.createElement("div");
  nav.className = "gallery-nav";

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "nav-step";
  prevBtn.setAttribute("aria-label", "Previous sequence");
  prevBtn.textContent = "← Prev";

  const counter = document.createElement("span");
  counter.className = "gallery-counter";
  counter.setAttribute("aria-live", "polite");

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "nav-step";
  nextBtn.setAttribute("aria-label", "Next sequence");
  nextBtn.textContent = "Next →";

  nav.append(prevBtn, counter, nextBtn);
  controls.append(tabs, nav);
  picker.after(controls);

  function step(delta) {
    const idx = options.findIndex((o) => o.value === select.value);
    const nextIdx = (idx + delta + options.length) % options.length;
    select.value = options[nextIdx].value;
    showSelection();
  }

  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));

  function showSelection() {
    const currentIdx = options.findIndex((o) => o.value === select.value);
    for (const clip of clips) {
      const active = clip.dataset.clip === select.value;
      if (!active) clip.querySelector("video").pause();
      clip.hidden = !active;
      clip.open = active;
    }
    for (const btn of buttons) {
      const active = btn.dataset.value === select.value;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    }
    counter.textContent = `${currentIdx + 1} / ${options.length}`;
  }

  picker.hidden = true;
  gallery.classList.add("enhanced");
  select.addEventListener("change", showSelection);
  showSelection();
}
