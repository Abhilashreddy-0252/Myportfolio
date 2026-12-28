# Abhilash Reddy Gurrala · Developer portfolio

**[Visit the live portfolio ↗](https://myportfolio-flax-omega-19.vercel.app)** · [Projects](https://myportfolio-flax-omega-19.vercel.app/#projects) · [Internships](https://myportfolio-flax-omega-19.vercel.app/#internships) · [Résumé](https://myportfolio-flax-omega-19.vercel.app/#resume) · [LinkedIn](https://www.linkedin.com/in/abhilash-reddy-gurrala/)

I’m a final-year IT student building web applications and machine learning projects. I built this portfolio so visitors can search my work by technology, explore each project and view my résumé in one place.

[![Open the live portfolio. The homepage shows Abhilash’s introduction, profile card and résumé link.](portfolio-preview.jpg)](https://myportfolio-flax-omega-19.vercel.app)

## Take a quick tour

1. Open [Projects](https://myportfolio-flax-omega-19.vercel.app/#projects), search for **Hire Hub** and select **View Details**. Explore how the job portal serves recruiters and applicants.
2. Replace the search with **AI FAQ Chatbot** to explore a Python project. Check **Technologies & Stack** and **Key Features** in the detail panel.
3. Visit [Internships](https://myportfolio-flax-omega-19.vercel.app/#internships) for practical experience or [Certifications](https://myportfolio-flax-omega-19.vercel.app/#certifications) for credentials. Use the theme button in the navigation bar to switch between light and dark modes.

## How the site works

The React interface includes the public portfolio and an admin dashboard. The Express API handles content updates, résumé uploads and messages. The local development setup runs the frontend and API as separate processes.

| Area | Implementation | Explore |
| --- | --- | --- |
| User interface | React, Vite, CSS and Lucide icons | [Frontend source](frontend/src/) |
| API | Node.js and Express | [Server](backend/server.js) · [Routes](backend/routes/) |
| Content and messages | MongoDB and Mongoose | [Models](backend/models/) · [Controllers](backend/controllers/) |
| Admin and uploads | JWT, bcryptjs and Multer | [Middleware](backend/middleware/) |

<details>
<summary><strong>Follow a project from the database to the screen</strong></summary>

The local API exposes the project collection at `GET /api/projects`. The frontend can request the collection through the [Vite development proxy](frontend/vite.config.js). Search narrows the visible cards, and **View Details** opens the selected project without leaving the page.

Other public reads include `/api/about`, `/api/skills`, `/api/certifications`, `/api/resume` and `/api/contact-info`. The contact form uses `POST /api/messages`.

</details>

## Run locally

Install Node.js, npm and MongoDB. Use a fresh development database because the backend runs a seed routine on startup. From the repository root, open two terminals.

**1. Start the API**

Copy [backend/.env.example](backend/.env.example) to `backend/.env`. Set your local database connection and a unique signing secret. Keep the environment file private.

```sh
cd backend
npm ci
npm run dev
```

Check [the local projects endpoint](http://localhost:5000/api/projects) for a JSON response.

**2. Start the frontend**

Review [frontend/.env.example](frontend/.env.example) for client settings. Use only public configuration in the frontend.

```sh
cd frontend
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173) or the address Vite prints. Run `npm run build` in the frontend directory to generate the production bundle.

<details>
<summary><strong>Deployment and admin setup</strong></summary>

The [Vercel configuration](vercel.json) builds the React frontend. Its API rewrite points to a loopback address. To use a separately hosted backend, configure a reachable API address and verify the connection before relying on form submissions or admin updates.

Replace any seeded administrator credentials before exposing the backend. Keep credentials and signing secrets out of source control.

</details>

## License

This project is open-source and free to customize.
