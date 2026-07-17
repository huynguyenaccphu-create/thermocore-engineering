# Thermocore Engineering Landing (Full Stack)

This project has been extended from a static landing page into a full-stack application using Node.js, Express, SQLite, and the custom reactive frontend framework (`DCLogic`).

## Features Added
- **Activities Management**: Full module to display and manage activities.
- **Awards Management**: Full module to manage awards and recognitions.
- **Hall of Fame**: Showcase honored individuals with their biographies and achievements.
- **News & Information**: News listing and detail pages with categories.
- **Admin Dashboard**: Secure backend for content management (`/admin.dc.html`).
- **RESTful API**: Node.js & Express.js backend serving JSON APIs.
- **Relational Database**: Zero-configuration SQLite database.

## Folder Structure

The backend follows a modular (feature-based) architecture with a clear Controller → Service → Database separation:

```
├── src/                          # Backend source (Node.js/Express)
│   ├── config/
│   │   ├── index.js              # Environment variables (.env) & app config
│   │   └── database.js           # SQLite connection (runs schema init)
│   ├── models/
│   │   └── schema.js             # Table definitions & default data
│   ├── controllers/              # Handle request/response only
│   ├── services/                 # Core business logic & DB queries
│   ├── middlewares/
│   │   ├── auth.js               # JWT authentication + role-based access (RBAC)
│   │   ├── upload.js             # Multer file-upload config
│   │   └── errorHandler.js       # Central error handling
│   ├── routes/
│   │   └── v1/                   # Versioned API endpoints (/api/v1/...)
│   ├── utils/
│   │   └── dbAsync.js            # Promise wrappers for sqlite3
│   └── app.js                    # Express app assembly
├── server.js                     # Entry point
├── .env.example                  # Environment variable template
├── seed.js / seed_vietnamese.js  # Database seeding scripts
│
├── ASHRAE Student Branch.dc.html # Main landing page (frontend)
├── Thermocore Hero.dc.html       # Alternate landing page
├── admin.dc.html                 # Admin dashboard UI
├── news.dc.html, activities.dc.html, awards.dc.html, halloffame.dc.html
├── support.js                    # Custom Vanilla JS reactive framework (DCLogic)
├── assets/                       # Static images and icons
└── uploads/                      # User-uploaded images (auto-created)
```

## Installation

1. **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) installed on your machine.
2. **Install Dependencies**:
   Open a terminal in the project directory and run:
   ```bash
   npm install
   ```
3. **Environment Variables**:
   Copy the template and set your own values (especially `JWT_SECRET`):
   ```bash
   cp .env.example .env
   ```
   The app runs with safe defaults if `.env` is missing, but always set a real `JWT_SECRET` in production.

## Database

The project uses `SQLite` for a zero-setup relational database.
The schema includes tables for: `users`, `categories`, `activities`, `activity_images`, `awards`, `honored_people`, `honored_awards`, `honored_gallery`, and `news`.

To initialize and seed the database with initial dummy data:
```bash
npm run seed        # English sample data
npm run seed:vi     # Vietnamese sample data
```
*Note: The server automatically creates the database file and tables on first start; seeding only inserts sample records for testing.*

## Running the Project

To start the backend server and serve the website:
```bash
node server.js
```
The server will run on port `3000`.
Open your browser and navigate to: [http://localhost:3000](http://localhost:3000)

## Admin Account

To access the Admin Dashboard, navigate to: [http://localhost:3000/admin.dc.html](http://localhost:3000/admin.dc.html)

**Default Credentials:**
- **Username:** `admin`
- **Password:** `admin123`

You can use the admin dashboard to perform CRUD operations on Activities, News, Awards, and the Hall of Fame. The UI is fully integrated with the backend REST APIs using JWT authentication.

## API

All endpoints are served under `/api/v1` (with `/api` kept as an alias for backward compatibility):

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/v1/login` | — | Login, returns JWT |
| POST | `/api/v1/upload` | JWT | Upload an image |
| GET | `/api/v1/categories?type=` | — | List categories |
| GET | `/api/v1/activities` | — | List activities (filter/paging) |
| POST/PUT/DELETE | `/api/v1/activities[/:id]` | Admin | Manage activities |
| GET | `/api/v1/awards` | — | List awards |
| POST/PUT/DELETE | `/api/v1/awards[/:id]` | Admin | Manage awards |
| GET | `/api/v1/news` | — | List news |
| POST/PUT/DELETE | `/api/v1/news[/:id]` | Admin | Manage news |
| GET | `/api/v1/halloffame` | — | List honored people |
| POST/PUT/DELETE | `/api/v1/halloffame[/:id]` | Admin | Manage honored people |

Write operations require an `Authorization: Bearer <token>` header and the `admin` role (role-based access control).
