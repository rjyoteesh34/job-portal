# 🧳 JobPortal — Full Stack Job Portal

A full-stack job portal web application built with Django REST Framework and React.js, featuring AI-powered job matching.

## 🚀 Live Features

- 🏠 **Landing Page** — Professional hero section with stats
- 💼 **Job Listings** — Search & filter by title, location, salary
- 📋 **Job Detail** — Full job description with application form
- 🔐 **Authentication** — JWT-based login & register
- 📊 **Dashboard** — Naukri-style profile with sections
- 🤖 **AI Job Matching** — TF-IDF based skill matching
- 📄 **Resume Upload** — Upload and manage your resume
- 📈 **Activity Insights** — Track profile views and recruiter actions

## 🛠️ Tech Stack

### Frontend
- React.js
- Material UI (MUI)
- React Router DOM
- Axios

### Backend
- Django 6
- Django REST Framework
- SimpleJWT Authentication
- scikit-learn (AI Matching)
- PostgreSQL

## ⚙️ Setup Instructions

### Prerequisites
- Python 3.12+
- Node.js & npm
- PostgreSQL

### Backend Setup

1. Clone the repo
   git clone https://github.com/yourusername/job-portal.git
   cd job-portal

2. Create virtual environment
   python -m venv venv
   venv\Scripts\activate

3. Install packages
   pip install -r requirements.txt

4. Create .env file in root folder with:
   DB_NAME=jobportal
   DB_USER=postgres
   DB_PASSWORD=yourpass
   SECRET_KEY=django-insecure-changeme123
   DEBUG=True

5. Run migrations
   python manage.py migrate
   python manage.py createsuperuser

6. Start backend
   python manage.py runserver

### Frontend Setup

1. Go to frontend folder
   cd frontend

2. Install packages
   npm install

3. Start frontend
   npm start

## 🌐 URLs

- Frontend: http://localhost:3000
- Backend API: http://127.0.0.1:8000
- Admin Panel: http://127.0.0.1:8000/admin

## 📁 Project Structure

job-portal/
├── backend/          Django project settings
├── jobs/             Job models, views, URLs
├── users/            User profiles, auth
├── ml_recs/          AI job matching
├── frontend/         React application
│   ├── src/
│   │   ├── components/   Navbar, JobList, Footer
│   │   ├── pages/        Home, Dashboard, Login etc
├── .env              Environment variables
├── requirements.txt  Python dependencies
└── README.md

## 🤖 AI Matching

The AI job matching uses TF-IDF vectorization and cosine similarity
to match user skills with job descriptions.

## 📸 Screenshots

Coming soon!

## 👨‍💻 Author

Your Name — https://github.com/yourusername

## 📄 License

MIT License