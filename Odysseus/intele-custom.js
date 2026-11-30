(function() {
    const trustedDomain = "inteletravel.jtatravel.co.uk";
    const flag = "hideJtaNav";

    const currentPath = window.location.pathname.toLowerCase();

    // Clear the setting on the admin login page
    if (currentPath === "/admin/login.aspx") {
        sessionStorage.removeItem(flag);
        document.documentElement.classList.remove("hide-jta-elements");
        return;
    }

    try {
        // Detect arrival from InteleTravel
        if (document.referrer) {
            const hostname = new URL(document.referrer).hostname;

            if (hostname === trustedDomain) {
                sessionStorage.setItem(flag, "true");
            }
        }

        // Hide elements throughout the browser session
        if (sessionStorage.getItem(flag) === "true") {
            document.documentElement.classList.add("hide-jta-elements");
        }

    } catch (e) {
        console.error("JTA navigation script:", e);
    }
})();
