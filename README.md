# 🌍 GeoTour – Smart Tourist Guide

GeoTour is a full-stack Flask web application that helps users discover nearby tourist attractions based on their current location. It provides an interactive map, nearby place recommendations, route information, Google Maps navigation, and email sharing of tourist place details.

**🔗 Live Demo:** https://geotourvikh.onrender.com

---

# 📌 Features

- 📍 Detect user's current location
- 🗺️ Interactive map using Leaflet.js & OpenStreetMap
- 🏛️ Discover nearby tourist attractions
- 📏 Search within 5 KM, 10 KM, 20 KM, and 30 KM radius
- 🚗 View driving distance and estimated travel time
- 🧭 Open navigation directly in Google Maps
- 📧 Email tourist place details using Brevo
- 🔐 Secure User Registration & Login
- 🔒 Password hashing with Bcrypt
- ☁️ Cloud PostgreSQL database using Supabase
- 🌐 Fully deployed on Render

---

# 🛠️ Tech Stack

## Frontend

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Leaflet.js
- OpenStreetMap

## Backend

- Python
- Flask
- Flask SQLAlchemy
- Flask Login
- Flask Migrate
- Flask Bcrypt

## Database

- PostgreSQL
- Supabase

## APIs & Services

- Geoapify Reverse Geocoding API
- Geoapify Places API
- Geoapify Routing API
- Google Maps
- Brevo Transactional Email API

---

# 📂 Project Structure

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
├── requirements.txt
├── run.py
├── README.md
└── .env (Not Included)
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/Vikas1479-buh/GeoTour.git
cd GeoTour
```

## Create Virtual Environment

```bash
python -m venv venv
```

## Activate Virtual Environment

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

# 🔑 Configure Environment Variables

Create a `.env` file in the project root.

```env
SECRET_KEY=your_secret_key

DATABASE_URL=your_supabase_database_url

EMAIL=your_verified_email@gmail.com

BREVO_API_KEY=your_brevo_api_key

GEOAPIFY_API_KEY=your_geoapify_api_key
```

> **Note:** `EMAIL_PASSWORD` is **not required** because GeoTour uses the **Brevo Transactional Email API**.

---

# ▶️ Run the Project

```bash
python run.py
```

Open your browser and visit:

```
http://127.0.0.1:5000
```

---

# 🖥️ Application Screens

- Home Page
- User Registration
- User Login
- Dashboard
- Current Location Detection
- Interactive Leaflet Map
- Nearby Tourist Places
- Route Information
- Google Maps Navigation
- Email Tourist Place Details

---

# 🔄 Workflow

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
Display on Interactive Map
      │
      ▼
Route Distance & Travel Time
      │
      ▼
Google Maps Navigation
      │
      ▼
Email Tourist Place Details
```

---

# 🚀 Future Enhancements

- 🤖 AI-based tourist recommendations
- 🏨 Nearby hotel recommendations
- 🍽️ Restaurant suggestions
- 🌦️ Weather information
- ❤️ Save favourite places
- 📴 Offline map support
- 🌍 Multi-language support
- 🎙️ Voice-guided navigation

---

# 👨‍💻 Developed By

**Vikas B U**

Bachelor of Engineering – Computer Science

---

# 📜 License

This project is developed for educational purposes.

---

## ⭐ If you like this project, consider giving it a Star on GitHub.
