// Language toggle — mirrors the pattern of toggle-theme.js
// Runs inline to avoid FOUC (flash of wrong language)

(function () {
  const translations = {
    en: {
      posts: "Posts",
      postsDesc: "All the articles I've posted.",
      tags: "Tags",
      tagsDesc: "All the tags used in posts.",
      search: "Search",
      recentPosts: "Recent Posts",
      allPosts: "All Posts",
      socialLinks: "Social Links:",
      heroText:
        "Welcome to my blog, this is where I'm gonna talk mostly about my homelab and share what I do and what I learn. The homelab is built on Kubernetes, where I host various services and experiment with cloud-native tools.",
      heroLine2: "I'm",
      heroCertified: "7x AWS Certified",
      heroLine3: "and currently doing a master's in cybersecurity at",
      openMenu: "Open Menu",
      closeMenu: "Close Menu",
      skipToContent: "Skip to content",
      projects: "Projects",
      projectsDesc: "Things I've built, all on GitHub.",
      projectsReadPost: "Read the post",
      projKubelearn: "An interactive explainer that plays out what a Kubernetes cluster does, event by event, from packet to pod.",
      projK8sSoar: "Runtime detection, automatic containment and AI-assisted triage for Kubernetes, built on Falco, Tetragon, Kyverno, Cilium and Argo.",
      projDockerClone: "A small Linux container runtime built from namespaces, cgroups and pivot_root, first in shell, then in Go.",
      projHomelab: "My bare-metal Kubernetes cluster on Talos Linux, managed with Flux and Ansible. It runs Cilium, KubeVirt, monitoring and my self-hosted apps.",
      projVaultRag: "An Obsidian plugin that answers questions about your notes and cites the notes it used. Everything runs locally: Ollama for the model, Weaviate for hybrid search.",
      projJobbing: "A personal job-application platform. It collects and ranks postings, and Claude Code tailors the CV and cover letter for each one.",
      projInfralingo: "A phone app for learning infrastructure in short daily lessons. About 1,000 questions on Linux, networking, Kubernetes, CI/CD, cloud and security, with spaced repetition.",
      projPulseCanvas: "Make music by drawing. Pulses travel along links between blocks, and a link's length is its timing, so moving a block changes the rhythm. An MCP server lets an AI play the canvas.",
    },
    fr: {
      posts: "Articles",
      postsDesc: "Tous les articles que j'ai publiés.",
      tags: "Étiquettes",
      tagsDesc: "Toutes les étiquettes utilisées dans les articles.",
      search: "Rechercher",
      recentPosts: "Articles récents",
      allPosts: "Tous les articles",
      socialLinks: "Liens sociaux :",
      heroText:
        "Bienvenue sur mon blog ! Je parle surtout de mon homelab, de ce que je fais et de ce que j'apprends. Mon homelab tourne sur Kubernetes, où je déploie divers services et teste des outils cloud-native.",
      heroLine2: "Je suis",
      heroCertified: "certifié AWS 7 fois",
      heroLine3: "et je fais actuellement un master en cybersécurité à l'",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      skipToContent: "Aller au contenu",
      projects: "Projets",
      projectsDesc: "Ce que j'ai construit, tout est sur GitHub.",
      projectsReadPost: "Lire l'article",
      projKubelearn: "Un guide interactif qui rejoue, événement par événement, ce que fait un cluster Kubernetes, du paquet réseau jusqu'au pod.",
      projK8sSoar: "Détection à l'exécution, confinement automatique et tri assisté par IA pour Kubernetes, avec Falco, Tetragon, Kyverno, Cilium et Argo.",
      projDockerClone: "Un petit runtime de conteneurs Linux construit avec les namespaces, les cgroups et pivot_root, d'abord en shell, puis en Go.",
      projHomelab: "Mon cluster Kubernetes bare-metal sous Talos Linux, géré avec Flux et Ansible. Il fait tourner Cilium, KubeVirt, la supervision et mes applications auto-hébergées.",
      projVaultRag: "Un plugin Obsidian qui répond aux questions sur vos notes en citant les notes utilisées. Tout tourne en local : Ollama pour le modèle, Weaviate pour la recherche hybride.",
      projJobbing: "Une plateforme personnelle de candidatures. Elle collecte et classe les offres, et Claude Code adapte le CV et la lettre de motivation à chacune.",
      projInfralingo: "Une application mobile pour apprendre l'infrastructure en courtes leçons quotidiennes. Environ 1 000 questions sur Linux, le réseau, Kubernetes, la CI/CD, le cloud et la sécurité, avec répétition espacée.",
      projPulseCanvas: "Faire de la musique en dessinant. Des impulsions circulent le long de liens entre des blocs, et la longueur d'un lien fixe son timing : déplacer un bloc change le rythme. Un serveur MCP permet à une IA de jouer sur le canevas.",
    },
  };

  function getLang() {
    return localStorage.getItem("lang") || "en";
  }

  function applyLang(lang) {
    const t = translations[lang] || translations["en"];

    // Update html lang attribute
    document.documentElement.setAttribute("lang", lang);

    // Swap all data-i18n elements
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    // Dual bio removal (About page deleted)

    // Sync the dropdown value if it exists
    const select = document.getElementById("lang-select");
    if (select) select.value = lang;
  }

  function setLang(lang) {
    localStorage.setItem("lang", lang);
    applyLang(lang);
  }

  // Apply on load (before paint where possible, also after Astro view transitions)
  function init() {
    applyLang(getLang());
  }

  // Expose globally so the Header dropdown can call it
  window.__setLang = setLang;
  window.__getLang = getLang;

  // Run immediately (script is is:inline so DOM may not be ready yet, but
  // the data-i18n pass happens again in astro:page-load which fires after DOM)
  document.addEventListener("DOMContentLoaded", init);
  document.addEventListener("astro:page-load", init);
  document.addEventListener("astro:after-swap", init);
})();
