document.addEventListener("DOMContentLoaded", async () => {
  const nav = document.querySelector(".nav-projets");
  if (!nav) return;

  // Supprime la barre et le trait créé par le JS si présents
  const removeNavAndHr = () => {
    const existingHr = document.querySelector(".hr-nav-projets");
    if (existingHr) existingHr.remove();
    nav.remove();
  };

  // Identifie le slug du dossier projet à partir de l'URL courante
  const cleanPath = window.location.pathname.replace(/\/index\.html$/, "/");
  const segments = cleanPath.split("/").filter(Boolean);
  const currentSlug = segments[segments.length - 1];

  const isListingOrCategory =
    !currentSlug ||
    currentSlug === "projets" ||
    currentSlug === "categories" ||
    window.location.search.includes("category") ||
    window.location.hash.includes("category") ||
    cleanPath.includes("/categories/");

  if (isListingOrCategory) {
    removeNavAndHr();
    return;
  }

  try {
    // Récupère l'ordre des projets publiés depuis le listing généré dans /index.html
    const response = await fetch("/index.html");
    if (!response.ok) throw new Error("Impossible de lire /index.html");

    const htmlText = await response.text();
    const doc = new DOMParser().parseFromString(htmlText, "text/html");

    const slugs = [];
    doc.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      const match = href.match(/^(?:\.\/|\/)?projets\/([a-zA-Z0-9_-]+)\/index\.html$/);
      if (match && !slugs.includes(match[1])) {
        slugs.push(match[1]);
      }
    });

    const idx = slugs.indexOf(currentSlug);
    if (idx === -1) {
      removeNavAndHr();
      return;
    }

    // Calcule les liens précédent et suivant selon la position dans le listing
    const prevSlug = idx > 0 ? slugs[idx - 1] : null;
    const nextSlug = idx < slugs.length - 1 ? slugs[idx + 1] : null;

const prevLink = prevSlug
      ? `<a class="nav-projets__prev" href="../${prevSlug}/"><i class="bi bi-arrow-left" aria-hidden="true"></i> <span class="nav-projets__label">Précédent</span></a>`
      : `<span class="nav-projets__prev" aria-hidden="true"></span>`;

    const nextLink = nextSlug
      ? `<a class="nav-projets__next" href="../${nextSlug}/"><span class="nav-projets__label">Suivant</span> <i class="bi bi-arrow-right" aria-hidden="true"></i></a>`
      : `<span class="nav-projets__next" aria-hidden="true"></span>`;

    // Injecte les liens puis crée et place le <hr class="hr-nav-projets"> juste après nav
    nav.innerHTML = prevLink + nextLink;

    const hr = document.createElement("hr");
    hr.className = "hr-nav-projets";
    nav.insertAdjacentElement("afterend", hr);
  } catch (err) {
    removeNavAndHr();
  }
});