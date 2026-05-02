// --- Custom Mouse Cursor Animation ---
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

if (cursorDot && cursorOutline) {
    window.addEventListener("mousemove", function (e) {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });
}

// --- Loading Screen Logic ---
window.addEventListener('load', function() {
    const loader = document.getElementById('loader');
    if(loader) {
        setTimeout(function() {
            loader.style.opacity = '0';
            setTimeout(function() {
                loader.style.display = 'none';
            }, 500); 
        }, 1000); 
    }
});

// --- Navbar Blur on Scroll ---
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if(navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 20, 0.8)';
        } else {
            navbar.style.background = 'rgba(10, 10, 20, 0.4)';
        }
    }
});