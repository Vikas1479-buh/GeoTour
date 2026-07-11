import os
import sib_api_v3_sdk
from sib_api_v3_sdk.rest import ApiException

BREVO_API_KEY = os.getenv("BREVO_API_KEY")


def send_place_email(receiver, place):

    configuration = sib_api_v3_sdk.Configuration()
    configuration.api_key["api-key"] = BREVO_API_KEY

    api = sib_api_v3_sdk.TransactionalEmailsApi(
        sib_api_v3_sdk.ApiClient(configuration)
    )

    email = sib_api_v3_sdk.SendSmtpEmail(
        sender={
            "name": "GeoTour",
            "email": os.getenv("EMAIL")
        },
        to=[
            {
                "email": receiver
            }
        ],
        subject=f"GeoTour - {place['name']}",
        html_content=f"""
        <h2>🏛️ GeoTour</h2>

        <p><b>Place:</b> {place['name']}</p>

        <p><b>Address:</b> {place['address']}</p>

        <p><b>Distance:</b> {place['distance']} meters</p>

        <p>
            <a href="https://www.google.com/maps/search/?api=1&query={place['lat']},{place['lon']}">
                Open in Google Maps
            </a>
        </p>

        <hr>

        <p>Thank you for using <b>GeoTour</b>.</p>
        """
    )

    try:
        api.send_transac_email(email)
    except ApiException as e:
        print(e)
        raise