/* ==========================================================================
   Moteur du portfolio : fabrique les pages à partir de donnees.js.
   Tu n'as normalement pas besoin de modifier ce fichier.
   Les adresses sont de la forme index.html#/projets, #/projets/portfolio…
   ========================================================================== */
(function () {
  "use strict";
  const D = DONNEES;
  const S = D.site;
  const app = document.getElementById("app");

  const PERIODES = {
    formation: {
      court: "Formation",
      nom: "Réalisation en formation",
      groupe: "En formation",
    },
    "stage-1": {
      court: "Stage 1",
      nom: "Stage de 1re année",
      groupe: "Stage de 1re année",
    },
    "stage-2": {
      court: "Stage 2",
      nom: "Stage de 2e année",
      groupe: "Stage de 2e année",
    },
  };

  /* ---------- Outils ---------- */
  const texteBrut = (html) => {
    const d = document.createElement("div");
    d.innerHTML = html;
    return d.textContent.trim();
  };
  const slug = (t) =>
    texteBrut(t)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  const pluriel = (n, mot) => n + " " + mot + (n > 1 ? "s" : "");
  const parId = Object.fromEntries(D.competences.map((c) => [c.id, c]));
  const realisations = [...D.realisations].sort((a, b) =>
    (b.date || "").localeCompare(a.date || ""),
  );
  const competencesAvecRea = D.competences.map((c) => ({
    ...c,
    realisations: realisations.filter((r) =>
      (r.competences || []).includes(c.id),
    ),
  }));
  const groupes = Object.keys(PERIODES)
    .map((id) => ({
      id,
      nom: PERIODES[id].groupe,
      court: PERIODES[id].court,
      realisations: realisations.filter((r) => r.periode === id),
    }))
    .filter((g) => g.id === "formation" || g.realisations.length);
  const technologies = [
    ...new Set(realisations.flatMap((r) => r.technologies || [])),
  ].sort((a, b) => a.localeCompare(b, "fr"));

  const etiquette = (r) =>
    `<span class="periode periode-${r.periode}">${PERIODES[r.periode].court}</span>`;

  const ligneRea = (r) => `
    <li class="rea" data-competences="${(r.competences || []).join(" ")}" data-periode="${r.periode}" data-technologies="${(r.technologies || []).map(slug).join(" ")}">
      <a class="rea-vignette" href="#/projets/${r.id}" tabindex="-1" aria-hidden="true">
        ${r.images && r.images.length ? `<img src="${r.images[0].src}" alt="" loading="lazy">` : `<span class="rea-sans-image">${texteBrut(r.titre).charAt(0)}</span>`}
      </a>
      <div class="rea-texte">
        <p class="rea-meta">${etiquette(r)} <span>${r.dates}</span>${r.e6 ? ` <span class="e6">Support de l'épreuve E6</span>` : ""}</p>
        <h3><a href="#/projets/${r.id}">${r.titre}</a></h3>
        ${r.resume ? `<p>${r.resume}</p>` : ""}
        ${r.technologies && r.technologies.length ? `<p class="rea-techno">${r.technologies.join(", ")}</p>` : ""}
      </div>
    </li>`;

  const listeDocuments = (docs) =>
    `<ul class="documents">${docs
      .map(
        (d) =>
          `<li><a href="${d.url}" target="_blank" rel="noopener">${d.nom}</a>${d.type ? ` <span class="discret">(${d.type})</span>` : ""}</li>`,
      )
      .join("")}</ul>`;

  const entete = (titre, chapeau, actions) => `
    <header class="page-entete${actions ? " page-entete-actions" : ""}">
      <div><h1>${titre}</h1>${chapeau ? `<p class="chapeau">${chapeau}</p>` : ""}</div>
      ${actions || ""}
    </header>`;

  /* ---------- Pages ---------- */
  const pages = {};

  pages.accueil = () => ({
    titre: S.nom,
    html: `
    <section class="hero">
      <div class="cadre hero-grille">
        <div>
          <h1 class="hero-nom">${S.nom.replace(" ", "<br>")}</h1>
          <p class="hero-titre">${S.titre}</p>
          ${D.accueil.accroche ? `<p class="hero-accroche">${D.accueil.accroche}</p>` : ""}
          <div class="prose">${D.accueil.texte}</div>
          <p class="actions">
            <a class="bouton" href="#/projets">Voir mes projets</a>
            ${S.cv_pdf ? `<a class="bouton bouton-clair" href="${S.cv_pdf}" download>Télécharger mon CV (PDF)</a>` : `<a class="bouton bouton-clair" href="#/cv">Mon CV</a>`}
          </p>
        </div>
        <aside class="couverture" aria-labelledby="titre-couverture">
          <h2 id="titre-couverture">Compétences du bloc 1 travaillées</h2>
          <p class="discret">Un carré plein par réalisation qui mobilise la compétence.</p>
          <ul>
            ${competencesAvecRea
              .map(
                (c) => `
            <li>
              <a class="couverture-nom" href="#/competences/${c.id}">${c.intitule}</a>
              <span class="couverture-carres" aria-hidden="true">${c.realisations.length ? c.realisations.map((_, n) => `<i class="plein" style="--i:${n}"></i>`).join("") : "<i></i>"}</span>
              <span class="couverture-nombre">${c.realisations.length ? pluriel(c.realisations.length, "réalisation") : "à venir"}</span>
            </li>`,
              )
              .join("")}
          </ul>
          <p><a href="#/competences">Voir le tableau des compétences</a></p>
        </aside>
      </div>
    </section>
    <section class="bloc">
      <div class="cadre">
        <div class="bloc-entete">
          <h2>Dernières réalisations</h2>
          <a href="#/projets">Tous les projets (${realisations.length})</a>
        </div>
        <ul class="liste-rea">${realisations.slice(0, 3).map(ligneRea).join("")}</ul>
      </div>
    </section>
`,
  });

  pages["bts-sio"] = () => ({
    titre: "Le BTS SIO",
    html: `<div class="cadre page">${entete("Le BTS SIO et l'option SLAM", D.bts.introduction)}<div class="prose">${D.bts.texte}</div></div>`,
  });

  pages.cv = () => {
    const cv = D.cv;
    const liste = (titre, l) =>
      l && l.length
        ? `<h2>${titre}</h2><ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul>`
        : "";
    return {
      titre: "CV",
      html: `
      <div class="cadre page">
        ${entete(
          "Curriculum vitæ",
          cv.profil,
          S.cv_pdf
            ? `<a class="bouton" href="${S.cv_pdf}" download>Télécharger le CV (PDF)</a>`
            : `<button class="bouton" type="button" onclick="window.print()">Imprimer ou enregistrer en PDF</button>`,
        )}
        <div class="cv">
          <div>
            <section aria-labelledby="cv-exp">
              <h2 id="cv-exp">Expérience professionnelle</h2>
              ${cv.experiences
                .map(
                  (e) => `
              <div class="cv-item">
                <p class="cv-date">${e.dates}</p>
                <div>
                  <h3>${e.poste}</h3>
                  <p>${e.lieu}${e.precision ? `<br><span class="discret">${e.precision}</span>` : ""}</p>
                  ${e.missions && e.missions.length ? `<ul>${e.missions.map((m) => `<li>${m}</li>`).join("")}</ul>` : ""}
                </div>
              </div>`,
                )
                .join("")}
            </section>
            <section aria-labelledby="cv-for">
              <h2 id="cv-for">Formation</h2>
              ${cv.formations
                .map(
                  (f) => `
              <div class="cv-item"><p class="cv-date">${f.dates}</p><div><h3>${f.diplome}</h3>${f.lieu ? `<p>${f.lieu}</p>` : ""}</div></div>`,
                )
                .join("")}
            </section>
            <section aria-labelledby="cv-comp">
              <h2 id="cv-comp">Compétences</h2>
              <dl class="cv-competences">${cv.competences.map((c) => `<div><dt>${c.domaine}</dt><dd>${c.texte}</dd></div>`).join("")}</dl>
            </section>
          </div>
          <aside class="cv-marge" aria-label="Informations complémentaires">
            ${liste("Langues", cv.langues)}
            ${liste("Savoir-être", cv.savoir_etre)}
            ${liste("Centres d'intérêt", cv.centres_interet)}
            ${cv.permis ? `<h2>Mobilité</h2><p>${cv.permis}</p>` : ""}
            <h2>Contact</h2>
            <p><a href="#/contact">Page de contact</a></p>
          </aside>
        </div>
      </div>`,
    };
  };

  pages.projets = (id) => {
    if (id) {
      return pageRealisation(id);
    }
    const parDomaine = D.domaines
      .map((d) => ({
        ...d,
        realisations: realisations.filter((r) => r.domaine === d.id),
      }))
      .filter((d) => d.realisations.length);
    return {
      titre: "Projets",
      html: `
      <div class="cadre page">
        ${entete("Projets et réalisations", "Les travaux pratiques et projets menés en formation et en stage, classés par domaine technique. Chaque fiche décrit le contexte, la démarche, le résultat et les compétences mobilisées.")}
        ${
          parDomaine.length > 1
            ? `
        <nav class="sommaire-domaines" aria-label="Domaines techniques">
          <ul>${parDomaine.map((d) => `<li><button type="button" data-aller="dom-${d.id}">${d.intitule} <span class="discret">(${d.realisations.length})</span></button></li>`).join("")}</ul>
        </nav>`
            : ""
        }
        <form class="filtres" id="filtres">
          <label>Compétence
            <select name="competence"><option value="">Toutes</option>
              ${D.competences.map((c) => `<option value="${c.id}">${c.intitule}</option>`).join("")}
            </select>
          </label>
          <label>Période
            <select name="periode"><option value="">Toutes</option>
              ${groupes.map((g) => `<option value="${g.id}">${g.court}</option>`).join("")}
            </select>
          </label>
          <label>Technologie
            <select name="technologie"><option value="">Toutes</option>
              ${technologies.map((t) => `<option value="${slug(t)}">${t}</option>`).join("")}
            </select>
          </label>
          <button type="reset" class="bouton bouton-clair">Tout afficher</button>
        </form>
        <p class="compteur" id="compteur" aria-live="polite"></p>
        <div id="liste-rea">
          ${parDomaine
            .map(
              (d) => `
          <section class="domaine" id="dom-${d.id}" aria-labelledby="titre-${d.id}">
            <h2 id="titre-${d.id}">${d.intitule}</h2>
            ${d.description ? `<p class="discret domaine-description">${d.description}</p>` : ""}
            <ul class="liste-rea">${d.realisations.map(ligneRea).join("")}</ul>
          </section>`,
            )
            .join("")}
        </div>
        <p id="aucune" class="vide" hidden>Aucune réalisation ne correspond à ces filtres. Choisis « Tout afficher » pour revenir à la liste complète.</p>
      </div>`,
      apres: brancherFiltres,
    };
  };

  function pageRealisation(id) {
    const r = realisations.find((x) => x.id === id);
    if (!r) {
      return pages.introuvable();
    }
    return {
      titre: texteBrut(r.titre),
      html: `
      <article class="cadre page">
        <p class="fil"><a href="#/projets">Projets</a>${r.periode !== "formation" ? ` <span aria-hidden="true">/</span> <a href="#/stages">Stages</a>` : ""}</p>
        <header class="page-entete">
          <p class="rea-meta">${etiquette(r)} <span>${r.dates}</span>${r.e6 ? ` <span class="e6">Support de l'épreuve E6</span>` : ""}</p>
          <h1>${r.titre}</h1>
          ${r.resume ? `<p class="chapeau">${r.resume}</p>` : ""}
        </header>
        <div class="fiche">
          <div class="prose">${r.texte || ""}</div>
          <aside class="fiche-marge" aria-label="Fiche de la réalisation">
            <dl>
              ${r.organisation ? `<dt>Organisation</dt><dd>${r.organisation}</dd>` : ""}
              <dt>Cadre</dt><dd>${PERIODES[r.periode].nom}</dd>
              <dt>Dates</dt><dd>${r.dates}</dd>
              ${r.technologies && r.technologies.length ? `<dt>Technologies</dt><dd>${r.technologies.join(", ")}</dd>` : ""}
              <dt>Compétences du bloc 1</dt>
              <dd>${
                r.competences && r.competences.length
                  ? `<ul>${r.competences.map((c) => `<li><a href="#/competences/${c}">${parId[c] ? parId[c].intitule : c}</a></li>`).join("")}</ul>`
                  : "À préciser"
              }</dd>
              ${r.liens && r.liens.length ? `<dt>Liens</dt><dd><ul>${r.liens.map((l) => `<li><a href="${l.url}" rel="noopener">${l.texte}</a></li>`).join("")}</ul></dd>` : ""}
            </dl>
          </aside>
        </div>
        ${
          r.images && r.images.length
            ? `
        <section aria-labelledby="t-galerie">
          <h2 id="t-galerie">Captures d'écran</h2>
          <ul class="galerie">${r.images
            .map(
              (i) => `
            <li><figure>
              <a href="${i.src}" data-grand="${i.src}" data-legende="${i.legende || ""}"><img src="${i.src}" alt="${i.legende || ""}" loading="lazy"></a>
              <figcaption>${i.legende || ""}</figcaption>
            </figure></li>`,
            )
            .join("")}
          </ul>
        </section>`
            : ""
        }
        ${r.documents && r.documents.length ? `<section aria-labelledby="t-docs"><h2 id="t-docs">Documents à télécharger</h2>${listeDocuments(r.documents)}</section>` : ""}
        <p class="retour"><a href="#/projets">Retour à la liste des projets</a></p>
      </article>`,
      apres: brancherGalerie,
    };
  }

  pages.stages = () => {
    const enStage = realisations.filter((r) => r.periode !== "formation");
    return {
      titre: "Stages",
      html: `
      <div class="cadre page">
        ${entete("Mes stages", D.stages.introduction)}
        <div class="prose">${D.stages.texte}</div>
        ${enStage.length ? `<section class="stage-realisations"><h2>Réalisations en stage</h2><ul class="liste-rea">${enStage.map(ligneRea).join("")}</ul></section>` : ""}
      </div>`,
    };
  };

  pages.competences = (cible) => ({
    titre: "Compétences",
    html: `
    <div class="cadre page">
      ${entete("Tableau des compétences", "Ce tableau croise mes réalisations avec les six compétences du bloc 1, « Support et mise à disposition de services informatiques ». Il est calculé automatiquement à partir des fiches de réalisation : il correspond donc toujours au contenu du portfolio.")}
      <div class="tableau-defilant" role="region" aria-label="Tableau de synthèse des réalisations" tabindex="0">
        <table class="synthese">
          <thead><tr>
            <th scope="col" class="col-rea">Réalisation</th>
            ${D.competences.map((c) => `<th scope="col"><a href="#/competences/${c.id}">${c.intitule}</a></th>`).join("")}
          </tr></thead>
          ${groupes
            .map(
              (g) => `
          <tbody>
            <tr class="groupe"><th scope="rowgroup" colspan="${D.competences.length + 1}">${g.nom}</th></tr>
            ${
              g.realisations.length
                ? g.realisations
                    .map(
                      (r) => `
            <tr>
              <th scope="row" class="col-rea"><a href="#/projets/${r.id}">${r.titre}</a><span class="discret">${r.dates}</span></th>
              ${D.competences.map((c) => `<td>${(r.competences || []).includes(c.id) ? `<span class="coche" aria-hidden="true"></span><span class="invisible">Oui</span>` : `<span class="invisible">Non</span>`}</td>`).join("")}
            </tr>`,
                    )
                    .join("")
                : `<tr><td class="vide" colspan="${D.competences.length + 1}">Aucune réalisation pour le moment.</td></tr>`
            }
          </tbody>`,
            )
            .join("")}
          <tfoot><tr>
            <th scope="row" class="col-rea">Nombre de réalisations</th>
            ${competencesAvecRea.map((c) => `<td>${c.realisations.length}</td>`).join("")}
          </tr></tfoot>
        </table>
      </div>
      <section aria-labelledby="t-detail">
        <h2 id="t-detail">Le détail des compétences</h2>
        ${competencesAvecRea
          .map(
            (c) => `
        <div class="competence${c.id === cible ? " cible" : ""}" id="comp-${c.id}">
          <h3>${c.intitule}</h3>
          <div class="competence-grille">
            <ul class="sous-competences">${c.details.map((d) => `<li>${d}</li>`).join("")}</ul>
            <div>${
              c.realisations.length
                ? `<p class="discret">Mobilisée dans :</p><ul>${c.realisations.map((r) => `<li><a href="#/projets/${r.id}">${r.titre}</a></li>`).join("")}</ul>`
                : `<p class="discret">Pas encore de réalisation : elle est prévue dans la suite de ma formation.</p>`
            }</div>
          </div>
        </div>`,
          )
          .join("")}
      </section>
    </div>`,
    defiler: cible ? "comp-" + cible : null,
  });

  pages["developpement-pro"] = () => ({
    titre: "Développement professionnel",
    html: `<div class="cadre page">${entete("Développement professionnel", D.developpement_pro.introduction)}<div class="prose">${D.developpement_pro.texte}</div></div>`,
  });

  pages.contact = () => {
    const courriel = S.email_utilisateur && S.email_domaine;
    return {
      titre: "Contact",
      html: `
      <div class="cadre page">
        ${entete("Contact", D.contact.introduction)}
        ${
          S.formulaire_contact
            ? `
        <form class="formulaire" id="formulaire-contact" action="${S.formulaire_contact}" method="POST">
          <h2>M'écrire</h2>
          <label>Nom et prénom<input type="text" name="nom" autocomplete="name" required maxlength="100"></label>
          <label>Adresse e-mail<input type="email" name="email" autocomplete="email" required maxlength="150"></label>
          <label>Objet
            <select name="objet">
              <option>Proposition de stage ou d'alternance</option>
              <option>Question sur une réalisation</option>
              <option>Autre demande</option>
            </select>
          </label>
          <label>Message<textarea name="message" rows="6" required maxlength="5000"></textarea></label>
          <input type="hidden" name="_subject" value="Nouveau message depuis le portfolio">
          <input type="text" name="_gotcha" class="invisible" tabindex="-1" autocomplete="off" aria-hidden="true">
          <button type="submit" class="bouton">Envoyer</button>
          <p class="formulaire-etat" id="formulaire-etat" role="status"></p>
        </form>`
            : ""
        }
        <h2 class="contact-titre">Mes coordonnées</h2>
        <dl class="contact">
          ${courriel ? `<div><dt>E-mail</dt><dd><a class="courriel" href="#" data-u="${S.email_utilisateur}" data-d="${S.email_domaine}">Afficher l'adresse</a></dd></div>` : ""}
          ${S.telephone ? `<div><dt>Téléphone</dt><dd><a href="tel:${S.telephone.replace(/\s/g, "")}">${S.telephone}</a></dd></div>` : ""}
          ${S.ville ? `<div><dt>Ville</dt><dd>${S.ville}</dd></div>` : ""}
          ${S.github ? `<div><dt>GitHub</dt><dd><a href="${S.github}" rel="noopener me">${S.github.replace(/^https?:\/\//, "")}</a></dd></div>` : ""}
          ${S.linkedin ? `<div><dt>LinkedIn</dt><dd><a href="${S.linkedin}" rel="noopener me">Mon profil LinkedIn</a></dd></div>` : ""}
          ${!courriel && !S.telephone && !S.ville && !S.github && !S.linkedin ? `<div><dt>Coordonnées</dt><dd>${AC("ton e-mail, ton GitHub et ton LinkedIn dans donnees.js")}</dd></div>` : ""}
        </dl>
      </div>`,
      apres: brancherContact,
    };
  };

  pages.introuvable = () => ({
    titre: "Page introuvable",
    html: `<div class="cadre page">${entete("Page introuvable", "Cette page n'existe pas ou a été déplacée.")}<p class="actions"><a class="bouton" href="#/">Retour à l'accueil</a></p></div>`,
  });

  /* ---------- Comportements ---------- */
  function brancherFiltres() {
    const f = document.getElementById("filtres");
    const lignes = [...app.querySelectorAll("#liste-rea li.rea")];
    const sections = [...app.querySelectorAll("#liste-rea section.domaine")];
    const compteur = document.getElementById("compteur");
    const aucune = document.getElementById("aucune");
    const filtrer = () => {
      const c = f.competence.value,
        p = f.periode.value,
        t = f.technologie.value;
      let visibles = 0;
      lignes.forEach((l) => {
        const ok =
          (!c || l.dataset.competences.split(" ").includes(c)) &&
          (!p || l.dataset.periode === p) &&
          (!t || l.dataset.technologies.split(" ").includes(t));
        l.hidden = !ok;
        if (ok) {
          visibles += 1;
        }
      });
      compteur.textContent =
        pluriel(visibles, "réalisation") +
        (visibles < lignes.length ? " sur " + lignes.length : "");
      aucune.hidden = visibles !== 0;
      sections.forEach((s) => {
        s.hidden = !s.querySelector("li.rea:not([hidden])");
      });
    };
    f.addEventListener("change", filtrer);
    f.addEventListener("reset", () => setTimeout(filtrer, 0));
    app.querySelectorAll("[data-aller]").forEach((b) =>
      b.addEventListener("click", () => {
        document
          .getElementById(b.dataset.aller)
          .scrollIntoView({ behavior: "smooth" });
      }),
    );
    filtrer();
  }

  function brancherGalerie() {
    const v = document.getElementById("visionneuse");
    if (!v || typeof v.showModal !== "function") {
      return;
    }
    const img = v.querySelector("img"),
      legende = v.querySelector("p");
    app.querySelectorAll(".galerie a[data-grand]").forEach((lien) => {
      lien.addEventListener("click", (e) => {
        e.preventDefault();
        img.src = lien.dataset.grand;
        img.alt = lien.dataset.legende;
        legende.textContent = lien.dataset.legende;
        v.showModal();
      });
    });
  }

  function brancherContact() {
    app.querySelectorAll("a.courriel").forEach((lien) => {
      const adresse = lien.dataset.u + "@" + lien.dataset.d;
      lien.href = "mailto:" + adresse;
      lien.textContent = adresse;
    });
    const form = document.getElementById("formulaire-contact");
    if (!form) {
      return;
    }
    const etat = document.getElementById("formulaire-etat");
    const bouton = form.querySelector("button[type=submit]");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      bouton.disabled = true;
      etat.className = "formulaire-etat";
      etat.textContent = "Envoi en cours…";
      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then((rep) => {
          if (!rep.ok) {
            throw new Error();
          }
          form.reset();
          etat.className = "formulaire-etat ok";
          etat.textContent =
            "Merci, votre message a bien été envoyé. Je vous répondrai rapidement.";
        })
        .catch(() => {
          etat.className = "formulaire-etat erreur";
          etat.textContent =
            "Le message n'a pas pu être envoyé. Réessayez, ou écrivez-moi directement à l'adresse ci-dessous.";
        })
        .finally(() => {
          bouton.disabled = false;
        });
    });
  }

  /* ---------- Animations ---------- */
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const observateur =
    "IntersectionObserver" in window && !reduit
      ? new IntersectionObserver(
          (entrees) =>
            entrees.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("visible");
                observateur.unobserve(e.target);
              }
            }),
          { threshold: 0.12 },
        )
      : null;
  function animer() {
    app.classList.remove("entree");
    void app.offsetWidth;
    app.classList.add("entree");
    if (!observateur) {
      return;
    }
    app
      .querySelectorAll(
        ".rea, .competence, .cv-item, .bloc-entete, .galerie li",
      )
      .forEach((el, n) => {
        el.classList.add("revele");
        el.style.transitionDelay = Math.min(n % 4, 3) * 0.07 + "s";
        observateur.observe(el);
      });
  }

  /* ---------- Squelette commun (en-tête et pied de page) ---------- */
  function squelette() {
    document.querySelectorAll("[data-nom]").forEach((e) => {
      e.textContent = S.nom;
    });
    document.querySelectorAll("[data-session]").forEach((e) => {
      e.textContent = "BTS SIO SLAM, session " + S.session;
    });
    const liens = [];
    if (S.linkedin) {
      liens.push(`<a href="${S.linkedin}" rel="noopener me">LinkedIn</a>`);
    }
    if (S.github) {
      liens.push(`<a href="${S.github}" rel="noopener me">GitHub</a>`);
    }
    liens.push(`<a href="#/contact">Me contacter</a>`);
    document.getElementById("pied").innerHTML = `
      <p>${S.nom}. ${S.titre}${texteBrut(S.centre).startsWith("À compléter") ? "" : ", " + S.centre}.</p>
      <p class="pied-liens">${liens.join("")}</p>
      <p>Site sans cookie ni traceur. Dernière mise à jour le ${S.mise_a_jour}.</p>`;
  }

  /* ---------- Routeur ---------- */
  function afficher() {
    const morceaux = (location.hash.replace(/^#\/?/, "") || "accueil")
      .split("/")
      .filter(Boolean);
    const nom = morceaux[0];
    const fabrique =
      pages[nom] && nom !== "introuvable" ? pages[nom] : pages.introuvable;
    const page = fabrique(morceaux[1]);
    app.innerHTML = page.html;
    document.title =
      (nom === "accueil" ? "" : page.titre + " – ") +
      S.nom +
      " – Portfolio BTS SIO SLAM";
    document.querySelectorAll(".menu a").forEach((a) => {
      if (a.dataset.page === nom) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });
    if (page.apres) {
      page.apres();
    }
    animer();
    if (page.defiler) {
      const cible = document.getElementById(page.defiler);
      if (cible) {
        cible.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }

  squelette();
  const visionneuse = document.getElementById("visionneuse");
  visionneuse.addEventListener("click", (e) => {
    if (e.target === visionneuse) {
      visionneuse.close();
    }
  });
  window.addEventListener("hashchange", afficher);
  afficher();
})();
