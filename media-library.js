(function () {
  "use strict";
  const config = {
    apiKey: "AIzaSyCo6bD1yB9SHG4Iem-MhniQ4YyOEQv-_YA",
    authDomain: "spacchat-e35b8.firebaseapp.com",
    databaseURL: "https://spacchat-e35b8-default-rtdb.firebaseio.com",
    projectId: "spacchat-e35b8",
    storageBucket: "spacchat-e35b8.firebasestorage.app",
    messagingSenderId: "407081887262",
    appId: "1:407081887262:web:62879d6d38f6482982700f",
    measurementId: "G-T7KFRFZH7H"
  };
  function applyMedia(documents) {
    document.querySelectorAll("[data-media-slot]").forEach(element => {
      const slotId = element.getAttribute("data-media-slot");
      const media = documents[slotId];
      if (!media || media.active !== true || !media.imageUrl) return;
      if (element.tagName === "IMG") {
        element.src = media.imageUrl;
        if (media.caption) element.alt = media.caption;
      } else if (element.tagName === "FIGURE") {
        const image = document.createElement("img");
        image.src = media.imageUrl;
        image.alt = media.caption || "SPAC Worldwide image";
        image.loading = "lazy";
        element.replaceChildren(image);
        element.setAttribute("data-media-active", "true");
      } else {
        element.style.backgroundImage = 'linear-gradient(rgba(11,19,43,.16),rgba(11,19,43,.16)),url("' + String(media.imageUrl).replace(/["\\]/g, "") + '")';
        element.style.backgroundSize = "cover";
        element.style.backgroundPosition = "center";
        element.style.borderStyle = "solid";
        element.setAttribute("data-media-active", "true");
        if (media.caption) element.setAttribute("aria-label", media.caption);
      }
    });
    // The hero carousel has five fixed image elements. Saved display-order values
    // determine which image appears in each carousel position while preserving its timer.
    const heroSlides = Array.from(document.querySelectorAll(".hero-slide[data-media-slot]"));
    if (heroSlides.length > 1) {
      const ordered = heroSlides.map((element, index) => {
        const media = documents[element.getAttribute("data-media-slot")];
        return {element, index, src:element.getAttribute("src"), alt:element.getAttribute("alt") || "", hasSavedOrder:!!(media && media.active === true && media.imageUrl), order:media && media.active === true && media.imageUrl ? (Number(media.order) || index + 1) : index + 1};
      }).sort((a,b) => a.order - b.order || Number(b.hasSavedOrder) - Number(a.hasSavedOrder) || a.index - b.index);
      heroSlides.forEach((element, index) => {
        element.src = ordered[index].src;
        if (ordered[index].alt) element.alt = ordered[index].alt;
      });
    }
  }
  function init() {
    if (!window.firebase || !firebase.firestore) return;
    try {
      if (!firebase.apps.length) firebase.initializeApp(config);
      firebase.firestore().collection("mediaLibrary").where("active", "==", true).get()
        .then(snapshot => {
          const documents = {};
          snapshot.forEach(doc => { documents[doc.id] = doc.data(); });
          applyMedia(documents);
        })
        .catch(error => console.warn("SPAC Media Library is using the original page images:", error));
    } catch (error) {
      console.warn("SPAC Media Library could not initialize; original page images remain in place.", error);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();
