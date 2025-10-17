import React, { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';

const ProspectosTab = ({ theme, mes }) => {
  const [prospectos, setProspectos] = useState(() => {
    const saved = localStorage.getItem(`prospectos_mes_${mes}`);
    return saved ? JSON.parse(saved) : [];
  });

  const [resumen, setResumen] = useState({
    totalContactados: 0,
    respuestasRecibidas: 0,
    interesados: 0,
    clientesCerrados: 0
  });

  useEffect(() => {
    const saved = localStorage.getItem(`prospectos_mes_${mes}`);
    if (saved) {
      setProspectos(JSON.parse(saved));
    } else {
      setProspectos([]);
    }
  }, [mes]);

  useEffect(() => {
    localStorage.setItem(`prospectos_mes_${mes}`, JSON.stringify(prospectos));
  }, [prospectos, mes]);

  const agregarProspecto = () => {
    const nuevoProspecto = {
      id: Date.now(),
      negocio: '',
      contacto: '',
      fecha: new Date().toISOString().split('T')[0],
      respondio: false,
      estado: 'pendiente',
      notas: ''
    };
    setProspectos([...prospectos, nuevoProspecto]);
  };

  const actualizarProspecto = (id, campo, valor) => {
    setProspectos(prospectos.map(p => 
      p.id === id ? { ...p, [campo]: valor } : p
    ));
  };

  const eliminarProspecto = (id) => {
    if (window.confirm('¿Eliminar este prospecto?')) {
      setProspectos(prospectos.filter(p => p.id !== id));
    }
  };

  const styles = {
    card: {
      background: theme.cardBg,
      borderRadius: '15px',
      padding: '25px',
      marginBottom: '20px',
      boxShadow: `0 4px 15px rgba(69, 63, 103, 0.15)`,
      border: `1px solid ${theme.border}`
    },
    input: {
      padding: '10px',
      borderRadius: '6px',
      border: `2px solid ${theme.border}`,
      background: theme.inputBg,
      color: theme.text,
      width: '100%',
      fontSize: '0.95em'
    },
    select: {
      padding: '10px',
      borderRadius: '6px',
      border: `2px solid ${theme.border}`,
      background: theme.inputBg,
      color: theme.text,
      width: '100%',
      fontSize: '0.95em',
      cursor: 'pointer'
    },
    button: {
      background: theme.primary,
      border: 'none',
      borderRadius: '8px',
      padding: '10px 20px',
      color: '#ffffff',
      cursor: 'pointer',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.3s'
    }
  };

  return (
    <div>
      {/* Instrucciones */}
      <div style={{
        ...styles.card,
        background: `linear-gradient(135deg, ${theme.warning}20, ${theme.surface})`,
        border: `2px solid ${theme.warning}`
      }}>
        <h3 style={{ color: theme.text, marginBottom: '15px' }}>📌 Instrucciones</h3>
        <ul style={{ color: theme.textSecondary, marginLeft: '20px', lineHeight: '1.8' }}>
          <li><strong>Pendiente:</strong> Esperando respuesta</li>
          <li><strong>Interesado:</strong> Respondió positivo</li>
          <li><strong>Cotizado:</strong> Envié propuesta formal</li>
          <li><strong>Cerrado:</strong> ¡CLIENTE! 🎉</li>
          <li><strong>No interesa:</strong> Dijo que no</li>
        </ul>
      </div>

      {/* Botón Agregar */}
      <button onClick={agregarProspecto} style={styles.button}>
        <Plus size={20} />
        Agregar Prospecto
      </button>

      {/* Tabla de Prospectos */}
      <div style={{ ...styles.card, marginTop: '20px', overflowX: 'auto' }}>
        <h2 style={{ color: theme.primary, marginBottom: '20px' }}>💼 Prospectos del Mes {mes}</h2>
        
        {prospectos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: theme.textMuted }}>
            <p style={{ fontSize: '1.2em' }}>No hay prospectos registrados</p>
            <p style={{ marginTop: '10px' }}>Haz clic en "Agregar Prospecto" para comenzar</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${theme.border}` }}>
                  <th style={{ padding: '15px', textAlign: 'left', color: theme.text }}>#</th>
                  <th style={{ padding: '15px', textAlign: 'left', color: theme.text }}>Negocio</th>
                  <th style={{ padding: '15px', textAlign: 'left', color: theme.text }}>Contacto</th>
                  <th style={{ padding: '15px', textAlign: 'left', color: theme.text }}>Fecha</th>
                  <th style={{ padding: '15px', textAlign: 'left', color: theme.text }}>Respondió</th>
                  <th style={{ padding: '15px', textAlign: 'left', color: theme.text }}>Estado</th>
                  <th style={{ padding: '15px', textAlign: 'left', color: theme.text }}>Notas</th>
                  <th style={{ padding: '15px', textAlign: 'center', color: theme.text }}>Acción</th>
                </tr>
              </thead>
              <tbody>
                {prospectos.map((prospecto, index) => (
                  <tr key={prospecto.id} style={{ borderBottom: `1px solid ${theme.border}` }}>
                    <td style={{ padding: '12px', color: theme.textMuted }}>{index + 1}</td>
                    <td style={{ padding: '12px' }}>
                      <input
                        type="text"
                        value={prospecto.negocio}
                        onChange={(e) => actualizarProspecto(prospecto.id, 'negocio', e.target.value)}
                        placeholder="Nombre del negocio"
                        style={styles.input}
                      />
                    </td>
                    <td style={{ padding: '12px' }}>
                      <input
                        type="text"
                        value={prospecto.contacto}
                        onChange={(e) => actualizarProspecto(prospecto.id, 'contacto', e.target.value)}
                        placeholder="IG / WhatsApp / Email"
                        style={styles.input}
                      />
                    </td>
                    <td style={{ padding: '12px' }}>
                      <input
                        type="date"
                        value={prospecto.fecha}
                        onChange={(e) => actualizarProspecto(prospecto.id, 'fecha', e.target.value)}
                        style={styles.input}
                      />
                    </td>
                    <td style={{ padding: '12px' }}>
                      <select
                        value={prospecto.respondio ? 'si' : 'no'}
                        onChange={(e) => actualizarProspecto(prospecto.id, 'respondio', e.target.value === 'si')}
                        style={styles.select}
                      >
                        <option value="no">No</option>
                        <option value="si">Sí</option>
                      </select>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <select
                        value={prospecto.estado}
                        onChange={(e) => actualizarProspecto(prospecto.id, 'estado', e.target.value)}
                        style={styles.select}
                      >
                        <option value="pendiente">Pendiente</option>
                        <option value="interesado">Interesado</option>
                        <option value="cotizado">Cotizado</option>
                        <option value="cerrado">Cerrado 🎉</option>
                        <option value="no_interesa">No interesa</option>
                      </select>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <input
                        type="text"
                        value={prospecto.notas}
                        onChange={(e) => actualizarProspecto(prospecto.id, 'notas', e.target.value)}
                        placeholder="Notas..."
                        style={styles.input}
                      />
                    </td>
                    <td style={{ padding: '12px', textAlign: 'center' }}>
                      <button
                        onClick={() => eliminarProspecto(prospecto.id)}
                        style={{
                          background: theme.error,
                          border: 'none',
                          borderRadius: '6px',
                          padding: '8px',
                          cursor: 'pointer',
                          color: '#ffffff'
                        }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Resumen */}
      <div style={styles.card}>
        <h3 style={{ color: theme.text, marginBottom: '20px' }}>📊 Resumen del Mes</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div style={{ padding: '15px', background: theme.surface, borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em' }}>Total Contactados</div>
            <input
              type="number"
              value={resumen.totalContactados}
              onChange={(e) => setResumen({...resumen, totalContactados: parseInt(e.target.value) || 0})}
              style={{ ...styles.input, textAlign: 'center', fontWeight: 'bold', fontSize: '1.3em', marginTop: '10px' }}
            />
          </div>
          <div style={{ padding: '15px', background: theme.surface, borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em' }}>Respuestas Recibidas</div>
            <input
              type="number"
              value={resumen.respuestasRecibidas}
              onChange={(e) => setResumen({...resumen, respuestasRecibidas: parseInt(e.target.value) || 0})}
              style={{ ...styles.input, textAlign: 'center', fontWeight: 'bold', fontSize: '1.3em', marginTop: '10px' }}
            />
          </div>
          <div style={{ padding: '15px', background: theme.surface, borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em' }}>Interesados</div>
            <input
              type="number"
              value={resumen.interesados}
              onChange={(e) => setResumen({...resumen, interesados: parseInt(e.target.value) || 0})}
              style={{ ...styles.input, textAlign: 'center', fontWeight: 'bold', fontSize: '1.3em', marginTop: '10px' }}
            />
          </div>
          <div style={{ padding: '15px', background: theme.success + '20', borderRadius: '10px', textAlign: 'center', border: `2px solid ${theme.success}` }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em' }}>Clientes Cerrados</div>
            <input
              type="number"
              value={resumen.clientesCerrados}
              onChange={(e) => setResumen({...resumen, clientesCerrados: parseInt(e.target.value) || 0})}
              style={{ ...styles.input, textAlign: 'center', fontWeight: 'bold', fontSize: '1.3em', marginTop: '10px', color: theme.success }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProspectosTab;