document.addEventListener("DOMContentLoaded", () => {
    const infosEtapes = {
        "graine.jpg": {
            id: "graine",
            titre: "1. La graine",
            duree: "Jour 0",
            description: "Sélection de semences saines, propres et à bon taux de germination.",
            video: "video/graine.mp4"
        },
        "semis.jpg": {
            id: "semis",
            titre: "2. Le semis et la levée",
            duree: "5 à 10 jours",
            description: "Semis en pépinière ou alvéoles à 25–30 °C avec un substrat humide et aéré.",
            video: "video/semi.mp4"
        },
        "plant mature.jpg": {
            id: "plante",
            titre: "3. Développement du plant",
            duree: "15 à 25 jours",
            description: "Apparition des vraies feuilles et renforcement du système racinaire avant repiquage.",
            video: "video/plant-mature.mp4"
        },
        "fleur.jpg": {
            id: "fleur",
            titre: "4. La floraison",
            duree: "30 à 45 jours",
            description: "Formation des boutons floraux et pollinisation pour préparer la nouaison.",
            video: "video/fleur.mp4"
        },
        "fruit.jpg": {
            id: "fruit",
            titre: "5. La fructification",
            duree: "50 à 75+ jours",
            description: "Grossissement puis maturation des tomates jusqu'à la récolte.",
            video: "video/tomate.mp4"
        }
    };

    const sectionCk = document.querySelector(".ck");
    if (!sectionCk) return;

    const images = Array.from(sectionCk.querySelectorAll("img"));

    images.forEach((img) => {
        const nomFichier = decodeURIComponent(img.getAttribute("src").split("/").pop());
        const donnees = infosEtapes[nomFichier];

        if (!donnees) return;

        const carte = document.createElement("article");
        carte.className = "fiche-etape";
        carte.id = donnees.id;

        const mediaBloc = document.createElement("div");
        mediaBloc.className = "media-etape";

        const video = document.createElement("video");
        video.className = "video-etape";
        video.src = donnees.video;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "metadata";

        const lancerVideo = () => {
            mediaBloc.classList.add("is-playing");
            video.play().catch(() => {});
        };

        const stopperVideo = () => {
            mediaBloc.classList.remove("is-playing");
            video.pause();
            video.currentTime = 0;
        };

        mediaBloc.addEventListener("mouseenter", lancerVideo);
        mediaBloc.addEventListener("mouseleave", stopperVideo);

        // Image en premier (dessous), vidéo ensuite (dessus au survol)
        mediaBloc.appendChild(img);
        mediaBloc.appendChild(video);

        const texteBloc = document.createElement("div");
        texteBloc.className = "fiche-contenu";

        const titre = document.createElement("h2");
        titre.textContent = donnees.titre;

        const badge = document.createElement("span");
        badge.className = "fiche-duree";
        badge.textContent = donnees.duree;

        const desc = document.createElement("p");
        desc.textContent = donnees.description;

        texteBloc.appendChild(titre);
        texteBloc.appendChild(badge);
        texteBloc.appendChild(desc);

        carte.appendChild(mediaBloc);
        carte.appendChild(texteBloc);

        sectionCk.appendChild(carte);
    });
});