// ================================
// DOM LOADED
// ================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeHamburger();

        updateCartBadge();

        setActiveNav();

        initializeAnimations();
    }
);

// ================================
// HAMBURGER MENU
// ================================

function initializeHamburger() {

    const hamburger =
    document.querySelector(".hamburger");

    const navLinks =
    document.querySelector(".nav-links");

    if (!hamburger || !navLinks) return;

    hamburger.addEventListener(
        "click",
        () => {

            navLinks.classList.toggle(
                "active"
            );

        }
    );
}

// ================================
// CART BADGE UPDATE
// ================================

function updateCartBadge() {

    const badge =
    document.getElementById(
        "cart-count"
    );

    if (!badge) return;

    const cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

    let totalItems = 0;

    cart.forEach(item => {

        totalItems +=
        item.quantity;

    });

    badge.textContent =
    totalItems;
}

// ================================
// ACTIVE NAV LINK
// ================================

function setActiveNav() {

    const currentPage =
    window.location.pathname
    .split("/")
    .pop();

    const navLinks =
    document.querySelectorAll(
        ".nav-links a"
    );

    navLinks.forEach(link => {

        const href =
        link.getAttribute("href");

        if (href === currentPage) {

            link.style.fontWeight =
            "bold";

            link.style.borderBottom =
            "2px solid white";
        }

    });
}

// ================================
// SMOOTH SCROLL
// ================================

document
.querySelectorAll(
'a[href^="#"]'
)
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(e){

            e.preventDefault();

            const target =
            document.querySelector(
                this.getAttribute(
                    "href"
                )
            );

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        }
    );

});

// ================================
// BUTTON PULSE ANIMATION
// ================================

function initializeAnimations(){

    const buttons =
    document.querySelectorAll(
        ".add-cart-btn"
    );

    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                button.classList.add(
                    "pulse"
                );

                setTimeout(() => {

                    button.classList.remove(
                        "pulse"
                    );

                }, 600);

            }
        );

    });

}

// ================================
// SCROLL TO TOP BUTTON
// ================================

const scrollBtn =
document.createElement("button");

scrollBtn.innerHTML = "↑";

scrollBtn.id =
"scrollTopBtn";

document.body.appendChild(
scrollBtn
);

scrollBtn.style.position =
"fixed";

scrollBtn.style.bottom =
"20px";

scrollBtn.style.right =
"20px";

scrollBtn.style.padding =
"12px 15px";

scrollBtn.style.border =
"none";

scrollBtn.style.borderRadius =
"50%";

scrollBtn.style.background =
"#2874f0";

scrollBtn.style.color =
"#fff";

scrollBtn.style.cursor =
"pointer";

scrollBtn.style.display =
"none";

scrollBtn.style.zIndex =
"999";

window.addEventListener(
    "scroll",
    () => {

        if (
        window.scrollY > 300
        ) {

            scrollBtn.style.display =
            "block";

        } else {

            scrollBtn.style.display =
            "none";

        }

    }
);

scrollBtn.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }
);

// ================================
// PAGE LOADER (OPTIONAL)
// ================================

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "loaded"
        );

    }
);