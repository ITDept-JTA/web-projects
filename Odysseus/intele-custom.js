(function() {
    const trustedDomain = "inteletravel.jtatravel.co.uk";
    const flag = "hideJtaNav";

    const currentPath = window.location.pathname.toLowerCase();

    // Clear the setting on the admin login page
    if (currentPath === "/admin/login.aspx") {
        localStorage.removeItem(flag);
        document.documentElement.classList.remove("hide-jta-elements");
        return;
    }

    try {
        // Detect arrival from InteleTravel SSO
        if (document.referrer) {
            const hostname = new URL(document.referrer).hostname;

            if (hostname === trustedDomain) {
                localStorage.setItem(flag, "true");
            }
        }

        // Keep elements hidden across tabs and browser restarts
        if (localStorage.getItem(flag) === "true") {
            document.documentElement.classList.add("hide-jta-elements");
        }

    } catch (e) {
        console.error("JTA navigation script:", e);
    }
})();
