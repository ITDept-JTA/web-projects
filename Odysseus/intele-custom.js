document.addEventListener("DOMContentLoaded", function () {
    try {
        const referrer = new URL(document.referrer);

        if (referrer.hostname === "inteletravel.jtatravel.co.uk") {
            document.querySelectorAll("div.jta-nav").forEach(function(nav) {
                nav.style.display = "none";
            });
        }
    } catch (e) {
        // No valid referrer; leave navigation visible
    }
});
