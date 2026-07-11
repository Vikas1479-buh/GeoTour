async function openGoogleMaps(destLat, destLon) {

    try {

        const response = await fetch("/route-info", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                start_lat: currentLat,
                start_lon: currentLon,

                end_lat: destLat,
                end_lon: destLon

            })

        });

        const data = await response.json();

        const proceed = confirm(

            `🚗 Road Distance : ${data.distance} km\n\n` +
            `⏱ Estimated Time : ${data.time} minutes\n\n` +
            `Open Google Maps?`

        );

        if (proceed) {

            window.location.href =
           `https://www.google.com/maps/dir/?api=1&destination=${destLat},${destLon}`;

        }

    }

    catch (err) {

        console.error(err);

        window.location.href =
    `https://www.google.com/maps/dir/?api=1&destination=${destLat},${destLon}`;

    }

}