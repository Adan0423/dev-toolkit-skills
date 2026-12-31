(() => {
  const skills = Array.isArray(window.SKILLS_CATALOG) ? window.SKILLS_CATALOG : [];
  const grid = document.querySelector("#skill-grid");
  const search = document.querySelector("#skill-search");
  const categories = document.querySelector("#category-list");
  const count = document.querySelector("#result-count");
  const heroCount = document.querySelector("#hero-count");
  const emptyState = document.querySelector("#empty-state");
  const toast = document.querySelector("#toast");
  let selectedCategory = "Todas";
  let toastTimer;

  const githubUrl = (file) => `https://github.com/Adan0423/dev-toolkit-skills/blob/main/${file}`;
  const rawGithubUrl = (file) => `https://github.com/Adan0423/dev-toolkit-skills/raw/refs/heads/main/${file}`;
  const promptFor = (skill) => `Usa $${skill.name} para ayudarme con esta tarea: [describe lo que necesitas].`;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  async function copyPrompt(skill) {
    const text = promptFor(skill);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.append(helper);
      helper.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      helper.remove();
      if (!copied) {
        const dialog = document.querySelector("#copy-dialog");
        const promptText = document.querySelector("#copy-text");
        promptText.value = text;
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
        promptText.focus();
        promptText.select();
        showToast("Prompt listo: selecciona y copia el texto");
        return;
      }
    }
    showToast(`Prompt de ${skill.name} copiado`);
  }

  function makeCategoryFilters() {
    const names = ["Todas", ...new Set(skills.map((skill) => skill.category))];
    names.forEach((name) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "category-chip";
      button.textContent = name;
      button.setAttribute("aria-pressed", String(name === selectedCategory));
      button.addEventListener("click", () => {
        selectedCategory = name;
        update();
      });
      categories.append(button);
    });
  }

  function updateCategoryFilters() {
    categories.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.textContent === selectedCategory));
    });
  }

  function makeCard(skill) {
    const card = document.createElement("article");
    card.className = "skill-card";

    const top = document.createElement("div");
    top.className = "card-top";
    const category = document.createElement("span");
    category.className = "category-label";
    category.textContent = skill.category;
    const availability = document.createElement("span");
    availability.className = "package-label";
    availability.textContent = skill.packagePath ? "PAQUETE LISTO" : "SKILL FUENTE";
    top.append(category, availability);

    const title = document.createElement("h3");
    title.textContent = skill.name;
    const description = document.createElement("p");
    description.textContent = skill.description;

    const actions = document.createElement("div");
    actions.className = "card-actions";
    const sourceLink = document.createElement("a");
    sourceLink.href = githubUrl(skill.path);
    sourceLink.target = "_blank";
    sourceLink.rel = "noreferrer";
    sourceLink.textContent = "Ver skill ↗";
    const actionGroup = document.createElement("span");
    actionGroup.className = "action-group";

    if (skill.packagePath) {
      const packageLink = document.createElement("a");
      packageLink.href = rawGithubUrl(skill.packagePath);
      packageLink.target = "_blank";
      packageLink.rel = "noreferrer";
      packageLink.textContent = "Descargar ↓";
      actionGroup.append(packageLink);
    }

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.className = "copy-button";
    copyButton.textContent = "Copiar prompt";
    copyButton.addEventListener("click", () => copyPrompt(skill));
    actionGroup.append(copyButton);
    actions.append(sourceLink, actionGroup);
    card.append(top, title, description, actions);
    return card;
  }

  function update() {
    const query = search.value.trim().toLocaleLowerCase("es");
    const filtered = skills.filter((skill) => {
      const matchesCategory = selectedCategory === "Todas" || skill.category === selectedCategory;
      const searchable = `${skill.name} ${skill.description} ${skill.category}`.toLocaleLowerCase("es");
      return matchesCategory && (!query || searchable.includes(query));
    });

    grid.replaceChildren(...filtered.map(makeCard));
    count.textContent = `${filtered.length} de ${skills.length} skills`;
    emptyState.hidden = filtered.length !== 0;
    updateCategoryFilters();
  }

  search.addEventListener("input", update);
  document.querySelector("#clear-filters").addEventListener("click", () => {
    search.value = "";
    selectedCategory = "Todas";
    update();
    search.focus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      search.focus();
    }
    if (event.key === "Escape" && document.activeElement === search) {
      search.value = "";
      selectedCategory = "Todas";
      update();
    }
  });

  makeCategoryFilters();
  heroCount.textContent = `${skills.length} skills · ${new Set(skills.map((skill) => skill.category)).size} categorías`;
  update();
})();
