/* =========================================================
   ORBIT DIGITAL SPACE
   HOME PAGE JAVASCRIPT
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

    document.body.classList.add("menu-open");

    menuButton?.setAttribute(
        "aria-expanded",
        "true"
    );

}


function closeMenu() {

    if (!mobileMenu) return;

    mobileMenu.classList.remove("open");

    document.body.classList.remove("menu-open");

    menuButton?.setAttribute(
        "aria-expanded",
        "false"
    );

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
   SPACE VIDEO
========================================================= */

const spaceVideo =
    document.getElementById("spaceVideo");


if (spaceVideo) {

    spaceVideo.play().catch(() => {

        /*
            Some browsers block autoplay.
            Because the video is muted,
            most browsers will allow it.
        */

    });

}


/* =========================================================
   STAR FIELD
========================================================= */

const canvas =
    document.getElementById("starCanvas");

const ctx =
    canvas?.getContext("2d");


let width = window.innerWidth;
let height = window.innerHeight;

let stars = [];


function resizeCanvas() {

    if (!canvas || !ctx) return;

    width = window.innerWidth;
    height = window.innerHeight;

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
            260,
            Math.floor(
                width * height / 6000
            )
        );


    for (let i = 0; i < amount; i++) {

        stars.push({

            x:
                Math.random() * width,

            y:
                Math.random() * height,

            radius:
                Math.random() * 1.2 + .15,

            speed:
                Math.random() * .18 + .025,

            alpha:
                Math.random() * .55 + .15,

            phase:
                Math.random() * Math.PI * 2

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

        star.phase += .012;


        if (star.y < -5) {

            star.y =
                height + 5;

        }


        const alpha =
            star.alpha +
            Math.sin(star.phase) * .12;


        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            `rgba(
                255,
                180,
                120,
                ${Math.max(.03, alpha)}
            )`;


        ctx.fill();

    });


    requestAnimationFrame(
        drawStars
    );

}


resizeCanvas();

drawStars();


window.addEventListener(
    "resize",
    resizeCanvas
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

    if (cursorGlow) {

        glowX +=
            (mouseX - glowX) * .08;

        glowY +=
            (mouseY - glowY) * .08;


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
   HERO PARALLAX
========================================================= */

const hero =
    document.querySelector(
        ".hero"
    );


const heroContent =
    document.querySelector(
        ".hero-content"
    );


const orbitSystem =
    document.getElementById(
        "orbitSystem"
    );


if (
    hero &&
    window.innerWidth > 900
) {

    hero.addEventListener(
        "mousemove",
        event => {

            const rect =
                hero.getBoundingClientRect();


            const x =
                (
                    event.clientX -
                    rect.left
                ) /
                rect.width -
                .5;


            const y =
                (
                    event.clientY -
                    rect.top
                ) /
                rect.height -
                .5;


            if (heroContent) {

                heroContent.style.transform =
                    `
                    translate(
                        ${x * 7}px,
                        ${y * 7}px
                    )
                    `;

            }


            if (orbitSystem) {

                orbitSystem.style.transform =
                    `
                    translate(
                        ${x * 18}px,
                        calc(-50% + ${y * 18}px)
                    )
                    `;

            }

        }
    );


    hero.addEventListener(
        "mouseleave",
        () => {

            if (heroContent) {

                heroContent.style.transform =
                    "";

            }


            if (orbitSystem) {

                orbitSystem.style.transform =
                    "translateY(-50%)";

            }

        }
    );

}


/* =========================================================
   SERVICE ROW HOVER
========================================================= */

document
    .querySelectorAll(".service-row")
    .forEach(row => {

        row.addEventListener(
            "mouseenter",
            () => {

                row
                    .querySelector("b")
                    ?.animate(
                        [
                            {
                                transform:
                                    "translateX(0)"
                            },
                            {
                                transform:
                                    "translateX(7px)"
                            },
                            {
                                transform:
                                    "translateX(0)"
                            }
                        ],
                        {
                            duration: 450
                        }
                    );

            }
        );

    });


/* =========================================================
   PAGE LOAD
========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "page-loaded"
        );

    }
);