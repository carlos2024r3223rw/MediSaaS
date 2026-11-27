import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { createPortal } from 'react-dom';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase/config';
import { collection, query, where, getDocs, addDoc, serverTimestamp, doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Plus, X, Calendar as CalendarIcon, Clock, Mail, Pencil, Trash2, ChevronDown } from 'lucide-react';
import Swal from 'sweetalert2';

export default function Appointments() {
  const { t } = useLanguage();
  const { userData } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Notification Simulation State
  const [emailNotification, setEmailNotification] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    patientId: '', date: '', time: '', reason: ''
  });
  const [formLoading, setFormLoading] = useState(false);
  
  // Custom dropdown state
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, [userData?.clinicId]);

  async function fetchData() {
    if (!userData?.clinicId) return;
    try {
      setLoading(true);
      // Fetch Patients for dropdown
      const qPatients = query(collection(db, 'patients'), where('clinicId', '==', userData.clinicId));
      const patientsSnap = await getDocs(qPatients);
      const patientsList = patientsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      setPatients(patientsList);

      // Fetch Appointments
      const qAppointments = query(collection(db, 'appointments'), where('clinicId', '==', userData.clinicId));
      const appsSnap = await getDocs(qAppointments);
      
      const appsList = await Promise.all(appsSnap.docs.map(async (docSnap) => {
        const data = docSnap.data();
        const patientData = patientsList.find(p => p.id === data.patientId);
        return {
          id: docSnap.id,
          ...data,
          patientName: patientData ? patientData.name : null,
          patientEmail: patientData ? patientData.email : ''
        };
      }));
      
      // Sort in JS to avoid needing complex composite indexes right away
      appsList.sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`));
      
      setAppointments(appsList);
    } catch (error) {
      console.error('Error fetching data', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!userData?.clinicId) return;
    
    if (!formData.patientId) {
      return Swal.fire({
        title: t('Atención'),
        text: t('Debes seleccionar un paciente.'),
        icon: 'warning',
        background: 'var(--bg-base)',
        color: 'var(--text-primary)',
        confirmButtonColor: 'var(--accent-primary)'
      });
    }

    try {
      setFormLoading(true);
      
      const selectedPatient = patients.find(p => p.id === formData.patientId);

      if (editingId) {
        const docRef = doc(db, 'appointments', editingId);
        await updateDoc(docRef, {
          patientId: formData.patientId,
          date: formData.date,
          time: formData.time,
          reason: formData.reason
        });
      } else {
        await addDoc(collection(db, 'appointments'), {
          clinicId: userData.clinicId,
          patientId: formData.patientId,
          date: formData.date,
          time: formData.time,
          reason: formData.reason,
          status: 'scheduled',
          createdAt: serverTimestamp()
        });
        
        // Simular Cloud Function Wow Effect sólo al crear nueva cita
        if (selectedPatient && selectedPatient.email) {
          setEmailNotification(selectedPatient.email);
          setTimeout(() => setEmailNotification(null), 5000);
        }
      }
      
      Swal.fire({
        title: editingId ? t('¡Actualizada!') : t('¡Agendada!'),
        text: editingId ? t('La cita se ha actualizado correctamente.') : t('La cita se ha agendado correctamente.'),
        icon: 'success',
        background: 'var(--bg-base)',
        color: 'var(--text-primary)',
        confirmButtonColor: 'var(--accent-primary)',
        timer: 2000,
        showConfirmButton: false
      });
      
      closeModal();
      fetchData();
    } catch (error) {
      console.error('Error saving appointment', error);
      Swal.fire({
        title: t('Error'),
        text: t('Ocurrió un error al guardar la cita.'),
        icon: 'error',
        background: 'var(--bg-base)',
        color: 'var(--text-primary)',
        confirmButtonColor: 'var(--accent-primary)'
      });
    } finally {
      setFormLoading(false);
    }
  }

  async function handleDelete(id) {
    const result = await Swal.fire({
      title: t('¿Estás seguro?'),
      text: t('La cita será eliminada de forma permanente.'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'var(--danger)',
      cancelButtonColor: '#4b5563',
      confirmButtonText: t('Sí, cancelar cita'),
      cancelButtonText: t('No, mantener'),
      background: 'var(--bg-base)',
      color: 'var(--text-primary)'
    });

    if (!result.isConfirmed) return;
    
    try {
      await deleteDoc(doc(db, 'appointments', id));
      fetchData();
      Swal.fire({
        title: t('¡Eliminada!'),
        text: t('La cita ha sido eliminada.'),
        icon: 'success',
        background: 'var(--bg-base)',
        color: 'var(--text-primary)',
        confirmButtonColor: 'var(--accent-primary)',
        timer: 2000,
        showConfirmButton: false
      });
    } catch (error) {
      console.error('Error deleting appointment', error);
      Swal.fire({
        title: t('Error'),
        text: t('Hubo un problema al eliminar la cita.'),
        icon: 'error',
        background: 'var(--bg-base)',
        color: 'var(--text-primary)',
        confirmButtonColor: 'var(--accent-primary)'
      });
    }
  }

  function openEditModal(app) {
    setFormData({
      patientId: app.patientId,
      date: app.date,
      time: app.time,
      reason: app.reason || ''
    });
    setEditingId(app.id);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ patientId: '', date: '', time: '', reason: '' });
    setIsDropdownOpen(false);
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>{t('Citas Médicas')}</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} /> {t('Agendar Cita')}
        </button>
      </div>

      {emailNotification && (
        <div className="animate-fade-in" style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--success)', color: 'var(--success)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Mail size={20} />
          <span>{t('¡Magia! Se ha "enviado" un correo automático a {email} con los detalles de su cita.', { email: emailNotification })}</span>
        </div>
      )}

      <div className="table-container glass-panel">
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center' }}>{t('Cargando citas...')}</div>
        ) : appointments.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            {t('No tienes citas programadas aún.')}
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>{t('Paciente')}</th>
                <th>{t('Fecha y Hora')}</th>
                <th>{t('Motivo')}</th>
                <th>{t('Estado')}</th>
                <th style={{ width: '100px', textAlign: 'right' }}>{t('Acciones')}</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(app => (
                <tr key={app.id}>
                  <td style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{app.patientName || t('Desconocido')}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                      <CalendarIcon size={14} color="var(--text-secondary)" /> {app.date}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                      <Clock size={14} color="var(--text-secondary)" /> {app.time}
                    </div>
                  </td>
                  <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {app.reason}
                  </td>
                  <td>
                    <span style={{ display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)', fontWeight: '600' }}>{t('Programada')}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <button className="action-btn" onClick={() => openEditModal(app)} title={t('Editar')}>
                        <Pencil size={18} />
                      </button>
                      <button className="action-btn delete" onClick={() => handleDelete(app.id)} title={t('Eliminar')}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isModalOpen && createPortal(
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, backdropFilter: 'blur(8px)' }}>
          <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '2rem', margin: '1rem', background: 'var(--bg-base)', overflow: 'visible' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0 }}>{editingId ? t('Editar Cita') : t('Agendar Nueva Cita')}</h2>
              <button type="button" onClick={closeModal} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="input-group" style={{ position: 'relative' }}>
                <label className="input-label">{t('Paciente')}</label>
                <div 
                  className="input-field" 
                  style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  {formData.patientId ? (
                    <span style={{ color: 'var(--text-primary)' }}>{patients.find(p => p.id === formData.patientId)?.name}</span>
                  ) : (
                    <span style={{ color: 'var(--text-secondary)' }}>{t('Selecciona un paciente')}</span>
                  )}
                  <ChevronDown size={18} style={{ color: 'var(--text-secondary)', transform: isDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </div>
                
                {isDropdownOpen && (
                  <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--bg-surface)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid var(--glass-border)', borderRadius: '12px', marginTop: '0.5rem', maxHeight: '200px', overflowY: 'auto', zIndex: 100, boxShadow: 'var(--glass-shadow)' }}>
                    {patients.length === 0 ? (
                      <div style={{ padding: '1rem', color: 'var(--text-secondary)', textAlign: 'center', fontSize: '0.875rem' }}>{t('No hay pacientes registrados')}</div>
                    ) : (
                      patients.map(p => (
                        <div 
                          key={p.id} 
                          style={{ padding: '0.75rem 1rem', cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.2s' }}
                          onClick={() => {
                            setFormData({...formData, patientId: p.id});
                            setIsDropdownOpen(false);
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <div style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{p.name}</div>
                          {p.email && <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{p.email}</div>}
                        </div>
                      ))
                    )}
                  </div>
                )}
                {patients.length === 0 && <span style={{ fontSize: '0.75rem', color: 'var(--danger)' }}>{t('Primero debes registrar pacientes.')}</span>}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                  <label className="input-label">{t('Fecha')}</label>
                  <input required type="date" className="input-field" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                </div>
                <div className="input-group">
                  <label className="input-label">{t('Hora')}</label>
                  <input required type="time" className="input-field" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} />
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">{t('Motivo de Consulta')}</label>
                <textarea required className="input-field" rows="3" value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} placeholder={t('Ej. Chequeo general, Dolor de cabeza...')}></textarea>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" className="btn btn-outline" onClick={closeModal}>{t('Cancelar')}</button>
                <button type="submit" className="btn btn-primary" disabled={formLoading || patients.length === 0}>
                  {formLoading ? t('Guardando...') : (editingId ? t('Guardar Cambios') : t('Agendar Cita'))}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
