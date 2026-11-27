import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext(null);
const english = {
  "Panel Principal": "Dashboard",
  "Pacientes": "Patients",
  "Citas Médicas": "Appointments",
  "Cerrar Sesión": "Sign out",
  "Idioma": "Language",
  "Configuración": "Settings",
  "Perfil": "Profile",
  "Resumen del Consultorio": "Clinic Overview",
  "Bienvenido de vuelta. Aquí está el resumen de hoy para tu clínica.": "Welcome back. Here is today's overview for your clinic.",
  "Pacientes Totales": "Total Patients",
  "Citas Hoy": "Today's Appointments",
  "Configuración Completada 🎉": "Setup Complete 🎉",
  "Tu clínica está lista. Usa el menú lateral para gestionar tus pacientes y agenda diaria de forma segura.": "Your clinic is ready. Use the sidebar to manage your patients and daily schedule securely.",
  "Nuevo Paciente": "New Patient",
  "Cargando pacientes...": "Loading patients...",
  "No tienes pacientes registrados aún.": "You have no registered patients yet.",
  "Nombre": "Name",
  "Contacto": "Contact",
  "Edad": "Age",
  "Notas Médicas": "Medical Notes",
  "Acciones": "Actions",
  "Editar": "Edit",
  "Eliminar": "Delete",
  "Editar Paciente": "Edit Patient",
  "Registrar Paciente": "Register Patient",
  "Nombre Completo": "Full Name",
  "Teléfono": "Phone",
  "Correo Electrónico": "Email Address",
  "Notas Médicas / Antecedentes": "Medical Notes / History",
  "Cancelar": "Cancel",
  "Guardando...": "Saving...",
  "Guardar Paciente": "Save Patient",
  "¡Actualizado!": "Updated!",
  "¡Guardado!": "Saved!",
  "Paciente actualizado correctamente.": "Patient updated successfully.",
  "Paciente registrado correctamente.": "Patient registered successfully.",
  "Error": "Error",
  "Ocurrió un error al guardar el paciente.": "An error occurred while saving the patient.",
  "¿Estás seguro?": "Are you sure?",
  "El paciente será eliminado de forma permanente.": "The patient will be permanently deleted.",
  "Sí, eliminar": "Yes, delete",
  "¡Eliminado!": "Deleted!",
  "El paciente ha sido eliminado.": "The patient has been deleted.",
  "Hubo un problema al eliminar el paciente.": "There was a problem deleting the patient.",
  "Agendar Cita": "Schedule Appointment",
  "Cargando citas...": "Loading appointments...",
  "No tienes citas programadas aún.": "You have no scheduled appointments yet.",
  "Paciente": "Patient",
  "Fecha y Hora": "Date and Time",
  "Motivo": "Reason",
  "Estado": "Status",
  "Programada": "Scheduled",
  "Editar Cita": "Edit Appointment",
  "Agendar Nueva Cita": "Schedule New Appointment",
  "Selecciona un paciente": "Select a patient",
  "No hay pacientes registrados": "No registered patients",
  "Primero debes registrar pacientes.": "Register a patient first.",
  "Fecha": "Date",
  "Hora": "Time",
  "Motivo de Consulta": "Reason for Visit",
  "Ej. Chequeo general, Dolor de cabeza...": "e.g. General checkup, headache...",
  "Guardar Cambios": "Save Changes",
  "Desconocido": "Unknown",
  "Atención": "Attention",
  "Debes seleccionar un paciente.": "Please select a patient.",
  "¡Actualizada!": "Updated!",
  "¡Agendada!": "Scheduled!",
  "La cita se ha actualizado correctamente.": "The appointment was updated successfully.",
  "La cita se ha agendado correctamente.": "The appointment was scheduled successfully.",
  "Ocurrió un error al guardar la cita.": "An error occurred while saving the appointment.",
  "La cita será eliminada de forma permanente.": "The appointment will be permanently deleted.",
  "Sí, cancelar cita": "Yes, cancel appointment",
  "No, mantener": "No, keep it",
  "¡Eliminada!": "Deleted!",
  "La cita ha sido eliminada.": "The appointment has been deleted.",
  "Hubo un problema al eliminar la cita.": "There was a problem deleting the appointment.",
  "¡Magia! Se ha \"enviado\" un correo automático a {email} con los detalles de su cita.": "Magic! An automated email was \"sent\" to {email} with the appointment details.",
  "Bienvenido a MediSaaS": "Welcome to MediSaaS",
  "Gestiona tu consultorio médico de forma segura.": "Manage your medical practice securely.",
  "Error al iniciar sesión con Google. ": "Could not sign in with Google. ",
  "Por favor ingresa un correo y contraseña.": "Please enter an email and password.",
  "El correo ya está en uso. Intenta iniciar sesión.": "This email is already in use. Try signing in.",
  "La contraseña debe tener al menos 6 caracteres.": "The password must be at least 6 characters.",
  "Correo o contraseña incorrectos.": "Incorrect email or password.",
  "Ocurrió un error. ": "An error occurred. ",
  "Correo electrónico": "Email address",
  "Contraseña": "Password",
  "Procesando...": "Processing...",
  "Crear cuenta": "Create account",
  "Iniciar sesión con Email": "Sign in with email",
  "Continuar con Google": "Continue with Google",
  "¿Ya tienes una cuenta?": "Already have an account?",
  "¿No tienes una cuenta?": "Don't have an account?",
  "Inicia sesión": "Sign in",
  "Regístrate": "Sign up",
  "Configura tu Espacio": "Set Up Your Workspace",
  "Para comenzar, necesitamos saber el nombre de tu clínica o consultorio privado.": "To get started, enter the name of your clinic or private practice.",
  "Nombre de la Clínica / Consultorio": "Clinic / Practice Name",
  "Ej. Consultorio Dr. Pérez": "e.g. Dr. Pérez Practice",
  "Por favor ingresa el nombre de tu consultorio o clínica.": "Please enter the name of your clinic or practice.",
  "Hubo un problema al configurar tu consultorio. ": "There was a problem setting up your clinic. ",
  "Creando espacio seguro...": "Creating secure workspace...",
  "Comenzar a trabajar": "Get started",
  "o": "or"
};

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      return localStorage.getItem('medisaas-language') === 'es' ? 'es' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function setLanguage(nextLanguage) {
    if (nextLanguage !== 'en' && nextLanguage !== 'es') return;
    setLanguageState(nextLanguage);
    try {
      localStorage.setItem('medisaas-language', nextLanguage);
    } catch {
      // The selector still works when storage is unavailable.
    }
  }

  function t(key, values = {}) {
    const value = language === 'en' ? (english[key] ?? key) : key;
    return value.replace(/\{(\w+)\}/g, (match, name) => String(values[name] ?? match));
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
