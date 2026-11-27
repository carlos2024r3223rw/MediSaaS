import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { createPortal } from 'react-dom';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase/config';
import { collection, query, where, getDocs, addDoc, serverTimestamp, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Plus, X, Search, Pencil, Trash2 } from 'lucide-react';
import Swal from 'sweetalert2';

export default function Patients() {
  const { t } = useLanguage();
  const { userData } = useAuth();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', age: '', notes: ''
  });
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    fetchPatients();
  }, [userData?.clinicId]);

  async function fetchPatients() {
    if (!userData?.clinicId) return;
    try {
      setLoading(true);
      const q = query(
        collection(db, 'patients'), 
        where('clinicId', '==', userData.clinicId)
      );
      const querySnapshot = await getDocs(q);
      const patientsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPatients(patientsList);
    } catch (error) {
      console.error('Error fetching patients', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!userData?.clinicId) return;

    try {
      setFormLoading(true);
      if (editingId) {
        const docRef = doc(db, 'patients', editingId);
        await updateDoc(docRef, {
          ...formData,
          age: parseInt(formData.age, 10)
        });
      } else {
        await addDoc(collection(db, 'patients'), {
          clinicId: userData.clinicId,
          ...formData,
          age: parseInt(formData.age, 10),
          createdAt: serverTimestamp()
        });
      }
      
      Swal.fire({
        title: editingId ? t('¡Actualizado!') : t('¡Guardado!'),
        text: editingId ? t('Paciente actualizado correctamente.') : t('Paciente registrado correctamente.'),
        icon: 'success',
        background: 'var(--bg-base)',
        color: 'var(--text-primary)',
        confirmButtonColor: 'var(--accent-primary)',
        timer: 2000,
        showConfirmButton: false
      });

      closeModal();
      fetchPatients();
    } catch (error) {
      console.error('Error saving patient', error);
      Swal.fire({
        title: t('Error'),
        text: t('Ocurrió un error al guardar el paciente.'),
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
      text: t('El paciente será eliminado de forma permanente.'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'var(--danger)',
      cancelButtonColor: '#4b5563',
      confirmButtonText: t('Sí, eliminar'),
      cancelButtonText: t('Cancelar'),
      background: 'var(--bg-base)',
      color: 'var(--text-primary)'
    });

    if (!result.isConfirmed) return;

    try {
      await deleteDoc(doc(db, 'patients', id));
      fetchPatients();
      Swal.fire({
        title: t('¡Eliminado!'),
        text: t('El paciente ha sido eliminado.'),
        icon: 'success',
        background: 'var(--bg-base)',
        color: 'var(--text-primary)',
        confirmButtonColor: 'var(--accent-primary)',
        timer: 2000,
        showConfirmButton: false
      });
    } catch (error) {
      console.error('Error deleting patient', error);
      Swal.fire({
        title: t('Error'),
        text: t('Hubo un problema al eliminar el paciente.'),
        icon: 'error',
        background: 'var(--bg-base)',
        color: 'var(--text-primary)',
        confirmButtonColor: 'var(--accent-primary)'
      });
    }
  }

  function openEditModal(patient) {
    setFormData({
      name: patient.name,
      email: patient.email || '',
      phone: patient.phone,
      age: patient.age,
      notes: patient.notes || ''
    });
    setEditingId(patient.id);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ name: '', email: '', phone: '', age: '', notes: '' });
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>{t('Pacientes')}</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} /> {t('Nuevo Paciente')}
        </button>
      </div>

      <div className="table-container glass-panel">
        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center' }}>{t('Cargando pacientes...')}</div>
        ) : patients.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            {t('No tienes pacientes registrados aún.')}
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>{t('Nombre')}</th>
                <th>{t('Contacto')}</th>
                <th>{t('Edad')}</th>
                <th>{t('Notas Médicas')}</th>
                <th style={{ width: '100px', textAlign: 'right' }}>{t('Acciones')}</th>
              </tr>
            </thead>
            <tbody>
              {patients.map(patient => (
                <tr key={patient.id}>
                  <td style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{patient.name}</td>
                  <td>
                    <div style={{ fontSize: '0.875rem' }}>{patient.phone}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{patient.email}</div>
                  </td>
                  <td>{patient.age}</td>
                  <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {patient.notes || '-'}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <button className="action-btn" onClick={() => openEditModal(patient)} title={t('Editar')}>
                        <Pencil size={18} />
                      </button>
                      <button className="action-btn delete" onClick={() => handleDelete(patient.id)} title={t('Eliminar')}>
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
          <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '2rem', margin: '1rem', background: 'var(--bg-base)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0 }}>{editingId ? t('Editar Paciente') : t('Registrar Paciente')}</h2>
              <button onClick={closeModal} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="input-label">{t('Nombre Completo')}</label>
                <input required className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                  <label className="input-label">{t('Teléfono')}</label>
                  <input required type="tel" className="input-field" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div className="input-group">
                  <label className="input-label">{t('Edad')}</label>
                  <input required type="number" min="0" className="input-field" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">{t('Correo Electrónico')}</label>
                <input type="email" className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">{t('Notas Médicas / Antecedentes')}</label>
                <textarea className="input-field" rows="3" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})}></textarea>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" className="btn btn-outline" onClick={closeModal}>{t('Cancelar')}</button>
                <button type="submit" className="btn btn-primary" disabled={formLoading}>
                  {formLoading ? t('Guardando...') : t('Guardar Paciente')}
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
