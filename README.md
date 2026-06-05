# Job Application Tracker Pro

A full-stack web application for tracking internship and entry-level job applications. The app helps users organize job applications, monitor interview progress, track follow-up dates, and view job search analytics from a clean dashboard.

## Features

- Add new job or internship applications
- Track company, role, location, salary, job link, and notes
- Update application status: Saved, Applied, OA, Interview, Final Round, Offer, Rejected
- Edit and delete existing applications
- Search applications by company, role, or location
- Filter applications by status and location type
- View dashboard statistics: total applications, interview pipeline, offers, and interview rate
- Track follow-up dates
- Local JSON persistence
- Responsive user interface

## Tech Stack

**Frontend:** HTML5, CSS3, JavaScript  
**Backend:** Node.js, Express.js, REST APIs  
**Data:** JSON file storage  
**Other:** CORS, UUID

## Project Structure

```text
job-application-tracker-pro/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── src/
│   ├── routes.js
│   ├── stats.js
│   └── store.js
├── data/
│   └── applications.json
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## Getting Started

```bash
git clone https://github.com/YOUR-USERNAME/job-application-tracker-pro.git
cd job-application-tracker-pro
npm install
npm start
```

Open:

```text
http://localhost:3000
```

## API Endpoints

- `GET /api/health`
- `GET /api/applications`
- `GET /api/applications/stats`
- `GET /api/applications/:id`
- `POST /api/applications`
- `PUT /api/applications/:id`
- `DELETE /api/applications/:id`

## Skills Demonstrated

- Full-stack web development
- Backend API development
- RESTful routing
- CRUD operations
- JavaScript DOM manipulation
- Data persistence
- Search and filtering logic
- Dashboard statistics
- Responsive UI design
- Software project organization

## Future Improvements

- Add user authentication
- Replace JSON storage with MySQL or MongoDB
- Add recruiter contact tracking
- Add calendar reminders for follow-ups
- Add charts for application progress
- Add resume version tracking
- Deploy to Render or Railway
- Add CSV export

## Author

**Mohsin Valliani**  
Computer Science Student  
Software Engineering | Backend Development | AI/ML
