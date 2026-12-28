
<div align="center">

# ✨ STUDIO ENQUIRY MANAGER

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=25&duration=3000&pause=1000&color=9B8B65&center=true&vCenter=true&width=700&lines=Smart+Enquiry+Management+System;Manage+Customer+Enquiries+Effortlessly;Built+with+Flask+%7C+MongoDB+%7C+JavaScript" alt="Typing SVG" />

### A Modern Customer Enquiry Management Solution for Interior Design Studios

<p>
<a href="https://studio-enquiry-cusomer.netlify.app/">
<img src="https://img.shields.io/badge/Live-Customer%20Website-9B8B65?style=for-the-badge&logo=netlify&logoColor=white" />
</a>
<a href="https://studio-enquiry-admin.netlify.app/">
<img src="https://img.shields.io/badge/Live-Admin%20Dashboard-263238?style=for-the-badge&logo=netlify&logoColor=white" />
</a>
<a href="https://studio-enquiry-manager-wx83.vercel.app/">
<img src="https://img.shields.io/badge/Backend-API-black?style=for-the-badge&logo=vercel" />
</a>
</p>

<p>
<img src="https://img.shields.io/badge/Python-Flask-blue?style=flat-square&logo=python" />
<img src="https://img.shields.io/badge/Database-MongoDB-green?style=flat-square&logo=mongodb" />
<img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JS-orange?style=flat-square" />
<img src="https://img.shields.io/badge/Deployment-Netlify%20%7C%20Vercel-black?style=flat-square" />
</p>

</div>

---

## 🌐 Live Application

| Component | Live Link |
|:---|:---|
| 🏠 Customer Website | [Open Website](https://studio-enquiry-cusomer.netlify.app/) |
| 📊 Admin Dashboard | [Open Dashboard](https://studio-enquiry-admin.netlify.app/) |
| ⚙️ Backend API | [Open API](https://studio-enquiry-manager-wx83.vercel.app/) |
| ❤️ Health Check | [Check Backend Status](https://studio-enquiry-manager-wx83.vercel.app/health) |
| 💻 GitHub Repository | [View Source Code](https://github.com/Anuj-789/studio-enquiry-manager) |

## 📖 About The Project

**Studio Enquiry Manager** is a full-stack web application developed for an interior design studio to simplify customer enquiry collection and management.

Customers can submit their project requirements through a modern website, while the studio owner can view, organize, search, filter, update, and manage enquiries through a dedicated admin dashboard.

The system connects both frontend applications to a centralized Flask REST API and MongoDB Atlas database.

## ✨ Key Features

### 🏠 Customer Website
- Modern and responsive interior design website.
- Home, About, Services and Projects sections.
- Customer enquiry submission form.
- Client-side form validation.
- Server-side input validation.
- Clear success and error notifications.
- Responsive layout for mobile and desktop.

### 📊 Admin Dashboard
- Centralized enquiry management.
- Dashboard overview and enquiry statistics.
- View all customer enquiries.
- Latest enquiries displayed first.
- Search by customer name or phone number.
- Filter enquiries by status.
- View complete enquiry details.
- Update enquiry status.
- Delete enquiries with confirmation.

### 📌 Enquiry Status

| Status | Meaning |
|:---|:---|
| 🟡 New | Newly received enquiry |
| 🔵 Contacted | Customer has been contacted |
| 🟢 Closed | Enquiry successfully closed |

## 🛠️ Technology Stack

| Technology | Usage |
|:---|:---|
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive UI |
| JavaScript | Frontend functionality |
| Python | Backend development |
| Flask | REST API |
| MongoDB Atlas | Cloud database |
| PyMongo | Database integration |
| Flask-CORS | Cross-origin communication |
| Netlify | Frontend hosting |
| Vercel | Backend hosting |
| Git & GitHub | Version control |

## 🏗️ Application Architecture

```text
                  CUSTOMER
                     |
                     v
             Customer Website
                  NETLIFY
                     |
                     v
               FLASK REST API
                  VERCEL
                     |
                     v
                MONGODB ATLAS
                     ^
                     |
               FLASK REST API
                     ^
                     |
              ADMIN DASHBOARD
                  NETLIFY
                     |
                     v
                   OWNER
```

Both frontend applications communicate with the same backend and database.

## 📂 Project Structure

```text
studio-enquiry-manager/
│
├── frontend/
│   ├── customer/
│   │   ├── index.html
│   │   ├── css/
│   │   │   ├── style.css
│   │   │   └── responsive.css
│   │   ├── js/
│   │   │   ├── enquiry.js
│   │   │   └── validation.js
│   │   └── assets/
│   │
│   └── admin/
│       ├── index.html
│       ├── css/
│       │   ├── dashboard.css
│       │   ├── components.css
│       │   └── responsive.css
│       ├── js/
│       │   ├── dashboard.js
│       │   ├── enquiries.js
│       │   ├── filters.js
│       │   └── notifications.js
│       └── assets/
│
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── requirements.txt
│   ├── database/
│   │   └── db.py
│   ├── models/
│   │   └── enquiry_model.py
│   ├── routes/
│   │   └── enquiry_routes.py
│   ├── controllers/
│   │   └── enquiry_controller.py
│   ├── services/
│   │   └── enquiry_service.py
│   └── validators/
│       └── enquiry_validator.py
│
├── sample_data.json
├── .gitignore
└── README.md
```

## 📝 Enquiry Form Details

The customer form collects:

| Field | Description |
|:---|:---|
| Name | Customer's full name |
| Phone | Contact number |
| Email | Email address |
| Service | Required interior design service |
| Message | Project requirements |

**Available Services:**
- Home Interior Design
- Office Interior Design
- Kitchen Design
- Bedroom Design
- Living Room Design
- Full Home Renovation
- Other

## 🔗 REST API Documentation

**Base URL:**

```text
https://studio-enquiry-manager-wx83.vercel.app/api
```

| Method | Endpoint | Description |
|:---|:---|:---|
| POST | `/enquiries` | Create new enquiry |
| GET | `/enquiries` | Fetch all enquiries |
| GET | `/enquiries/<id>` | Fetch enquiry by ID |
| PATCH | `/enquiries/<id>/status` | Update enquiry status |
| DELETE | `/enquiries/<id>` | Delete enquiry |

### Example: Create Enquiry

```http
POST /api/enquiries
Content-Type: application/json
```

```json
{
  "name": "Rahul Sharma",
  "phone": "9876543210",
  "email": "rahul@example.com",
  "service": "Home Interior Design",
  "message": "I need a complete home interior design."
}
```

### Example: Update Enquiry Status

```http
PATCH /api/enquiries/ENQUIRY_ID/status
Content-Type: application/json
```

```json
{
  "status": "Contacted"
}
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/Anuj-789/studio-enquiry-manager.git
```

### 2. Navigate to Backend

```bash
cd studio-enquiry-manager/backend
```

### 3. Create Virtual Environment

```bash
python -m venv venv
```

Activate on Windows:

```bash
venv\Scripts\activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure Environment Variables

Create a `.env` file inside the `backend` folder:

```env
SECRET_KEY=your_secret_key
MONGO_URI=your_mongodb_connection_string
DEBUG=True
```

Replace the MongoDB connection string with your own MongoDB Atlas URI.

⚠️ **Never upload your actual `.env` file or database credentials to GitHub.**

### 6. Run Backend

```bash
python app.py
```

Backend URL:

```text
http://127.0.0.1:5000
```

### 7. Run Frontend

Open these files using VS Code Live Server:

```text
frontend/customer/index.html
frontend/admin/index.html
```

For local testing, configure both frontend API URLs to point to your local Flask backend.

## 🗄️ Database

**Database:** `studio_enquiry_manager`

**Collection:** `enquiries`

The application uses MongoDB Atlas to store customer enquiry records and their statuses.

A sample dataset is provided in `sample_data.json`.

## ☁️ Deployment Details

| Application Component | Hosting Platform |
|:---|:---|
| Customer Website | Netlify |
| Admin Dashboard | Netlify |
| Flask Backend | Vercel |
| Database | MongoDB Atlas |

## 🧪 Testing

Backend API endpoints were tested using Postman.

Testing covered:

- Creating multiple enquiry records.
- Fetching all enquiries.
- Fetching individual enquiries.
- Updating enquiry statuses.
- Deleting enquiries.
- Input validation.
- MongoDB connectivity.

## 🔐 Security & Validation

- Client-side and server-side validation.
- Safe database operations.
- Safe text rendering in the frontend.
- Environment variables for sensitive configuration.
- `.env` excluded through `.gitignore`.

**Note:** Admin authentication is not implemented in this version. The dashboard is intended for the requested enquiry-management workflow and demonstration.

## 🚀 Future Enhancements

- Admin authentication and authorization.
- Email notifications.
- Excel/CSV export.
- Advanced enquiry analytics.
- Pagination and improved data management.
- Role-based access control.

## 👨‍💻 Developer

<div align="center">

### Anuj Kumar

**B.Tech – Computer Science and Engineering**

<a href="https://github.com/Anuj-789">
<img src="https://img.shields.io/badge/GitHub-Anuj--789-181717?style=for-the-badge&logo=github" />
</a>

<a href="https://github.com/Anuj-789/studio-enquiry-manager">
<img src="https://img.shields.io/badge/Project-Studio%20Enquiry%20Manager-9B8B65?style=for-the-badge&logo=github" />
</a>

</div>

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1000&color=9B8B65&center=true&vCenter=true&width=550&lines=Thanks+for+visiting+my+project!;Built+with+passion+and+dedication." alt="Thank You" />

⭐ **If you like this project, consider giving it a star!**

</div>
