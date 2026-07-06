/* ==========================================
   LUXURY MODEL
   unlock.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /*====================================
      SETTINGS
    ====================================*/

    const PRICE = "$25";

    const PAYMENT_DETAILS = "YOUR_ACCOUNT_OR_WALLET";

    const WHATSAPP_NUMBER = "YOUR_WHATSAPP_NUMBER";

    const TELEGRAM_USERNAME = "YOUR_TELEGRAM_USERNAME";

    /*====================================
      ELEMENTS
    ====================================*/

    const walletText = document.getElementById("walletText");

    const copyWallet = document.getElementById("copyWallet");

    const payButton = document.querySelector(".pay-btn");

    const paymentSection = document.getElementById("payment");

    const whatsappBtn = document.getElementById("whatsappBtn");

    const telegramBtn = document.getElementById("telegramBtn");

    /*====================================
      SET PAYMENT DETAILS
    ====================================*/

    if(walletText){

        walletText.textContent = PAYMENT_DETAILS;

    }

    /*====================================
      PAY NOW BUTTON
    ====================================*/

    if(payButton){

        payButton.addEventListener("click",(e)=>{

            e.preventDefault();

            paymentSection.scrollIntoView({

                behavior:"smooth"

            });

        });

    }

    /*====================================
      COPY PAYMENT DETAILS
    ====================================*/

    if(copyWallet){

        copyWallet.addEventListener("click", async ()=>{

            try{

                await navigator.clipboard.writeText(PAYMENT_DETAILS);

                const oldText = copyWallet.innerHTML;

                copyWallet.innerHTML = `
                    <i class="fas fa-check"></i>
                    Copied
                `;

                setTimeout(()=>{

                    copyWallet.innerHTML = oldText;

                },2000);

            }

            catch(err){

                alert("Unable to copy payment details.");

            }

        });

    }

    /*====================================
      WHATSAPP MESSAGE
    ====================================*/

    if(whatsappBtn){

        whatsappBtn.addEventListener("click",(e)=>{

            e.preventDefault();

            const message =
`Hello,

I have completed the premium gallery payment.

Amount: ${PRICE}

Please find my payment confirmation attached.

Kindly verify my payment and let me know the next step.

Thank you.`;

            const url =
`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

            window.open(url,"_blank");

        });

    }

    /*====================================
      TELEGRAM
    ====================================*/

    if(telegramBtn){

        telegramBtn.addEventListener("click",(e)=>{

            e.preventDefault();

            const url =
`https://t.me/${TELEGRAM_USERNAME}`;

            window.open(url,"_blank");

        });

    }

    /*====================================
      REVEAL ANIMATION
    ====================================*/

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{

        threshold:.15

    });

    document.querySelectorAll(

        ".unlock-card, .payment-box, .step"

    ).forEach(item=>{

        item.classList.add("hidden");

        observer.observe(item);

    });

});
