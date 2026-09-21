# 🏥 MediSaaS — Gestión de Consultorio Médico

> **Plataforma SaaS** que digitaliza el flujo de trabajo de consultorios médicos independientes y clínicas pequeñas: desde el registro de pacientes hasta el historial de expedientes clínicos.

[![Demo en vivo](https://img.shields.io/badge/Demo-Live-brightgreen?style=for-the-badge&logo=vercel)](https://carlos2024r3223rw.github.io/MediSaaS/)
[![Stack](https://img.shields.io/badge/Stack-React%20%7C%20Firebase-blue?style=for-the-badge&logo=react)](https://reactjs.org/)

---

## 🔴 El Problema

Los consultorios médicos pequeños gestionaban expedientes en papel o en hojas de cálculo dispersas:

- ❌ Pérdida de tiempo buscando historiales de pacientes
- ❌ Errores en el registro de citas y expedientes
- ❌ Sin control de acceso entre médicos y recepcionistas
- ❌ Imposibilidad de escalar sin contratar personal adicional

## ✅ La Solución

MediSaaS centraliza toda la operación del consultorio en una app web accesible desde cualquier dispositivo:

- 📋 **Expedientes digitales** con historial médico completo por paciente
- 🔐 **Autenticación por roles** (médico, recepcionista, administrador)
- 📊 **Dashboard de métricas** con consultas del día, semana y mes
- 🔄 **Sincronización en tiempo real** con Firestore — sin refrescar la página

## 🧠 Reto Técnico Resuelto

El mayor reto fue la **sincronización en tiempo real** entre múltiples usuarios concurrentes. Se implementó con **Firestore listeners** + **optimistic updates** para garantizar que la UI responda instantáneamente sin esperar confirmación del servidor, revirtiéndose solo si hay error de escritura.

---

## 🛠️ Stack Tecnológico

| Área | Tecnología |
|---|---|
| Frontend | React 18, CSS Modules |
| Autenticación | Firebase Authentication |
| Base de datos | Firestore (NoSQL real-time) |
| Hosting | GitHub Pages |
| State Management | React Context + useReducer |

---

## 🚀 Instalación Local

```bash
git clone https://github.com/carlos2024r3223rw/MediSaaS.git
cd MediSaaS
npm install
cp .env.example .env.local
# Editar .env.local con tus credenciales de Firebase
npm start
```

### Variables de entorno requeridas

```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

---

## 📁 Arquitectura del Proyecto

```
MediSaaS/
├── src/
│   ├── components/        # Componentes reutilizables (Card, Modal, Table)
│   ├── pages/             # Vistas principales (Dashboard, Pacientes, Expedientes)
│   ├── context/           # Estado global (AuthContext, AppContext)
│   ├── hooks/             # Custom hooks (usePatients, useAppointments)
│   ├── services/          # Capa de Firebase (firestore.js, auth.js)
│   └── utils/             # Helpers y formatters
└── public/
```

---

## 👤 Autor

**Carlos Manuel Martínez Lima** — Full Stack Developer · Especialista SaaS & eCommerce

[![Portfolio](https://img.shields.io/badge/Portfolio-webcarlos--jet.vercel.app-blue?style=flat-square)](https://webcarlos-jet.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/carlos-manuel-martinez-lima-ba238a1a9/)
[![Email](https://img.shields.io/badge/Email-cm7887575%40gmail.com-red?style=flat-square&logo=gmail)](mailto:cm7887575@gmail.com)
