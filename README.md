
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=venom&height=250&color=0:090D1F,50:34246B,100:00D4FF&text=STUDIO%20ENQUIRY%20MANAGER&fontSize=37&fontColor=FFFFFF&fontAlignY=45&animation=fadeIn&stroke=00D4FF&strokeWidth=1" width="100%" />

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=18&duration=2500&pause=800&color=00D4FF&center=true&vCenter=true&width=750&lines=SMART+ENQUIRY+MANAGEMENT;FLASK+%2B+MONGODB+%2B+JAVASCRIPT;ONE+PLATFORM.+TWO+INTERFACES." />

### ✦ A Next-Generation Enquiry Management Experience ✦

[![Customer Website](https://img.shields.io/badge/CUSTOMER_WEBSITE-00D4FF?style=for-the-badge&labelColor=090D1F)](https://studio-enquiry-cusomer.netlify.app/)
[![Admin Dashboard](https://img.shields.io/badge/ADMIN_DASHBOARD-8B5CF6?style=for-the-badge&labelColor=090D1F)](https://studio-enquiry-admin.netlify.app/)

![Python](https://img.shields.io/badge/Python-Flask-00D4FF?style=flat-square&logo=python)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-00C896?style=flat-square&logo=mongodb)
![Frontend](https://img.shields.io/badge/HTML-CSS-JavaScript-8B5CF6?style=flat-square&logo=javascript)
![Deployment](https://img.shields.io/badge/Deployed-Netlify%20%7C%20Vercel-00D4FF?style=flat-square)

</div>

---

## ◈ About The Project

Studio Enquiry Manager is a full-stack web application built for interior design studios.

It provides a customer website to submit enquiries and an admin dashboard to manage them through a centralized backend.

**One Platform. Two Interfaces. One Smart System.**

## ◈ Live Demo

| Application | Link |
|---|---|
| 🏠 Customer Website | [Launch Website ↗](https://studio-enquiry-cusomer.netlify.app/) |
| 📊 Admin Dashboard | [Open Dashboard ↗](https://studio-enquiry-admin.netlify.app/) |
| ⚡ Backend API | [Explore API ↗](https://studio-enquiry-manager-wx83.vercel.app/) |
| 💚 API Health | [Check Status ↗](https://studio-enquiry-manager-wx83.vercel.app/health) |

## ◈ Key Features

**Customer Website**
- Responsive interior design website.
- Services and project showcase.
- Enquiry submission form.
- Client-side and server-side validation.
- Submission success and error messages.

**Admin Dashboard**
- Enquiry overview and statistics.
- Newest-first enquiry listing.
- Search by customer name or phone.
- Filter enquiries by status.
- View complete enquiry details.
- Update enquiry status with confirmation.
- Delete enquiries with confirmation.

**Enquiry Status:** New → Contacted → Closed

## ◈ Technology Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Python, Flask |
| Database | MongoDB Atlas |
| Database Driver | PyMongo |
| API | REST API |
| CORS | Flask-CORS |
| Hosting | Netlify, Vercel |
| Version Control | Git & GitHub |

## ◈ System Architecture

```mermaid
flowchart TD
    A[Customer] --> B[Customer Website]
    D[Admin] --> E[Admin Dashboard]
    B --> C[Flask REST API]
    E --> C
    C --> F[(MongoDB Atlas)]
```

Both interfaces communicate with one backend and use the same MongoDB database.

## ◈ Project Structure

```text
studio-enquiry-manager/
│
├── frontend/
│   ├── customer/
│   │   ├── index.html
│   │   ├── css/
│   │   └── js/
│   │
│   └── admin/
│       ├── index.html
│       ├── css/
│       └── js/
│
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── requirements.txt
│   ├── database/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── validators/
│
├── sample_data.json
├── .gitignore
└── README.md
```

## ◈ Getting Started

### 1. Clone the Repository

Make sure Git is installed, then open your terminal and run:

```bash
git clone https://github.com/Anuj-789/studio-enquiry-manager.git
```

### 2. Open the Project

```bash
cd studio-enquiry-manager
```

### 3. Setup Backend

```bash
cd backend
python -m venv venv
```

**Activate virtual environment:**

Windows PowerShell:
```powershell
.\venv\Scripts\Activate.ps1
```

Windows CMD:
```cmd
venv\Scripts\activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure Environment

Create a `.env` file inside the `backend` folder:

```env
SECRET_KEY=your_secret_key
MONGO_URI=your_mongodb_connection_string
DEBUG=True
```

Add your own MongoDB Atlas connection string.

### 6. Run Backend

```bash
python app.py
```

Backend URL:

```text
http://127.0.0.1:5000
```

### 7. Run Frontend

Open the project in VS Code and use **Live Server** to launch:

```text
frontend/customer/index.html
frontend/admin/index.html
```

**Note:** For local testing, update the API URL in both frontend JavaScript files to:

```javascript
http://127.0.0.1:5000/api
```

For the live website, use the deployed Vercel API URL.

## ◈ REST API Endpoints

**Base URL**

```text
https://studio-enquiry-manager-wx83.vercel.app/api
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/enquiries` | Create enquiry |
| GET | `/enquiries` | Get all enquiries |
| GET | `/enquiries/:id` | Get enquiry details |
| PATCH | `/enquiries/:id/status` | Update status |
| DELETE | `/enquiries/:id` | Delete enquiry |

## ◈ Security & Validation

- Client-side and server-side validation.
- Safe database operations.
- Safe frontend text rendering.
- Environment variables for sensitive configuration.
- `.env` excluded from Git.

> **Note:** Admin authentication is not implemented in this version.

## ◈ Developer

<div align="center">

<img src="https://img.shields.io/badge/DEVELOPED_BY-ANUJ_KUMAR-8B5CF6?style=for-the-badge&labelColor=090D1F" />

### Anuj Kumar

**B.Tech — Computer Science & Engineering**

[![GitHub](https://img.shields.io/badge/GITHUB-ANUJ--789-00D4FF?style=for-the-badge&logo=github&labelColor=090D1F)](https://github.com/Anuj-789)

[![Project Repository](https://img.shields.io/badge/EXPLORE_PROJECT-8B5CF6?style=for-the-badge&logo=github&labelColor=090D1F)](https://github.com/Anuj-789/studio-enquiry-manager)

</div>

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:090D1F,50:34246B,100:00D4FF&height=120&section=footer" width="100%" />

**⭐ If you like this project, consider giving it a star!**

</div>
