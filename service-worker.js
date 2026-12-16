self.addEventListener("push", function (event) {
    let donnees = {
        title: "BOUSDELA INVEST",
        body: "Un nouvel article vient d'être publié.",
        url: "/actualites.html"
    };

    if (event.data) {
        donnees = {
            ...donnees,
            ...event.data.json()
        };
    }

    const options = {
        body: donnees.body,
        icon: "/image/favicon.png",
        badge: "/image/favicon.png",
        data: {
            url: donnees.url
        }
    };

    event.waitUntil(
        self.registration.showNotification(
            donnees.title,
            options
        )
    );
});

self.addEventListener("notificationclick", function (event) {
    event.notification.close();

    const url = event.notification.data.url || "/actualites.html";

    event.waitUntil(
        clients.openWindow(url)
    );
});