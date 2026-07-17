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
- `ASHRAE Student Branch.dc.html` / `Thermocore Hero.dc.html`: Main landing pages.
- `admin.dc.html`: Admin dashboard UI.
- `news.dc.html`, `activities.dc.html`, `awards.dc.html`, `halloffame.dc.html`: New frontend modules.
- `support.js`: The core Vanilla JS reactive framework powering the UI.
- `server.js`: The main Express.js backend server.
- `db.js`: Database initialization and connection logic.
- `routes/api.js`: Express routes for RESTful APIs.
- `seed.js`: Database seeding script.
- `database.sqlite`: The SQLite database file (created automatically).
- `assets/`: Static images and icons.
- `uploads/`: Directory for user-uploaded images.

## Installation

1. **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) installed on your machine.
2. **Install Dependencies**:
   Open a terminal in the project directory and run:
   ```bash
   npm install
   ```

## Database

The project uses `SQLite` for a zero-setup relational database.
The schema includes tables for: `users`, `categories`, `activities`, `activity_images`, `awards`, `honored_people`, `honored_awards`, `honored_gallery`, and `news`.

To initialize and seed the database with initial dummy data:
```bash
node seed.js
```
*Note: `server.js` or `db.js` will automatically create the database file if it doesn't exist, but running `seed.js` inserts sample records for testing.*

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
