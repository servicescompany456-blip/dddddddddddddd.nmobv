/*==================================================
        LUXURY MODEL
        booking.js
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*====================================
        SETTINGS
    ====================================*/

    const WHATSAPP_NUMBER = "YOUR_WHATSAPP_NUMBER";

    const TELEGRAM_USERNAME = "YOUR_TELEGRAM_USERNAME";

    /*====================================
        ELEMENTS
    ====================================*/

    const bookingForm = document.getElementById("bookingForm");

    const submitBtn = document.querySelector(".submit-btn");

    /*====================================
        CREATE SUCCESS MESSAGE
    ====================================*/

    const successBox = document.createElement("div");

    successBox.className = "success-message";

    successBox.innerHTML = `
        <i class="fas fa-circle-check"></i>
        Booking request prepared successfully.
    `;

    bookingForm.appendChild(successBox);

    /*====================================
        FORM SUBMIT
    ====================================*/

    bookingForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const fullName =
        document.getElementById("fullName").value.trim();

        const email =
        document.getElementById("email").value.trim();

        const phone =
        document.getElementById("phone").value.trim();

        const country =
        document.getElementById("country").value.trim();

        const service =
        document.getElementById("service").value;

        const date =
        document.getElementById("date").value;

        const time =
        document.getElementById("time").value;

        const message =
        document.getElementById("message").value.trim();

        /*==========================
            VALIDATION
        ==========================*/

        if(

            !fullName ||

            !email ||

            !phone ||

            !country ||

            !service ||

            !date ||

            !time ||

            !message

        ){

            alert("Please complete all required fields.");

            return;

        }

        /*==========================
            LOADING
        ==========================*/

        submitBtn.classList.add("loading");

        submitBtn.innerHTML = "Submitting...";

        /*==========================
            BOOKING MESSAGE
        ==========================*/

        const bookingMessage = `

📅 NEW BOOKING REQUEST

👤 Name:
${fullName}

📧 Email:
${email}

📱 Phone:
${phone}

🌍 Country:
${country}

💼 Service:
${service}

📆 Preferred Date:
${date}

⏰ Preferred Time:
${time}

📝 Details:
${message}

----------------------------

Sent from Luxury Model Website

`;

        /*==========================
            DELAY
        ==========================*/

        setTimeout(()=>{

            submitBtn.classList.remove("loading");

            submitBtn.innerHTML = `
                <i class="fas fa-paper-plane"></i>
                Submit Booking Request
            `;

            successBox.classList.add("show");

            /*==========================
                WHATSAPP
            ==========================*/

            const whatsappURL =
                `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(bookingMessage)}`;

            window.open(

                whatsappURL,

                "_blank"

            );

            bookingForm.reset();

            setTimeout(()=>{

                successBox.classList.remove("show");

            },4000);

        },1800);

    });

    /*====================================
        TELEGRAM BUTTON (OPTIONAL)
    ====================================*/

    const telegramButton =
    document.getElementById("telegramBooking");

    if(telegramButton){

        telegramButton.addEventListener("click",()=>{

            window.open(

                `https://t.me/${TELEGRAM_USERNAME}`,

                "_blank"

            );

        });

    }

    /*====================================
        REVEAL ANIMATION
    ====================================*/

    const observer = new IntersectionObserver(

        (entries)=>{

            entries.forEach(entry=>{

                if(entry.isIntersecting){

                    entry.target.classList.add("show");

                }

            });

        },

        {

            threshold:.15

        }

    );

    document.querySelectorAll(

        ".booking-info,.booking-form"

    ).forEach(item=>{

        item.classList.add("hidden");

        observer.observe(item);

    });

});
