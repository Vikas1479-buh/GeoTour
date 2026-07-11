async function detectLocation() {

    btn.innerHTML = "📡 Detecting Location...";
    btn.disabled = true;

    if (!navigator.geolocation) {

        alert("Geolocation is not supported.");

        btn.innerHTML = "📍 Detect Current Location";
        btn.disabled = false;

        return;

    }

    navigator.geolocation.getCurrentPosition(

        successLocation,

        errorLocation,

        {

            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0

        }

    );

}


async function successLocation(position) {

    currentLat = position.coords.latitude;
    currentLon = position.coords.longitude;

    const accuracy = Math.round(position.coords.accuracy);

    loadMap(currentLat, currentLon);

    const response = await fetch("/nearby", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            lat: currentLat,
            lon: currentLon,
            radius: 20000

        })

    });

    const data = await response.json();

    locationResult.innerHTML = `

    <div class="alert alert-success shadow">

        <h4>

            📍 Current Location

        </h4>

        <h5>

            ${data.location}

        </h5>

        <hr>

        <p>

            Accuracy :
            ±${accuracy} meters

        </p>

        <label class="form-label">

            Select Radius

        </label>

        <select
        id="radius"
        class="form-select">

            <option value="1000">

                1 KM

            </option>

            <option value="3000">

                3 KM

            </option>

            <option
            value="5000"
            selected>

                5 KM

            </option>

            <option value="10000">

                10 KM

            </option>

            <option value="20000">

                20 KM

            </option>

            <option value="20000">

                30 KM

            </option>

        </select>

        <br>

        <button
        id="findPlaces"
        class="btn btn-primary w-100">

            🔎 Find Nearby Tourist Places

        </button>

    </div>

    `;

    btn.innerHTML = "📍 Detect Again";

    btn.disabled = false;

}


function errorLocation() {

    alert("Unable to detect location.");

    btn.innerHTML = "📍 Detect Current Location";

    btn.disabled = false;

}