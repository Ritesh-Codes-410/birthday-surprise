
/* =================================
   PAGE 1 - SUNSET ENTRANCE
================================= */

const starsContainer = document.getElementById("stars");
const openButton = document.getElementById("openSurprise");
const hero = document.querySelector(".hero");

if (starsContainer && openButton && hero) {

    // CREATE RANDOM STARS

    for (let i = 0; i < 65; i++) {
        const star = document.createElement("span");

        star.className = "star";
        star.textContent = Math.random() > 0.5 ? "✦" : "·";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.fontSize = (Math.random() * 10 + 5) + "px";

        star.style.setProperty(
            "--duration",
            (Math.random() * 3 + 2) + "s"
        );

        star.style.animationDelay = Math.random() * 4 + "s";

        starsContainer.appendChild(star);
    }

    // OPEN PAGE 2

    openButton.addEventListener("click", () => {

        hero.classList.add("leaving");

        setTimeout(() => {
            window.location.href = "msgs.html";
        }, 1000);

    });
}


/* =================================
   PAGE 2 - MIDNIGHT MESSAGE
================================= */

const messageEnvelope = document.getElementById("messageEnvelope");

if (messageEnvelope) {

    const messageStars = document.getElementById("messageStars");
    const openMessage = document.getElementById("openMessage");
    const messageLetter = document.getElementById("messageLetter");
    const messageNext = document.getElementById("messageNext");

    // CREATE 75 STARS

    for (let i = 0; i < 75; i++) {

        const star = document.createElement("span");

        star.className = "star";
        star.textContent = Math.random() > 0.5 ? "✦" : "·";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.fontSize = (Math.random() * 12 + 5) + "px";

        star.style.setProperty(
            "--duration",
            (Math.random() * 3 + 2) + "s"
        );

        star.style.animationDelay = Math.random() * 4 + "s";

        messageStars.appendChild(star);
    }

    // OPEN ENVELOPE

    openMessage.addEventListener("click", () => {

        messageEnvelope.classList.add("open");

        openMessage.style.display = "none";

        setTimeout(() => {
            messageLetter.classList.add("show");
        }, 1000);

    });

    // GO TO PAGE 3

    messageNext.addEventListener("click", () => {
        window.location.href = "photo.html";
    });

}

/* =================================
   PAGE 3 - PHOTO GALLERY
================================= */

const photoPage = document.querySelector(".photo-page");

if (photoPage) {

    const photoStars = document.getElementById("photoStars");
    const photoFrames = document.querySelectorAll(".photo-frame");

    const photoModal = document.getElementById("photoModal");
    const modalImage = document.getElementById("modalImage");
    const modalCaption = document.getElementById("modalCaption");
    const modalClose = document.getElementById("modalClose");

    const videoNext = document.getElementById("videoNext");

    // CREATE STARS

    for (let i = 0; i < 75; i++) {

        const star = document.createElement("span");

        star.textContent = Math.random() > 0.5 ? "✦" : "·";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize =
            (Math.random() * 12 + 5) + "px";

        star.style.setProperty(
            "--duration",
            (Math.random() * 3 + 2) + "s"
        );

        star.style.animationDelay =
            Math.random() * 4 + "s";

        photoStars.appendChild(star);
    }

    // OPEN PHOTO

    photoFrames.forEach(frame => {

        frame.addEventListener("click", () => {

            const image = frame.querySelector("img");

            modalImage.src = image.src;
            modalCaption.textContent = frame.dataset.caption;

            photoModal.classList.add("show");

        });

    });

    // CLOSE PHOTO

    function closePhoto() {

        photoModal.classList.remove("show");
        modalImage.src = "";

    }

    modalClose.addEventListener("click", closePhoto);

    photoModal.addEventListener("click", (event) => {

        if (event.target === photoModal) {
            closePhoto();
        }

    });

    // CLOSE WITH ESCAPE KEY

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closePhoto();
        }

    });

    // GO TO PAGE 4

    videoNext.addEventListener("click", () => {

        window.location.href = "video.html";

    });

}

/* =================================
   PAGE 4 - MEMORY FILMSTRIP JS
================================= */

const videoPage = document.querySelector(".video-page");

if (videoPage) {

    const videoCards = document.querySelectorAll(".film-card");
    const videoModal = document.getElementById("videoModal");
    const memoryPlayer = document.getElementById("memoryPlayer");
    const videoClose = document.getElementById("videoClose");
    const cakeNext = document.getElementById("cakeNext");

    // OPEN VIDEO
    videoCards.forEach(card => {

        card.addEventListener("click", () => {

            const videoPath = card.dataset.video;

            memoryPlayer.src = videoPath;
            videoModal.classList.add("active");

            memoryPlayer.play().catch(() => {
                // If autoplay is blocked, the user can press Play.
            });

        });

    });

    // CLOSE VIDEO
    function closeMemoryVideo() {

        memoryPlayer.pause();
        memoryPlayer.removeAttribute("src");
        memoryPlayer.load();

        videoModal.classList.remove("active");
    }

    videoClose.addEventListener("click", closeMemoryVideo);

    // CLOSE WHEN CLICKING OUTSIDE THE PLAYER
    videoModal.addEventListener("click", event => {

        if (event.target === videoModal) {
            closeMemoryVideo();
        }

    });

    // CLOSE WITH ESCAPE KEY
    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && videoModal.classList.contains("active")) {
            closeMemoryVideo();
        }

    });

    // NEXT PAGE
    cakeNext.addEventListener("click", () => {
        window.location.href = "cake.html";
    });

}

/* ==========================================
   PAGE 5 - INTERACTIVE BIRTHDAY CELEBRATION
========================================== */

(() => {

    const cakePage = document.querySelector(".cake-page");

    if (!cakePage) return;

    const balloonScene = document.getElementById("balloonScene");
    const balloons = document.querySelectorAll(".birthday-balloon");

    const cakeScene = document.getElementById("cakeScene");
    const cakeCountdown = document.getElementById("cakeCountdown");
    const countdownNumber = document.getElementById("countdownNumber");

    const cakeActionText = document.getElementById("cakeActionText");

    const cakeCandles = document.getElementById("cakeCandles");
    const birthdayCake = document.getElementById("birthdayCake");

    const blowButton = document.getElementById("blowButton");
    const cutButton = document.getElementById("cutButton");
    const messageButton = document.getElementById("messageButton");

    let celebrationStarted = false;

    const delay = ms =>
        new Promise(resolve => setTimeout(resolve, ms));


    // COUNTDOWN FUNCTION
    async function runCountdown() {

        cakeCountdown.classList.add("active");

        for (let number = 5; number >= 1; number--) {

            countdownNumber.textContent = number;

            // Restart countdown animation
            countdownNumber.style.animation = "none";
            void countdownNumber.offsetWidth;
            countdownNumber.style.animation = "";

            await delay(1000);
        }

        cakeCountdown.classList.remove("active");

    }


    // SCENE 1: POP BALLOONS
    async function startCelebration() {

        if (celebrationStarted) return;

        celebrationStarted = true;

        for (const balloon of balloons) {

            await delay(450);

            balloon.classList.add("popping");

        }

        await delay(900);

        balloonScene.classList.add("leaving");

        await delay(900);

        balloonScene.style.display = "none";

        // SCENE 2: CAKE APPEARS
        cakeScene.classList.add("visible");

        await delay(1500);

        // SCENE 3: WISH COUNTDOWN
        cakeActionText.textContent =
            "Close your eyes and make a wish...";

        await runCountdown();

        cakeActionText.textContent =
            "Your wish is waiting to come true. ♡";

        blowButton.hidden = false;

    }


    // SCENE 4: BLOW THE CANDLES
    blowButton.addEventListener("click", async () => {

        blowButton.disabled = true;
        blowButton.hidden = true;

        cakeActionText.textContent =
            "Get ready... Let's blow the candles!";

        await runCountdown();

        // Extinguish all candle flames
        const flames = document.querySelectorAll(".cake-page .flame");

        flames.forEach(flame => {
            flame.classList.add("extinguished");
        });

        cakeActionText.textContent =
            "Make a wish... and let the magic begin. ♡";

        await delay(1200);

        // Candles move away
        cakeCandles.classList.add("moving-away");

        await delay(1500);

        cakeActionText.textContent =
            "Now, let's cut the cake!";

        cutButton.hidden = false;

    });


    // SCENE 5: CUT THE CAKE
    cutButton.addEventListener("click", async () => {

        cutButton.disabled = true;
        cutButton.hidden = true;

        birthdayCake.classList.add("cake-cut");

        cakeActionText.textContent =
            "A sweet moment to remember forever. ♡";

        await delay(2000);

        // SCENE 6: PERSONAL MESSAGE
        cakeActionText.textContent =
            "There's something more I want to say...";

        messageButton.hidden = false;

    });


    // OPEN PERSONAL MESSAGE PAGE
    messageButton.addEventListener("click", () => {

        window.location.href = "message.html";

    });


    // START THE CELEBRATION
    startCelebration();

})();

/* =================================
   PAGE 6 - FINAL LETTER
================================= */

(() => {
  const letterPage = document.querySelector(".letter-page");
  if (!letterPage) return;

  const stars = document.getElementById("letterStars");
  const envelope = document.getElementById("letterEnvelope");
  const openButton = document.getElementById("openLetter");
  const hint = document.getElementById("letterHint");
  const typedMessage = document.getElementById("typedMessage");
  const finalButton = document.getElementById("letterFinalButton");

  // EDIT YOUR PERSONAL MESSAGE HERE
  const letterMessage =
    "Happy Birthday!\n\nI hope this new chapter brings you happiness, wonderful memories, and plenty of reasons to smile.\n\nThank you for being a part of some moments that I will always remember. No matter where life takes us, I genuinely wish you the very best.\n\nEnjoy your special day. You deserve a beautiful one. ♡";

  // Create background stars
  for (let i = 0; i < 65; i++) {
    const star = document.createElement("span");
    star.className = "letter-star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    stars.appendChild(star);
  }

  let letterOpened = false;

  function openLetter() {
    if (letterOpened) return;
    letterOpened = true;

    envelope.classList.add("open");
    openButton.hidden = true;
    hint.textContent = "A little message, just for you ♡";

    setTimeout(() => {
      let index = 0;

      function typeNextCharacter() {
        if (index < letterMessage.length) {
          typedMessage.textContent += letterMessage.charAt(index);
          index++;
          setTimeout(typeNextCharacter, 27);
        } else {
          setTimeout(() => {
            finalButton.hidden = false;
            hint.textContent = "And there's one last place to visit...";
          }, 700);
        }
      }

      typeNextCharacter();
    }, 1100);
  }

  envelope.addEventListener("click", openLetter);
  openButton.addEventListener("click", openLetter);

  finalButton.addEventListener("click", () => {
    window.location.href = "final.html";
  });
})();


/* =================================
   PAGE 7 - FINAL MEMORY HUB
================================= */

(() => {
  const finalPage = document.querySelector(".final-page");
  if (!finalPage) return;

  const stars = document.getElementById("finalStars");

  for (let i = 0; i < 90; i++) {
    const star = document.createElement("span");
    star.className = "final-star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    stars.appendChild(star);
  }
})();
