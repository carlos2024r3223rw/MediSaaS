# MediSaaS

A web app for independent medical practices and small clinics to manage patients and appointments.

[Live demo](https://carlos2024r3223rw.github.io/MediSaaS/)

## Features

- Sign in with email and password or Google using Firebase Authentication.
- Create a clinic workspace after signing in.
- Add, edit, view, and delete patient records.
- Schedule, edit, view, and delete appointments.
- View patient totals and today's appointment count on the dashboard.
- Switch the interface between English and Spanish. English is the default language, and the selected language is saved in the browser.

## Screenshots

Replace each placeholder URL below with the link to its uploaded screenshot. The images will then appear in this table.

| Screen | Screenshot |
|---|---|
| Login | ![Login screen]<img width="1881" height="963" alt="image" src="https://github.com/user-attachments/assets/c88d4d73-0a11-4b4b-82df-381e94e9dd5d" /> |
| Dashboard | ![Dashboard]<img width="1883" height="967" alt="image" src="https://github.com/user-attachments/assets/cc4cb251-8106-49e6-8f54-7ce9a24239a0" /> |
| Create a patient | ![Patient creation form]<img width="1860" height="921" alt="image" src="https://github.com/user-attachments/assets/44b93ddd-ef57-4d2a-947f-e046cf791ab1" />|
| Create an appointment | ![Appointment creation form].<img width="1890" height="953" alt="image" src="https://github.com/user-attachments/assets/12215fff-2307-462e-9be8-1fb5bfb81e35" /> |

## Tech stack

- React 19 and Vite 8
- React Router 7
- Firebase Authentication and Cloud Firestore
- Lucide icons and SweetAlert2
- GitHub Pages

## Run locally

```bash
git clone https://github.com/carlos2024r3223rw/MediSaaS.git
cd MediSaaS
npm install
npm run dev
```

Open the local URL shown by Vite. The Firebase project configuration is currently in `src/firebase/config.js`. To use your own Firebase project, replace that configuration and enable the authentication providers you need in the Firebase console. Add your local and deployed domains to Firebase Authentication's authorized domains, and configure Firestore access rules for your project.

Build a production bundle with `npm run build`. The GitHub Actions workflow builds and deploys the `dist` directory to GitHub Pages when changes are pushed to `main`.

## Project structure

```text
src/
  components/     Shared layout, route protection, and language selector
  contexts/       Authentication and language state
  firebase/       Firebase configuration
  pages/          Login, onboarding, dashboard, patients, and appointments
```

## Author

Carlos Manuel Martínez Lima

[Portfolio](https://webcarlos-jet.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/carlos-manuel-martinez-lima-ba238a1a9/)
