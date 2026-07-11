async function sendEmail(place) {

    try {

        const response = await fetch("/send-email", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(place)

        });

        const data = await response.json();

        if (data.success) {

            alert("✅ Tourist place details sent to your registered email.");

        } else {

            alert("❌ Failed to send email.");

        }

    }
    catch (err) {

        console.error(err);

        alert("❌ Unable to send email.");

    }

}