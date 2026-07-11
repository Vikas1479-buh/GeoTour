# 🌍 GeoTour - Smart Tourist Guide

GeoTour is a Flask-based web application that helps users discover nearby tourist attractions based on their current location. It provides an interactive map, route navigation, nearby place recommendations, and email sharing of tourist place details.

---

## 📌 Features

- 📍 Detect user's current location
- 🗺 Interactive map using Leaflet.js
- 🏛 Discover nearby tourist places
- 📏 Select search radius (5 KM, 10 KM, 20 KM, 30 KM)
- 🚗 Get driving route via Google Maps
- ⏱ View estimated travel time and road distance
- 📧 Email tourist place details
- 🔐 User Registration & Login
- 👤 Secure authentication using Flask-Login
- ☁ Cloud PostgreSQL database (Supabase)

---

## 🛠 Technologies Used

### Frontend

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Leaflet.js
- OpenStreetMap

### Backend

- Python
- Flask
- Flask SQLAlchemy
- Flask Login
- Flask Migrate
- Bcrypt

### Database

- PostgreSQL
- Supabase

### APIs

- Geoapify Reverse Geocoding API
- Geoapify Places API
- Geoapify Routing API
- Google Maps Directions

---

## 📂 Project Structure

```
GeoTour/
│
├── app/
│   ├── auth/
│   ├── email/
│   ├── models/
│   ├── routes/
│   ├── static/
│   │   ├── css/
│   │   ├── js/
│   │   └── images/
│   ├── templates/
│   ├── config.py
│   ├── extensions.py
│   └── __init__.py
│
├── migrations/
├── .env
├── requirements.txt
├── run.py
└── README.md
```

---

## ⚙ Installation

### Clone Repository

```bash
git clone https://github.com/Vikas1479-buh/GeoTour.git
cd GeoTour
```

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Virtual Environment

Windows

```bash
venv\Scripts\activate
```

Linux / Mac

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Configure Environment Variables

Create a `.env` file.

```
SECRET_KEY=your_secret_key

DATABASE_URL=your_database_url

EMAIL=your_email@gmail.com

EMAIL_PASSWORD=your_app_password

GEOAPIFY_API_KEY=your_geoapify_api_key
```

---

## Run the Project

```bash
python run.py
```

Open

```
http://127.0.0.1:5000
```

---

## Screens

- Home Page
- Login
- Registration
- Dashboard
- Current Location Detection
- Nearby Tourist Places
- Route Navigation
- Email Sharing

---

## Workflow

```
User Login
      │
      ▼
Detect Current Location
      │
      ▼
Reverse Geocoding
      │
      ▼
Nearby Tourist Places
      │
      ▼
Interactive Map
      │
      ▼
View Route
      │
      ▼
Google Maps Navigation
      │
      ▼
Email Tourist Details
```

---

## Future Enhancements

- AI-based tourist recommendations
- Hotel recommendations
- Weather information
- Nearby restaurants
- Favorite places
- Offline maps
- Multi-language support
- Voice navigation

---

## Developed By

**Vikas B U**

Computer Science Engineering

---

## License

This project is developed for educational purposes.
