/* =========================================================
   ORBIT DIGITAL SPACE
   WORK PAGE JAVASCRIPT
========================================================= */


/* =========================================================
   LOADER
========================================================= */

window.addEventListener("load", () => {

    const loader =
        document.getElementById("loader");

    if (!loader) return;

    setTimeout(() => {

        loader.classList.add("loaded");

        setTimeout(() => {

            loader.remove();

        }, 900);

    }, 900);

});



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
   CURSOR GLOW
========================================================= */

const cursorGlow =
    document.querySelector(".cursor-glow");


let mouseX = 0;
let mouseY = 0;

let glowX = 0;
let glowY = 0;


document.addEventListener(
    "mousemove",
    event => {

        mouseX = event.clientX;
        mouseY = event.clientY;

    }
);


function animateGlow() {

    glowX +=
        (mouseX - glowX) * .08;

    glowY +=
        (mouseY - glowY) * .08;


    if (cursorGlow) {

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
   STAR CANVAS
========================================================= */

const canvas =
    document.getElementById("starCanvas");

const ctx =
    canvas
        ? canvas.getContext("2d")
        : null;


let width = window.innerWidth;
let height = window.innerHeight;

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
            450,
            Math.floor(
                width * height / 3500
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
                1.4 +
                .2,

            speed:
                Math.random() *
                .25 +
                .03,

            opacity:
                Math.random() *
                .65 +
                .15,

            phase:
                Math.random() *
                Math.PI *
                2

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

        star.phase += .01;


        if (star.y < -5) {

            star.y =
                height + 5;

        }


        const alpha =
            star.opacity +
            Math.sin(star.phase) * .15;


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
                125,
                65,
                ${Math.max(
                    .04,
                    alpha
                )}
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
   PROJECT REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


if (
    "IntersectionObserver"
    in window
) {

    const observer =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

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

                });

            },

            {
                threshold: .12
            }

        );


    revealElements.forEach(element => {

        observer.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add(
            "visible"
        );

    });

}



/* =========================================================
   PROJECT IMAGE TILT
========================================================= */

document
    .querySelectorAll(
        ".project-image"
    )
    .forEach(image => {


        image.addEventListener(
            "mousemove",
            event => {

                if (
                    window.innerWidth < 800
                ) {
                    return;
                }


                const rect =
                    image.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const rotateY =
                    (
                        x -
                        rect.width / 2
                    )
                    /
                    rect.width
                    *
                    4;


                const rotateX =
                    (
                        y -
                        rect.height / 2
                    )
                    /
                    rect.height
                    *
                    -4;


                image.style.transform =
                    `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-8px)
                    `;

            }
        );


        image.addEventListener(
            "mouseleave",
            () => {

                image.style.transform =
                    "";

            }
        );

    });



/* =========================================================
   HERO PARALLAX
========================================================= */

const heroOrbit =
    document.querySelector(
        ".hero-orbit"
    );


const hero =
    document.querySelector(
        ".work-hero"
    );


if (
    hero &&
    heroOrbit &&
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
                )
                /
                rect.width
                -
                .5;


            const y =
                (
                    event.clientY -
                    rect.top
                )
                /
                rect.height
                -
                .5;


            heroOrbit.style.marginLeft =
                `${x * 20}px`;

            heroOrbit.style.marginTop =
                `${y * 20}px`;

        }
    );

}



/* =========================================================
   VIDEO FALLBACK
========================================================= */

const video =
    document.querySelector(
        ".space-background video"
    );


if (video) {

    video.addEventListener(
        "error",
        () => {

            video.style.display =
                "none";

        }
    );

}



/* =========================================================
   VISIT BUTTON SAFETY
========================================================= */

document
    .querySelectorAll(
        '.visit-button[href="#"]'
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            event => {

                event.preventDefault();

                alert(
                    "Project link will be added soon."
                );

            }
        );

    });



/* =========================================================
   PAGE ENTRY
========================================================= */

document.body.classList.add(
    "page-loaded"
);