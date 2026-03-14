# EduEnroll — React Enrollment System Frontend

A modern, production-ready React frontend prototype for an Enrollment Management System.

## 📁 Project Structure

```
enrollment-system/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── DashboardLayout.jsx   # Main layout with sidebar + header
│   │   │   └── Sidebar.jsx           # Navigation sidebar
│   │   ├── weather/
│   │   │   └── WeatherWidget.jsx     # Weather integration widget
│   │   └── chatbot/
│   │       └── ChatbotWidget.jsx     # Floating chatbot interface
│   ├── pages/
│   │   ├── auth/
│   │   │   └── LoginPage.jsx         # Visually impressive login page
│   │   ├── dashboard/
│   │   │   └── DashboardHome.jsx     # Overview with charts & widgets
│   │   ├── students/
│   │   │   └── StudentsPage.jsx      # Student CRUD management
│   │   ├── courses/
│   │   │   └── CoursesPage.jsx       # Course management (grid + list)
│   │   ├── enrollment/
│   │   │   └── EnrollmentPage.jsx    # Enrollment tracking
│   │   ├── reports/
│   │   │   └── ReportsPage.jsx       # Analytics + charts
│   │   └── settings/
│   │       └── SettingsPage.jsx      # System configuration
│   ├── hooks/
│   │   └── useAuth.jsx               # Auth context & hook
│   ├── services/
│   │   └── api.js                    # Axios API service (Laravel-ready)
│   ├── data/
│   │   └── mockData.js               # Mock data (swap with real API)
│   ├── styles/
│   │   └── index.css                 # Global Tailwind + custom CSS
│   ├── App.jsx                       # Routes configuration
│   └── main.jsx                      # Entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- npm or yarn

### Installation

```bash
cd enrollment-system
npm install
npm run dev
```

Open http://localhost:3000

### Demo Credentials
- **Email:** admin@edu.ph
- **Password:** password

---

## 🔌 Laravel API Integration

This frontend is pre-wired to connect to a Laravel backend via `src/services/api.js`.

### Environment Setup

Create a `.env` file:
```
VITE_API_URL=http://localhost:8000/api
```

### Required Laravel Routes (`routes/api.php`)

```php
// Auth
Route::post('/auth/login', [AuthController::class, 'login']);
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);

    // Resources
    Route::apiResource('students',    StudentController::class);
    Route::apiResource('courses',     CourseController::class);
    Route::apiResource('enrollments', EnrollmentController::class);
    Route::get('enrollments/reports', [EnrollmentController::class, 'reports']);
});
```

### Laravel Setup

```bash
composer create-project laravel/laravel enrollment-backend
cd enrollment-backend
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

Add to `config/cors.php`:
```php
'allowed_origins' => ['http://localhost:3000'],
'supports_credentials' => true,
```

---

## 🌦️ Weather API Integration

The `WeatherWidget` currently uses mock data. To enable real weather:

1. Sign up at https://openweathermap.org/api (free tier)
2. Add to `.env`:
   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```
3. Update `WeatherWidget.jsx`:
   ```js
   const res = await fetch(
     `https://api.openweathermap.org/data/2.5/weather?q=Davao&appid=${import.meta.env.VITE_WEATHER_API_KEY}&units=metric`
   )
   const data = await res.json()
   ```

---

## ✨ Features

| Feature               | Status  | Notes                              |
|-----------------------|---------|------------------------------------|
| Login Page            | ✅      | Animated, dark theme               |
| Dashboard Overview    | ✅      | Stats, charts, weather, activity   |
| Students Management   | ✅      | Search, filter, add, table view    |
| Courses Management    | ✅      | Grid + List view, capacity bars    |
| Enrollment Tracking   | ✅      | Enroll, drop, complete actions     |
| Reports & Analytics   | ✅      | 4 chart types, export buttons      |
| Settings              | ✅      | Profile, security, API config      |
| Chatbot               | ✅      | Floating chat with smart replies   |
| Weather Widget        | ✅      | Mock data, ready for real API      |
| Laravel API Ready     | ✅      | Full Axios service layer           |
| Responsive Design     | ✅      | Mobile + tablet + desktop          |

---

## 🛠 Tech Stack

- **React 18** + **Vite**
- **React Router DOM v6** — client-side routing
- **Recharts** — data visualization
- **Tailwind CSS** — utility-first styling
- **Lucide React** — icon library
- **Axios** — HTTP client (Laravel API ready)
- **Google Fonts** — Playfair Display + DM Sans

---

## 📦 Build for Production

```bash
npm run build
# Output in /dist — deploy to any static host (Netlify, Vercel, etc.)
```
