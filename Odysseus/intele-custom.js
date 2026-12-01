(function() {
    const trustedDomain = "inteletravel.jtatravel.co.uk";
    const flag = "hideJtaNav";
    const activityKey = "jtaLastActivity";
    const inactivityLimit = 3 * 60 * 60 * 1000;

    const currentPath = window.location.pathname.toLowerCase();
    const params = new URLSearchParams(window.location.search);

// Clear navigation preference when logout link is clicked
document.addEventListener("click", function(event) {
    const logoutLink = event.target.closest(
        'a[href="https://book.jtacruise.co.uk/admin/logout.aspx?logout=1"]'
    );

    if (logoutLink) {
        localStorage.removeItem("hideJtaNav");
        localStorage.removeItem("jtaLastActivity");
        document.documentElement.classList.remove("hide-jta-elements");
    }
});
    
    // Clear preference on admin login or logout
    if (
        currentPath === "/admin/login.aspx" ||
        (
            currentPath === "/admin/logout.aspx" &&
            params.get("logout") === "1"
        )
    ) {
        localStorage.removeItem(flag);
        localStorage.removeItem(activityKey);
        document.documentElement.classList.remove("hide-jta-elements");
        return;
    }

    try {
        // Detect arrival from InteleTravel SSO
        if (document.referrer) {
            const hostname = new URL(document.referrer).hostname;

            if (hostname === trustedDomain) {
                localStorage.setItem(flag, "true");
                localStorage.setItem(activityKey, Date.now().toString());
            }
        }

        // Check one-hour inactivity expiry
        if (localStorage.getItem(flag) === "true") {
            const lastActivity = parseInt(
                localStorage.getItem(activityKey) || "0", 10
            );

            if (Date.now() - lastActivity >= inactivityLimit) {
                localStorage.removeItem(flag);
                localStorage.removeItem(activityKey);
            }
        }

        // Apply hidden navigation
        if (localStorage.getItem(flag) === "true") {
            document.documentElement.classList.add("hide-jta-elements");

            let activityTimer;

            function resetActivity() {
                clearTimeout(activityTimer);

                localStorage.setItem(
                    activityKey,
                    Date.now().toString()
                );

                activityTimer = setTimeout(function() {
                    localStorage.removeItem(flag);
                    localStorage.removeItem(activityKey);

                    document.documentElement.classList.remove(
                        "hide-jta-elements"
                    );
                }, inactivityLimit);
            }

            // Reset timer on user activity
            [
                "mousemove",
                "mousedown",
                "keydown",
                "scroll",
                "touchstart",
                "click"
            ].forEach(function(event) {
                document.addEventListener(event, resetActivity, {
                    passive: true
                });
            });

            resetActivity();

            // Check expiry when returning to the tab
            document.addEventListener("visibilitychange", function() {
                if (!document.hidden) {
                    const last = parseInt(
                        localStorage.getItem(activityKey) || "0", 10
                    );

                    if (Date.now() - last >= inactivityLimit) {
                        localStorage.removeItem(flag);
                        localStorage.removeItem(activityKey);

                        document.documentElement.classList.remove(
                            "hide-jta-elements"
                        );

                        clearTimeout(activityTimer);
                    }
                }
            });
        }

    } catch (e) {
        console.error("JTA navigation script:", e);
    }
})();
