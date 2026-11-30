(function() {
    const trustedDomain = "inteletravel.jtatravel.co.uk";

    try {
        if (document.referrer) {
            const referrer = new URL(document.referrer);

            if (referrer.hostname === trustedDomain) {
                sessionStorage.setItem("hideJtaNav", "true");
            }
        }
    } catch (e) {}

    if (sessionStorage.getItem("hideJtaNav") === "true") {
        document.documentElement.classList.add("hide-jta-nav");
    }
})();
