function loadMap(lat, lon) {

    if (map !== null) {
        map.remove();
    }

    map = L.map("map").setView([lat, lon], 15);

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "© OpenStreetMap"
        }
    ).addTo(map);

    userMarker = L.marker([lat, lon])
        .addTo(map)
        .bindPopup("📍 You are Here")
        .openPopup();
}


function clearTouristMarkers() {

    touristMarkers.forEach(marker => {

        map.removeLayer(marker);

    });

    touristMarkers = [];

}


function addTouristMarker(place) {

    const marker = L.marker([place.lat, place.lon])

        .addTo(map)

        .bindPopup(
            `
            <b>${place.name}</b>
            <br>
            ${Math.round(place.distance)} meters
            `
        );

    touristMarkers.push(marker);

}


function zoomToAllMarkers() {

    if (touristMarkers.length === 0)
        return;

    const group = L.featureGroup([
        userMarker,
        ...touristMarkers
    ]);

    map.fitBounds(group.getBounds().pad(0.25));

}