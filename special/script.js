/* =========================================================
   HAPPY BIRTHDAY HANA ❤️
   COMPLETE SCRIPT.JS

   Works with the previously provided:
   - index.html
   - style.css
========================================================= */


document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       1. BASIC ELEMENTS
    ===================================================== */

    const loader = document.getElementById("loader");

    const pages = document.querySelectorAll(".page");

    const pageTransition = document.getElementById("pageTransition");

    const bgMusic = document.getElementById("bgMusic");

    const musicControl = document.getElementById("musicControl");

    const musicIcon = document.getElementById("musicIcon");

    const finalMusicButton = document.getElementById("finalMusicButton");


    /* =====================================================
       2. WEBSITE STATE
    ===================================================== */

    const CORRECT_PIN = "1807";

    let enteredPin = "";

    let musicPlaying = false;

    let giftOpened = false;

    let candlesBlown = false;

    let transitionRunning = false;


    /* =====================================================
       3. LOADING SCREEN
    ===================================================== */

    window.addEventListener("load", () => {

        setTimeout(() => {

            if (loader) {

                loader.classList.add("hidden");

            }

        }, 1300);

    });


    /*
       Fallback:
       If some image or audio takes too long,
       remove loader anyway.
    */

    setTimeout(() => {

        if (loader) {

            loader.classList.add("hidden");

        }

    }, 4000);


    /* =====================================================
       4. FLOATING GOLD PARTICLES
    ===================================================== */

    const particlesContainer = document.getElementById("particles");


    function createParticles() {

        if (!particlesContainer) return;


        /*
           Reduce particle amount on mobile
           for better performance.
        */

        const isMobile = window.innerWidth <= 600;

        const particleCount = isMobile ? 20 : 42;


        particlesContainer.innerHTML = "";


        for (let i = 0; i < particleCount; i++) {

            const particle = document.createElement("span");

            particle.classList.add("particle");


            /*
               Random horizontal position
            */

            particle.style.left =
                Math.random() * 100 + "%";


            /*
               Random animation duration
            */

            particle.style.animationDuration =
                8 + Math.random() * 12 + "s";


            /*
               Random delay
            */

            particle.style.animationDelay =
                -Math.random() * 15 + "s";


            /*
               Random particle size
            */

            const size =
                1 + Math.random() * 3;

            particle.style.width =
                size + "px";

            particle.style.height =
                size + "px";


            /*
               Different opacity levels
            */

            particle.style.opacity =
                0.2 + Math.random() * 0.6;


            particlesContainer.appendChild(particle);

        }

    }


    createParticles();


    let resizeTimer;


    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            createParticles();

            resizeConfettiCanvas();

        }, 250);

    });


    /* =====================================================
       5. BACKGROUND MUSIC
    ===================================================== */

    function playMusic() {

        if (!bgMusic) return;


        /*
           Set a gentle volume.
           You can change 0.35 to another value.
        */

        bgMusic.volume = 0.35;


        const playPromise = bgMusic.play();


        if (playPromise !== undefined) {

            playPromise

                .then(() => {

                    musicPlaying = true;

                    updateMusicButton();

                })

                .catch(() => {

                    /*
                       Browsers may block autoplay.
                       This is normal.
                    */

                    musicPlaying = false;

                    updateMusicButton();

                });

        }

    }


    function pauseMusic() {

        if (!bgMusic) return;

        bgMusic.pause();

        musicPlaying = false;

        updateMusicButton();

    }


    function toggleMusic() {

        if (musicPlaying) {

            pauseMusic();

        }

        else {

            playMusic();

        }

    }


    function updateMusicButton() {

        if (musicIcon) {

            musicIcon.textContent =
                musicPlaying ? "♫" : "♪";

        }


        if (musicControl) {

            musicControl.classList.toggle(
                "playing",
                musicPlaying
            );

        }


        if (finalMusicButton) {

            finalMusicButton.textContent =
                musicPlaying
                    ? "♫ Pause Music"
                    : "♪ Play Music";

        }

    }


    if (musicControl) {

        musicControl.addEventListener(
            "click",
            toggleMusic
        );

    }


    if (finalMusicButton) {

        finalMusicButton.addEventListener(
            "click",
            toggleMusic
        );

    }


    /*
       Detect if music naturally stops.
    */

    if (bgMusic) {

        bgMusic.addEventListener("pause", () => {

            musicPlaying = false;

            updateMusicButton();

        });


        bgMusic.addEventListener("play", () => {

            musicPlaying = true;

            updateMusicButton();

        });

    }


    /* =====================================================
       6. PAGE TRANSITION SYSTEM
    ===================================================== */

    function goToPage(pageId) {

        if (transitionRunning) return;


        const targetPage =
            document.getElementById(pageId);


        if (!targetPage) {

            console.error(
                "Page not found:",
                pageId
            );

            return;

        }


        transitionRunning = true;


        /*
           Show transition overlay.
        */

        if (pageTransition) {

            pageTransition.classList.add("show");

        }


        setTimeout(() => {


            /*
               Hide every page.
            */

            pages.forEach(page => {

                page.classList.remove("active");

            });


            /*
               Show target page.
            */

            targetPage.classList.add("active");


            /*
               Return internal scrolling to top.
            */

            targetPage.scrollTop = 0;


            const scrollableElements =
                targetPage.querySelectorAll(
                    ".gift-page-content, .thank-you-card"
                );


            scrollableElements.forEach(element => {

                element.scrollTop = 0;

            });


            /*
               Special actions for final page.
            */

            if (pageId === "finalPage") {

                startThankYouAnimation();

                setTimeout(() => {

                    launchFinalCelebration();

                }, 800);

            }


        }, 500);


        setTimeout(() => {

            if (pageTransition) {

                pageTransition.classList.remove("show");

            }


            transitionRunning = false;

        }, 1050);

    }


    /* =====================================================
       7. PIN PASSWORD SYSTEM
    ===================================================== */

    const numberKeys =
        document.querySelectorAll(
            ".key[data-number]"
        );


    const pinDots =
        document.querySelectorAll(".pin-dot");


    const pinMessage =
        document.getElementById("pinMessage");


    const pinCard =
        document.querySelector(".pin-card");


    const clearPinButton =
        document.getElementById("clearPin");


    const deletePinButton =
        document.getElementById("deletePin");


    const unlockTransition =
        document.getElementById(
            "unlockTransition"
        );


    /*
       Add click event to every number.
    */

    numberKeys.forEach(key => {

        key.addEventListener("click", () => {

            const number =
                key.dataset.number;


            addPinNumber(number);

        });

    });


    function addPinNumber(number) {

        if (enteredPin.length >= 4) return;


        enteredPin += number;


        updatePinDots();


        /*
           Automatically check after
           fourth digit.
        */

        if (enteredPin.length === 4) {

            setTimeout(checkPin, 250);

        }

    }


    function updatePinDots() {

        pinDots.forEach((dot, index) => {

            dot.classList.toggle(
                "filled",
                index < enteredPin.length
            );

        });

    }


    function clearPin() {

        enteredPin = "";

        updatePinDots();


        if (pinMessage) {

            pinMessage.textContent = "";

        }

    }


    function deleteLastPinNumber() {

        enteredPin =
            enteredPin.slice(0, -1);

        updatePinDots();


        if (pinMessage) {

            pinMessage.textContent = "";

        }

    }


    if (clearPinButton) {

        clearPinButton.addEventListener(
            "click",
            clearPin
        );

    }


    if (deletePinButton) {

        deletePinButton.addEventListener(
            "click",
            deleteLastPinNumber
        );

    }


    function checkPin() {

        if (enteredPin === CORRECT_PIN) {

            correctPin();

        }

        else {

            wrongPin();

        }

    }


    function correctPin() {

        if (pinMessage) {

            pinMessage.textContent =
                "Welcome, Hana ❤️";

            pinMessage.style.color =
                "#d9ad55";

        }


        /*
           Start background music because
           the user has interacted with page.
        */

        playMusic();


        /*
           Show special unlock screen.
        */

        setTimeout(() => {

            if (unlockTransition) {

                unlockTransition.classList.add(
                    "show"
                );

            }

        }, 300);


        /*
           Move to cake page.
        */

        setTimeout(() => {

            goToPage("page2");

        }, 1800);


        /*
           Reset unlock overlay afterward.
        */

        setTimeout(() => {

            if (unlockTransition) {

                unlockTransition.classList.remove(
                    "show"
                );

            }

        }, 3000);

    }


    function wrongPin() {

        if (pinMessage) {

            pinMessage.textContent =
                "That's not the secret date ✦";

            pinMessage.style.color =
                "#d98a76";

        }


        if (pinCard) {

            pinCard.classList.remove("shake");


            /*
               Force browser reflow so
               animation can replay.
            */

            void pinCard.offsetWidth;


            pinCard.classList.add("shake");

        }


        setTimeout(() => {

            clearPin();

        }, 900);

    }


    /*
       Keyboard support for desktop.
    */

    document.addEventListener(
        "keydown",
        event => {

            const pageOne =
                document.getElementById("page1");


            if (
                !pageOne ||
                !pageOne.classList.contains("active")
            ) {

                return;

            }


            if (/^[0-9]$/.test(event.key)) {

                addPinNumber(event.key);

            }


            if (event.key === "Backspace") {

                deleteLastPinNumber();

            }


            if (event.key === "Escape") {

                clearPin();

            }

        }
    );


    /* =====================================================
       8. CAKE & CANDLE SYSTEM
    ===================================================== */

    const birthdayCake =
        document.getElementById("birthdayCake");


    const blowButton =
        document.getElementById("blowButton");


    const wishPopup =
        document.getElementById("wishPopup");


    const continueToMemory =
        document.getElementById(
            "continueToMemory"
        );


    if (blowButton) {

        blowButton.addEventListener(
            "click",
            blowCandles
        );

    }


    function blowCandles() {

        if (candlesBlown) return;


        candlesBlown = true;


        /*
           Disable button immediately.
        */

        if (blowButton) {

            blowButton.disabled = true;

            blowButton.textContent =
                "✨ WISH MADE ✨";

        }


        /*
           Turn flames off and show smoke.
        */

        if (birthdayCake) {

            birthdayCake.classList.add("blown");

        }


        /*
           Small golden confetti first.
        */

        setTimeout(() => {

            launchConfetti(130);

        }, 500);


        /*
           Show wish popup.
        */

        setTimeout(() => {

            if (wishPopup) {

                wishPopup.classList.add("show");

            }

        }, 1500);

    }


    if (continueToMemory) {

        continueToMemory.addEventListener(
            "click",
            () => {

                if (wishPopup) {

                    wishPopup.classList.remove(
                        "show"
                    );

                }


                setTimeout(() => {

                    goToPage("page3");

                }, 250);

            }
        );

    }


    /* =====================================================
       9. MEMORY PAGE NAVIGATION
    ===================================================== */

    const continueToGift =
        document.getElementById(
            "continueToGift"
        );


    if (continueToGift) {

        continueToGift.addEventListener(
            "click",
            () => {

                goToPage("page4");

            }
        );

    }


    /* =====================================================
       10. GIFT OPENING SYSTEM
    ===================================================== */

    const giftBox =
        document.getElementById("giftBox");


    const giftInstruction =
        document.getElementById(
            "giftInstruction"
        );


    const giftReveal =
        document.getElementById("giftReveal");


    const giftFooter =
        document.getElementById("giftFooter");


    if (giftBox) {

        giftBox.addEventListener(
            "click",
            openGift
        );

    }


    function openGift() {

        if (giftOpened) return;


        giftOpened = true;


        /*
           Open box.
        */

        if (giftBox) {

            giftBox.classList.add("opened");

        }


        /*
           Hide instruction.
        */

        if (giftInstruction) {

            giftInstruction.classList.add(
                "hidden"
            );

        }


        /*
           Small sparkle burst.
        */

        setTimeout(() => {

            launchConfetti(90);

        }, 500);


        /*
           Fade out actual gift box.
        */

        setTimeout(() => {

            if (giftBox) {

                giftBox.style.opacity = "0";

                giftBox.style.visibility = "hidden";

            }

        }, 900);


        /*
           Reveal uploaded surprise image.
        */

        setTimeout(() => {

            if (giftReveal) {

                giftReveal.classList.add("show");

            }

        }, 1050);


        /*
           Show bottom caption and button.
        */

        setTimeout(() => {

            if (giftFooter) {

                giftFooter.classList.add("show");

            }

        }, 2200);

    }
/* =====================================================
   PERSONAL PRINCESS SEARCH ENGINE
===================================================== */

const princessSearchInput =
    document.getElementById("princessSearchInput");


const princessSearchButton =
    document.getElementById("princessSearchButton");


const princessResults =
    document.getElementById("princessResults");


const searchStatus =
    document.getElementById("searchStatus");


const searchHint =
    document.getElementById("searchHint");


/*
   Main search function
*/

function performPrincessSearch() {

    if (!princessSearchInput) return;


    const searchTerm =
        princessSearchInput.value
            .trim()
            .toLowerCase();


    /*
       If search bar is empty
    */

    if (searchTerm === "") {

        searchStatus.textContent =
            "Type something first ✨";

        princessResults.classList.remove("show");

        return;

    }


    /*
       Correct keyword: PRINCESS
    */

    if (searchTerm === "princess") {

        searchStatus.textContent =
            "Searching the entire universe";

        searchStatus.classList.add("searching");


        if (searchHint) {

            searchHint.classList.add("hidden");

        }


        princessResults.classList.remove("show");


        /*
           Fake searching delay
           to make it feel realistic.
        */

        setTimeout(() => {

            searchStatus.classList.remove(
                "searching"
            );


            searchStatus.textContent =
                "✨ Perfect match found ✨";


            princessResults.classList.add(
                "show"
            );


            /*
               Small celebration.
               Uses the confetti function
               already in your script.js.
            */

            setTimeout(() => {

                launchConfetti(70);

            }, 700);


        }, 1600);

    }


    /*
       Any other search word
    */

    else {

        princessResults.classList.remove("show");


        searchStatus.classList.remove(
            "searching"
        );


        searchStatus.textContent =
            'No magical results found 😭 Try "princess" 👑';

    }

}


/*
   Search button click
*/

if (princessSearchButton) {

    princessSearchButton.addEventListener(
        "click",
        performPrincessSearch
    );

}


/*
   Press Enter to search
*/

if (princessSearchInput) {

    princessSearchInput.addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                performPrincessSearch();

            }

        }
    );

}

    /* =====================================================
       11. CUSTOM PAGE NAVIGATION
    ===================================================== */

    const continueToCustom =
        document.getElementById(
            "continueToCustom"
        );


    const continueToFinal =
        document.getElementById(
            "continueToFinal"
        );


    if (continueToCustom) {

        continueToCustom.addEventListener(
            "click",
            () => {

                goToPage("customPage");

            }
        );

    }


    if (continueToFinal) {

        continueToFinal.addEventListener(
            "click",
            () => {

                goToPage("finalPage");

            }
        );

    }


    /* =====================================================
       12. FINAL THANK-YOU TEXT ANIMATION
    ===================================================== */

    const letterLines =
        document.querySelectorAll(".letter-line");


    function startThankYouAnimation() {

        /*
           Reset lines first.
        */

        letterLines.forEach(line => {

            line.classList.remove("visible");

        });


        /*
           Show each line one by one.
        */

        letterLines.forEach((line, index) => {

            setTimeout(() => {

                line.classList.add("visible");

            }, 450 + index * 650);

        });

    }


    /* =====================================================
       13. REPLAY STORY
    ===================================================== */

    const replayStory =
        document.getElementById("replayStory");


    if (replayStory) {

        replayStory.addEventListener(
            "click",
            replayWebsite
        );

    }


    function replayWebsite() {

        /*
           Reset PIN.
        */

        enteredPin = "";

        updatePinDots();


        if (pinMessage) {

            pinMessage.textContent = "";

        }


        /*
           Reset candles.
        */

        candlesBlown = false;


        if (birthdayCake) {

            birthdayCake.classList.remove("blown");

        }


        if (blowButton) {

            blowButton.disabled = false;

            blowButton.innerHTML =
                "<span>♡</span> BLOW THE CANDLES";

        }


        if (wishPopup) {

            wishPopup.classList.remove("show");

        }


        /*
           Reset gift.
        */

        giftOpened = false;


        if (giftBox) {

            giftBox.classList.remove("opened");

            giftBox.style.opacity = "";

            giftBox.style.visibility = "";

        }


        if (giftInstruction) {

            giftInstruction.classList.remove(
                "hidden"
            );

        }


        if (giftReveal) {

            giftReveal.classList.remove("show");

        }


        if (giftFooter) {

            giftFooter.classList.remove("show");

        }


        /*
           Reset thank-you animation.
        */

        letterLines.forEach(line => {

            line.classList.remove("visible");

        });


        /*
           Return to page 1.
        */

        goToPage("page1");

    }


    /* =====================================================
       14. CONFETTI CANVAS SETUP
    ===================================================== */

    const confettiCanvas =
        document.getElementById(
            "confettiCanvas"
        );


    const ctx =
        confettiCanvas
            ? confettiCanvas.getContext("2d")
            : null;


    let confettiPieces = [];

    let confettiAnimationId = null;


    function resizeConfettiCanvas() {

        if (!confettiCanvas) return;


        const dpr =
            Math.min(
                window.devicePixelRatio || 1,
                2
            );


        confettiCanvas.width =
            window.innerWidth * dpr;

        confettiCanvas.height =
            window.innerHeight * dpr;


        confettiCanvas.style.width =
            window.innerWidth + "px";

        confettiCanvas.style.height =
            window.innerHeight + "px";


        if (ctx) {

            ctx.setTransform(
                dpr,
                0,
                0,
                dpr,
                0,
                0
            );

        }

    }


    resizeConfettiCanvas();


    /* =====================================================
       15. CREATE CONFETTI
    ===================================================== */

    function launchConfetti(amount = 120) {

        if (!ctx || !confettiCanvas) return;


        /*
           Gold and warm cream shades only,
           matching website theme.
        */

        const colors = [

            "#ffd978",

            "#d9ad55",

            "#fff1c7",

            "#b67a2c",

            "#f5c45e"

        ];


        for (let i = 0; i < amount; i++) {

            confettiPieces.push({

                x:
                    window.innerWidth / 2 +
                    (Math.random() - 0.5) * 120,

                y:
                    window.innerHeight * 0.48,

                size:
                    3 + Math.random() * 6,

                speedX:
                    (Math.random() - 0.5) * 12,

                speedY:
                    -5 - Math.random() * 10,

                gravity:
                    0.16 + Math.random() * 0.08,

                rotation:
                    Math.random() * 360,

                rotationSpeed:
                    (Math.random() - 0.5) * 14,

                color:
                    colors[
                        Math.floor(
                            Math.random() *
                            colors.length
                        )
                    ],

                opacity:
                    0.8 + Math.random() * 0.2,

                life:
                    0,

                maxLife:
                    130 + Math.random() * 80

            });

        }


        if (!confettiAnimationId) {

            animateConfetti();

        }

    }


    function animateConfetti() {

        if (!ctx || !confettiCanvas) return;


        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );


        confettiPieces.forEach(piece => {

            piece.life++;

            piece.speedY += piece.gravity;

            piece.x += piece.speedX;

            piece.y += piece.speedY;

            piece.rotation +=
                piece.rotationSpeed;


            /*
               Slowly fade near end of life.
            */

            if (
                piece.life >
                piece.maxLife * 0.72
            ) {

                piece.opacity -= 0.025;

            }


            ctx.save();


            ctx.translate(
                piece.x,
                piece.y
            );


            ctx.rotate(
                piece.rotation *
                Math.PI /
                180
            );


            ctx.globalAlpha =
                Math.max(
                    0,
                    piece.opacity
                );


            ctx.fillStyle =
                piece.color;


            /*
               Alternate rectangle and circle.
            */

            if (piece.life % 2 === 0) {

                ctx.fillRect(
                    -piece.size / 2,
                    -piece.size / 4,
                    piece.size,
                    piece.size / 2
                );

            }

            else {

                ctx.beginPath();

                ctx.arc(
                    0,
                    0,
                    piece.size / 2,
                    0,
                    Math.PI * 2
                );

                ctx.fill();

            }


            ctx.restore();

        });


        /*
           Remove finished pieces.
        */

        confettiPieces =
            confettiPieces.filter(piece => {

                return (
                    piece.life < piece.maxLife &&
                    piece.opacity > 0 &&
                    piece.y <
                        window.innerHeight + 100
                );

            });


        if (confettiPieces.length > 0) {

            confettiAnimationId =
                requestAnimationFrame(
                    animateConfetti
                );

        }

        else {

            ctx.clearRect(
                0,
                0,
                window.innerWidth,
                window.innerHeight
            );


            confettiAnimationId = null;

        }

    }


    /* =====================================================
       16. FINAL CELEBRATION
    ===================================================== */

    function launchFinalCelebration() {

        /*
           First burst.
        */

        launchConfetti(120);


        /*
           Second burst.
        */

        setTimeout(() => {

            launchConfetti(100);

        }, 700);


        /*
           Third smaller burst.
        */

        setTimeout(() => {

            launchConfetti(70);

        }, 1500);

    }


    /* =====================================================
       17. TOUCH EFFECT FOR BUTTONS
    ===================================================== */

    const allButtons =
        document.querySelectorAll("button");


    allButtons.forEach(button => {

        button.addEventListener(
            "pointerdown",
            () => {

                button.style.transform =
                    "scale(0.96)";

            }
        );


        button.addEventListener(
            "pointerup",
            () => {

                button.style.transform = "";

            }
        );


        button.addEventListener(
            "pointerleave",
            () => {

                button.style.transform = "";

            }
        );

    });


    /* =====================================================
       18. PREVENT ACCIDENTAL IMAGE DRAGGING
    ===================================================== */

    document
        .querySelectorAll("img")
        .forEach(image => {

            image.setAttribute(
                "draggable",
                "false"
            );

        });


    /* =====================================================
       19. INITIAL SETUP
    ===================================================== */

    /*
       Ensure page 1 is active when
       website first opens.
    */

    pages.forEach(page => {

        if (page.id === "page1") {

            page.classList.add("active");

        }

        else {

            page.classList.remove("active");

        }

    });


    /*
       Initialize PIN dots.
    */

    updatePinDots();


    /*
       Initialize music icon.
    */

    updateMusicButton();


    /* =====================================================
       WEBSITE READY ❤️
    ===================================================== */

    console.log(
        "Happy Birthday Hana website is ready ❤️"
    );


});