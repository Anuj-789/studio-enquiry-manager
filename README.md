
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=venom&height=280&color=0:090D1F,50:34246B,100:00D4FF&text=STUDIO%20ENQUIRY%20MANAGER&fontSize=37&fontColor=FFFFFF&fontAlignY=45&animation=fadeIn&stroke=00D4FF&strokeWidth=1" width="100%" />

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=19&duration=2500&pause=800&color=00D4FF&center=true&vCenter=true&width=750&lines=NEXT+GENERATION+ENQUIRY+MANAGEMENT;SMART+CUSTOMER+MANAGEMENT+SYSTEM;FLASK+%2B+MONGODB+%2B+JAVASCRIPT" />

<br/>

### ✦ A Next-Generation Enquiry Management Experience ✦

<p>
<a href="https://studio-enquiry-cusomer.netlify.app/">
<img src="https://img.shields.io/badge/◈_CUSTOMER_WEBSITE-00D4FF?style=for-the-badge&labelColor=090D1F" />
</a>
<a href="https://studio-enquiry-admin.netlify.app/">
<img src="https://img.shields.io/badge/◈_ADMIN_DASHBOARD-8B5CF6?style=for-the-badge&labelColor=090D1F" />
</a>
</p>

<img src="https://img.shields.io/badge/PYTHON-FLASK-00D4FF?style=flat-square&logo=python&logoColor=white&labelColor=111827" />
<img src="https://img.shields.io/badge/MONGODB-00C896?style=flat-square&logo=mongodb&logoColor=white&labelColor=111827" />
<img src="https://img.shields.io/badge/HTML-CSS-JAVASCRIPT-8B5CF6?style=flat-square&logo=javascript&logoColor=white&labelColor=111827" />
<img src="https://img.shields.io/badge/DEPLOYED-NETLIFY_%7C_VERCEL-00D4FF?style=flat-square&labelColor=111827" />

</div>

---

<div align="center">

## ◈ THE PROJECT

**One Platform. Two Interfaces. One Smart System.**

</div>

Studio Enquiry Manager is a modern full-stack application designed to streamline customer enquiry management for interior design studios.

It connects a beautifully designed customer-facing website with a dedicated admin dashboard, allowing enquiries to be collected, tracked, organized and managed through a centralized backend.

---

## ◈ LIVE EXPERIENCE

<div align="center">

| APPLICATION | ACCESS |
|:---:|:---:|
| 🏠 Customer Website | [LAUNCH WEBSITE ↗](https://studio-enquiry-cusomer.netlify.app/) |
| 📊 Admin Dashboard | [OPEN DASHBOARD ↗](https://studio-enquiry-admin.netlify.app/) |
| ⚡ Backend API | [EXPLORE API ↗](https://studio-enquiry-manager-wx83.vercel.app/) |
| 💚 API Health | [CHECK STATUS ↗](https://studio-enquiry-manager-wx83.vercel.app/health) |
| 💻 Source Code | [GITHUB REPOSITORY ↗](https://github.com/Anuj-789/studio-enquiry-manager) |

</div>

---

## ◈ CORE CAPABILITIES

<table>
<tr>
<td width="50%" valign="top">

### 🏠 CUSTOMER EXPERIENCE

- Premium responsive website
- Interior design services showcase
- Project showcase section
- Interactive enquiry form
- Client-side validation
- Server-side validation
- Submission feedback
- Mobile-friendly interface

</td>
<td width="50%" valign="top">

### 📊 ADMIN EXPERIENCE

- Centralized dashboard
- Enquiry overview statistics
- Newest-first enquiry listing
- Search by name and phone
- Status-based filtering
- Detailed enquiry view
- Update enquiry status
- Confirmed enquiry deletion

</td>
</tr>
</table>

---

## ◈ ENQUIRY LIFECYCLE

<div align="center">

<img src="https://img.shields.io/badge/01-NEW-00D4FF?style=for-the-badge&labelColor=090D1F" />
&nbsp; ➜ &nbsp;
<img src="https://img.shields.io/badge/02-CONTACTED-8B5CF6?style=for-the-badge&labelColor=090D1F" />
&nbsp; ➜ &nbsp;
<img src="https://img.shields.io/badge/03-CLOSED-00C896?style=for-the-badge&labelColor=090D1F" />

</div>

Every enquiry moves through a simple status-management workflow:

- **New:** Customer has submitted an enquiry.
- **Contacted:** Studio has contacted the customer.
- **Closed:** Enquiry has been closed.

---

## ◈ TECHNOLOGY MATRIX

<div align="center">

| LAYER | TECHNOLOGY |
|:---|:---|
| FRONTEND | HTML5, CSS3, JavaScript |
| BACKEND | Python, Flask |
| DATABASE | MongoDB Atlas |
| DATABASE DRIVER | PyMongo |
| API COMMUNICATION | REST API |
| CORS | Flask-CORS |
| CUSTOMER HOSTING | Netlify |
| ADMIN HOSTING | Netlify |
| BACKEND HOSTING | Vercel |
| VERSION CONTROL | Git & GitHub |

</div>

---

## ◈ SYSTEM ARCHITECTURE

<div align="center">

```mermaid
flowchart TD
    A[Customer] --> B[Customer Website]
    B --> C[Flask REST API]
    D[Admin / Owner] --> E[Admin Dashboard]
    E --> C
    C --> F[(MongoDB Atlas)]

    style A fill:#111827,stroke:#00D4FF,color:#fff
    style B fill:#111827,stroke:#00D4FF,color:#fff
    style C fill:#211B45,stroke:#8B5CF6,color:#fff
    style D fill:#111827,stroke:#8B5CF6,color:#fff
    style E fill:#111827,stroke:#8B5CF6,color:#fff
    style F fill:#102A27,stroke:#00C896,color:#fff
```

</div>

Both interfaces communicate with one centralized backend and share the same MongoDB database.

---

## ◈ PROJECT STRUCTURE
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

---

## ◈ REST API REFERENCE

**BASE URL**

```text
https://studio-enquiry-manager-wx83.vercel.app/api
```

| METHOD | ENDPOINT | ACTION |
|:---:|:---|:---|
| `POST` | `/enquiries` | Create enquiry |
| `GET` | `/enquiries` | Fetch all enquiries |
| `GET` | `/enquiries/<id>` | Fetch individual enquiry |
| `PATCH` | `/enquiries/<id>/status` | Update status |
| `DELETE` | `/enquiries/<id>` | Delete enquiry |

### Request Example

```json
{
  "name": "Rahul Sharma",
  "phone": "9876543210",
  "email": "rahul@example.com",
  "service": "Home Interior Design",
  "message": "I need a complete home interior design."
}
```

---

## ◈ DATABASE DESIGN

| PROPERTY | VALUE |
|:---|:---|
| Database | `studio_enquiry_manager` |
| Collection | `enquiries` |
| Database Provider | MongoDB Atlas |
| Storage | Cloud Database |

The database stores customer enquiry information and its current management status.

---

## ◈ RUN LOCALLY

**1. Clone the repository**

```bash
git clone https://github.com/Anuj-789/studio-enquiry-manager.git
cd studio-enquiry-manager
```

**2. Enter backend directory**

```bash
cd backend
```

**3. Create virtual environment**

```bash
python -m venv venv
venv\Scripts\activate
```

**4. Install dependencies**

```bash
pip install -r requirements.txt
```

**5. Configure `.env`**

```env
SECRET_KEY=your_secret_key
MONGO_URI=your_mongodb_connection_string
DEBUG=True
```

**6. Start the backend**

```bash
python app.py
```

Backend runs at:

```text
http://127.0.0.1:5000
```

**7. Launch frontend**

Open these files using VS Code Live Server:

```text
frontend/customer/index.html
frontend/admin/index.html
```

Configure frontend API URLs for your local backend when running locally.

---

## ◈ SECURITY & VALIDATION

- Client-side and server-side input validation.
- Safe database operations.
- Safe frontend text rendering.
- Environment-based configuration.
- Sensitive credentials excluded from Git.

> **Security note:** Admin authentication is not implemented in this version. The dashboard is intended for the requested enquiry-management workflow and demonstration.

---

## ◈ TESTING

Backend API endpoints were tested using Postman.

- Multiple enquiry creation
- Data retrieval
- Individual enquiry retrieval
- Status updates
- Enquiry deletion
- Input validation
- Database connectivity

---

## ◈ FUTURE ROADMAP

- [ ] Admin authentication
- [ ] Email notifications
- [ ] Excel and CSV export
- [ ] Advanced analytics
- [ ] Pagination
- [ ] Role-based access control

---

## ◈ DEVELOPER

<div align="center">

<img src="https://img.shields.io/badge/DEVELOPED_BY-ANUJ_KUMAR-8B5CF6?style=for-the-badge&labelColor=090D1F" />

### Anuj Kumar

**B.Tech — Computer Science & Engineering**

<a href="https://github.com/Anuj-789">
<img src="https://img.shields.io/badge/GITHUB-ANUJ--789-00D4FF?style=for-the-badge&logo=github&logoColor=white&labelColor=090D1F" />
</a>

<a href="https://github.com/Anuj-789/studio-enquiry-manager">
<img src="https://img.shields.io/badge/EXPLORE-PROJECT-8B5CF6?style=for-the-badge&logo=github&labelColor=090D1F" />
</a>

</div>

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:090D1F,50:34246B,100:00D4FF&height=130&section=footer" width="100%" />

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=600&size=18&duration=3000&pause=1000&color=00D4FF&center=true&vCenter=true&width=600&lines=INNOVATION+MEETS+SIMPLICITY;THANK+YOU+FOR+VISITING!" />

**⭐ If you like this project, consider giving it a star!**

</div>
