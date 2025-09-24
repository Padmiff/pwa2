self.addEventListener(
    'fetch',

    function (event) {
        console.log(evento.request.url);

        if (/\.jpg$/.test(event.request.url)) {
            event.respondWith(fetch('hola.jpg')
            );
        }
        else if (/\.png$/.test(event.request.url)) {
            event.respondWith(
                fetch('utp.png')
            );
        }
    }
);