/*======================================================
        LUXURY MODEL
        script.js
======================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==========================
      PRELOADER
    ==========================*/

    const preloader = document.querySelector(".preloader");

    window.addEventListener("load", () => {

        if(preloader){

            preloader.style.opacity = "0";

            preloader.style.visibility = "hidden";

            setTimeout(() => {

                preloader.style.display = "none";

            },600);

        }

    });

    /*==========================
      MOBILE MENU
    ==========================*/

    const menuBtn = document.querySelector(".menu-btn");

    const navLinks = document.querySelector("nav ul");

    if(menuBtn){

        menuBtn.addEventListener("click",()=>{

            navLinks.classList.toggle("show-menu");

            menuBtn.classList.toggle("active");

        });

    }

    /*==========================
      CLOSE MENU AFTER CLICK
    ==========================*/

    document.querySelectorAll("nav a").forEach(link=>{

        link.addEventListener("click",()=>{

            navLinks.classList.remove("show-menu");

            menuBtn.classList.remove("active");

        });

    });

    /*==========================
      STICKY HEADER
    ==========================*/

    const header = document.querySelector("header");

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 50){

            header.classList.add("sticky");

        }else{

            header.classList.remove("sticky");

        }

    });

    /*==========================
      BACK TO TOP
    ==========================*/

    const backTop = document.getElementById("backToTop");

    window.addEventListener("scroll",()=>{

        if(!backTop) return;

        if(window.scrollY > 500){

            backTop.style.display = "flex";

        }else{

            backTop.style.display = "none";

        }

    });

    if(backTop){

        backTop.addEventListener("click",()=>{

            window.scrollTo({

                top:0,

                behavior:"smooth"

            });

        });

    }

    /*==========================
      FAQ
    ==========================*/

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item=>{

        const question = item.querySelector(".faq-question");

        question.addEventListener("click",()=>{

            faqItems.forEach(faq=>{

                if(faq !== item){

                    faq.classList.remove("active");

                }

            });

            item.classList.toggle("active");

        });

    });

    /*==========================
      SCROLL REVEAL
    ==========================*/

    const revealItems = document.querySelectorAll(

        ".about, .gallery-preview, .services, .premium-access, .testimonials, .faq, .contact, .newsletter"

    );

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{

        threshold:0.15

    });

    revealItems.forEach(section=>{

        section.classList.add("fade-up");

        observer.observe(section);

    });

    /*==========================
      HERO BUTTONS
    ==========================*/

    const galleryButtons = document.querySelectorAll(

        'a[href="gallery.html"]'

    );

    galleryButtons.forEach(btn=>{

        btn.addEventListener("mouseenter",()=>{

            btn.style.transform = "translateY(-4px)";

        });

        btn.addEventListener("mouseleave",()=>{

            btn.style.transform = "";

        });

    });

    /*==========================
      PREMIUM CARD HOVER
    ==========================*/

    document.querySelectorAll(

        ".gallery-card,.service-card,.premium-box,.testimonial-card,.trust-item"

    ).forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.style.transition=".35s";

        });

    });

    /*==========================
      SMOOTH SCROLL
    ==========================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

        anchor.addEventListener("click",function(e){

            const target = document.querySelector(this.getAttribute("href"));

            if(target){

                e.preventDefault();

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });

    /*==========================
      NEWSLETTER FORM
    ==========================*/

    const newsletterForm = document.querySelector(".newsletter form");

    if(newsletterForm){

        newsletterForm.addEventListener("submit",(e)=>{

            e.preventDefault();

            const email = newsletterForm.querySelector("input").value.trim();

            if(email === ""){

                alert("Please enter your email.");

                return;

            }

            alert("Thank you for subscribing!");

            newsletterForm.reset();

        });

    }

    /*==========================
      CONTACT FORM
    ==========================*/

    const contactForm = document.querySelector(".contact-form");

    if(contactForm){

        contactForm.addEventListener("submit",(e)=>{

            e.preventDefault();

            alert("Your message has been sent successfully.");

            contactForm.reset();

        });

    }

});
