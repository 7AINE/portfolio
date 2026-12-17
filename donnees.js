/* ==========================================================================
   DONNÉES DU PORTFOLIO
   C'est le SEUL fichier à modifier pour changer le contenu du site.
   - Le texte entre guillemets ou entre `accents graves` peut contenir du HTML.
   - AC("…") affiche un repère jaune « À compléter » : remplace-le par ton texte.
   ========================================================================== */
const AC = (texte) => `<mark class="a-completer">À compléter : ${texte}</mark>`;

const DONNEES = {
  /* ---------- Informations générales ---------- */
  site: {
    nom: "Mathis Giraud Vincelot",
    titre: "Étudiant en BTS SIO, option SLAM",
    session: "2027",
    centre: AC("nom et ville de ton lycée"),
    // Ton adresse e-mail, coupée en deux pour limiter les robots. Laisse "" pour la masquer.
    email_utilisateur: "mathis.vincelot",
    email_domaine: "mathis.vincelot@gmail.com",
    // Visible par tout le monde sur internet : laisse "" si tu préfères ne pas l'afficher.
    telephone: "",
    ville: "",
    github: "https://github.com/7AINE",
    linkedin: "",
    // Adresse Formspree (https://formspree.io). Laisse "" pour masquer le formulaire.
    formulaire_contact: "",
    // Chemin de ton CV en PDF (dans documents/). Laisse "" s'il n'existe pas encore.
    cv_pdf: "",
    mise_a_jour: "17 décembre 2026",
  },

  /* ---------- Page d'accueil ---------- */
  accueil: {
    accroche:
      "Je me forme au développement d'applications en BTS SIO, option SLAM.",
    texte: `
      <p>Ce portfolio retrace mon parcours de professionnalisation : mes réalisations
      en cours de formation et en stage, les compétences qu'elles m'ont permis de
      travailler et mes objectifs pour la suite.</p>
      <p>Passionné par l'informatique et le développement web, j'aime apprendre de
      nouvelles technologies, travailler en équipe et mener des projets concrets. Mon
      esprit d'équipe et ma polyvalence, je les ai aussi développés en dehors des cours :
      en compétition de hockey sur roller, où je suis vice-champion de France, et comme
      réserviste opérationnel dans l'Armée de Terre.</p>
      <p>Mon objectif est d'obtenir mon BTS SIO, puis de poursuivre en bac +3, voire
      en bac +5 selon mon évolution : je veux entrer dans la vie professionnelle avec
      des compétences solides et une vision claire du métier que je veux exercer.</p>
    `,
  },

  /* ---------- Domaines techniques (classement de la page Projets) ---------- */
  domaines: [
    {
      id: "developpement",
      intitule: "Développement d'applications",
      description:
        "Applications web et logicielles, de la conception aux tests.",
    },
    {
      id: "securite",
      intitule: "Sécurité des applications",
      description: "Analyse des vulnérabilités et correction du code.",
    },
    {
      id: "web",
      intitule: "Web et présence en ligne",
      description: "Sites web, contenus numériques et visibilité.",
    },
    {
      id: "gestion-parc",
      intitule: "Gestion de parc et support",
      description:
        "Inventaire du matériel et des logiciels, assistance aux utilisateurs.",
    },
    {
      id: "systemes-reseaux",
      intitule: "Systèmes, réseaux et sauvegardes",
      description: "Serveurs, stockage et continuité de service.",
    },
  ],

  /* ---------- Compétences du bloc 1 (liste FIXE : ne change pas les « id ») ---------- */
  competences: [
    {
      id: "patrimoine",
      intitule: "Gérer le patrimoine informatique",
      details: [
        "Recenser et identifier les ressources numériques",
        "Exploiter des référentiels, normes et standards adoptés par le prestataire informatique",
        "Mettre en place et vérifier les niveaux d'habilitation associés à un service",
        "Vérifier les conditions de la continuité d'un service informatique",
        "Gérer des sauvegardes",
        "Vérifier le respect des règles d'utilisation des ressources numériques",
      ],
    },
    {
      id: "incidents",
      intitule:
        "Répondre aux incidents et aux demandes d'assistance et d'évolution",
      details: [
        "Collecter, suivre et orienter des demandes",
        "Traiter des demandes concernant les services réseau et système, applicatifs",
        "Traiter des demandes concernant les applications",
      ],
    },
    {
      id: "presence-en-ligne",
      intitule: "Développer la présence en ligne de l'organisation",
      details: [
        "Participer à la valorisation de l'image de l'organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques",
        "Référencer les services en ligne de l'organisation et mesurer leur visibilité",
        "Participer à l'évolution d'un site Web exploitant les données de l'organisation",
      ],
    },
    {
      id: "mode-projet",
      intitule: "Travailler en mode projet",
      details: [
        "Analyser les objectifs et les modalités d'organisation d'un projet",
        "Planifier les activités",
        "Évaluer les indicateurs de suivi d'un projet et analyser les écarts",
      ],
    },
    {
      id: "mise-a-disposition",
      intitule: "Mettre à disposition des utilisateurs un service informatique",
      details: [
        "Réaliser les tests d'intégration et d'acceptation d'un service",
        "Déployer un service",
        "Accompagner les utilisateurs dans la mise en place d'un service",
      ],
    },
    {
      id: "developpement-pro",
      intitule: "Organiser son développement professionnel",
      details: [
        "Mettre en place son environnement d'apprentissage personnel",
        "Mettre en œuvre des outils et stratégies de veille informationnelle",
        "Gérer son identité professionnelle",
        "Développer son projet professionnel",
      ],
    },
  ],

  /* ---------- Réalisations ----------
     periode : "formation", "stage-1" ou "stage-2"
     domaine : un « id » de la liste des domaines ci-dessus
     date    : "AAAA-MM" (sert à trier, la plus récente en premier)
     images  : [{ src: "images/…png", legende: "…" }]
     documents : [{ nom: "…", url: "documents/…pdf", type: "PDF" }]
  */
  realisations: [
    {
      id: "boite-a-idees-annuaire",
      titre: "Boîte à idées et annuaire Active Directory sur l'intranet",
      resume:
        "Ajout de deux fonctionnalités à l'intranet d'Alsymex : une boîte à idées qui reconnaît automatiquement l'utilisateur Windows, et un annuaire qui interroge l'Active Directory.",
      organisation: "Alsymex",
      periode: "stage-1",
      domaine: "developpement",
      date: "2026-06",
      dates: "Juin 2026",
      technologies: [
        "PHP",
        "MVC",
        "PDO",
        "MySQL",
        "Active Directory",
        "LDAP",
        "HTML",
        "CSS",
        "JavaScript",
        "Script batch",
        "Caddy",
      ],
      competences: ["incidents", "presence-en-ligne"],
      e6: false,
      liens: [],
      images: [
        {
          src: "images/boite-a-idees/01-accueil-intranet.jpg",
          legende:
            "Page d'accueil de l'intranet, avec l'accès à la boîte à idées en bas à droite",
        },
        {
          src: "images/boite-a-idees/02-formulaire.jpg",
          legende:
            "Formulaire de la boîte à idées : le prénom est récupéré automatiquement",
        },
        {
          src: "images/boite-a-idees/03-v1-annuaire.jpg",
          legende:
            "Première version : annuaire et boîte à idées réunis dans une même interface",
        },
        {
          src: "images/boite-a-idees/04-v1-recherche.jpg",
          legende:
            "Première version : recherche d'une personne dans l'annuaire",
        },
        {
          src: "images/boite-a-idees/05-v1-boite-a-idees.jpg",
          legende: "Première version : onglet Boîte à idées",
        },
        {
          src: "images/boite-a-idees/06-accueil-final.jpg",
          legende:
            "Version finale : l'annuaire s'ouvre depuis son icône sur la page d'accueil",
        },
        {
          src: "images/boite-a-idees/07-annuaire-modale.jpg",
          legende: "Version finale : l'annuaire en fenêtre modale",
        },
        {
          src: "images/boite-a-idees/08-annuaire-resultat.jpg",
          legende: "Résultat d'une recherche dans l'Active Directory",
        },
      ],
      documents: [
        {
          nom: "Documentation complète du projet",
          url: "documents/boite-a-idees-annuaire-alsymex.pdf",
          type: "PDF",
        },
      ],
      texte: `
        <h2>Contexte</h2>
        <p>Pendant mon stage chez Alsymex, j'ai ajouté deux fonctionnalités à l'intranet
        de l'entreprise, une application web en PHP construite sur une architecture MVC
        développée en interne. Je devais donc m'intégrer dans un code existant, sans en
        casser le fonctionnement.</p>
        <ul>
          <li><strong>Une boîte à idées</strong> : les salariés peuvent proposer une
          amélioration, signaler un problème ou suggérer une idée, sans avoir à saisir leur
          identité.</li>
          <li><strong>Un annuaire</strong> : une recherche par nom ou prénom dans
          l'Active Directory, qui affiche l'e-mail et les numéros de téléphone. Il
          remplace l'ancien annuaire, tenu dans un fichier Excel.</li>
        </ul>

        <h2>Démarche</h2>
        <h3>1. S'intégrer dans l'architecture MVC</h3>
        <p>J'ai ajouté de nouvelles routes dans le contrôleur frontal
        (<code>public/index.php</code>), des méthodes dans le contrôleur du site, une vue
        pour le formulaire et un modèle pour les accès à la base de données. La boîte à
        idées s'active ou se désactive depuis le fichier de configuration, sans toucher au
        code HTML.</p>

        <h3>2. Identifier automatiquement l'utilisateur</h3>
        <p>À l'ouverture de session Windows, un script batch envoie le nom de session
        (<code>%USERNAME%</code>) à l'application. Le serveur interroge alors l'Active
        Directory en LDAP pour récupérer le prénom, le nom et l'e-mail, puis enregistre
        l'utilisateur et l'adresse IP de son poste dans MySQL. Quand il ouvre la boîte à
        idées, l'application le retrouve grâce à son adresse IP et l'accueille par son
        prénom.</p>

        <h3>3. Enregistrer les idées de façon sécurisée</h3>
        <p>La base contient deux tables : <code>users</code> et <code>ideas</code>. Toutes
        les requêtes passent par des <strong>requêtes préparées PDO</strong>. Le contrôleur
        refuse les champs vides et n'accepte que les catégories prévues (amélioration,
        bug, nouvelle idée, organisation, autre).</p>

        <h3>4. Soigner l'interface</h3>
        <p>Côté page d'accueil, j'ai créé un panneau coulissant avec une animation de
        particules en JavaScript (Canvas) et une bulle d'aide. Le formulaire utilise un
        effet de verre dépoli et s'adapte à toutes les tailles d'écran. Après l'envoi,
        l'onglet se ferme automatiquement.</p>

        <h3>5. Faire évoluer le projet à la demande du service informatique</h3>
        <p>Dans la première version, l'annuaire et la boîte à idées étaient regroupés dans
        une même interface à onglets. Après un rendez-vous avec le service informatique,
        on m'a demandé de les séparer : chaque fonctionnalité a maintenant son propre code,
        et l'annuaire s'ouvre en fenêtre modale directement sur la page d'accueil. Le code
        est plus clair et plus simple à maintenir.</p>

        <h2>Difficultés rencontrées</h2>
        <ul>
          <li>Comprendre une architecture MVC que je n'avais pas écrite.</li>
          <li>Corriger les chemins des fichiers CSS, JavaScript et images.</li>
          <li>Activer l'extension LDAP de PHP et réussir la connexion à l'Active Directory.</li>
          <li>Relier le nom de session Windows, l'adresse IP et l'utilisateur en base.</li>
        </ul>

        <h2>Sécurité et améliorations possibles</h2>
        <p>La connexion LDAP demande un compte autorisé à lire l'annuaire. En production,
        il vaudrait mieux un <strong>compte de service dédié</strong>, avec uniquement le
        droit de lecture, et des identifiants stockés hors du code (variables
        d'environnement). D'autres évolutions sont possibles : une interface
        d'administration pour suivre et valider les idées, des notifications, ou une
        authentification Windows intégrée à la place de l'adresse IP.</p>

        <h2>Bilan</h2>
        <p>Ce projet m'a fait découvrir une application MVC en environnement professionnel
        et l'interaction avec un Active Directory. J'ai progressé en débogage, en
        organisation du code et en conception d'interfaces, et j'ai appris à faire évoluer
        mon travail selon les retours du service informatique.</p>
      `,
    },
    {
      id: "theme-ete-2026",
      titre:
        "Thème « Summer 2026 » interactif pour la page d'accueil de l'intranet",
      resume:
        "Création du thème estival de la page d'accueil d'Alsymex : une illustration pleine de références à l'été, avec des zones cliquables qui ouvrent une fenêtre d'information, parfois en musique.",
      organisation: "Alsymex",
      periode: "stage-1",
      domaine: "web",
      date: "2026-06",
      dates: "Juin 2026",
      technologies: ["PHP", "HTML", "CSS", "JavaScript"],
      competences: ["incidents", "presence-en-ligne"],
      e6: false,
      liens: [],
      images: [
        {
          src: "images/theme-ete/01-fond-ete.jpg",
          legende:
            "L'illustration de fond du thème, remplie de références à l'été",
        },
        {
          src: "images/theme-ete/02-zones-cliquables.jpg",
          legende:
            "Les zones cliquables, laissées visibles en rouge pendant le développement",
        },
        {
          src: "images/theme-ete/03-popup.jpg",
          legende:
            "La fenêtre d'information en verre dépoli après un clic sur une référence",
        },
      ],
      documents: [
        {
          nom: "Documentation du thème Summer 2026 (démarche et code)",
          url: "documents/theme-ete-2026/index.html",
          type: "page web",
        },
      ],
      texte: `
        <h2>Contexte</h2>
        <p>La page d'accueil de l'intranet d'Alsymex change de thème au fil de l'année :
        Noël, Pâques, Halloween, poisson d'avril, Saint-Valentin… Pour terminer mon stage,
        mon maître de stage m'a confié le thème de l'été 2026.</p>
        <p>Il avait préparé une illustration de la page d'accueil remplie de références qui
        rappellent l'été : Orangina et la Lambada, les cahiers de vacances, Camping Paradis,
        un requin, un parasol… L'idée : que chaque référence devienne cliquable.</p>

        <h2>Démarche</h2>
        <h3>1. Créer le thème dans l'application</h3>
        <p>J'ai créé un nouveau thème <code>summer-2026</code> dans
        <code>assets/themes/summer-2026</code>. Les zones cliquables ne s'affichent que si
        la fonctionnalité est activée dans la configuration du thème
        (<code>$theme['features']['hotspots']</code>).</p>

        <h3>2. Placer les zones cliquables</h3>
        <p>Chaque référence est une zone HTML (<code>div.hotspot</code>) qui porte ses
        informations dans des attributs <code>data-</code> : titre, description, image et
        éventuellement un son. Les zones sont placées sur l'image en CSS, avec des
        positions et des tailles en pourcentages. Pendant le développement, je les ai
        laissées visibles en rouge pour bien les ajuster. En production, le CSS les rend
        invisibles : l'utilisateur doit les découvrir.</p>

        <h3>3. Afficher la fenêtre d'information en JavaScript</h3>
        <p>Un script parcourt toutes les zones et leur ajoute un écouteur de clic. Au clic,
        il remplit une fenêtre en verre dépoli (<em>glassmorphism</em>) avec le titre, la
        description et l'image de la référence. Si la zone a un son, la musique se lance :
        la Lambada pour Orangina, les Dents de la mer pour le requin… Le script arrête la
        musique précédente avant d'en lancer une nouvelle.</p>

        <h3>4. Ajouter un easter egg</h3>
        <p>Des boutons cachés dans le décor font apparaître des cartes à collectionner qui
        représentent, de façon humoristique, les membres de la DSI des différents sites
        d'Alsymex.</p>

        <h2>Résultat</h2>
        <p>Le thème rend la page d'accueil plus vivante et donne envie aux salariés de
        l'explorer. Il suit le même fonctionnement que les autres thèmes saisonniers : il
        s'active et se désactive par la configuration, sans toucher au reste du site.</p>

        <h2>Bilan</h2>
        <p>Ce projet m'a appris à manipuler le DOM en JavaScript, à gérer des événements
        et des sons, et à positionner précisément des éléments sur une image en CSS. Il
        m'a aussi montré qu'un intranet peut participer à la vie et à l'ambiance d'une
        entreprise.</p>
        <p>Deux points m'ont posé le plus de difficultés : la mise en place de la
        fenêtre d'information (popup), et faire en sorte que les zones cliquables
        restent toujours au même endroit sur l'image, quelle que soit la taille de
        l'écran.</p>
      `,
    },
    {
      id: "album-photo-m2l",
      titre: "Album photo en ligne pour la Maison des Ligues (M2L)",
      resume:
        "Application web PHP en MVC qui permet aux associations sportives de la M2L de publier des photos par album, de les commenter et de les modérer selon trois niveaux d'accès.",
      organisation:
        "Maison des Ligues de Lorraine (contexte fictif du BTS SIO)",
      periode: "formation",
      domaine: "developpement",
      date: "2026-11",
      dates: "Novembre 2026",
      technologies: [
        "PHP 8",
        "MVC",
        "PDO",
        "MySQL",
        "HTML",
        "CSS",
        "Git",
        "GitHub",
      ],
      competences: ["patrimoine", "mise-a-disposition"],
      e6: false,
      liens: [],
      images: [
        {
          src: "images/album-m2l/01-galerie-publique.jpg",
          legende:
            "Galerie publique : les photos classées par album sportif, avec des onglets pour changer d'album",
        },
        {
          src: "images/album-m2l/00-mcd.jpg",
          legende:
            "Modèle conceptuel de données (MCD) : utilisateur, page, photo et commentaire",
        },
        {
          src: "images/album-m2l/00-mld.jpg",
          legende: "Modèle logique de données (MLD)",
        },
        {
          src: "images/album-m2l/02-connexion.jpg",
          legende: "Formulaire de connexion",
        },
        {
          src: "images/album-m2l/03-inscription.jpg",
          legende:
            "Formulaire d'inscription : un nouveau compte reçoit le rôle membre",
        },
        {
          src: "images/album-m2l/09-ajout-photo.jpg",
          legende: "Ajout d'une photo : JPG, PNG ou WEBP, 5 Mo maximum",
        },
        {
          src: "images/album-m2l/04-detail-photo-visiteur.jpg",
          legende:
            "Visiteur : il lit la photo et les commentaires, mais doit se connecter pour commenter",
        },
        {
          src: "images/album-m2l/05-detail-photo-membre.jpg",
          legende:
            "Membre : il peut commenter et demander la suppression de sa propre photo",
        },
        {
          src: "images/album-m2l/07-detail-commentaires-admin.jpg",
          legende:
            "Administrateur : suppression immédiate et modération des commentaires",
        },
        {
          src: "images/album-m2l/08-administration-albums.jpg",
          legende:
            "Administration : création, modification et suppression des albums vides",
        },
      ],
      documents: [
        {
          nom: "Documentation technique complète, avec le plan de tests",
          url: "documents/album-photo-m2l/index.html",
          type: "page web",
        },
      ],
      texte: `
        <h2>Contexte</h2>
        <p>La Maison des Ligues de Lorraine (M2L) accueille des associations sportives.
        Elle souhaite un album photo en ligne pour partager les photos de leurs
        compétitions et événements. Les visiteurs consultent les photos par album
        (football, basketball, hockey sur glace…), les membres publient et commentent, et
        les administrateurs modèrent.</p>

        <h2>Conception</h2>
        <p>J'ai d'abord conçu la base de données (MCD puis MLD) autour de quatre tables :
        <code>utilisateur</code>, <code>page</code> (les albums), <code>photo</code> et
        <code>commentaire</code>. Chaque photo appartient à un album et à un auteur ;
        chaque commentaire concerne une photo.</p>
        <p>L'application suit une architecture <strong>MVC</strong> : un routeur unique
        (<code>public/index.php</code>), des contrôleurs qui vérifient les données et les
        droits, des modèles qui contiennent toutes les requêtes SQL, et des vues pour
        l'affichage.</p>

        <h2>Trois niveaux d'accès</h2>
        <table>
          <thead><tr><th>Action</th><th>Visiteur</th><th>Membre</th><th>Administrateur</th></tr></thead>
          <tbody>
            <tr><td>Voir les albums, les photos et les commentaires</td><td>Oui</td><td>Oui</td><td>Oui</td></tr>
            <tr><td>Publier des photos et des commentaires</td><td>Non</td><td>Oui</td><td>Oui</td></tr>
            <tr><td>Demander la suppression de ses publications</td><td>Non</td><td>Oui</td><td>Oui</td></tr>
            <tr><td>Voir les contenus en cours de suppression</td><td>Non</td><td>Non</td><td>Oui</td></tr>
            <tr><td>Supprimer immédiatement, gérer les albums</td><td>Non</td><td>Non</td><td>Oui</td></tr>
          </tbody>
        </table>
        <p>Les droits sont vérifiés <strong>côté serveur</strong>, dans les contrôleurs :
        masquer un bouton dans la page ne suffit pas à protéger une action.</p>

        <h2>Suppression différée de 15 jours</h2>
        <p>Quand un membre supprime une photo ou un commentaire, le contenu passe au statut
        <code>en_attente</code> : il disparaît pour le public mais reste visible par
        l'administrateur avec la mention « En cours de suppression ». Un
        <strong>événement MySQL</strong> planifié supprime définitivement ces contenus
        après 15 jours. Les commentaires d'une photo supprimée disparaissent avec elle grâce
        à la clé étrangère <code>ON DELETE CASCADE</code>.</p>

        <h2>Sécurité</h2>
        <ul>
          <li><strong>Injections SQL</strong> : requêtes préparées PDO avec paramètres nommés.</li>
          <li><strong>XSS</strong> : tout ce que saisit l'utilisateur est échappé à l'affichage avec <code>htmlspecialchars()</code>.</li>
          <li><strong>CSRF</strong> : un jeton sur chaque formulaire qui modifie des données, déconnexion comprise.</li>
          <li><strong>Mots de passe</strong> : hachés avec <code>password_hash()</code>, 10 caractères minimum.</li>
          <li><strong>Sessions</strong> : cookies HttpOnly et SameSite, identifiant renouvelé à la connexion.</li>
          <li><strong>Envoi d'images</strong> : type réel du fichier vérifié (pas seulement l'extension), taille et dimensions limitées, nom aléatoire, stockage hors du dossier public.</li>
        </ul>

        <h2>Tests</h2>
        <p>J'ai rédigé un plan de 22 tests. Parmi eux :</p>
        <ul>
          <li>un fichier texte renommé en <code>.jpg</code> est refusé ;</li>
          <li>un membre qui tente de supprimer la photo d'un autre reçoit une erreur 403 ;</li>
          <li><code>' OR '1'='1</code> dans le formulaire de connexion ne permet pas de se connecter ;</li>
          <li><code>&lt;script&gt;alert(1)&lt;/script&gt;</code> dans un commentaire ne s'exécute pas.</li>
        </ul>

        <h2>Bilan</h2>
        <p>Ce projet m'a permis de construire une application complète en MVC, de la base
        de données jusqu'à l'interface, et de mettre en pratique les protections étudiées
        en BTS SIO. Le code est versionné avec Git et publié sur GitHub.</p>
      `,
    },
    {
      id: "portfolio",
      titre: "Mon portfolio en HTML et JavaScript",
      resume:
        "Conception et publication de ce site sur GitHub Pages, en HTML, CSS et JavaScript, sans outil de construction.",
      organisation: "Projet personnel, épreuve E5",
      periode: "formation",
      domaine: "web",
      date: "2026-11",
      dates: "Novembre – décembre 2026",
      technologies: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      competences: ["presence-en-ligne", "developpement-pro"],
      e6: false,
      liens: [],
      images: [],
      documents: [],
      texte: `
        <h2>Objectif</h2>
        <p>Présenter mon parcours et mes réalisations pour l'épreuve E5
        du BTS SIO, sur un site accessible depuis internet.</p>

        <h2>Choix techniques</h2>
        <ul>
          <li>Tout le contenu est réuni dans un seul fichier, <code>donnees.js</code>.</li>
          <li>Le fichier <code>app.js</code> génère les pages et le tableau des
          compétences à partir de ces données : le tableau est donc toujours à jour.</li>
          <li>Le site est hébergé gratuitement sur GitHub Pages.</li>
        </ul>

        <h2>Bilan</h2>
        <p>Pour ce projet, j'ai choisi de créer mon site en HTML, CSS et JavaScript
        plutôt qu'avec un CMS comme WordPress, pour garder la main sur le code et
        l'héberger sur GitHub Pages. Je me suis appuyé sur une IA comme assistant de
        développement : j'ai défini le contenu, la structure des pages, le style et les
        projets à présenter, puis j'ai fait évoluer le site au fil de mes demandes.</p>
        <p>Ce projet m'a appris à organiser un site en séparant les données
        (<code>donnees.js</code>) de leur affichage (<code>app.js</code>). C'est la même
        logique que l'architecture MVC découverte en stage. J'ai aussi appris à publier
        un site avec GitHub Pages et à présenter mon travail de façon claire pour un
        lecteur extérieur.</p>
        <p>Avec le recul, utiliser une IA m'a fait gagner du temps, mais j'ai dû relire
        et comprendre le code pour pouvoir le modifier et l'expliquer.</p>
      `,
    },
  ],

  /* ---------- Stages ---------- */
  stages: {
    introduction:
      "Mes expériences en entreprise pendant le BTS SIO : l'organisme d'accueil, les missions confiées, les difficultés rencontrées et ce que j'en retiens.",
    texte: `
      <h2>Stage de 1re année : Alsymex</h2>
      <p>Stage de développeur web effectué en juin 2026 (6 semaines).</p>
      <h3>L'organisme d'accueil</h3>
      <p>Filiale du groupe ALCEN, Alsymex est une entreprise française de taille moyenne
      qui travaille pour la Défense, l'Énergie et la Grande Science. Elle conçoit,
      fabrique, assemble, met en service et entretient des assemblages mécaniques
      complexes et des systèmes multi-technologies, pour de grands programmes industriels
      et scientifiques en France et dans le monde. L'innovation est au cœur de sa
      stratégie : nouveaux procédés de fabrication et intégration de technologies
      avancées.</p>
      <p>J'ai travaillé avec la DSI, sur l'intranet de l'entreprise : une application
      web en PHP construite sur une architecture MVC développée en interne et reliée à
      l'Active Directory de l'entreprise.</p>
      <p>J'ai effectué mon stage sur le site de Tarbes, au sein de la DSI locale, une
      équipe de 4 personnes.</p>
      <h3>Missions et tâches réalisées</h3>
      <ul>
        <li><a href="#/projets/boite-a-idees-annuaire">Boîte à idées et annuaire Active Directory sur l'intranet</a></li>
        <li><a href="#/projets/theme-ete-2026">Thème « Summer 2026 » interactif pour la page d'accueil</a></li>
      </ul>
      <h3>Une problématique rencontrée et sa solution</h3>
      <p><strong>La situation</strong> : en arrivant, j'ai dû travailler dans le code de
      l'intranet d'Alsymex, construit sur une architecture MVC. Je n'avais encore jamais
      travaillé avec ce type d'architecture. On m'a aussi demandé de créer un annuaire
      dynamique pour remplacer l'ancien annuaire, tenu dans un fichier Excel.</p>
      <p><strong>Ma démarche</strong> : je me suis appuyé sur une IA pour me faire
      expliquer le fonctionnement du MVC : le rôle du routeur, des contrôleurs, des
      modèles et des vues. Une fois l'architecture comprise, j'ai pu y intégrer mes
      propres routes, contrôleurs et vues sans casser l'existant. Pour l'annuaire, j'ai
      appris le fonctionnement du protocole LDAP, puis j'ai connecté l'application à
      l'Active Directory de l'entreprise : la recherche interroge directement
      l'annuaire de l'entreprise au lieu d'un fichier à mettre à jour à la main.</p>
      <p><strong>Les outils mobilisés</strong> : PHP et son extension LDAP, l'Active
      Directory, MySQL, Visual Studio Code, une IA pour l'auto-formation.</p>
      <p><strong>Le résultat</strong> : l'annuaire Excel est remplacé par un annuaire
      toujours à jour, accessible depuis la page d'accueil de l'intranet.</p>
      <h3>Bilan professionnel</h3>
      <ul>
        <li><strong>Sur le plan technique</strong> : j'ai découvert l'architecture MVC
        dans un vrai projet d'entreprise, le protocole LDAP et l'Active Directory, et
        j'ai progressé en JavaScript et en débogage.</li>
        <li><strong>Sur le plan humain</strong> : j'ai appris à m'adapter à un code que je
        n'avais pas écrit, à me former seul quand il le fallait, et à faire évoluer mon
        travail selon les retours du service informatique.</li>
      </ul>
      <p>Pour mon projet professionnel, ce stage m'a surtout appris à apprendre et à
      comprendre l'environnement dans lequel je travaille avant d'agir.</p>
      <p>J'ai aussi découvert le quotidien d'une DSI : une grande partie de son travail
      consiste à aider les salariés à résoudre leurs problèmes informatiques. Cela m'a
      montré que je préfère me concentrer sur le développement d'applications plutôt
      que sur l'assistance aux utilisateurs, et m'a confirmé dans mon choix de
      l'option SLAM.</p>

      <h3>Attestation de stage</h3>
      <p>${AC("dépose ton attestation de stage dans documents/ et mets son lien ici")}</p>

      <h2>Stage de 2e année</h2>
      <p>Mon stage de 2e année aura lieu <strong>du 4 janvier au 6 février 2027</strong>
      (5 semaines). Je présenterai ici l'entreprise d'accueil, mes
      missions et mon bilan à l'issue du stage.</p>
      <h3>Attestation de stage</h3>
      <p>Elle sera ajoutée à la fin du stage.</p>
    `,
  },

  /* ---------- CV ---------- */
  cv: {
    profil:
      "Étudiant en BTS SIO passionné par l'informatique et le développement web. J'aime apprendre de nouvelles technologies, travailler en équipe et mener des projets concrets.",
    experiences: [
      {
        dates: "Janvier – février 2027",
        poste: "Stage de 2e année de BTS SIO",
        lieu: "Du 4 janvier au 6 février 2027 (5 semaines)",
        precision: "Entreprise d'accueil présentée à l'issue du stage",
        missions: [],
      },
      {
        dates: "Juin 2025 et juin 2026",
        poste: "Stage de développeur web",
        lieu: "Alsymex",
        precision: "Deux stages de 6 semaines",
        missions: [],
      },
      {
        dates: "Depuis février 2026",
        poste: "Réserviste opérationnel",
        lieu: "Armée de Terre",
        precision: "Contrat de 3 ans",
        missions: ["Formation militaire initiale du réserviste (FGIR)"],
      },
      {
        dates: "2024",
        poste: "Serveur et préparateur de desserts",
        lieu: "Terrasse Gourmande",
        precision: "",
        missions: [
          "Service en salle",
          "Préparation des desserts",
          "Accueil des clients",
        ],
      },
    ],
    formations: [
      {
        dates: "2025 – 2027",
        diplome:
          "BTS SIO – Services informatiques aux organisations, option SLAM (en cours)",
        lieu: "",
      },
      {
        dates: "2024 – 2025",
        diplome:
          "BTS CIEL – Cybersécurité, informatique et réseaux, électronique",
        lieu: "",
      },
      {
        dates: "2024",
        diplome: "Baccalauréat STI2D, spécialité SIN",
        lieu: "",
      },
      {
        dates: "2021",
        diplome: "Diplôme national du brevet, mention Très bien",
        lieu: "",
      },
    ],
    competences: [
      {
        domaine: "Développement",
        texte:
          "HTML, CSS, JavaScript, PHP, Java, SQL. AJAX en cours d'apprentissage.",
      },
      { domaine: "Systèmes", texte: "Windows, Linux, Active Directory, LDAP." },
      {
        domaine: "Outils",
        texte: "GitHub, Visual Studio Code, XAMPP, WAMP, phpMyAdmin.",
      },
    ],
    langues: ["Français : langue maternelle", "Anglais : niveau intermédiaire"],
    savoir_etre: ["Esprit d'équipe", "Polyvalence"],
    centres_interet: [
      "Hockey sur roller (vice-champion de France)",
      "Informatique et développement",
      "Automobile",
    ],
    permis: "Permis B",
  },

  /* ---------- Page BTS SIO ---------- */
  bts: {
    introduction:
      "Le BTS Services informatiques aux organisations forme en deux ans des techniciens supérieurs en informatique, capables de répondre aux besoins numériques d'une entreprise, d'une association ou d'une administration.",
    texte: `
      <h2>Une formation, deux options</h2>
      <p>Le premier semestre est commun à tous les étudiants. Chacun choisit ensuite une option :</p>
      <ul>
        <li><strong>SLAM</strong>, <em>Solutions logicielles et applications métiers</em> :
        conception, développement et maintenance d'applications. C'est l'option que j'ai choisie.</li>
        <li><strong>SISR</strong>, <em>Solutions d'infrastructure, systèmes et réseaux</em> :
        installation, administration et sécurisation des équipements, des serveurs et des réseaux.</li>
      </ul>
      <h2>Ce que j'apprends en option SLAM</h2>
      <ul>
        <li>analyser le besoin d'un utilisateur et le traduire en fonctionnalités ;</li>
        <li>concevoir et exploiter une base de données ;</li>
        <li>développer des applications (web, logicielles) et les tester ;</li>
        <li>maintenir et faire évoluer une application existante ;</li>
        <li>protéger les données et sécuriser les développements.</li>
      </ul>
      <h2>Les trois blocs de compétences professionnelles</h2>
      <table>
        <thead><tr><th>Bloc</th><th>Intitulé</th><th>Épreuve</th></tr></thead>
        <tbody>
          <tr><td>Bloc 1</td><td>Support et mise à disposition de services informatiques</td><td>E5</td></tr>
          <tr><td>Bloc 2</td><td>Conception et développement d'applications (option SLAM)</td><td>E6</td></tr>
          <tr><td>Bloc 3</td><td>Cybersécurité des services informatiques</td><td>E7</td></tr>
        </tbody>
      </table>
      <p>Ce portfolio est le support de l'épreuve E5 : chaque réalisation y est reliée
      aux compétences du bloc 1 qu'elle mobilise. Le <a href="#/competences">tableau des
      compétences</a> en donne la vue d'ensemble.</p>
      <h2>Les stages</h2>
      <p>La formation comprend deux périodes de stage en entreprise, une par année.
      Je les présente dans ma <a href="#/stages">page Stages</a>.</p>
      <h2>Les débouchés</h2>
      <p>Après un BTS SIO option SLAM, on peut travailler comme développeur
      d'applications, développeur web ou technicien d'études, ou poursuivre ses
      études en licence professionnelle, en BUT informatique ou en école spécialisée.</p>
    `,
  },

  /* ---------- Développement professionnel (compétence 6 du bloc 1) ---------- */
  developpement_pro: {
    introduction:
      "Comment je me forme, comment je gère mon identité professionnelle et comment je construis mon projet professionnel.",
    texte: `
      <h2>Mon projet professionnel</h2>
      <p>Après le BTS SIO, je veux poursuivre mes études en bac +3, puis peut-être en
      bac +5 selon mon évolution. Mon objectif est d'arriver dans le monde du travail
      avec des compétences solides et une idée claire du métier que je veux exercer.</p>
      <p>Mes stages vont dans ce sens : chez Alsymex, j'ai travaillé comme développeur
      web sur l'intranet de l'entreprise, ce qui correspond à l'option SLAM et au métier
      de développeur d'applications.</p>
      <p>Pour cela, je vise une poursuite d'études dans un établissement à Castres :
      probablement un bac +3, puis peut-être un bac +5 selon la façon dont je me sens
      dans la formation.</p>

      <h2>Mon parcours de formation</h2>
      <p>Avant le BTS SIO, j'ai obtenu un bac STI2D spécialité SIN, puis j'ai suivi une
      année de BTS CIEL. Je me suis ensuite réorienté vers le BTS SIO option SLAM pour
      me concentrer sur le développement d'applications.</p>

      <h2>Mon environnement d'apprentissage</h2>
      <p>Pendant mes stages, j'ai appris beaucoup en autonomie : comprendre une
      architecture MVC que je n'avais pas écrite, connecter une application à un Active
      Directory en LDAP, déboguer des chemins de fichiers… Mes outils au quotidien :
      Visual Studio Code, GitHub, XAMPP et phpMyAdmin.</p>
      <p>Quand je rencontre une technologie que je ne connais pas, je me forme en
      autonomie. En stage, je me suis appuyé sur une IA pour me faire expliquer le
      fonctionnement de l'architecture MVC, puis j'ai appris le protocole LDAP pour
      connecter l'intranet à l'Active Directory. Je vérifie ensuite ce que j'apprends
      en le mettant en pratique directement dans le code.</p>

      <h2>Mon identité professionnelle</h2>
      <p>Mon code est publié sur mon profil GitHub,
      <a href="https://github.com/7AINE" rel="noopener me">github.com/7AINE</a>, et ce
      portfolio présente mon parcours.</p>
      <p>${AC("le lien vers ton profil LinkedIn, si tu en as un")}</p>
    `,
  },

  /* ---------- Contact ---------- */
  contact: {
    introduction:
      "Pour une proposition de stage, une question sur une réalisation ou un échange sur mon parcours, le plus simple est de m'écrire.",
  },
};
