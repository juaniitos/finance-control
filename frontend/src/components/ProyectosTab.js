import React, { useState, useEffect } from 'react';
import { Plus, Trash2, DollarSign } from 'lucide-react';

const ProyectosTab = ({ theme, mes }) => {
  const [proyectos, setProyectos] = useState(() => {
    const saved = localStorage.getItem(`proyectos_mes_${mes}`);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const saved = localStorage.getItem(`proyectos_mes_${mes}`);
    if (saved) {
      setProyectos(JSON.parse(saved));
    } else {
      setProyectos([]);
    }
  }, [mes]);

  useEffect(() => {
    localStorage.setItem(`proyectos_mes_${mes}`, JSON.stringify(proyectos));
  }, [proyectos, mes]);

  const agregarProyecto = () => {
    const nuevoProyecto = {
      id: Date.now(),
      cliente: '',
      tipo: '',
      fechaInicio: new Date().toISOString().split('T')[0],
      fechaEntregaPactada: '',
      fechaEntregaReal: '',
      precioAcordado: 0,
      anticipoPagado: false,
      saldoPagado: false,
      estado: 'cotizado',
      horasInvertidas: 0,
      notas: ''
    };
    setProyectos([...proyectos, nuevoProyecto]);
  };

  const actualizarProyecto = (id, campo, valor) => {
    setProyectos(proyectos.map(p => 
      p.id === id ? { ...p, [campo]: valor } : p
    ));
  };

  const eliminarProyecto = (id) => {
    if (window.confirm('¿Eliminar este proyecto?')) {
      setProyectos(proyectos.filter(p => p.id !== id));
    }
  };

  const calcularResumen = () => {
    const iniciados = proyectos.filter(p => ['desarrollo', 'revision', 'ajustes', 'entregado', 'cobrado'].includes(p.estado)).length;
    const completados = proyectos.filter(p => p.estado === 'entregado' || p.estado === 'cobrado').length;
    const cobrados = proyectos.filter(p => p.estado === 'cobrado').length;
    const totalFacturado = proyectos.filter(p => p.estado === 'cobrado').reduce((sum, p) => sum + (parseFloat(p.precioAcordado) || 0), 0);
    const totalHoras = proyectos.reduce((sum, p) => sum + (parseFloat(p.horasInvertidas) || 0), 0);
    const tarifaPromedio = totalHoras > 0 ? totalFacturado / totalHoras : 0;

    return { iniciados, completados, cobrados, totalFacturado, totalHoras, tarifaPromedio };
  };

  const resumen = calcularResumen();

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
    }
  };

  return (
    <div>
      <button
        onClick={agregarProyecto}
        style={{
          background: theme.primary,
          border: 'none',
          borderRadius: '8px',
          padding: '12px 24px',
          color: '#ffffff',
          cursor: 'pointer',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '20px'
        }}
      >
        <Plus size={20} />
        Agregar Proyecto
      </button>

      {/* Proyectos */}
      {proyectos.length === 0 ? (
        <div style={{ ...styles.card, textAlign: 'center', padding: '60px 40px' }}>
          <DollarSign size={64} color={theme.textMuted} style={{ margin: '0 auto 20px' }} />
          <h3 style={{ color: theme.text, marginBottom: '10px' }}>No hay proyectos registrados</h3>
          <p style={{ color: theme.textMuted }}>Agrega tu primer proyecto freelance</p>
        </div>
      ) : (
        proyectos.map((proyecto, index) => (
          <div key={proyecto.id} style={styles.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ color: theme.primary }}>📁 Proyecto #{index + 1}</h3>
              <button
                onClick={() => eliminarProyecto(proyecto.id)}
                style={{
                  background: theme.error,
                  border: 'none',
                  borderRadius: '6px',
                  padding: '8px 16px',
                  cursor: 'pointer',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Trash2 size={16} />
                Eliminar
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
              <div>
                <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Cliente</label>
                <input
                  type="text"
                  value={proyecto.cliente}
                  onChange={(e) => actualizarProyecto(proyecto.id, 'cliente', e.target.value)}
                  placeholder="Nombre del cliente"
                  style={styles.input}
                />
              </div>

              <div>
                <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Tipo de Proyecto</label>
                <input
                  type="text"
                  value={proyecto.tipo}
                  onChange={(e) => actualizarProyecto(proyecto.id, 'tipo', e.target.value)}
                  placeholder="Landing page, App móvil, etc."
                  style={styles.input}
                />
              </div>

              <div>
                <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Fecha Inicio</label>
                <input
                  type="date"
                  value={proyecto.fechaInicio}
                  onChange={(e) => actualizarProyecto(proyecto.id, 'fechaInicio', e.target.value)}
                  style={styles.input}
                />
              </div>

              <div>
                <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Fecha Entrega Pactada</label>
                <input
                  type="date"
                  value={proyecto.fechaEntregaPactada}
                  onChange={(e) => actualizarProyecto(proyecto.id, 'fechaEntregaPactada', e.target.value)}
                  style={styles.input}
                />
              </div>

              <div>
                <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Fecha Entrega Real</label>
                <input
                  type="date"
                  value={proyecto.fechaEntregaReal}
                  onChange={(e) => actualizarProyecto(proyecto.id, 'fechaEntregaReal', e.target.value)}
                  style={styles.input}
                />
              </div>

              <div>
                <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Precio Acordado ($)</label>
                <input
                  type="number"
                  value={proyecto.precioAcordado}
                  onChange={(e) => actualizarProyecto(proyecto.id, 'precioAcordado', parseFloat(e.target.value) || 0)}
                  style={styles.input}
                  step="0.01"
                />
              </div>

              <div>
                <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Anticipo (50%)</label>
                <select
                  value={proyecto.anticipoPagado ? 'si' : 'no'}
                  onChange={(e) => actualizarProyecto(proyecto.id, 'anticipoPagado', e.target.value === 'si')}
                  style={styles.select}
                >
                  <option value="no">Pendiente</option>
                  <option value="si">Pagado ✓</option>
                </select>
              </div>

              <div>
                <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Saldo (50%)</label>
                <select
                  value={proyecto.saldoPagado ? 'si' : 'no'}
                  onChange={(e) => actualizarProyecto(proyecto.id, 'saldoPagado', e.target.value === 'si')}
                  style={styles.select}
                >
                  <option value="no">Pendiente</option>
                  <option value="si">Pagado ✓</option>
                </select>
              </div>

              <div>
                <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Estado</label>
                <select
                  value={proyecto.estado}
                  onChange={(e) => actualizarProyecto(proyecto.id, 'estado', e.target.value)}
                  style={styles.select}
                >
                  <option value="prospeccion">En prospección</option>
                  <option value="cotizado">Cotizado</option>
                  <option value="aceptado">Aceptado - Por iniciar</option>
                  <option value="desarrollo">En desarrollo</option>
                  <option value="revision">En revisión cliente</option>
                  <option value="ajustes">Ajustes pendientes</option>
                  <option value="entregado">ENTREGADO ✓</option>
                  <option value="cobrado">COBRADO ✓</option>
                </select>
              </div>

              <div>
                <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Horas Invertidas</label>
                <input
                  type="number"
                  value={proyecto.horasInvertidas}
                  onChange={(e) => actualizarProyecto(proyecto.id, 'horasInvertidas', parseFloat(e.target.value) || 0)}
                  style={styles.input}
                  step="0.5"
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Notas</label>
                <textarea
                  value={proyecto.notas}
                  onChange={(e) => actualizarProyecto(proyecto.id, 'notas', e.target.value)}
                  placeholder="Notas del proyecto..."
                  style={{ ...styles.input, minHeight: '80px', resize: 'vertical' }}
                />
              </div>
            </div>
          </div>
        ))
      )}

      {/* Resumen */}
      <div style={{ ...styles.card, background: `linear-gradient(135deg, ${theme.success}15, ${theme.surface})`, border: `2px solid ${theme.success}` }}>
        <h3 style={{ color: theme.text, marginBottom: '20px' }}>📊 Resumen del Mes {mes}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px' }}>
          <div style={{ textAlign: 'center', padding: '15px', background: theme.cardBg, borderRadius: '10px' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em' }}>Proyectos Iniciados</div>
            <div style={{ color: theme.primary, fontSize: '2em', fontWeight: 'bold', marginTop: '5px' }}>{resumen.iniciados}</div>
          </div>
          <div style={{ textAlign: 'center', padding: '15px', background: theme.cardBg, borderRadius: '10px' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em' }}>Completados</div>
            <div style={{ color: theme.secondary, fontSize: '2em', fontWeight: 'bold', marginTop: '5px' }}>{resumen.completados}</div>
          </div>
          <div style={{ textAlign: 'center', padding: '15px', background: theme.cardBg, borderRadius: '10px' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em' }}>Cobrados</div>
            <div style={{ color: theme.success, fontSize: '2em', fontWeight: 'bold', marginTop: '5px' }}>{resumen.cobrados}</div>
          </div>
          <div style={{ textAlign: 'center', padding: '15px', background: theme.cardBg, borderRadius: '10px' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em' }}>Total Facturado</div>
            <div style={{ color: theme.success, fontSize: '2em', fontWeight: 'bold', marginTop: '5px' }}>${resumen.totalFacturado.toFixed(2)}</div>
          </div>
          <div style={{ textAlign: 'center', padding: '15px', background: theme.cardBg, borderRadius: '10px' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em' }}>Total Horas</div>
            <div style={{ color: theme.primary, fontSize: '2em', fontWeight: 'bold', marginTop: '5px' }}>{resumen.totalHoras.toFixed(1)}</div>
          </div>
          <div style={{ textAlign: 'center', padding: '15px', background: theme.cardBg, borderRadius: '10px' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em' }}>Tarifa Promedio/Hora</div>
            <div style={{ color: theme.accent, fontSize: '2em', fontWeight: 'bold', marginTop: '5px' }}>${resumen.tarifaPromedio.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProyectosTab;