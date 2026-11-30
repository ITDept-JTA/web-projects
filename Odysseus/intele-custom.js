(function() {
    const trustedDomains = [
        "inteletravel.jtatravel.co.uk"
    ];

    try {
        const referrer = document.referrer;

        if (referrer) {
            const hostname = new URL(referrer).hostname;

            if (trustedDomains.includes(hostname)) {
                sessionStorage.setItem("hideJtaNav", "true");
            }
        }

        if (sessionStorage.getItem("hideJtaNav") === "true") {
            document.documentElement.classList.add("hide-jta-elements");
        }
    } catch (e) {}
})();
