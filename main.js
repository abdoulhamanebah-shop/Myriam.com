// =====================
// UTILISATEUR
// =====================
function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser")) || null;
}

function logout() {
    localStorage.removeItem("currentUser");
    alert("Déconnecté !");
    window.location.href = "index.html";
}

// =====================
// VIDEOS
// =====================
const categories = ["Quran", "Hadith", "Fiqh", "Histoire"];
const videos = [];

// Générer 50 vidéos par catégorie d'enseignement islamique
for (let i = 1; i <= 5; i++) {
    const catIndex = (i - 1) % categories.length;
    videos.push({
        id: i,
        title: categories[catIndex] + " " + i,
        description: "Leçon sur " + categories[catIndex] + " 🤣🤣🤣 " + i,
        category: categories[catIndex],
        src: "lecon" + i + ".mp4",
        views: 0
    });
}

// =====================
// AFFICHAGE VIDEOS
// =====================
function displayVideos(list, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";

    list.forEach(v => {
        const div = document.createElement("div");
        div.className = "video-card";
        div.innerHTML = `
      <h3>${v.title}</h3>
      <p>${v.description}</p>
      <video controls preload="metadata" onclick="incrementView(${v.id})">
        <source src="${v.src}" type="video/mp4">
      </video>
      <p>👁️ ${v.views} vues</p>
      <button onclick="addFavorite(${v.id})">⭐ Favori</button>
      <a href="video.html?id=${v.id}">Voir</a>
    `;
        container.appendChild(div);
    });
}

// =====================
// COMPTEUR DE VUES
// =====================
function incrementView(videoId) {
    const video = videos.find(v => v.id === videoId);
    if (video) {
        video.views++;
        const container = document.getElementById("video-list");
        if (container) displayVideos(videos, "video-list");
    }
}

// =====================
// FAVORIS
// =====================
function getFavorites() {
    const user = getCurrentUser();
    if (!user) return [];
    const favKey = "favorites_" + user.email;
    return JSON.parse(localStorage.getItem(favKey)) || [];
}

function addFavorite(videoId) {
    const user = getCurrentUser();
    if (!user) {
        alert("Connectez-vous pour ajouter aux favoris !");
        return;
    }
    const favKey = "favorites_" + user.email;
    let fav = getFavorites();
    if (!fav.includes(videoId)) {
        fav.push(videoId);
        localStorage.setItem(favKey, JSON.stringify(fav));
        alert("Vidéo ajoutée aux favoris !");
    }
}

// =====================
// COMMENTAIRES
// =====================
function getComments(videoId) {
    const commentsKey = "comments_" + videoId;
    return JSON.parse(localStorage.getItem(commentsKey)) || [];
}

function addComment(videoId, text) {
    const user = getCurrentUser();
    if (!user) {
        alert("Connectez-vous pour commenter !");
        return;
    }
    const commentsKey = "comments_" + videoId;
    let comments = getComments(videoId);
    comments.push({ name: user.name, text });
    localStorage.setItem(commentsKey, JSON.stringify(comments));
    loadComments(videoId);
}

function loadComments(videoId) {
    const list = document.getElementById("comments-list");
    if (!list) return;
    list.innerHTML = "";
    const comments = getComments(videoId);
    if (comments.length === 0) {
        list.innerHTML = "<p>Aucun commentaire pour l'instant.</p>";
        return;
    }
    comments.forEach(c => {
        const div = document.createElement("div");
        div.className = "comment";
        div.innerHTML = `<strong>${c.name}</strong><p>${c.text}</p>`;
        list.appendChild(div);
    });
}

// =====================
// RECHERCHE
// =====================
function setupSearch(inputId = "search-input", containerId = "video-list") {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.addEventListener("input", e => {
        const value = e.target.value.toLowerCase();
        const filtered = videos.filter(v => v.title.toLowerCase().includes(value));
        displayVideos(filtered, containerId);
    });
}

// =====================
// CATÉGORIES
// =====================
function setupCategory() {
    const buttons = document.querySelectorAll(".category-btn");
    if (!buttons.length) return;
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            const cat = btn.dataset.cat;
            if (cat === "All") {
                displayVideos(videos, "video-list");
            } else {
                const filtered = videos.filter(v => v.category === cat);
                displayVideos(filtered, "video-list");
            }
        });
    });
}

// =====================
// MENU HAMBURGER
// =====================
function setupHamburger() {
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("show");
        });
    }
}

// =====================
// INITIALISATION
// =====================
document.addEventListener("DOMContentLoaded", () => {
    setupHamburger();
    setupSearch();
    setupCategory();
    displayVideos(videos, "video-list");
});


function setupHamburger() {
    const menuBtn = document.getElementById("menu-btn");
    const navLinks = document.getElementById("nav-links");
    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("show");
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    setupHamburger();
});



videos.push({
    id: 51, // L'ID unique de la vidéo (continue la série)
    title: "Rachid aljay", // Titre de la vidéo
    description: "La prêche de Rachid aljay", // Description
    category: "Quran", // Catégorie : Quran, Hadith, Fiqh, Histoire
    src: "lecon51.mp4", // Chemin du fichier vidéo
    views: 0 // Compteur de vues initial
});