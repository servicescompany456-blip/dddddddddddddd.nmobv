/* ==========================================
   LUXURY MODEL
   gallery.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===========================
       ELEMENTS
    =========================== */

    const popup = document.getElementById("premiumPopup");

    const closePopup = document.querySelector(".close-popup");

    const lockedCards = document.querySelectorAll(".photo-card.locked");

    const unlockButtons = document.querySelectorAll(".unlock-btn");

    const unlockLink = document.querySelector(".unlock-link");

    const freeImage = document.querySelector(".photo-card.free img");

    const viewButton = document.querySelector(".view-btn");

    /* ===========================
       CREATE LIGHTBOX
    =========================== */

    const lightbox = document.createElement("div");

    lightbox.className = "lightbox";

    lightbox.innerHTML = `
        <span class="lightbox-close">&times;</span>
        <img class="lightbox-image" src="" alt="">
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector(".lightbox-image");

    const lightboxClose = lightbox.querySelector(".lightbox-close");

    /* ===========================
       OPEN PREMIUM POPUP
    =========================== */

    function openPopup() {

        popup.classList.add("active");

        document.body.style.overflow = "hidden";

    }

    lockedCards.forEach(card => {

        card.addEventListener("click", openPopup);

    });

    unlockButtons.forEach(button => {

        button.addEventListener("click", function(e){

            e.stopPropagation();

            openPopup();

        });

    });

    /* ===========================
       CLOSE POPUP
    =========================== */

    function closePremiumPopup(){

        popup.classList.remove("active");

        document.body.style.overflow = "auto";

    }

    if(closePopup){

        closePopup.addEventListener("click", closePremiumPopup);

    }

    popup.addEventListener("click",(e)=>{

        if(e.target === popup){

            closePremiumPopup();

        }

    });

    /* ===========================
       ESC KEY
    =========================== */

    document.addEventListener("keydown",(e)=>{

        if(e.key === "Escape"){

            closePremiumPopup();

            closeLightbox();

        }

    });

    /* ===========================
       GO TO UNLOCK PAGE
    =========================== */

    if(unlockLink){

        unlockLink.addEventListener("click",(e)=>{

            e.preventDefault();

            window.location.href = "unlock.html";

        });

    }

    /* ===========================
       LIGHTBOX
    =========================== */

    function openLightbox(){

        lightboxImage.src = freeImage.src;

        lightbox.classList.add("show");

        document.body.style.overflow = "hidden";

    }

    function closeLightbox(){

        lightbox.classList.remove("show");

        document.body.style.overflow = "auto";

    }

    if(viewButton){

        viewButton.addEventListener("click", openLightbox);

    }

    if(freeImage){

        freeImage.addEventListener("click", openLightbox);

    }

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click",(e)=>{

        if(e.target === lightbox){

            closeLightbox();

        }

    });

});
