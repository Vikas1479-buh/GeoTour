// ======================================
// Tourist Search
// ======================================
let allPlaces = [];
async function findNearbyPlaces() {

    const radius = document.getElementById("radius").value;

    const loading = new bootstrap.Modal(
        document.getElementById("loadingModal")
    );

    loading.show();

    try {

        const response = await fetch("/nearby", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                lat: currentLat,
                lon: currentLon,
                radius: radius
                

            })

        });

        const data = await response.json();

        console.log(data);
        allPlaces = data.places;

        loading.hide();      // Hide FIRST

        displayPlaces(allPlaces);

    }
    catch(err){

        loading.hide();

        console.error(err);

        alert(err.message);

    }

}



// ======================================
// Button Click
// ======================================

document.addEventListener("click", function (e) {

    if (e.target.id === "findPlaces") {

        findNearbyPlaces();

    }

});



// ======================================
// Display Tourist Places
// ======================================

function displayPlaces(places) {

    clearTouristMarkers();

    placesContainer.innerHTML = "";

    if (!places || places.length === 0) {

        placesContainer.innerHTML = `

        <div class="col-12">

            <div class="alert alert-warning text-center">

                😔 No tourist places found.

            </div>

        </div>

        `;

        return;

    }

    places.forEach(place => {

        addTouristMarker(place);

        const distance = (place.distance / 1000).toFixed(2);

        const category = place.category
            ? place.category.split(".").pop().replaceAll("_", " ")
            : "Tourist Place";

        const card = document.createElement("div");

        card.className = "col-lg-4 col-md-6 mb-4";

        card.innerHTML = `

        <div class="tourist-card">

            <div class="tourist-header">

                <h4>

                    🏛️ ${place.name}

                </h4>

                <span class="badge bg-success">

                    ${distance} km

                </span>

            </div>

            <div class="tourist-body">

                <p>

                    📍 ${place.address}

                </p>

                <p>

                    🏷️ ${category}

                </p>

            </div>

            <div class="tourist-footer">

    <button
        class="btn btn-outline-primary"
        onclick="focusPlace(${place.lat},${place.lon})">

        📍 View

    </button>

    <button
        class="btn btn-success"
        onclick="openGoogleMaps(${place.lat},${place.lon})">

        🚗 Route

    </button>

    <button
        class="btn btn-warning"
        onclick='sendEmail(${JSON.stringify(place)})'>

        📧 Email

    </button>

</div>

        </div>

        `;

        placesContainer.appendChild(card);

    });

    zoomToAllMarkers();

    placesContainer.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}



// ======================================
// Focus Selected Marker
// ======================================

function focusPlace(lat, lon) {

    map.setView([lat, lon], 17);

}

function applyFilter(filter) {

    if (filter === "tourism") {

        displayPlaces(allPlaces);

        return;

    }

    const keywords = {

        palace: [
            "palace"
        ],

        temple: [
            "temple",
            "mandir",
            "church",
            "mosque",
            "shrine"
        ],

        museum: [
            "museum",
            "gallery"
        ],

        zoo: [
            "zoo",
            "wildlife"
        ],

        water: [
            "grs",
            "water",
            "aquatic",
            "waterpark",
            "water park"
        ],

        nature: [
            "garden",
            "park",
            "lake",
            "hill",
            "dam",
            "forest",
            "nature",
            "brindavan",
            "krs"
        ]

    };

    const filtered = allPlaces.filter(place => {

        const text = (
            (place.name || "") + " " +
            (place.category || "") + " " +
            (place.address || "")
        ).toLowerCase();

        return keywords[filter].some(word => text.includes(word));

    });

    displayPlaces(filtered);

}