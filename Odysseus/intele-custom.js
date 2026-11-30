(function() {
    const trustedDomain = "inteletravel.jtatravel.co.uk";

    try {
        if (document.referrer) {
            const hostname = new URL(document.referrer).hostname;

            if (hostname === trustedDomain) {
                sessionStorage.setItem("hideJtaNav", "true");
            }
        }

        if (sessionStorage.getItem("hideJtaNav") === "true") {
            document.documentElement.classList.add("hide-jta-elements");
        }
    } catch (e) {}
})();
