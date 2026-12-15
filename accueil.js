// Accueil : l'en-tête se pose au défilement, la lumière de la salle baisse avec le défilement, la bande-annonce s'ouvre.
(() => {
  const entete = document.getElementById("entete");
  const lumiere = document.getElementById("lumiere");
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let attente = false;

  function maj() {
    attente = false;
    entete.classList.toggle("pose", scrollY > 40);
    if (!lumiere || calme) return;
    const r = lumiere.getBoundingClientRect();
    const course = r.height - innerHeight;
    // La salle reste allumée sur le premier tiers, s'éteint sur le deuxième, reste éteinte ensuite.
    const p = Math.min(1, Math.max(0, (-r.top / course - 0.3) / 0.35));
    lumiere.style.setProperty("--p", p.toFixed(3));
    lumiere.classList.toggle("baissee", p > 0.5);
  }
  addEventListener("scroll", () => { if (!attente) { attente = true; requestAnimationFrame(maj); } }, { passive: true });
  addEventListener("resize", maj);
  maj();

  const film = document.getElementById("film");
  const video = film && film.querySelector("video");
  document.querySelectorAll("[data-film]").forEach((b) => b.addEventListener("click", () => {
    film.showModal();
    video.play().catch(() => {});
  }));
  if (film) film.addEventListener("close", () => video.pause());
})();
