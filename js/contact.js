/* =========================================================
   ORBIT DIGITAL SPACE
   CONTACT PAGE JAVASCRIPT
========================================================= */


/* =========================================================
   MOBILE MENU
========================================================= */

const menuButton =
    document.getElementById("menuButton");

const menu =
    document.getElementById("menu");

const menuClose =
    document.getElementById("menuClose");


function openMenu() {

    if (!menu) return;

    menu.classList.add("open");

    document.body.style.overflow = "hidden";

}


function closeMenu() {

    if (!menu) return;

    menu.classList.remove("open");

    document.body.style.overflow = "";

}


if (menuButton) {

    menuButton.addEventListener(
        "click",
        openMenu
    );

}


if (menuClose) {

    menuClose.addEventListener(
        "click",
        closeMenu
    );

}


document
    .querySelectorAll(".menu-links a")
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
   SPACE VIDEO FALLBACK
========================================================= */

const video =
    document.getElementById("spaceVideo");


if (video) {

    video.addEventListener(
        "error",
        () => {

            video.style.display = "none";

        }
    );

}



/* =========================================================
   SPACE STARS
========================================================= */

const canvas =
    document.getElementById("spaceCanvas");

const ctx =
    canvas
        ? canvas.getContext("2d")
        : null;


let width =
    window.innerWidth;

let height =
    window.innerHeight;

let stars = [];


function resizeCanvas() {

    if (!canvas || !ctx) return;

    width =
        window.innerWidth;

    height =
        window.innerHeight;


    const dpr =
        Math.min(
            window.devicePixelRatio || 1,
            2
        );


    canvas.width =
        width * dpr;

    canvas.height =
        height * dpr;


    canvas.style.width =
        width + "px";

    canvas.style.height =
        height + "px";


    ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
    );


    createStars();

}


function createStars() {

    stars = [];


    const amount =
        Math.min(
            350,
            Math.floor(
                width * height / 4500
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
                width,

            y:
                Math.random() *
                height,

            size:
                Math.random() *
                1.4 + .2,

            speed:
                Math.random() *
                .25 + .03,

            alpha:
                Math.random() *
                .7 + .15

        });

    }

}


function drawStars() {

    if (!ctx) return;


    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    stars.forEach(star => {

        star.y -= star.speed;


        if (star.y < -5) {

            star.y =
                height + 5;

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
            `rgba(
                255,
                130,
                70,
                ${star.alpha}
            )`;


        ctx.fill();

    });


    requestAnimationFrame(
        drawStars
    );

}


resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);

drawStars();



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

    if (cursorGlow) {

        glowX +=
            (mouseX - glowX) *
            .08;

        glowY +=
            (mouseY - glowY) *
            .08;


        cursorGlow.style.left =
            glowX + "px";

        cursorGlow.style.top =
            glowY + "px";

    }


    requestAnimationFrame(
        animateGlow
    );

}


animateGlow();



/* =========================================================
   CONTACT CARD REVEAL
========================================================= */

const cards =
    document.querySelectorAll(
        ".contact-card"
    );


if (
    "IntersectionObserver"
    in window
) {

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target
                                .classList
                                .add("visible");

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: .15
            }
        );


    cards.forEach(card => {

        observer.observe(card);

    });

}