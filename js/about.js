/* =========================================================
   ORBIT DIGITAL SPACE
   ABOUT PAGE JAVASCRIPT
========================================================= */


/* =========================================================
   MOBILE MENU
========================================================= */

const menuButton =
    document.getElementById("menuButton");

const mobileMenu =
    document.getElementById("mobileMenu");

const menuClose =
    document.getElementById("menuClose");


function openMenu() {

    if (!mobileMenu) return;

    mobileMenu.classList.add("open");

    menuButton?.setAttribute(
        "aria-expanded",
        "true"
    );

    document.body.style.overflow =
        "hidden";
}


function closeMenu() {

    if (!mobileMenu) return;

    mobileMenu.classList.remove("open");

    menuButton?.setAttribute(
        "aria-expanded",
        "false"
    );

    document.body.style.overflow =
        "";
}


menuButton?.addEventListener(
    "click",
    openMenu
);


menuClose?.addEventListener(
    "click",
    closeMenu
);


document
    .querySelectorAll(".mobile-nav a")
    .forEach(link => {

        link.addEventListener(
            "click",
            closeMenu
        );

    });


document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    }
);


/* =========================================================
   CURSOR GLOW
========================================================= */

const cursorGlow =
    document.querySelector(
        ".cursor-glow"
    );


let mouseX = 0;
let mouseY = 0;

let glowX = 0;
let glowY = 0;


document.addEventListener(
    "mousemove",
    event => {

        mouseX =
            event.clientX;

        mouseY =
            event.clientY;

    }
);


function animateGlow() {

    glowX +=
        (mouseX - glowX) * 0.08;

    glowY +=
        (mouseY - glowY) * 0.08;


    if (cursorGlow) {

        cursorGlow.style.left =
            `${glowX}px`;

        cursorGlow.style.top =
            `${glowY}px`;

    }


    requestAnimationFrame(
        animateGlow
    );
}


animateGlow();


/* =========================================================
   STAR FIELD
========================================================= */

const canvas =
    document.getElementById(
        "starCanvas"
    );

const ctx =
    canvas?.getContext("2d");


let stars = [];


function resizeCanvas() {

    if (!canvas) return;

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

    createStars();
}


function createStars() {

    stars = [];

    const amount =
        Math.min(
            90,
            Math.floor(
                window.innerWidth / 15
            )
        );


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        stars.push({

            x:
                Math.random() *
                canvas.width,

            y:
                Math.random() *
                canvas.height,

            size:
                Math.random() *
                1.4 + .2,

            opacity:
                Math.random() *
                .55 + .1,

            speed:
                Math.random() *
                .15 + .03

        });

    }
}


function drawStars() {

    if (!canvas || !ctx) return;


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    stars.forEach(star => {

        star.y -=
            star.speed;


        if (star.y < 0) {
            star.y =
                canvas.height;
        }


        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            `rgba(255,255,255,${star.opacity})`;

        ctx.fill();

    });


    requestAnimationFrame(
        drawStars
    );
}


if (canvas) {

    resizeCanvas();

    drawStars();

    window.addEventListener(
        "resize",
        resizeCanvas
    );

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealItems =
    document.querySelectorAll(
        ".section-label, .orbit-content, .build-card, .founder-layout, .philosophy-section h2, .philosophy-section p, .about-closing h2"
    );


revealItems.forEach(
    element => {

        element.style.opacity =
            "0";

        element.style.transform =
            "translateY(35px)";

        element.style.transition =
            "opacity .8s cubic-bezier(.16,1,.3,1), transform .8s cubic-bezier(.16,1,.3,1)";

    }
);


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: .12
        }
    );


revealItems.forEach(
    element => {

        revealObserver.observe(
            element
        );

    }
);


/* =========================================================
   VIDEO FALLBACK
========================================================= */

const spaceVideo =
    document.getElementById(
        "spaceVideo"
    );


spaceVideo?.addEventListener(
    "error",
    () => {

        spaceVideo.style.display =
            "none";

    }
);


/* =========================================================
   FOUNDER PHOTO HOVER
========================================================= */

const founderPhoto =
    document.querySelector(
        ".founder-photo"
    );


founderPhoto?.addEventListener(
    "mousemove",
    event => {

        if (
            window.innerWidth <= 900
        ) {
            return;
        }


        const rect =
            founderPhoto.getBoundingClientRect();


        const x =
            event.clientX -
            rect.left;


        const y =
            event.clientY -
            rect.top;


        const rotateX =
            ((y / rect.height) - .5) * -4;


        const rotateY =
            ((x / rect.width) - .5) * 4;


        founderPhoto.style.transform =
            `
            perspective(700px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            `;
    }
);


founderPhoto?.addEventListener(
    "mouseleave",
    () => {

        founderPhoto.style.transform =
            "";

    }
);

