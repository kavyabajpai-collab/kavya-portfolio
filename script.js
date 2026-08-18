/* =====================================================
   KAVYA BAJPAI — PORTFOLIO INTERACTIONS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* =================================================
       CURSOR
    ================================================= */

    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");

    if (dot && ring && window.innerWidth > 700) {

        let mouseX = 0;
        let mouseY = 0;

        let ringX = 0;
        let ringY = 0;

        document.addEventListener("mousemove", (e) => {

            mouseX = e.clientX;
            mouseY = e.clientY;

            dot.style.left = `${mouseX}px`;
            dot.style.top = `${mouseY}px`;

        });


        function animateCursor() {

            ringX += (mouseX - ringX) * .12;
            ringY += (mouseY - ringY) * .12;

            ring.style.left = `${ringX}px`;
            ring.style.top = `${ringY}px`;

            requestAnimationFrame(animateCursor);

        }

        animateCursor();


        document.querySelectorAll("a, button").forEach(el => {

            el.addEventListener("mouseenter", () => {

                ring.style.width = "55px";
                ring.style.height = "55px";

                ring.style.borderColor =
                    "rgba(0,229,255,.8)";

            });

            el.addEventListener("mouseleave", () => {

                ring.style.width = "35px";
                ring.style.height = "35px";

                ring.style.borderColor =
                    "rgba(0,229,255,.5)";

            });

        });

    }


    /* =================================================
       NAVBAR
    ================================================= */

    const navbar = document.querySelector(".navbar");

    function updateNavbar() {

        if (!navbar) return;

        if (window.scrollY > 50) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    }

    window.addEventListener(
        "scroll",
        updateNavbar
    );

    updateNavbar();


    /* =================================================
       SCROLL REVEAL
    ================================================= */

    const revealElements =
        document.querySelectorAll(".reveal");

    const revealObserver =
        new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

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


    revealElements.forEach((element, index) => {

        element.style.transitionDelay =
            `${Math.min(index * .05, .3)}s`;

        revealObserver.observe(element);

    });


    /* =================================================
       ACTIVE NAV
    ================================================= */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );

    const navLinks =
        document.querySelectorAll(
            ".navbar nav a"
        );


    const navObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting)
                        return;

                    const id =
                        entry.target.id;

                    navLinks.forEach(link => {

                        link.classList.remove(
                            "active"
                        );

                        if (
                            link.getAttribute("href") ===
                            `#${id}`
                        ) {

                            link.classList.add(
                                "active"
                            );

                        }

                    });

                });

            },

            {
                rootMargin:
                    "-35% 0px -55% 0px"
            }

        );


    sections.forEach(section => {

        navObserver.observe(section);

    });


    /* =================================================
       SMOOTH LINKS
    ================================================= */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const id =
                    link.getAttribute("href");

                if (!id || id === "#")
                    return;

                const target =
                    document.querySelector(id);

                if (!target)
                    return;

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    });


    /* =================================================
       PROFILE 3D
    ================================================= */

    const profile =
        document.querySelector(
            ".profile-card"
        );


    if (
        profile &&
        window.innerWidth > 900
    ) {

        profile.addEventListener(
            "mousemove",
            e => {

                const rect =
                    profile.getBoundingClientRect();

                const x =
                    (e.clientX - rect.left) /
                    rect.width;

                const y =
                    (e.clientY - rect.top) /
                    rect.height;

                const rotateX =
                    (y - .5) * -16;

                const rotateY =
                    (x - .5) * 16;

                profile.style.transform =
                    `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    scale(1.04)
                    `;

            }
        );


        profile.addEventListener(
            "mouseleave",
            () => {

                profile.style.transform =
                    "rotate(5deg)";

            }
        );

    }


    /* =================================================
       SKILL 3D
    ================================================= */

    const skills =
        document.querySelectorAll(
            ".skill-card"
        );


    skills.forEach(card => {

        if (window.innerWidth <= 900)
            return;


        card.addEventListener(
            "mousemove",
            e => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    e.clientX - rect.left;

                const y =
                    e.clientY - rect.top;

                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;

                const rotateX =
                    ((y - centerY) /
                    centerY) * -5;

                const rotateY =
                    ((x - centerX) /
                    centerX) * 5;

                card.style.transform =
                    `
                    perspective(700px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-5px)
                    `;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform = "";

            }
        );

    });


    /* =================================================
       TIC TAC TOE INTERACTION
    ================================================= */

    const project =
        document.querySelector(
            ".project-card"
        );

    const board =
        document.querySelector(
            ".tic-board"
        );


    if (
        project &&
        board &&
        window.innerWidth > 800
    ) {

        project.addEventListener(
            "mousemove",
            e => {

                const rect =
                    project.getBoundingClientRect();

                const x =
                    (e.clientX - rect.left) /
                    rect.width;

                const y =
                    (e.clientY - rect.top) /
                    rect.height;

                const rotate =
                    (x - .5) * 12 - 6;

                const moveX =
                    (x - .5) * 20;

                const moveY =
                    (y - .5) * 20;

                board.style.transform =
                    `
                    rotate(${rotate}deg)
                    translate(${moveX}px,${moveY}px)
                    `;

            }
        );


        project.addEventListener(
            "mouseleave",
            () => {

                board.style.transform =
                    "rotate(-6deg)";

            }
        );

    }


    /* =================================================
       COUNTERS
    ================================================= */

    const counters =
        document.querySelectorAll(
            ".stat strong"
        );


    let counterStarted = false;


    const counterObserver =
        new IntersectionObserver(

            entries => {

                if (
                    !entries[0].isIntersecting ||
                    counterStarted
                ) return;

                counterStarted = true;

                counters.forEach(counter => {

                    const target =
                        Number(
                            counter.dataset.target
                        );

                    let current = 0;

                    const duration = 1400;

                    const start =
                        performance.now();


                    function update(time) {

                        const progress =
                            Math.min(
                                (time - start) /
                                duration,
                                1
                            );

                        current =
                            Math.floor(
                                progress * target
                            );

                        counter.textContent =
                            current;

                        if (progress < 1) {

                            requestAnimationFrame(
                                update
                            );

                        } else {

                            counter.textContent =
                                target + "+";

                        }

                    }

                    requestAnimationFrame(
                        update
                    );

                });

            },

            {
                threshold: .4
            }

        );


    const stats =
        document.querySelector(".stats");

    if (stats) {

        counterObserver.observe(stats);

    }


    /* =================================================
       BUTTON RIPPLE
    ================================================= */

    document.querySelectorAll(
        ".primary-btn, .secondary-btn, .nav-button, .contact-form button"
    ).forEach(button => {

        button.addEventListener(
            "click",
            e => {

                const ripple =
                    document.createElement(
                        "span"
                    );

                const rect =
                    button.getBoundingClientRect();

                const size =
                    Math.max(
                        rect.width,
                        rect.height
                    );

                ripple.style.cssText = `
                    position:absolute;
                    width:${size}px;
                    height:${size}px;
                    left:${e.clientX - rect.left - size / 2}px;
                    top:${e.clientY - rect.top - size / 2}px;
                    border-radius:50%;
                    background:rgba(255,255,255,.3);
                    transform:scale(0);
                    pointer-events:none;
                    animation:ripple .6s ease-out;
                `;

                button.style.position =
                    "relative";

                button.style.overflow =
                    "hidden";

                button.appendChild(ripple);

                setTimeout(
                    () => ripple.remove(),
                    650
                );

            }
        );

    });


    /* =================================================
       CONTACT FORM
    ================================================= */

    const form =
        document.querySelector(
            ".contact-form"
        );


    if (form) {

        form.addEventListener(
            "submit",
            e => {

                e.preventDefault();

                const button =
                    form.querySelector(
                        "button"
                    );

                const original =
                    button.innerHTML;

                button.innerHTML =
                    "Message Sent ✓";

                button.disabled = true;

                form.reset();

                setTimeout(() => {

                    button.innerHTML =
                        original;

                    button.disabled =
                        false;

                }, 2500);

            }
        );

    }


    /* =================================================
       HERO PARALLAX
    ================================================= */

    const hero =
        document.querySelector(".hero");


    if (
        hero &&
        window.innerWidth > 900
    ) {

        window.addEventListener(
            "mousemove",
            e => {

                const x =
                    e.clientX /
                    window.innerWidth -
                    .5;

                const y =
                    e.clientY /
                    window.innerHeight -
                    .5;

                const orbits =
                    document.querySelectorAll(
                        ".hero-orbit"
                    );

                orbits.forEach(
                    (orbit, index) => {

                        const amount =
                            index === 0
                            ? 12
                            : -8;

                        orbit.style.marginLeft =
                            `${x * amount}px`;

                        orbit.style.marginTop =
                            `${y * amount}px`;

                    }
                );

            }
        );

    }


});


/* =====================================================
   RIPPLE KEYFRAME
===================================================== */

const style =
document.createElement("style");

style.textContent = `

@keyframes ripple {

    to {
        transform: scale(2);
        opacity: 0;
    }

}

`;

document.head.appendChild(style);