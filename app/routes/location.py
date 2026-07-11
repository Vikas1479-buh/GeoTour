from flask import Blueprint, request, jsonify
from dotenv import load_dotenv
import os
import requests

load_dotenv()

location = Blueprint("location", __name__)

API_KEY = os.getenv("GEOAPIFY_API_KEY")


@location.route("/nearby", methods=["POST"])
def nearby():

    data = request.get_json()

    lat = float(data["lat"])
    lon = float(data["lon"])
    radius = int(data["radius"])

    

    # -----------------------------
    # Current Location
    # -----------------------------

    reverse = requests.get(
        "https://api.geoapify.com/v1/geocode/reverse",
        params={
            "lat": lat,
            "lon": lon,
            "apiKey": API_KEY
        }
    )

    reverse.raise_for_status()

    reverse = reverse.json()

    location_name = "Current Location"

    if reverse.get("features"):

        prop = reverse["features"][0]["properties"]

        location_name = (
            prop.get("name")
            or prop.get("address_line1")
            or prop.get("formatted")
            or "Current Location"
        )

    # -----------------------------
    # Tourist Places
    # -----------------------------

    response = requests.get(
        "https://api.geoapify.com/v2/places",
        params={
            "categories": "tourism",
            "filter": f"circle:{lon},{lat},{radius}",
            "bias": f"proximity:{lon},{lat}",
            "limit": 100,
            "apiKey": API_KEY
        }
    )

    response.raise_for_status()

    places = response.json()

    result = []

    for place in places.get("features", []):

        p = place["properties"]

        result.append({

            "name": p.get("name", "Unknown Place"),

            "distance": p.get("distance", 0),

            "address": p.get("formatted", "Address Not Available"),

            "category": ", ".join(p.get("categories", [])),

            "lat": p["lat"],

            "lon": p["lon"]

        })

    result.sort(key=lambda x: x["distance"])

    return jsonify({

        "location": location_name,

        "places": result

    })


@location.route("/route-info", methods=["POST"])
def route_info():

    data = request.get_json()

    start_lat = float(data["start_lat"])
    start_lon = float(data["start_lon"])

    end_lat = float(data["end_lat"])
    end_lon = float(data["end_lon"])

    response = requests.get(

        "https://api.geoapify.com/v1/routing",

        params={

            "waypoints": f"{start_lat},{start_lon}|{end_lat},{end_lon}",

            "mode": "drive",

            "apiKey": API_KEY

        }

    )

    response.raise_for_status()

    route = response.json()

    properties = route["features"][0]["properties"]

    distance = round(properties["distance"] / 1000, 2)

    time = round(properties["time"] / 60)

    return jsonify({

        "distance": distance,

        "time": time

    })