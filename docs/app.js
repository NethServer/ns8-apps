"use strict";

const UI = {
  en: {
    search: "Search apps, developers, categories…",
    tagline: "Every NethServer 8 app you can install from a software repository, official and community, in one place.",
    apps: "apps", developers: "developers", repositories: "repositories", updated: "updated",
    byCategory: "Browse by category", byRepo: "Browse by repository",
    recent: "Recently updated", popular: "Most starred", seeAll: "See all",
    all: "All apps", category: "Category", repository: "Repository",
    filters: "Filters", official: "Official only", showTesting: "Show testing versions", clear: "Clear filters",
    sort: { stars: "Most stars", name: "Name", updated: "Last update" , quality: "Best quality" },
    noResult: "No app matches these filters.", back: "← All apps",
    variants: (n) => `${n} variants`, versionsCol: "Stable", testingCol: "Testing",
    devCol: "Developer", repoCol: "Repository", updatedCol: "Updated",
 officialBadge: "Official",
    code: "Source code", docs: "Documentation", bugs: "Report a bug", releases: "Releases", site: "Developer's site",
    history: "Stable", install: "Install on NS8", noVersion: "no release yet",
    stepOfficial: (n) => `Available by default: open the Software Center, search ${n} and click Install.`,
    stepEnableForge: "Open Software Center › Settings › Software repositories and enable NethForge.",
    stepAddRepo: "Open Software Center › Settings › Software repositories and click Add repository.",
    repoName: "Name:", repoUrl: "URL:",
    stepTesting: "Tick “Enable testing”: this app has no stable release yet.",
    stepInstall: (n) => `Back in the Software Center, search ${n} and click Install.`,
    quality: "Quality", howTo: "How to improve", checks: {"repository": "Published in a software repository", "topic": "GitHub topic “ns8”", "categories": "Standard categories", "logo": "Logo", "screenshots": "Screenshots", "description": "Description of 60+ characters", "translations": "Translated description", "docs": "Documentation and bug links", "min_core": "Minimum core label", "license": "License file"},
    techUi: {"tech": "Technical details", "package": "Package", "rootless": "Runs rootless", "rootfull": "Runs as root", "images": "Container images", "permissions": "Permissions", "noPermissions": "none", "ports": "Ports reserved", "volumes": "Volumes", "tcp": "TCP", "udp": "UDP", "rootfullPerm": "Unlimited access to its node", "generic": "Role {role} of {module} {where}", "coreRoles": {"reader": "Read the configuration and status of {module} {where}", "owner": "Run any action of {module} {where}"}, "roles": {"node_reader": "Read the configuration and status of its node", "node_fwadm": "Open ports and change the firewall of its node", "node_portsadm": "Reserve extra network ports on its node", "node_tunadm": "Create network tunnels and change the firewall of its node", "cluster_reader": "Read the configuration and status of the cluster", "cluster_accountconsumer": "Connect to a user domain to read users and groups", "cluster_accountprovider": "Act as a user domain provider for the cluster", "traefik_routeadm": "Publish and remove web routes {where}", "traefik_certadm": "Request and manage TLS certificates {where}", "traefik_fulladm": "Full control of web routes and TLS certificates {where}", "mail_mailadm": "Read all mailboxes and the mail configuration, change relay and always-BCC rules {where}", "openldap_domadm": "Create, change and delete OpenLDAP users and groups {where}", "samba_domadm": "Create, change and delete Samba users and groups {where}", "nethvoice-proxy_routeadm": "Manage SIP routes of the voice proxy {where}", "nethvoice-proxy_trunkadm": "Manage SIP trunks of the voice proxy {where}", "nethvoice_pbookreader": "Read the NethVoice phonebook database credentials {where}"}, "scope": {"node": "on the default instance of its node at installation time", "any": "on any instance", "cluster": "on the default instance of the cluster at installation time"}, "nodeId": "node {id}"},
    stale: "unmaintained", staleTip: "No stable release for over a year",
    altUrl: "Alternative URL, if the first one does not work:",
    copy: "Copy", copied: "Copied", minCore: "Needs core", sortLabel: "Sort", archived: "archived",
    footer: (d) => `Data crawled from GitHub on ${d}. Stars are the stars of each app's source repository.`,
    rangeAll: "All", lastDays: (n) => `${n} days`, perDay: "one point per day", modulesCount: (n) => `${n} module${n > 1 ? "s" : ""}`, teamName: "NethServer team", orgBadge: "organization", statsNav: "Statistics", catalogNav: "Catalog", statsTitle: "Statistics", statsIntro: (d) => `How the catalog grew since ${d}, one point per day.`, modules: "modules", distinctApps: "distinct apps", growth: "Modules in the catalog", perSource: "Where modules are published", srcCommunity: "Community repositories", perDev: "Per developer", arrivals: "New modules", trend: "Trend", inDays: (n, d) => `${n} in ${d} days`, removed: "removed", relCount: "stable releases", relCol: "Releases", lastWeek: "Last week", relNote: "A release is a new stable version seen in the catalog. Trend: releases per full week, Monday to Sunday.", statsError: "Could not load stats.json",
  },
  fr: {
    search: "Chercher une app, un développeur, une catégorie…",
    tagline: "Toutes les applications NethServer 8 installables depuis un dépôt logiciel, officielles et communautaires, au même endroit.",
    apps: "apps", developers: "développeurs", repositories: "dépôts", updated: "mis à jour",
    byCategory: "Parcourir par catégorie", byRepo: "Parcourir par dépôt",
    recent: "Mises à jour récentes", popular: "Les plus étoilées", seeAll: "Tout voir",
    all: "Toutes les apps", category: "Catégorie", repository: "Dépôt",
    filters: "Filtres", official: "Officielles seulement", showTesting: "Afficher les versions testing", clear: "Effacer les filtres",
    sort: { stars: "Plus d'étoiles", name: "Nom", updated: "Dernière mise à jour" , quality: "Meilleure qualité" },
    noResult: "Aucune app ne correspond à ces filtres.", back: "← Toutes les apps",
    variants: (n) => `${n} variantes`, versionsCol: "Stable", testingCol: "Testing",
    devCol: "Développeur", repoCol: "Dépôt", updatedCol: "Mise à jour",
 officialBadge: "Officiel",
    code: "Code source", docs: "Documentation", bugs: "Signaler un bug", releases: "Versions", site: "Site du développeur",
    history: "Stable", install: "Installer sur NS8", noVersion: "pas encore de release",
    stepOfficial: (n) => `Disponible par défaut : ouvrir le Software Center, chercher ${n} et cliquer sur Installer.`,
    stepEnableForge: "Ouvrir Software Center › Paramètres › Dépôts logiciels et activer NethForge.",
    stepAddRepo: "Ouvrir Software Center › Paramètres › Dépôts logiciels et cliquer sur Ajouter un dépôt.",
    repoName: "Nom :", repoUrl: "URL :",
    stepTesting: "Cocher « Activer testing » : cette app n'a pas encore de version stable.",
    stepInstall: (n) => `De retour dans le Software Center, chercher ${n} et cliquer sur Installer.`,
    quality: "Qualité", howTo: "Comment améliorer", checks: {"repository": "Publiée dans un dépôt logiciel", "topic": "Topic GitHub « ns8 »", "categories": "Catégories standard", "logo": "Logo", "screenshots": "Captures d'écran", "description": "Description de 60 caractères ou plus", "translations": "Description traduite", "docs": "Liens documentation et bugs", "min_core": "Label core minimum", "license": "Fichier de licence"},
    techUi: {"tech": "Détails techniques", "package": "Paquet", "rootless": "Tourne sans root", "rootfull": "Tourne en root", "images": "Images de conteneur", "permissions": "Droits", "noPermissions": "aucun", "ports": "Ports réservés", "volumes": "Volumes", "tcp": "TCP", "udp": "UDP", "rootfullPerm": "Accès illimité à son nœud", "generic": "Rôle {role} de {module} {where}", "coreRoles": {"reader": "Lire la configuration et l'état de {module} {where}", "owner": "Exécuter n'importe quelle action de {module} {where}"}, "roles": {"node_reader": "Lire la configuration et l'état de son nœud", "node_fwadm": "Ouvrir des ports et modifier le pare-feu de son nœud", "node_portsadm": "Réserver des ports réseau supplémentaires sur son nœud", "node_tunadm": "Créer des tunnels réseau et modifier le pare-feu de son nœud", "cluster_reader": "Lire la configuration et l'état du cluster", "cluster_accountconsumer": "Se connecter à un domaine utilisateur pour lire les utilisateurs et groupes", "cluster_accountprovider": "Fournir un domaine utilisateur au cluster", "traefik_routeadm": "Publier et supprimer des routes web {where}", "traefik_certadm": "Demander et gérer des certificats TLS {where}", "traefik_fulladm": "Contrôle complet des routes web et des certificats TLS {where}", "mail_mailadm": "Lire toutes les boîtes mail et la configuration mail, modifier les règles de relais et de copie cachée systématique {where}", "openldap_domadm": "Créer, modifier et supprimer des utilisateurs et groupes OpenLDAP {where}", "samba_domadm": "Créer, modifier et supprimer des utilisateurs et groupes Samba {where}", "nethvoice-proxy_routeadm": "Gérer les routes SIP du proxy voix {where}", "nethvoice-proxy_trunkadm": "Gérer les trunks SIP du proxy voix {where}", "nethvoice_pbookreader": "Lire les identifiants de la base de l'annuaire NethVoice {where}"}, "scope": {"node": "sur l'instance par défaut de son nœud au moment de l'installation", "any": "sur n'importe quelle instance", "cluster": "sur l'instance par défaut du cluster au moment de l'installation"}, "nodeId": "nœud {id}"},
    stale: "non maintenue", staleTip: "Aucune version stable depuis plus d'un an",
    altUrl: "URL alternative, si la première ne fonctionne pas :",
    copy: "Copier", copied: "Copié", minCore: "Core requis", sortLabel: "Trier", archived: "archivé",
    footer: (d) => `Données collectées sur GitHub le ${d}. Les étoiles sont celles du dépôt de code de chaque app.`,
    rangeAll: "Tout", lastDays: (n) => `${n} jours`, perDay: "un point par jour", modulesCount: (n) => `${n} module${n > 1 ? "s" : ""}`, teamName: "Équipe NethServer", orgBadge: "organisation", statsNav: "Statistiques", catalogNav: "Catalogue", statsTitle: "Statistiques", statsIntro: (d) => `L'évolution du catalogue depuis le ${d}, un point par jour.`, modules: "modules", distinctApps: "apps distinctes", growth: "Modules dans le catalogue", perSource: "Où les modules sont publiés", srcCommunity: "Dépôts communautaires", perDev: "Par développeur", arrivals: "Nouveaux modules", trend: "Tendance", inDays: (n, d) => `${n} en ${d} jours`, removed: "retirée", relCount: "releases stables", relCol: "Releases", lastWeek: "Semaine passée", relNote: "Une release est une nouvelle version stable vue dans le catalogue. Tendance : releases par semaine complète, du lundi au dimanche.", statsError: "Impossible de charger stats.json",
  },
  it: {
    search: "Cerca app, sviluppatori, categorie…",
    tagline: "Tutte le applicazioni NethServer 8 installabili da un repository software, ufficiali e della community, in un unico posto.",
    apps: "app", developers: "sviluppatori", repositories: "repository", updated: "aggiornato",
    byCategory: "Sfoglia per categoria", byRepo: "Sfoglia per repository",
    recent: "Aggiornate di recente", popular: "Le più stellate", seeAll: "Vedi tutte",
    all: "Tutte le app", category: "Categoria", repository: "Repository",
    filters: "Filtri", official: "Solo ufficiali", showTesting: "Mostra versioni testing", clear: "Azzera filtri",
    sort: { stars: "Più stelle", name: "Nome", updated: "Ultimo aggiornamento" , quality: "Qualità migliore" },
    noResult: "Nessuna app corrisponde a questi filtri.", back: "← Tutte le app",
    variants: (n) => `${n} varianti`, versionsCol: "Stabile", testingCol: "Testing",
    devCol: "Sviluppatore", repoCol: "Repository", updatedCol: "Aggiornato",
 officialBadge: "Ufficiale", archived: "archiviato",
    code: "Codice sorgente", docs: "Documentazione", bugs: "Segnala un bug", releases: "Release", site: "Sito dello sviluppatore",
    history: "Stabile", install: "Installa su NS8", noVersion: "nessuna release",
    stepOfficial: (n) => `Disponibile di default: apri il Software Center, cerca ${n} e clicca Installa.`,
    stepEnableForge: "Apri Software Center › Impostazioni › Repository software e attiva NethForge.",
    stepAddRepo: "Apri Software Center › Impostazioni › Repository software e clicca Aggiungi repository.",
    repoName: "Nome:", repoUrl: "URL:",
    stepTesting: "Spunta “Abilita testing”: questa app non ha ancora una versione stabile.",
    stepInstall: (n) => `Torna al Software Center, cerca ${n} e clicca Installa.`,
    quality: "Qualità", howTo: "Come migliorare", checks: {"repository": "Pubblicata in un repository software", "topic": "Topic GitHub “ns8”", "categories": "Categorie standard", "logo": "Logo", "screenshots": "Screenshot", "description": "Descrizione di almeno 60 caratteri", "translations": "Descrizione tradotta", "docs": "Link a documentazione e bug", "min_core": "Label core minimo", "license": "File di licenza"},
    techUi: {"tech": "Dettagli tecnici", "package": "Pacchetto", "rootless": "Gira senza root", "rootfull": "Gira come root", "images": "Immagini container", "permissions": "Permessi", "noPermissions": "nessuno", "ports": "Porte riservate", "volumes": "Volumi", "tcp": "TCP", "udp": "UDP", "rootfullPerm": "Accesso illimitato al suo nodo", "generic": "Ruolo {role} di {module} {where}", "coreRoles": {"reader": "Leggere configurazione e stato di {module} {where}", "owner": "Eseguire qualsiasi azione di {module} {where}"}, "roles": {"node_reader": "Leggere configurazione e stato del suo nodo", "node_fwadm": "Aprire porte e modificare il firewall del suo nodo", "node_portsadm": "Riservare porte di rete aggiuntive sul suo nodo", "node_tunadm": "Creare tunnel di rete e modificare il firewall del suo nodo", "cluster_reader": "Leggere configurazione e stato del cluster", "cluster_accountconsumer": "Collegarsi a un dominio utenti per leggere utenti e gruppi", "cluster_accountprovider": "Fornire un dominio utenti al cluster", "traefik_routeadm": "Pubblicare e rimuovere route web {where}", "traefik_certadm": "Richiedere e gestire certificati TLS {where}", "traefik_fulladm": "Controllo completo di route web e certificati TLS {where}", "mail_mailadm": "Leggere tutte le caselle di posta e la configurazione mail, modificare le regole di relay e di copia nascosta sempre attiva {where}", "openldap_domadm": "Creare, modificare ed eliminare utenti e gruppi OpenLDAP {where}", "samba_domadm": "Creare, modificare ed eliminare utenti e gruppi Samba {where}", "nethvoice-proxy_routeadm": "Gestire le route SIP del proxy voce {where}", "nethvoice-proxy_trunkadm": "Gestire i trunk SIP del proxy voce {where}", "nethvoice_pbookreader": "Leggere le credenziali del database della rubrica NethVoice {where}"}, "scope": {"node": "sull'istanza predefinita del suo nodo al momento dell'installazione", "any": "su qualsiasi istanza", "cluster": "sull'istanza predefinita del cluster al momento dell'installazione"}, "nodeId": "nodo {id}"},
    stale: "non mantenuta", staleTip: "Nessuna versione stabile da oltre un anno",
    altUrl: "URL alternativo, se il primo non funziona:",
    copy: "Copia", copied: "Copiato", minCore: "Core richiesto", sortLabel: "Ordina",
    footer: (d) => `Dati raccolti da GitHub il ${d}. Le stelle sono quelle del repository sorgente di ogni app.`,
    rangeAll: "Tutto", lastDays: (n) => `${n} giorni`, perDay: "un punto al giorno", modulesCount: (n) => `${n} modul${n > 1 ? "i" : "o"}`, teamName: "Team NethServer", orgBadge: "organizzazione", statsNav: "Statistiche", catalogNav: "Catalogo", statsTitle: "Statistiche", statsIntro: (d) => `Come è cresciuto il catalogo dal ${d}, un punto al giorno.`, modules: "moduli", distinctApps: "app distinte", growth: "Moduli nel catalogo", perSource: "Dove sono pubblicati i moduli", srcCommunity: "Repository della community", perDev: "Per sviluppatore", arrivals: "Nuovi moduli", trend: "Andamento", inDays: (n, d) => `${n} in ${d} giorni`, removed: "rimossa", relCount: "release stabili", relCol: "Release", lastWeek: "Settimana scorsa", relNote: "Una release è una nuova versione stabile vista nel catalogo. Andamento: release per settimana completa, da lunedì a domenica.", statsError: "Impossibile caricare stats.json",
  },
  de: {
    search: "Apps, Entwickler, Kategorien suchen…",
    tagline: "Alle NethServer-8-Anwendungen, die sich aus einem Software-Repository installieren lassen, offiziell und aus der Community, an einem Ort.",
    apps: "Apps", developers: "Entwickler", repositories: "Repositorys", updated: "aktualisiert",
    byCategory: "Nach Kategorie stöbern", byRepo: "Nach Repository stöbern",
    recent: "Kürzlich aktualisiert", popular: "Meiste Sterne", seeAll: "Alle anzeigen",
    all: "Alle Apps", category: "Kategorie", repository: "Repository",
    filters: "Filter", official: "Nur offizielle", showTesting: "Testing-Versionen anzeigen", clear: "Filter zurücksetzen",
    sort: { stars: "Meiste Sterne", name: "Name", updated: "Letzte Aktualisierung" , quality: "Beste Qualität" },
    noResult: "Keine App passt zu diesen Filtern.", back: "← Alle Apps",
    variants: (n) => `${n} Varianten`, versionsCol: "Stabil", testingCol: "Testing",
    devCol: "Entwickler", repoCol: "Repository", updatedCol: "Aktualisiert",
 officialBadge: "Offiziell", archived: "archiviert",
    code: "Quellcode", docs: "Dokumentation", bugs: "Fehler melden", releases: "Releases", site: "Website des Entwicklers",
    history: "Stabil", install: "Auf NS8 installieren", noVersion: "noch kein Release",
    stepOfficial: (n) => `Standardmäßig verfügbar: Software Center öffnen, nach ${n} suchen und auf Installieren klicken.`,
    stepEnableForge: "Software Center › Einstellungen › Software-Repositorys öffnen und NethForge aktivieren.",
    stepAddRepo: "Software Center › Einstellungen › Software-Repositorys öffnen und auf Repository hinzufügen klicken.",
    repoName: "Name:", repoUrl: "URL:",
    stepTesting: "„Testing aktivieren“ ankreuzen: diese App hat noch kein stabiles Release.",
    stepInstall: (n) => `Zurück im Software Center nach ${n} suchen und auf Installieren klicken.`,
    quality: "Qualität", howTo: "So verbessern", checks: {"repository": "In einem Software-Repository veröffentlicht", "topic": "GitHub-Topic „ns8“", "categories": "Standardkategorien", "logo": "Logo", "screenshots": "Screenshots", "description": "Beschreibung mit 60+ Zeichen", "translations": "Übersetzte Beschreibung", "docs": "Links zu Doku und Fehlermeldung", "min_core": "Label für Mindest-Core", "license": "Lizenzdatei"},
    techUi: {"tech": "Technische Details", "package": "Paket", "rootless": "Läuft ohne root", "rootfull": "Läuft als root", "images": "Container-Images", "permissions": "Berechtigungen", "noPermissions": "keine", "ports": "Reservierte Ports", "volumes": "Volumes", "tcp": "TCP", "udp": "UDP", "rootfullPerm": "Unbegrenzter Zugriff auf seinen Knoten", "generic": "Rolle {role} von {module} {where}", "coreRoles": {"reader": "Konfiguration und Status von {module} {where} lesen", "owner": "Jede Aktion von {module} {where} ausführen"}, "roles": {"node_reader": "Konfiguration und Status seines Knotens lesen", "node_fwadm": "Ports öffnen und die Firewall seines Knotens ändern", "node_portsadm": "Zusätzliche Netzwerkports auf seinem Knoten reservieren", "node_tunadm": "Netzwerktunnel erstellen und die Firewall seines Knotens ändern", "cluster_reader": "Konfiguration und Status des Clusters lesen", "cluster_accountconsumer": "Mit einer Benutzerdomäne verbinden, um Benutzer und Gruppen zu lesen", "cluster_accountprovider": "Eine Benutzerdomäne für den Cluster bereitstellen", "traefik_routeadm": "Web-Routen {where} veröffentlichen und entfernen", "traefik_certadm": "TLS-Zertifikate {where} anfordern und verwalten", "traefik_fulladm": "Volle Kontrolle über Web-Routen und TLS-Zertifikate {where}", "mail_mailadm": "Alle Postfächer und die Mail-Konfiguration {where} lesen sowie Relay- und Always-BCC-Regeln ändern", "openldap_domadm": "OpenLDAP-Benutzer und -Gruppen {where} anlegen, ändern und löschen", "samba_domadm": "Samba-Benutzer und -Gruppen {where} anlegen, ändern und löschen", "nethvoice-proxy_routeadm": "SIP-Routen des Voice-Proxys {where} verwalten", "nethvoice-proxy_trunkadm": "SIP-Trunks des Voice-Proxys {where} verwalten", "nethvoice_pbookreader": "Zugangsdaten der NethVoice-Telefonbuch-Datenbank {where} lesen"}, "scope": {"node": "auf der Standardinstanz seines Knotens zum Zeitpunkt der Installation", "any": "auf jeder Instanz", "cluster": "auf der Standardinstanz des Clusters zum Zeitpunkt der Installation"}, "nodeId": "Knoten {id}"},
    stale: "nicht gepflegt", staleTip: "Seit über einem Jahr kein stabiles Release",
    altUrl: "Alternative URL, falls die erste nicht funktioniert:",
    copy: "Kopieren", copied: "Kopiert", minCore: "Benötigt Core", sortLabel: "Sortieren",
    footer: (d) => `Daten am ${d} von GitHub gesammelt. Die Sterne sind die des Quell-Repositorys jeder App.`,
    rangeAll: "Alle", lastDays: (n) => `${n} Tage`, perDay: "ein Punkt pro Tag", modulesCount: (n) => `${n} Modul${n > 1 ? "e" : ""}`, teamName: "NethServer-Team", orgBadge: "Organisation", statsNav: "Statistiken", catalogNav: "Katalog", statsTitle: "Statistiken", statsIntro: (d) => `Wie der Katalog seit dem ${d} gewachsen ist, ein Punkt pro Tag.`, modules: "Module", distinctApps: "verschiedene Apps", growth: "Module im Katalog", perSource: "Wo die Module veröffentlicht werden", srcCommunity: "Community-Repositorys", perDev: "Pro Entwickler", arrivals: "Neue Module", trend: "Verlauf", inDays: (n, d) => `${n} in ${d} Tagen`, removed: "entfernt", relCount: "stabile Releases", relCol: "Releases", lastWeek: "Letzte Woche", relNote: "Ein Release ist eine neue stabile Version im Katalog. Verlauf: Releases pro vollständiger Woche, Montag bis Sonntag.", statsError: "stats.json konnte nicht geladen werden",
  },
  es: {
    search: "Buscar apps, desarrolladores, categorías…",
    tagline: "Todas las aplicaciones de NethServer 8 instalables desde un repositorio de software, oficiales y de la comunidad, en un solo lugar.",
    apps: "apps", developers: "desarrolladores", repositories: "repositorios", updated: "actualizado",
    byCategory: "Explorar por categoría", byRepo: "Explorar por repositorio",
    recent: "Actualizadas recientemente", popular: "Más estrellas", seeAll: "Ver todas",
    all: "Todas las apps", category: "Categoría", repository: "Repositorio",
    filters: "Filtros", official: "Solo oficiales", showTesting: "Mostrar versiones testing", clear: "Borrar filtros",
    sort: { stars: "Más estrellas", name: "Nombre", updated: "Última actualización" , quality: "Mejor calidad" },
    noResult: "Ninguna app coincide con estos filtros.", back: "← Todas las apps",
    variants: (n) => `${n} variantes`, versionsCol: "Estable", testingCol: "Testing",
    devCol: "Desarrollador", repoCol: "Repositorio", updatedCol: "Actualizado",
 officialBadge: "Oficial", archived: "archivado",
    code: "Código fuente", docs: "Documentación", bugs: "Reportar un error", releases: "Versiones", site: "Sitio del desarrollador",
    history: "Estable", install: "Instalar en NS8", noVersion: "sin release todavía",
    stepOfficial: (n) => `Disponible por defecto: abre el Software Center, busca ${n} y haz clic en Instalar.`,
    stepEnableForge: "Abre Software Center › Ajustes › Repositorios de software y activa NethForge.",
    stepAddRepo: "Abre Software Center › Ajustes › Repositorios de software y haz clic en Añadir repositorio.",
    repoName: "Nombre:", repoUrl: "URL:",
    stepTesting: "Marca “Activar testing”: esta app aún no tiene versión estable.",
    stepInstall: (n) => `De vuelta en el Software Center, busca ${n} y haz clic en Instalar.`,
    quality: "Calidad", howTo: "Cómo mejorar", checks: {"repository": "Publicada en un repositorio de software", "topic": "Topic de GitHub “ns8”", "categories": "Categorías estándar", "logo": "Logo", "screenshots": "Capturas de pantalla", "description": "Descripción de 60+ caracteres", "translations": "Descripción traducida", "docs": "Enlaces a documentación y errores", "min_core": "Label de core mínimo", "license": "Archivo de licencia"},
    techUi: {"tech": "Detalles técnicos", "package": "Paquete", "rootless": "Se ejecuta sin root", "rootfull": "Se ejecuta como root", "images": "Imágenes de contenedor", "permissions": "Permisos", "noPermissions": "ninguno", "ports": "Puertos reservados", "volumes": "Volúmenes", "tcp": "TCP", "udp": "UDP", "rootfullPerm": "Acceso ilimitado a su nodo", "generic": "Rol {role} de {module} {where}", "coreRoles": {"reader": "Leer la configuración y el estado de {module} {where}", "owner": "Ejecutar cualquier acción de {module} {where}"}, "roles": {"node_reader": "Leer la configuración y el estado de su nodo", "node_fwadm": "Abrir puertos y cambiar el cortafuegos de su nodo", "node_portsadm": "Reservar puertos de red adicionales en su nodo", "node_tunadm": "Crear túneles de red y cambiar el cortafuegos de su nodo", "cluster_reader": "Leer la configuración y el estado del clúster", "cluster_accountconsumer": "Conectarse a un dominio de usuarios para leer usuarios y grupos", "cluster_accountprovider": "Proveer un dominio de usuarios al clúster", "traefik_routeadm": "Publicar y eliminar rutas web {where}", "traefik_certadm": "Solicitar y gestionar certificados TLS {where}", "traefik_fulladm": "Control total de rutas web y certificados TLS {where}", "mail_mailadm": "Leer todos los buzones y la configuración del correo, cambiar las reglas de relay y de copia oculta permanente {where}", "openldap_domadm": "Crear, modificar y eliminar usuarios y grupos de OpenLDAP {where}", "samba_domadm": "Crear, modificar y eliminar usuarios y grupos de Samba {where}", "nethvoice-proxy_routeadm": "Gestionar las rutas SIP del proxy de voz {where}", "nethvoice-proxy_trunkadm": "Gestionar los troncales SIP del proxy de voz {where}", "nethvoice_pbookreader": "Leer las credenciales de la base de datos de la agenda de NethVoice {where}"}, "scope": {"node": "en la instancia predeterminada de su nodo en el momento de la instalación", "any": "en cualquier instancia", "cluster": "en la instancia predeterminada del clúster en el momento de la instalación"}, "nodeId": "nodo {id}"},
    stale: "sin mantenimiento", staleTip: "Sin versión estable desde hace más de un año",
    altUrl: "URL alternativa, si la primera no funciona:",
    copy: "Copiar", copied: "Copiado", minCore: "Requiere core", sortLabel: "Ordenar",
    footer: (d) => `Datos recopilados de GitHub el ${d}. Las estrellas son las del repositorio de código de cada app.`,
    rangeAll: "Todo", lastDays: (n) => `${n} días`, perDay: "un punto por día", modulesCount: (n) => `${n} módulo${n > 1 ? "s" : ""}`, teamName: "Equipo NethServer", orgBadge: "organización", statsNav: "Estadísticas", catalogNav: "Catálogo", statsTitle: "Estadísticas", statsIntro: (d) => `Cómo creció el catálogo desde el ${d}, un punto por día.`, modules: "módulos", distinctApps: "apps distintas", growth: "Módulos en el catálogo", perSource: "Dónde se publican los módulos", srcCommunity: "Repositorios de la comunidad", perDev: "Por desarrollador", arrivals: "Módulos nuevos", trend: "Tendencia", inDays: (n, d) => `${n} en ${d} días`, removed: "retirada", relCount: "releases estables", relCol: "Releases", lastWeek: "Semana pasada", relNote: "Una release es una nueva versión estable vista en el catálogo. Tendencia: releases por semana completa, de lunes a domingo.", statsError: "No se pudo cargar stats.json",
  },
};

const CATEGORY_NAMES = {
  en: {
    collaboration: "Collaboration", communication: "Communication", office: "Office", monitoring: "Monitoring",
    security: "Security", database: "Database", development: "Development", system_administration: "System administration",
    core: "Core", storage: "Storage", multimedia: "Multimedia", web: "Web", ai: "AI", productivity: "Productivity",
    documentation: "Documentation", accounting: "Accounting", business: "Business", integration: "Integration", mail: "Mail",
  },
  fr: {
    collaboration: "Collaboration", communication: "Communication", office: "Bureautique", monitoring: "Supervision",
    security: "Sécurité", database: "Base de données", development: "Développement", system_administration: "Administration système",
    core: "Cœur", storage: "Stockage", multimedia: "Multimédia", web: "Web", ai: "IA", productivity: "Productivité",
    documentation: "Documentation", accounting: "Comptabilité", business: "Entreprise", integration: "Intégration", mail: "Messagerie",
  },
  it: {
    collaboration: "Collaborazione", communication: "Comunicazione", office: "Ufficio", monitoring: "Monitoraggio",
    security: "Sicurezza", database: "Database", development: "Sviluppo", system_administration: "Amministrazione di sistema",
    core: "Core", storage: "Archiviazione", multimedia: "Multimedia", web: "Web", ai: "IA", productivity: "Produttività",
    documentation: "Documentazione", accounting: "Contabilità", business: "Business", integration: "Integrazione", mail: "Posta",
  },
  de: {
    collaboration: "Zusammenarbeit", communication: "Kommunikation", office: "Büro", monitoring: "Überwachung",
    security: "Sicherheit", database: "Datenbank", development: "Entwicklung", system_administration: "Systemverwaltung",
    core: "Kern", storage: "Speicher", multimedia: "Multimedia", web: "Web", ai: "KI", productivity: "Produktivität",
    documentation: "Dokumentation", accounting: "Buchhaltung", business: "Geschäft", integration: "Integration", mail: "E-Mail",
  },
  es: {
    collaboration: "Colaboración", communication: "Comunicación", office: "Ofimática", monitoring: "Monitorización",
    security: "Seguridad", database: "Base de datos", development: "Desarrollo", system_administration: "Administración de sistemas",
    core: "Núcleo", storage: "Almacenamiento", multimedia: "Multimedia", web: "Web", ai: "IA", productivity: "Productividad",
    documentation: "Documentación", accounting: "Contabilidad", business: "Negocios", integration: "Integración", mail: "Correo",
  },
};

const state = { catalog: null, lang: "en" };
const $ = (sel, root = document) => root.querySelector(sel);

function t(key) {
  return (UI[state.lang] || UI.en)[key] ?? UI.en[key];
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function catName(c) {
  return CATEGORY_NAMES[state.lang]?.[c] || CATEGORY_NAMES.en[c] || c.replace(/[_-]/g, " ").replace(/^./, (x) => x.toUpperCase());
}

function describe(v) {
  const d = v.description || {};
  const text = d[state.lang] || d.en || Object.values(d)[0] || "";
  // Many metadata files carry a one-line blurb; the crawler keeps a longer text for those.
  return text.length < 60 && v.about ? v.about : text;
}

function repoOf(v) {
  return v.forges[0];
}

function repoLabel(id) {
  const f = state.catalog.forges.find((x) => x.id === id);
  return f ? (f.kind === "community" ? f.id : f.name) : id;
}

function relDate(iso) {
  if (!iso) return "";
  const days = Math.floor((Date.now() - new Date(iso)) / 86400000);
  const rtf = new Intl.RelativeTimeFormat(state.lang, { numeric: "auto" });
  if (days < 1) return rtf.format(0, "day");
  if (days < 30) return rtf.format(-days, "day");
  if (days < 365) return rtf.format(-Math.round(days / 30), "month");
  // "last year" spans 365 to 547 days, a month and year says more.
  return new Intl.DateTimeFormat(state.lang, { month: "short", year: "numeric" }).format(new Date(iso));
}

function logo(v, cls = "") {
  const letter = esc((v.name || "?")[0].toUpperCase());
  if (!v.logo) return `<span class="logo fallback ${cls}">${letter}</span>`;
  return `<img class="logo ${cls}" src="${esc(v.logo)}" alt="" loading="lazy"
    onerror="this.outerHTML='<span class=&quot;logo fallback ${cls}&quot;>${letter}</span>'">`;
}

/* Data helpers */

function score(v) {
  return Object.values(v.checks || {}).filter(Boolean).length;
}

const YEAR = 365 * 86400000;

function isStale(v) {
  // A testing release newer than the stable one shows the app is still worked on.
  return !!v.released_at && Date.now() - new Date(v.released_at) > YEAR && !v.testing;
}

function healthBadges(v) {
  return [
    v.archived && `<span class="badge archived">${t("archived")}</span>`,
    isStale(v) && `<span class="badge stale" title="${esc(t("staleTip"))}">${t("stale")}</span>`,
  ].filter(Boolean).join("");
}

// Release date, not last push: bots like Renovate push without releasing.
function lastRelease(app) {
  return app.variants.map((v) => v.released_at || "").sort().pop();
}

function isGitHub(url) {
  try {
    return new URL(url).hostname === "github.com";
  } catch {
    return false;
  }
}

function bestVariant(app) {
  return app.variants[0];
}

function count(list, keyFn) {
  const out = new Map();
  for (const item of list) for (const k of keyFn(item)) out.set(k, (out.get(k) || 0) + 1);
  return [...out].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(b[0]));
}

function searchText(app) {
  if (!app._search) {
    app._search = [
      app.id, ...app.categories.map(catName),
      ...app.variants.flatMap((v) => [v.name, v.developer, ...v.authors, ...v.forges, ...Object.values(v.description), v.about]),
    ].join(" ").toLowerCase();
  }
  return app._search;
}

function filterApps(q) {
  const words = (q.q || "").toLowerCase().split(/\s+/).filter(Boolean);
  return state.catalog.apps.filter((app) =>
    words.every((w) => searchText(app).includes(w)) &&
    (!q.cat || app.categories.includes(q.cat)) &&
    (!q.repo || app.variants.some((v) => repoOf(v) === q.repo)) &&
    (!q.dev || app.variants.some((v) => q.dev.split(",").includes(v.developer))) &&
    (!q.official || app.official) &&
    (q.testing || app.variants.some((v) => v.stable) || !app.variants.some((v) => v.testing))
  );
}

function sortApps(apps, by) {
  const cmp = {
    stars: (a, b) => b.stars - a.stars || a.id.localeCompare(b.id),
    name: (a, b) => bestVariant(a).name.localeCompare(bestVariant(b).name),
    updated: (a, b) => (lastRelease(b) || "").localeCompare(lastRelease(a) || ""),
    quality: (a, b) => score(bestVariant(b)) - score(bestVariant(a)) || b.stars - a.stars,
  }[by] || ((a, b) => b.stars - a.stars);
  return [...apps].sort(cmp);
}

/* Routing: #/, #/apps?cat=office&repo=stephdl&dev=stephdl, #/app/<id>, #/repos, #/stats */

function parseHash() {
  const [path, query = ""] = location.hash.replace(/^#/, "").split("?");
  return { path: path || "/", q: Object.fromEntries(new URLSearchParams(query)) };
}

function link(q) {
  const params = new URLSearchParams(Object.entries(q).filter(([, v]) => v));
  const s = params.toString();
  return `#/apps${s ? "?" + s : ""}`;
}

function renderFooter() {
  const date = new Date(state.catalog.generated_at).toLocaleString(state.lang);
  $("#footer").innerHTML = `${esc(t("footer")(date))} <a href="https://github.com/NethServer/ns8-apps">GitHub</a>`;
}

function render() {
  const { path, q } = parseHash();
  renderFooter();
  $("#nav-stats").toggleAttribute("aria-current", path === "/stats");
  $("#nav-apps").toggleAttribute("aria-current", path !== "/stats");
  $("#search").value = q.q || "";
  if (path.startsWith("/app/")) renderApp(decodeURIComponent(path.slice(5)));
  else if (path === "/apps") renderBrowse(q);
  else if (path === "/repos") renderRepos();
  else if (path === "/stats") renderStats().catch((err) => {
    $("#view").innerHTML = `<div class="empty">${t("statsError")}: ${esc(err.message)}</div>`;
  });
  else renderHome();
  document.title = path.startsWith("/app/") ? `${$("h1")?.textContent} · NS8 App Index`
    : path === "/stats" ? `${t("statsTitle")} · NS8 App Index` : "NS8 App Index";
}

/* Views */

function card(app) {
  const v = bestVariant(app);
  const others = app.variants.length > 1 ? `<span class="badge variants">${t("variants")(app.variants.length)}</span>` : "";
  return `<a class="card" href="#/app/${encodeURIComponent(app.id)}">
    <div class="card-head">${logo(v)}<div><h3>${esc(v.name)}</h3>
      <div class="by">${esc(app.variants.map((x) => x.developer).join(", "))}</div></div></div>
    <p>${esc(describe(v))}</p>
    <div class="card-foot">
      ${app.official ? `<span class="badge official">${t("officialBadge")}</span>` : ""}${others}
      ${healthBadges(v)}
      ${v.stable ? `<span class="version">${esc(v.stable)}</span>`
        : v.testing ? `<span class="badge testing">${esc(v.testing)}</span>` : ""}
      <span class="spacer"></span>
      <span class="stars">★ ${app.stars}</span>
    </div></a>`;
}

function tiles(items, hrefFn, labelFn, subFn) {
  return `<div class="tiles">${items.map(([id, n]) => `<a class="tile" href="${hrefFn(id)}">
    <span>${esc(labelFn(id))}${subFn ? `<small>${esc(subFn(id))}</small>` : ""}</span>
    <span class="count">${n}</span></a>`).join("")}</div>`;
}

// Enough to fill two rows on a wide screen, so the home page height does not grow with the number of repositories.
const HOME_REPOS = 12;

function repoTiles(limit) {
  const { apps, forges } = state.catalog;
  const repos = count(apps, (a) => new Set(a.variants.map(repoOf)));
  const repoSub = (id) => forges.find((f) => f.id === id)?.url.replace(/^https:\/\//, "").replace(/\/ns8\/updates\/$/, "") || "";
  return { total: repos.length, html: tiles(repos.slice(0, limit), (r) => link({ repo: r }), repoLabel, repoSub) };
}

function renderRepos() {
  $("#view").innerHTML = `
    <section class="section">
      <div class="section-head"><h2>${t("byRepo")}</h2></div>
      ${repoTiles().html}
    </section>`;
}

function renderHome() {
  const { apps, forges, generated_at } = state.catalog;
  const devs = count(apps, (a) => new Set(a.variants.map((v) => v.developer)));
  const cats = count(apps, (a) => a.categories);
  const repos = repoTiles(HOME_REPOS);

  $("#view").innerHTML = `
    <section class="hero">
      <h1>NS8 App Index</h1>
      <p>${t("tagline")}</p>
      <div class="stats">
        <div class="stat"><b>${apps.length}</b><span>${t("apps")}</span></div>
        <div class="stat"><b>${devs.length}</b><span>${t("developers")}</span></div>
        <div class="stat"><b>${forges.length}</b><span>${t("repositories")}</span></div>
        <div class="stat"><b>${relDate(generated_at)}</b><span>${t("updated")}</span></div>
      </div>
    </section>
    <section class="section">
      <div class="section-head"><h2>${t("byCategory")}</h2><a href="#/apps">${t("seeAll")}</a></div>
      ${tiles(cats, (c) => link({ cat: c }), catName)}
    </section>
    <section class="section">
      <div class="section-head"><h2>${t("byRepo")}</h2>${repos.total > HOME_REPOS ? `<a href="#/repos">${t("seeAll")}</a>` : ""}</div>
      ${repos.html}
    </section>
    <section class="section">
      <div class="section-head"><h2>${t("recent")}</h2><a href="${link({ sort: "updated" })}">${t("seeAll")}</a></div>
      <div class="grid">${sortApps(apps, "updated").slice(0, 6).map(card).join("")}</div>
    </section>
    <section class="section">
      <div class="section-head"><h2>${t("popular")}</h2><a href="${link({ sort: "stars" })}">${t("seeAll")}</a></div>
      <div class="grid">${sortApps(apps, "stars").slice(0, 6).map(card).join("")}</div>
    </section>`;
}

function facet(title, items, key, q, labelFn) {
  return `<div><h4>${title}</h4><div class="facet">${items.map(([id, n]) => {
    const on = q[key] === id;
    return `<a class="${on ? "on" : ""}" href="${link({ ...q, [key]: on ? "" : id })}">
      <span>${esc(labelFn(id))}</span><span>${n}</span></a>`;
  }).join("")}</div></div>`;
}

function renderBrowse(q) {
  const apps = sortApps(filterApps(q), q.sort || "stars");
  // Facet counts follow the other active filters, so each choice shows what it would return.
  const without = (key) => filterApps({ ...q, [key]: "" });
  const chips = [
    q.q && `“${esc(q.q)}”`, q.cat && catName(q.cat), q.repo && repoLabel(q.repo),
    q.dev && esc(q.dev === TEAM.join(",") ? t("teamName") : q.dev),
  ].filter(Boolean);

  const wide = matchMedia("(min-width: 901px)").matches;
  $("#view").innerHTML = `<div class="browse">
    <details class="filters-box" ${wide || q.open ? "open" : ""}><summary>${t("filters")}</summary><aside class="filters">
      ${facet(t("category"), count(without("cat"), (a) => a.categories), "cat", q, catName)}
      ${facet(t("repository"), count(without("repo"), (a) => new Set(a.variants.map(repoOf))), "repo", q, repoLabel)}
      <div>
        <label><input type="checkbox" id="f-official" ${q.official ? "checked" : ""}> ${t("official")}</label>
        <label><input type="checkbox" id="f-testing" ${q.testing ? "checked" : ""}> ${t("showTesting")}</label>
      </div>
    </aside></details>
    <section>
      <div class="result-bar">
        <div><h2>${apps.length} ${t("apps")}</h2>
          ${chips.length ? `<div class="chips">${chips.map((c) => `<span class="chip">${c}</span>`).join("")}
            <a href="#/apps">${t("clear")}</a></div>` : ""}</div>
        <select id="f-sort" aria-label="${t("sortLabel")}">${Object.entries(t("sort")).map(([k, label]) =>
          `<option value="${k}" ${(q.sort || "stars") === k ? "selected" : ""}>${label}</option>`).join("")}</select>
      </div>
      ${apps.length ? `<div class="grid">${apps.map(card).join("")}</div>` : `<div class="empty">${t("noResult")}</div>`}
    </section></div>`;

  $("#f-official").onchange = (e) => (location.hash = link({ ...q, official: e.target.checked ? "1" : "" }));
  $("#f-testing").onchange = (e) => (location.hash = link({ ...q, testing: e.target.checked ? "1" : "" }));
  $("#f-sort").onchange = (e) => (location.hash = link({ ...q, sort: e.target.value }));
}

function installBlock(v) {
  const steps = (items) => `<ol class="steps">${items.map((i) => `<li>${i}</li>`).join("")}</ol>`;
  const name = `<b>${esc(v.name)}</b>`;
  const forge = state.catalog.forges.find((f) => f.id === v.forges[0]);
  if (!forge || forge.kind === "official") return steps([t("stepOfficial")(name)]);
  if (forge.kind === "nethforge") return steps([t("stepEnableForge"), t("stepInstall")(name)]);
  const testing = !v.stable && v.testing ? [t("stepTesting")] : [];
  return steps([
    t("stepAddRepo"),
    `${t("repoName")} <code>${esc(forge.id)}</code>`,
    `${t("repoUrl")} ${code(forge.url)}${forge.alt_url ? `<p class="alt">${t("altUrl")}</p>${code(forge.alt_url)}` : ""}`,
    ...testing,
    t("stepInstall")(name),
  ]);
}

function code(text) {
  return `<pre><button class="copy" type="button">${t("copy")}</button>${esc(text)}</pre>`;
}

function qualityBlock(v) {
  if (!v.checks) return "";
  const guide = "https://github.com/NethServer/ns8-apps#quality-score";
  return `<div class="install"><h4>${t("quality")} · ${score(v)}/${Object.keys(v.checks).length}
    <a href="${guide}" target="_blank" rel="noopener">${t("howTo")}</a></h4></div>`;
}

const MODULE_NAMES = {mail: "Mail", traefik: "Traefik", openldap: "OpenLDAP", samba: "Samba",
  ldapproxy: "LDAP proxy", nethvoice: "NethVoice", "nethvoice-proxy": "NethVoice proxy"};

// Labels come from third-party images, so a name like "constructor" must not reach Object.prototype.
function own(obj, key) {
  return Object.hasOwn(obj, key) ? obj[key] : undefined;
}

function fill(text, vars) {
  // An empty {where} leaves a double or trailing space behind.
  return text.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m).replace(/\s+/g, " ").trim();
}

function permissions(x) {
  // Labels look like "traefik@node:routeadm,certadm", "cluster:accountconsumer" or "1:fwadm".
  const ui = t("techUi");
  const items = x.rootfull ? [{raw: "org.nethserver.rootfull", what: ui.rootfullPerm}] : [];
  // Core applies one entry at a time and the last one for a selector wins, roles are not merged.
  const last = new Map();
  x.authorizations.forEach((entry, i) => {
    const sep = entry.indexOf(":");
    if (sep > 0) last.set(entry.slice(0, sep), i);
  });
  const seen = new Set();
  x.authorizations.forEach((entry, i) => {
    const sep = entry.indexOf(":");
    if (sep < 1) {
      items.push({raw: entry, what: "?"});
      return;
    }
    const selector = entry.slice(0, sep);
    if (last.get(selector) !== i) return;
    const [module, scope = ""] = selector.split("@");
    const nodeId = !scope && /^\d+$/.test(module) ? module : "";
    const agent = nodeId ? "node" : module;
    // Without a scope, only node and cluster point to a real agent.
    const resolved = scope || agent === "node" || agent === "cluster";
    const name = nodeId ? fill(ui.nodeId, {id: nodeId}) : own(MODULE_NAMES, module) || module;
    const where = own(ui.scope, scope) || "";
    for (const role of entry.slice(sep + 1).split(",")) {
      const raw = `${selector}:${role}`;
      // Core grants self:selfadm to every app, it gives nothing on other components.
      if (!role || seen.has(raw) || raw === "self:selfadm") continue;
      seen.add(raw);
      // Role sentences say "its node", which is wrong for a node picked by ID.
      const known = resolved && !nodeId && (own(ui.roles, `${agent}_${role}`) || own(ui.coreRoles, role));
      const what = fill(known || ui.generic, {role, module: name, where});
      items.push({raw, what});
    }
  });
  return items;
}

function techBlock(v) {
  const x = v.tech;
  if (!x) return "";
  const ui = t("techUi");
  const perms = permissions(x);
  const ports = [x.tcp_ports && `${x.tcp_ports} ${ui.tcp}`, x.udp_ports && `${x.udp_ports} ${ui.udp}`].filter(Boolean).join(", ");
  const rows = [
    v.source && [ui.package, `<code>${esc(v.source)}</code>`],
    [ui.permissions, perms.length ? `<table class="perm"><tbody>${perms.map((p) => `<tr${p.raw === "org.nethserver.rootfull" ? ' class="rootfull"' : ""}><td><code>${esc(p.raw).replace(/[@:]/g, "$&<wbr>")}</code></td><td>${esc(p.what)}</td></tr>`).join("")}</tbody></table>` : ui.noPermissions],
    [ui.images, x.images.map((i) => `<code>${esc(i)}</code>`).join(" ")],
    ports && [ui.ports, ports],
    x.volumes.length && [ui.volumes, x.volumes.map((i) => `<code>${esc(i)}</code>`).join(" ")],
  ].filter(Boolean);
  return `<section class="tech"><h4>${ui.tech}
      <span class="badge ${x.rootfull ? "rootfull" : ""}">${x.rootfull ? ui.rootfull : ui.rootless}</span></h4>
    <dl>${rows.map(([k, val]) => `<dt>${k}</dt><dd>${val}</dd>`).join("")}</dl></section>`;
}

function renderApp(id) {
  const app = state.catalog.apps.find((a) => a.id === id);
  if (!app) {
    $("#view").innerHTML = `<a class="back" href="#/apps">${t("back")}</a><div class="empty">${t("noResult")}</div>`;
    return;
  }
  const main = bestVariant(app);
  const mainForge = state.catalog.forges.find((f) => f.id === repoOf(main));
  const homepage = mainForge?.homepage;
  const siteTitle = mainForge && mainForge.kind !== "community" ? mainForge.name : `${t("site")} · ${main.developer}`;
  const rows = app.variants.map((v) => {
    const docs = v.docs || {};
    const links = [
      v.code_url && `<a href="${esc(v.code_url)}" target="_blank" rel="noopener">${t("code")}</a>`,
      isGitHub(v.code_url) && `<a href="${esc(v.code_url.replace(/\/$/, ""))}/releases" target="_blank" rel="noopener">${t("releases")}</a>`,
      docs.documentation_url && `<a href="${esc(docs.documentation_url)}" target="_blank" rel="noopener">${t("docs")}</a>`,
      docs.bug_url && `<a href="${esc(docs.bug_url)}" target="_blank" rel="noopener">${t("bugs")}</a>`,
    ].filter(Boolean).join("");
    const history = v.stable
      ? `<span class="version">${esc(v.stable)}</span>`
      : `<span class="badge">${t("noVersion")}</span>`;
    const shots = v.screenshots.length
      ? `<div class="shots">${v.screenshots.map((s) => `<a href="${esc(s)}" target="_blank" rel="noopener"><img src="${esc(s)}" alt="" loading="lazy"></a>`).join("")}</div>` : "";
    const sameText = describe(v) === describe(main);

    return `<details class="variant" ${app.variants.length === 1 ? "open" : ""}>
      <summary>
        <span class="dev"><b>${esc(v.developer)}</b><small>${esc(v.authors.join(", ") || v.name)}</small></span>
        <span class="col-hide">${esc(repoLabel(repoOf(v)))}${v.kind === "official" ? ` <span class="badge official">${t("officialBadge")}</span>` : ""}</span>
        <span class="version">${esc(v.stable || "–")}</span>
        <span class="col-hide">${v.testing ? `<span class="badge testing">${esc(v.testing)}</span>` : ""}</span>
        <span class="stars">${v.stars == null ? "" : "★ " + v.stars}</span>
        <span class="col-hide" title="${esc(v.released_at || "")}">${relDate(v.released_at)}</span>
      </summary>
      <div class="variant-body">
        ${sameText ? "" : `<p>${esc(describe(v))}</p>`}
        ${healthBadges(v) ? `<div class="chips">${healthBadges(v)}</div>` : ""}
        <div class="links">${links}${v.min_core ? `<span>${t("minCore")} ≥ ${esc(v.min_core)}</span>` : ""}</div>
        <div><div class="install"><h4>${t("history")}</h4></div><div class="history">${history}</div></div>
        <div class="install"><h4>${t("install")}</h4>${installBlock(v)}</div>
        ${techBlock(v)}
        ${qualityBlock(v)}
        ${shots}
      </div></details>`;
  }).join("");

  $("#view").innerHTML = `<a class="back" href="#/apps">${t("back")}</a>
    <div class="app-head">${logo(main, "big")}<div>
      <h1>${esc(main.name)}</h1>
      <div class="meta">
        ${app.official ? `<span class="badge official">${t("officialBadge")}</span>` : ""}
        ${app.categories.map((c) => `<a class="badge" href="${link({ cat: c })}">${esc(catName(c))}</a>`).join("")}
        <span class="stars">★ ${app.stars}</span>
        ${homepage ? `<a class="chip site" href="${esc(homepage)}" target="_blank" rel="noopener" title="${esc(siteTitle)}">${esc(homepage.replace(/^https:\/\//, "").replace(/\/$/, ""))} ↗</a>` : ""}
      </div></div></div>
    <p class="lead">${esc(describe(main))}</p>
    <div class="variants">
      <div class="variants-head"><span>${t("devCol")}</span><span>${t("repoCol")}</span><span>${t("versionsCol")}</span>
        <span>${t("testingCol")}</span><span>★</span><span>${t("updatedCol")}</span><span></span></div>
      ${rows}
    </div>`;
}

/* Statistics */

const DAY = 86400000;

function shortDate(date, withYear = false) {
  const opts = { day: "numeric", month: "short", ...(withYear && { year: "numeric" }), timeZone: "UTC" };
  return new Intl.DateTimeFormat(state.lang, opts).format(new Date(date));
}

// The point a month before the last one, or the first point when the history is shorter.
// Days covered by the 30-day deltas; shorter while the history is young.
function deltaDays(points) {
  return Math.round((new Date(points.at(-1).date) - new Date(monthAgo(points).date)) / DAY);
}

function monthAgo(points) {
  const limit = new Date(points.at(-1).date) - 30 * DAY;
  return [...points].reverse().find((p) => new Date(p.date) <= limit) || points[0];
}

function signed(n) {
  return n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0";
}

function sparkline(values) {
  const w = 120, h = 28, max = Math.max(...values.filter((v) => v != null), 1);
  const x = (i) => (values.length > 1 ? (i / (values.length - 1)) * w : w);
  const y = (v) => h - 2 - (v / max) * (h - 4);
  // A day without the series breaks the line, so a forge that was down is not drawn as zero.
  const path = values.map((v, i) => (v == null ? "" : `${i && values[i - 1] != null ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`)).join("");
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${path}"/></svg>`;
}

function growthChart(points) {
  const W = 800, H = 240, pad = { l: 40, r: 12, t: 12, b: 26 };
  const t0 = +new Date(points[0].date), t1 = +new Date(points.at(-1).date) || t0 + DAY;
  const vals = points.map((p) => p.variants);
  // Round the scale to tens so the growth is readable; a zero baseline would flatten it.
  const lo = Math.floor(Math.min(...vals) * 0.9 / 10) * 10, hi = Math.ceil(Math.max(...vals) * 1.05 / 10) * 10;
  const x = (d) => pad.l + ((new Date(d) - t0) / Math.max(t1 - t0, 1)) * (W - pad.l - pad.r);
  const y = (v) => H - pad.b - ((v - lo) / (hi - lo)) * (H - pad.t - pad.b);
  const step = Math.max(10, Math.ceil((hi - lo) / 4 / 10) * 10);
  const grid = [];
  for (let v = lo; v <= hi; v += step) {
    grid.push(`<line x1="${pad.l}" x2="${W - pad.r}" y1="${y(v)}" y2="${y(v)}"/><text class="ytick" x="${pad.l - 6}" y="${y(v) + 4}">${v}</text>`);
  }
  // Weekly ticks while they stay readable, monthly ones for a longer history.
  const weekly = t1 - t0 <= 120 * DAY;
  const months = [];
  for (let d = new Date(t0); d <= t1; d.setUTCDate(d.getUTCDate() + 1)) {
    if (weekly ? d.getUTCDay() === 1 : d.getUTCDate() === 1) {
      const label = weekly ? shortDate(d) : new Intl.DateTimeFormat(state.lang, { month: "short", timeZone: "UTC" }).format(d);
      months.push(`<line class="xmark" x1="${x(d)}" x2="${x(d)}" y1="${H - pad.b}" y2="${H - pad.b + 4}"/><text class="xtick" x="${x(d)}" y="${H - 6}">${label}</text>`);
    }
  }
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(p.date).toFixed(1)},${y(p.variants).toFixed(1)}`).join("");
  return `<div class="chart" id="growth">
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t("growth"))}">
      <g class="grid">${grid.join("")}</g>${months.join("")}
      <path class="line" d="${line}"/>
      <line class="cross" y1="${pad.t}" y2="${H - pad.b}" visibility="hidden"/>
      <circle class="dot" r="4" visibility="hidden"/>
      <rect class="hit" x="${pad.l}" y="0" width="${W - pad.l - pad.r}" height="${H}"/>
    </svg>
    <div class="chart-tip" hidden></div>
  </div>`;
}

const RANGES = [30, 90, 0];

function drawGrowth(all, bySource) {
  const span = (new Date(all.at(-1).date) - new Date(all[0].date)) / DAY;
  const range = state.range ?? 0;
  const start = range ? new Date(new Date(all.at(-1).date) - range * DAY).toISOString().slice(0, 10) : all[0].date;
  const points = all.filter((p) => p.date >= start);
  // A range at least as long as the history would show the same chart as "all".
  $("#growth-range").innerHTML = RANGES.map((r) => `<button type="button" data-range="${r}"
    ${r === range ? 'aria-pressed="true"' : ""} ${r && r >= span ? "disabled" : ""}>${r ? t("lastDays")(r) : t("rangeAll")}</button>`).join("");
  $("#growth-period").textContent = `${shortDate(points[0].date, true)} → ${shortDate(points.at(-1).date, true)} · ${t("perDay")}`;
  $("#growth-wrap").innerHTML = growthChart(points);
  bindGrowth(points, bySource);
  $("#growth-range").onclick = (e) => {
    const btn = e.target.closest("button[data-range]");
    if (!btn || btn.disabled) return;
    state.range = Number(btn.dataset.range);
    drawGrowth(all, bySource);
  };
}

function bindGrowth(points, bySource) {
  const box = $("#growth"), svg = $("svg", box), tip = $(".chart-tip", box);
  const cross = $(".cross", svg), dot = $(".dot", svg), path = $(".line", svg);
  const coords = path.getAttribute("d").slice(1).split(/L/).map((c) => c.split(",").map(Number));
  const show = (e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const { x } = pt.matrixTransform(svg.getScreenCTM().inverse());
    let i = 0;
    coords.forEach(([cx], j) => { if (Math.abs(cx - x) < Math.abs(coords[i][0] - x)) i = j; });
    const [cx, cy] = coords[i], p = points[i];
    cross.setAttribute("x1", cx); cross.setAttribute("x2", cx); dot.setAttribute("cx", cx); dot.setAttribute("cy", cy);
    cross.setAttribute("visibility", "visible"); dot.setAttribute("visibility", "visible");
    tip.innerHTML = `<b>${shortDate(p.date, true)}</b><span>${t("modulesCount")(p.variants)}</span>
      <span>${bySource(p, "official")} NethServer · ${bySource(p, "nethforge")} NethForge · ${bySource(p, "community")} ${t("srcCommunity").toLowerCase()}</span>`;
    tip.hidden = false;
    const scale = box.clientWidth / svg.viewBox.baseVal.width;
    tip.style.left = `${Math.max(0, Math.min(cx * scale + 12, box.clientWidth - tip.offsetWidth))}px`;
    tip.style.top = `${Math.max(cy * scale - tip.offsetHeight - 10, 0)}px`;
  };
  const hide = () => { tip.hidden = true; cross.setAttribute("visibility", "hidden"); dot.setAttribute("visibility", "hidden"); };
  const hit = $(".hit", svg);
  hit.addEventListener("pointermove", show);
  hit.addEventListener("pointerleave", hide);
}

// NethServer and nethesis are the same team under two GitHub organizations; DavidePrincipi is a team member publishing from a personal account.
const TEAM = ["NethServer", "nethesis", "DavidePrincipi"];

function seriesTable(points, title, keys, valueOf, labelFn, hrefFn) {
  const base = monthAgo(points), last = points.at(-1);
  const rows = keys.map((k) => ({ k, now: valueOf(last, k) ?? 0, before: valueOf(base, k) ?? 0 }))
    .filter((r) => r.now || r.before)
    .sort((a, b) => b.now - a.now || String(a.k).localeCompare(b.k));
  return `<section class="section">
    <div class="section-head"><h2>${title}</h2></div>
    <table class="stat-table">
      <thead><tr><th></th><th>${t("modules")}</th><th>${t("lastDays")(deltaDays(points))}</th><th class="col-trend">${t("trend")}</th></tr></thead>
      <tbody>${rows.map((r) => `<tr>
        <td><a href="${hrefFn(r.k)}">${labelFn(r.k)}</a></td>
        <td class="num">${r.now}</td>
        <td class="num delta">${signed(r.now - r.before)}</td>
        <td class="col-trend">${sparkline(points.map((p) => valueOf(p, r.k)))}</td></tr>`).join("")}</tbody>
    </table></section>`;
}

// Modules and stable releases per developer. The trend is releases over full Monday-to-Sunday weeks.
function devTable(points, keys, modulesOf, releasesOf) {
  const base = monthAgo(points), last = points.at(-1);
  const monday = (date) => { const d = new Date(date); return +d - ((d.getUTCDay() + 6) % 7) * DAY; };
  // Only full weeks: a partial one would always look like a drop in activity.
  const first = monday(new Date(points[0].date)) + (new Date(points[0].date).getUTCDay() === 1 ? 0 : 7 * DAY);
  const end = monday(new Date(points.at(-1).date)) + (new Date(points.at(-1).date).getUTCDay() === 0 ? 7 * DAY : 0);
  const weeks = Math.max(0, Math.round((end - first) / (7 * DAY)));
  const recent = points.filter((p) => p.date > base.date);
  const rows = keys.map((k) => {
    const trend = Array(weeks).fill(0);
    points.forEach((p) => {
      const i = Math.round((monday(p.date) - first) / (7 * DAY));
      if (i >= 0 && i < weeks) trend[i] += releasesOf(p, k);
    });
    const [prev, week] = trend.slice(-2);
    return { k, trend, week, prev, now: modulesOf(last, k) ?? 0, before: modulesOf(base, k) ?? 0,
      releases: recent.reduce((n, p) => n + releasesOf(p, k), 0) };
  }).filter((r) => r.now || r.before || r.releases);
  const days = t("lastDays")(deltaDays(points));
  return { rows, html: `<section class="section">
    <div class="section-head"><h2>${t("perDev")} <small>${esc(t("relNote"))}</small></h2></div>
    <table class="stat-table" id="dev-table">
      <thead><tr>${DEV_COLS.map((c) => `<th class="${c.cls || ""}" data-col="${c.id}">${c.sort
        ? `<button type="button">${c.label(days)}</button>` : c.label(days)}</th>`).join("")}</tr></thead>
      <tbody></tbody>
    </table></section>` };
}

const DEV_COLS = [
  { id: "name", label: () => t("developers"), cls: "col-name", sort: (r) => r.k.toLowerCase(), asc: true },
  { id: "modules", label: () => t("modules"), sort: (r) => r.now },
  { id: "change", label: (d) => d, cls: "col-wide", sort: (r) => r.now - r.before },
  { id: "releases", label: (d) => `${t("relCol")} · ${d}`, cls: "group", sort: (r) => r.releases },
  { id: "week", label: () => t("lastWeek"), sort: (r) => r.week ?? -1 },
  { id: "trend", label: () => t("trend"), cls: "col-trend" },
];

// Sorting only redraws the rows, so the chart and the scroll position stay as they are.
function drawDevRows(rows, labelFn, hrefFn) {
  const table = $("#dev-table");
  const { col, desc } = state.devSort ?? { col: "releases", desc: true };
  const key = DEV_COLS.find((c) => c.id === col).sort;
  // Ties fall back to the release count, then the name, so the order never looks random.
  const sorted = [...rows].sort((a, b) => {
    const x = key(a), y = key(b);
    const cmp = x < y ? -1 : x > y ? 1 : 0;
    return (desc ? -cmp : cmp) || b.releases - a.releases || a.k.toLowerCase().localeCompare(b.k.toLowerCase());
  });
  table.querySelectorAll("th[data-col]").forEach((th) => {
    if (th.dataset.col === col) th.setAttribute("aria-sort", desc ? "descending" : "ascending");
    else th.removeAttribute("aria-sort");
  });
  $("tbody", table).innerHTML = sorted.map((r) => `<tr>
        <td><a href="${hrefFn(r.k)}">${labelFn(r.k)}</a></td>
        <td class="num">${r.now}</td>
        <td class="num delta col-wide">${signed(r.now - r.before)}</td>
        <td class="num group">${r.releases}</td>
        <td class="num">${r.week ?? "—"}${r.prev != null ? ` <small class="delta">${signed(r.week - r.prev)}</small>` : ""}</td>
        <td class="col-trend">${sparkline(r.trend)}</td></tr>`).join("");
  $("thead", table).onclick = (e) => {
    const c = DEV_COLS.find((x) => x.id === e.target.closest("th[data-col]")?.dataset.col);
    if (!c?.sort || !e.target.closest("button")) return;
    // A second click on the same column flips the order; a new column starts from its natural order.
    state.devSort = { col: c.id, desc: c.id === col ? !desc : !c.asc };
    drawDevRows(rows, labelFn, hrefFn);
  };
}

// Map.groupBy and Object.groupBy are missing on Safari before 17.4.
function groupBy(list, keyFn) {
  return list.reduce((m, x) => m.set(keyFn(x), [...(m.get(keyFn(x)) || []), x]), new Map());
}

// A day with many arrivals is usually a new repository joining the catalog; fold it so it does not hide the rest.
const FOLD = 6;

function arrivalDays(days, byId) {
  if (!days.size) return "—";
  const moduleLink = (key) => {
    const [dev, id] = key.split("/");
    const app = byId.get(id), v = app?.variants.find((x) => (x.developer || "unknown") === dev);
    if (!v) return `${esc(id)} <small>${t("removed")}</small>`;
    // Name the developer when the app has several, so the new module is not mistaken for the existing one.
    const who = app.variants.length > 1 ? ` <small>${esc(dev)}</small>` : "";
    return `<a href="#/app/${encodeURIComponent(id)}">${esc(v.name)}</a>${who}`;
  };
  return [...days].sort((a, b) => b[0].localeCompare(a[0])).map(([d, list]) => {
    const keys = list.map(([key]) => key).sort((a, b) => a.split("/")[1].localeCompare(b.split("/")[1]));
    const devs = [...groupBy(keys, (key) => key.split("/")[0])]
      .sort((a, b) => b[1].length - a[1].length).map(([dev, l]) => `${esc(dev)} ${l.length}`).join(", ");
    const items = `<ul class="arrivals">${keys.map((key) => `<li>${moduleLink(key)}</li>`).join("")}</ul>`;
    const day = `<span class="day">${shortDate(d)}</span>`;
    return keys.length > FOLD
      ? `<details class="arrival-day"><summary>${day}<b>${t("modulesCount")(keys.length)}</b><span class="devs">${devs}</span></summary>${items}</details>`
      : `<div class="arrival-day">${day}${items}</div>`;
  }).join("");
}

async function renderStats() {
  if (!state.stats) {
    try {
      const res = await fetch("stats.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status);
      state.stats = await res.json();
    } catch (err) {
      // The user may have left the page while the file was loading.
      if (parseHash().path === "/stats") $("#view").innerHTML = `<div class="empty">${t("statsError")}: ${esc(err.message)}</div>`;
      return;
    }
    if (parseHash().path !== "/stats") return;
  }
  const { points, first_seen } = state.stats;
  const last = points.at(-1), base = monthAgo(points);
  const devCount = (p) => Object.keys(p.developers).length;
  const forgeCount = (p) => Object.keys(p.forges).length;
  const kpi = (n, before, label) => `<div class="stat"><b>${n}</b><span>${label}</span>
    <small>${esc(t("inDays")(signed(n - before), deltaDays(points)))}</small></div>`;

  // Forges that left the catalog have no kind anymore; they were all community forges.
  const kindOf = Object.fromEntries(state.catalog.forges.map((f) => [f.id, f.kind]));
  const bySource = (p, kind) => Object.entries(p.forges)
    .reduce((n, [id, f]) => n + ((kindOf[id] || "community") === kind ? f.primary : 0), 0);
  const sourceLabel = (kind) => esc({ official: "NethServer", nethforge: "NethForge", community: t("srcCommunity") }[kind]);
  const orgs = new Set(state.catalog.apps.flatMap((a) => a.variants)
    .filter((v) => v.owner_type === "Organization").map((v) => v.developer));
  const devValue = (p, k) => (k === TEAM[0] ? TEAM.reduce((n, d) => n + (p.developers[d] || 0), 0) || undefined : p.developers[k]);
  const devLabel = (k) => {
    const org = k === TEAM[0] || orgs.has(k);
    return `${esc(k === TEAM[0] ? t("teamName") : k)}${org ? ` <span class="badge org">${t("orgBadge")}</span>` : ""}`;
  };
  const officialForge = state.catalog.forges.find((f) => f.kind === "official")?.id;
  const sourceHref = (kind) => (kind === "community" ? "#/repos" : link({ repo: kind === "official" ? officialForge : "nethforge" }));
  const allKeys = (field) => [...new Set(points.flatMap((p) => Object.keys(p[field])))];
  const byId = new Map(state.catalog.apps.map((a) => [a.id, a]));
  // Apps present on the first day were already there before the history starts, they did not arrive.
  const arrivals = Object.entries(first_seen).filter(([, d]) => d > points[0].date && d > base.date);
  const days = groupBy(arrivals, ([, d]) => d);
  // Each developer has [releases, testing releases] per day. Only stable ones count: testing tags
  // mostly come from the team's own process and would inflate it against the others.
  const stable = (r) => (r ? r[0] - r[1] : 0);
  const relOf = (p, k) => (k === TEAM[0] ? TEAM : [k]).reduce((n, d) => n + stable(p.releases?.[d]), 0);
  // Developers of today's catalog are listed even without a release, a zero shows a module at rest.
  const devKeys = [...new Set([...allKeys("developers"), ...points.flatMap((p) => Object.keys(p.releases || {}))])]
    .filter((k) => !TEAM.slice(1).includes(k));
  const relRecent = points.filter((p) => p.date > base.date)
    .reduce((n, p) => n + Object.values(p.releases || {}).reduce((s, r) => s + stable(r), 0), 0);

  const dev = devTable(points, devKeys, devValue, relOf);
  $("#view").innerHTML = `
    <section class="hero">
      <h1>${t("statsTitle")}</h1>
      <p>${esc(t("statsIntro")(shortDate(points[0].date, true)))}</p>
      <div class="stats">
        ${kpi(last.variants, base.variants, t("modules"))}
        ${kpi(last.apps, base.apps, t("distinctApps"))}
        ${kpi(devCount(last), devCount(base), t("developers"))}
        ${kpi(forgeCount(last), forgeCount(base), t("repositories"))}
        <div class="stat"><b>${relRecent}</b><span>${t("relCount")}</span>
          <small>${esc(t("lastDays")(deltaDays(points)))}</small></div>
      </div>
    </section>
    <div class="stats-top">
      <section class="section">
        <div class="section-head"><h2>${t("growth")} <small id="growth-period"></small></h2>
          <div class="range" id="growth-range" role="group"></div></div>
        <div id="growth-wrap"></div>
      </section>
      ${seriesTable(points, t("perSource"), ["official", "nethforge", "community"], bySource, sourceLabel, sourceHref)}
    </div>
    ${dev.html}
    <section class="section">
      <div class="section-head"><h2>${t("arrivals")} <small>${t("lastDays")(deltaDays(points))} · ${arrivals.length}</small></h2></div>
      ${arrivalDays(days, byId)}
    </section>`;
  drawGrowth(points, bySource);
  drawDevRows(dev.rows, devLabel,
    // The counts include apps that only have a testing release, so the list must show them too.
    (k) => link({ dev: k === TEAM[0] ? TEAM.join(",") : k, testing: "1" }));
}

/* Startup */

function setLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  $("#lang").value = lang;
  $("#search").placeholder = t("search");
  $("#nav-apps").textContent = t("catalogNav");
  $("#nav-stats span").textContent = t("statsNav");
  try { localStorage.setItem("lang", lang); } catch (e) { /* private mode */ }
}

function storedLang() {
  try { return localStorage.getItem("lang"); } catch (e) { return null; }
}

async function init() {
  const browser = (navigator.language || "en").slice(0, 2);
  setLang(storedLang() || ($("#lang").querySelector(`option[value="${browser}"]`) ? browser : "en"));
  const res = await fetch("catalog.json", { cache: "no-cache" });
  state.catalog = await res.json();

  $("#lang").onchange = (e) => { setLang(e.target.value); render(); };
  let timer;
  $("#search").oninput = (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const { path, q } = parseHash();
      const base = path === "/apps" ? q : {};
      history.replaceState(null, "", link({ ...base, q: e.target.value }));
      render();
      $("#search").focus();
    }, 150);
  };
  $("#search-form").onsubmit = (e) => e.preventDefault();
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".copy");
    if (!btn) return;
    navigator.clipboard.writeText(btn.parentElement.textContent.replace(btn.textContent, "").trim());
    btn.textContent = t("copied");
    setTimeout(() => (btn.textContent = t("copy")), 1500);
  });
  let lastPath = parseHash().path;
window.addEventListener("hashchange", () => {
  const { path } = parseHash();
  // Hash links keep the scroll position; start a new page at the top, but not a filter change on the same page.
  if (path !== lastPath) window.scrollTo(0, 0);
  lastPath = path;
  render();
});
  render();
}

init().catch((err) => {
  $("#view").innerHTML = `<div class="empty">Could not load catalog.json: ${esc(err.message)}</div>`;
});
