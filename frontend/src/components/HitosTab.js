import React, { useState, useEffect } from 'react';
import { CheckCircle, Circle, Trophy } from 'lucide-react';

const HitosTab = ({ theme, mes }) => {
  const [hitos, setHitos] = useState(() => {
    const saved = localStorage.getItem('hitos_progreso');
    return saved ? JSON.parse(saved) : {
      mes1: [],
      mes6: [],
      mes12: [],
      mes24: [],
      mes36: [],
      mes48: [],
      mes60: []
    };
  });

  const [progreso, setProgreso] = useState({
    mesActual: mes,
    deudaTarjetas: 7050,
    prestamoGuayaquilPagado: 0,
    prestamoProdubanco1Pagado: 0,
    prestamoProdubanco2Pagado: 0,
    universidadPagado: 0,
    totalAhorrado: 0,
    fondoEmergenciaSaldo: 2500,
    fondoEmergenciaUsado: 0
  });

  useEffect(() => {
    localStorage.setItem('hitos_progreso', JSON.stringify(hitos));
  }, [hitos]);

  const toggleHito = (periodo, index) => {
    const nuevosHitos = { ...hitos };
    if (!nuevosHitos[periodo][index]) {
      nuevosHitos[periodo][index] = true;
    } else {
      delete nuevosHitos[periodo][index];
    }
    setHitos(nuevosHitos);
  };

  const hitosPorPeriodo = {
    mes1: [
      'Préstamo recibido y tarjetas pagadas',
      'Fondo emergencia creado ($2,500)',
      'Carro pintado',
      'Perfiles freelance creados',
      '50 aplicaciones enviadas',
      '50 negocios contactados',
      'Uber: $320+',
      'Balance: -$179 (buffer usado)'
    ],
    mes6: [
      'Ingresos: $1,800+/mes consistente',
      '2-3 clientes recurrentes',
      'Uber: $400/mes',
      'Ahorro acumulado: $500+'
    ],
    mes12: [
      'Ingresos: $1,900+/mes',
      'Base de clientes establecida',
      'Fondo emergencia intacto',
      'Ahorro: $1,500+',
      'Cero días mora en todo el año'
    ],
    mes24: [
      'PRÉSTAMO GUAYAQUIL TERMINADO',
      'Gastos mensuales reducen a $1,596',
      'INICIAR UNIVERSIDAD ($160/mes)',
      'Ingresos: $2,000+/mes',
      'Balance con universidad: +$194/mes',
      'Ahorro acumulado: $5,000+'
    ],
    mes36: [
      'PRÉSTAMO PRODUBANCO ORIGINAL TERMINADO',
      'Solo queda préstamo nuevo ($314/mes)',
      'Universidad: 50% completada',
      'Ingresos: $2,200+/mes',
      'Balance: +$971/mes',
      'Ahorro: $15,000+'
    ],
    mes48: [
      'GRADUADO DE UNIVERSIDAD 🎓',
      'Solo 12 meses de préstamo restantes',
      'Ingresos: $2,400+/mes',
      'Balance: +$1,331/mes'
    ],
    mes60: [
      'COMPLETAMENTE LIBRE DE DEUDAS',
      'Profesional graduado',
      'Capacidad ahorro: $1,800+/mes',
      'Patrimonio: $25,000+',
      'Nueva vida comienza aquí'
    ]
  };

  const estilosPeriodo = {
    mes1: { bg: theme.primary + '15', border: theme.primary, icon: '📅' },
    mes6: { bg: theme.secondary + '15', border: theme.secondary, icon: '📈' },
    mes12: { bg: theme.accent + '15', border: theme.accent, icon: '🎯' },
    mes24: { bg: theme.warning + '20', border: theme.warning, icon: '⭐' },
    mes36: { bg: theme.success + '20', border: theme.success, icon: '⭐' },
    mes48: { bg: theme.info + '20', border: theme.info, icon: '🎓' },
    mes60: { bg: theme.success + '30', border: theme.success, icon: '🎉' }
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
      fontSize: '1em'
    }
  };

  return (
    <div>
      {/* Progreso Acumulado */}
      <div style={{ ...styles.card, border: `2px solid ${theme.primary}` }}>
        <h2 style={{ color: theme.primary, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Trophy size={28} />
          📊 PROGRESO ACUMULADO
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
          <div>
            <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Mes actual:</label>
            <input
              type="number"
              value={progreso.mesActual}
              onChange={(e) => setProgreso({...progreso, mesActual: parseInt(e.target.value) || 1})}
              min="1"
              max="60"
              style={{ ...styles.input, fontWeight: 'bold', fontSize: '1.2em' }}
            />
            <div style={{ color: theme.textSecondary, fontSize: '0.8em', marginTop: '5px' }}>de 60 meses</div>
          </div>

          <div>
            <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Deuda pagada (tarjetas):</label>
            <div style={{ fontSize: '1.5em', fontWeight: 'bold', color: theme.success, padding: '10px', background: theme.success + '20', borderRadius: '8px', textAlign: 'center' }}>
              ${progreso.deudaTarjetas.toFixed(2)} ✓
            </div>
          </div>

          <div>
            <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Préstamo Guayaquil pagado:</label>
            <input
              type="number"
              value={progreso.prestamoGuayaquilPagado}
              onChange={(e) => setProgreso({...progreso, prestamoGuayaquilPagado: parseFloat(e.target.value) || 0})}
              placeholder="$0 - $3,018"
              style={styles.input}
              step="0.01"
            />
          </div>

          <div>
            <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Préstamo Produbanco viejo:</label>
            <input
              type="number"
              value={progreso.prestamoProdubanco1Pagado}
              onChange={(e) => setProgreso({...progreso, prestamoProdubanco1Pagado: parseFloat(e.target.value) || 0})}
              placeholder="$0 - $20,772"
              style={styles.input}
              step="0.01"
            />
          </div>

          <div>
            <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Préstamo Produbanco nuevo:</label>
            <input
              type="number"
              value={progreso.prestamoProdubanco2Pagado}
              onChange={(e) => setProgreso({...progreso, prestamoProdubanco2Pagado: parseFloat(e.target.value) || 0})}
              placeholder="$0 - $18,842"
              style={styles.input}
              step="0.01"
            />
          </div>

          <div>
            <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Universidad pagado:</label>
            <input
              type="number"
              value={progreso.universidadPagado}
              onChange={(e) => setProgreso({...progreso, universidadPagado: parseFloat(e.target.value) || 0})}
              placeholder="$0 - $3,840"
              style={styles.input}
              step="0.01"
            />
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ color: theme.textMuted, fontSize: '0.9em', display: 'block', marginBottom: '5px' }}>Total ahorrado:</label>
            <input
              type="number"
              value={progreso.totalAhorrado}
              onChange={(e) => setProgreso({...progreso, totalAhorrado: parseFloat(e.target.value) || 0})}
              style={{ ...styles.input, fontSize: '1.3em', fontWeight: 'bold', color: theme.primary }}
              step="0.01"
            />
          </div>
        </div>

        <div style={{ marginTop: '30px', padding: '20px', background: theme.surface, borderRadius: '10px', border: `2px solid ${theme.border}` }}>
          <h4 style={{ color: theme.text, marginBottom: '15px' }}>💰 Fondo de Emergencia</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
            <div>
              <label style={{ color: theme.textMuted, fontSize: '0.85em', display: 'block', marginBottom: '5px' }}>Saldo Actual:</label>
              <input
                type="number"
                value={progreso.fondoEmergenciaSaldo}
                onChange={(e) => setProgreso({...progreso, fondoEmergenciaSaldo: parseFloat(e.target.value) || 0})}
                style={{ ...styles.input, fontWeight: 'bold' }}
                step="0.01"
              />
            </div>
            <div>
              <label style={{ color: theme.textMuted, fontSize: '0.85em', display: 'block', marginBottom: '5px' }}>Veces Usado:</label>
              <input
                type="number"
                value={progreso.fondoEmergenciaUsado}
                onChange={(e) => setProgreso({...progreso, fondoEmergenciaUsado: parseInt(e.target.value) || 0})}
                style={styles.input}
              />
            </div>
            <div>
              <label style={{ color: theme.textMuted, fontSize: '0.85em', display: 'block', marginBottom: '5px' }}>Estado:</label>
              <select style={{ ...styles.input, cursor: 'pointer' }}>
                <option>INTACTO ✓</option>
                <option>USADO</option>
                <option>REPUESTO</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Hitos por Período */}
      {Object.entries(hitosPorPeriodo).map(([periodo, listaHitos]) => {
        const estilos = estilosPeriodo[periodo];
        const mesNumero = periodo.replace('mes', '');
        const titulo = mesNumero === '1' ? 'MES 1' :
                      mesNumero === '6' ? 'MES 6' :
                      mesNumero === '12' ? 'MES 12 (1 AÑO)' :
                      mesNumero === '24' ? 'MES 24 (2 AÑOS) - HITO IMPORTANTE' :
                      mesNumero === '36' ? 'MES 36 (3 AÑOS) - HITO IMPORTANTE' :
                      mesNumero === '48' ? 'MES 48 (4 AÑOS) - GRADUACIÓN' :
                      'MES 60 (5 AÑOS) - ¡LIBERTAD FINANCIERA!';

        return (
          <div key={periodo} style={{
            ...styles.card,
            background: estilos.bg,
            border: `2px solid ${estilos.border}`
          }}>
            <h3 style={{ color: theme.text, marginBottom: '20px', fontSize: '1.3em' }}>
              {estilos.icon} {titulo}
            </h3>
            
            <div style={{ display: 'grid', gap: '12px' }}>
              {listaHitos.map((hito, index) => (
                <label
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '15px',
                    background: theme.cardBg,
                    borderRadius: '10px',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    border: `2px solid ${hitos[periodo][index] ? theme.success : theme.border}`
                  }}
                  onClick={() => toggleHito(periodo, index)}
                >
                  {hitos[periodo][index] ? (
                    <CheckCircle size={24} color={theme.success} />
                  ) : (
                    <Circle size={24} color={theme.textMuted} />
                  )}
                  <span style={{
                    color: hitos[periodo][index] ? theme.text : theme.textSecondary,
                    fontWeight: hitos[periodo][index] ? 'bold' : 'normal',
                    textDecoration: hitos[periodo][index] ? 'line-through' : 'none',
                    flex: 1
                  }}>
                    {hito}
                  </span>
                </label>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HitosTab;