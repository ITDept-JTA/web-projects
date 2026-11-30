document.addEventListener("DOMContentLoaded", function () {
    const referrer = document.referrer;

    if (referrer.startsWith("https://inteletravel.jtatravel.co.uk/")) {
        const nav = document.querySelector("div.jta-nav");

        if (nav) {
            nav.style.display = "none";
        }
    }
});