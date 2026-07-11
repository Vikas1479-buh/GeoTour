import os
import smtplib

from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart


EMAIL = os.getenv("EMAIL")
PASSWORD = os.getenv("EMAIL_PASSWORD")


def send_place_email(receiver, place):

    message = MIMEMultipart()

    message["From"] = EMAIL
    message["To"] = receiver
    message["Subject"] = f"GeoTour - {place['name']}"

    body = f"""
Hello,

Here are your tourist place details.

Place:
{place['name']}

Address:
{place['address']}

Distance:
{place['distance']}

Google Maps:
https://www.google.com/maps/search/?api=1&query={place['lat']},{place['lon']}

Thank you for using GeoTour.
"""

    message.attach(MIMEText(body, "plain"))

    with smtplib.SMTP("smtp.gmail.com", 587) as server:

        server.starttls()

        server.login(EMAIL, PASSWORD)

        server.send_message(message)