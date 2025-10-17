import React, { useState, useEffect } from 'react';
import { Car } from 'lucide-react';

const UberTab = ({ theme, mes }) => {
  const [semanas, setSemanas] = useState(() => {
    const saved = localStorage.getItem(`uber_mes_${mes}`);
    return saved ? JSON.parse(saved) : {
      semana1: Array(7).fill({ ganancia: 0, horas: 0 }),
      semana2: Array(7).fill({ ganancia: 0, horas: 0 }),
      semana3: Array(7).fill({ ganancia: 0, horas: 0 }),
      semana4: Array(7).fill({ ganancia: 0, horas: 0 })
    };
  });

  const [resumen, setResumen] = useState({
    totalMes: 0,
    totalHoras: 0,
    meta: 400,
    gastosGasolina: 90
  });

  const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

  useEffect(() => {
    const saved = localStorage.getItem(`uber_mes_${mes}`);
    if (saved) {
      setSemanas(JSON.parse(saved));
    }
  }, [mes]);

  useEffect(() => {
    localStorage.setItem(`uber_mes_${mes}`, JSON.stringify(semanas));
  }, [semanas, mes]);

  const actualizarDia = (semana, diaIndex, campo, valor) => {
    const nuevasSemanas = { ...semanas };
    nuevasSemanas[semana] = [...nuevasSemanas[semana]];
    nuevasSemanas[semana][diaIndex] = {
      ...nuevasSemanas[semana][diaIndex],
      [campo]: parseFloat(valor) || 0
    };
    setSemanas(nuevasSemanas);
  };

  const calcularTotalSemana = (semana) => {
    return semanas[semana].reduce((sum, dia) => sum + (dia.ganancia || 0), 0);
  };

  const calcularHorasSemana = (semana) => {
    return semanas[semana].reduce((sum, dia) => sum + (dia.horas || 0), 0);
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
      padding: '8px',
      borderRadius: '6px',
      border: `2px solid ${theme.border}`,
      background: theme.inputBg,
      color: theme.text,
      width: '100%',
      fontSize: '0.9em',
      textAlign: 'center'
    }
  };

  return (
    <div>
      {['semana1', 'semana2', 'semana3', 'semana4'].map((semana, semanaIndex) => (
        <div key={semana} style={styles.card}>
          <h3 style={{ color: theme.primary, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Car size={24} />
            Semana {semanaIndex + 1} (Días {semanaIndex * 7 + 1}-{semanaIndex * 7 + 7})
          </h3>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${theme.border}` }}>
                  <th style={{ padding: '12px', textAlign: 'left', color: theme.text }}>Día</th>
                  <th style={{ padding: '12px', textAlign: 'center', color: theme.text }}>Ganancia ($)</th>
                  <th style={{ padding: '12px', textAlign: 'center', color: theme.text }}>Horas</th>
                </tr>
              </thead>
              <tbody>
                {dias.map((dia, diaIndex) => (
                  <tr key={diaIndex} style={{ borderBottom: `1px solid ${theme.border}` }}>
                    <td style={{ padding: '12px', color: theme.textSecondary, fontWeight: '500' }}>{dia}</td>
                    <td style={{ padding: '12px' }}>
                      <input
                        type="number"
                        value={semanas[semana][diaIndex]?.ganancia || 0}
                        onChange={(e) => actualizarDia(semana, diaIndex, 'ganancia', e.target.value)}
                        style={styles.input}
                        step="0.01"
                      />
                    </td>
                    <td style={{ padding: '12px' }}>
                      <input
                        type="number"
                        value={semanas[semana][diaIndex]?.horas || 0}
                        onChange={(e) => actualizarDia(semana, diaIndex, 'horas', e.target.value)}
                        style={styles.input}
                        step="0.5"
                      />
                    </td>
                  </tr>
                ))}
                <tr style={{ background: theme.surface, fontWeight: 'bold' }}>
                  <td style={{ padding: '15px', color: theme.text }}>TOTAL SEMANA {semanaIndex + 1}:</td>
                  <td style={{ padding: '15px', textAlign: 'center', color: theme.primary, fontSize: '1.2em' }}>
                    ${calcularTotalSemana(semana).toFixed(2)}
                  </td>
                  <td style={{ padding: '15px', textAlign: 'center', color: theme.primary, fontSize: '1.2em' }}>
                    {calcularHorasSemana(semana).toFixed(1)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {/* Resumen del Mes */}
      <div style={{ ...styles.card, background: `linear-gradient(135deg, ${theme.primary}15, ${theme.surface})`, border: `2px solid ${theme.primary}` }}>
        <h3 style={{ color: theme.text, marginBottom: '20px' }}>📊 Resumen del Mes {mes}</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div style={{ padding: '20px', background: theme.cardBg, borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em', marginBottom: '8px' }}>Total del Mes</div>
            <input
              type="number"
              value={resumen.totalMes}
              onChange={(e) => setResumen({...resumen, totalMes: parseFloat(e.target.value) || 0})}
              style={{ ...styles.input, fontSize: '1.5em', fontWeight: 'bold', color: theme.primary }}
              step="0.01"
            />
          </div>

          <div style={{ padding: '20px', background: theme.cardBg, borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em', marginBottom: '8px' }}>Total Horas</div>
            <input
              type="number"
              value={resumen.totalHoras}
              onChange={(e) => setResumen({...resumen, totalHoras: parseFloat(e.target.value) || 0})}
              style={{ ...styles.input, fontSize: '1.5em', fontWeight: 'bold', color: theme.secondary }}
              step="0.5"
            />
          </div>

          <div style={{ padding: '20px', background: theme.cardBg, borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em', marginBottom: '8px' }}>Meta del Mes</div>
            <input
              type="number"
              value={resumen.meta}
              onChange={(e) => setResumen({...resumen, meta: parseFloat(e.target.value) || 0})}
              style={{ ...styles.input, fontSize: '1.5em', fontWeight: 'bold', color: theme.accent }}
              step="10"
            />
          </div>

          <div style={{ padding: '20px', background: theme.cardBg, borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em', marginBottom: '8px' }}>Diferencia</div>
            <div style={{
              fontSize: '1.5em',
              fontWeight: 'bold',
              color: (resumen.totalMes - resumen.meta) >= 0 ? theme.success : theme.error
            }}>
              {(resumen.totalMes - resumen.meta) >= 0 ? '+' : ''}${(resumen.totalMes - resumen.meta).toFixed(2)}
            </div>
          </div>

          <div style={{ padding: '20px', background: theme.cardBg, borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em', marginBottom: '8px' }}>Promedio/Hora</div>
            <div style={{ fontSize: '1.5em', fontWeight: 'bold', color: theme.primary }}>
              ${resumen.totalHoras > 0 ? (resumen.totalMes / resumen.totalHoras).toFixed(2) : '0.00'}
            </div>
          </div>

          <div style={{ padding: '20px', background: theme.cardBg, borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em', marginBottom: '8px' }}>Gastos Gasolina</div>
            <input
              type="number"
              value={resumen.gastosGasolina}
              onChange={(e) => setResumen({...resumen, gastosGasolina: parseFloat(e.target.value) || 0})}
              style={{ ...styles.input, fontSize: '1.5em', fontWeight: 'bold', color: theme.error }}
              step="5"
            />
          </div>

          <div style={{ padding: '20px', background: theme.success + '20', borderRadius: '10px', textAlign: 'center', border: `2px solid ${theme.success}` }}>
            <div style={{ color: theme.textMuted, fontSize: '0.9em', marginBottom: '8px' }}>Ganancia Neta</div>
            <div style={{ fontSize: '1.5em', fontWeight: 'bold', color: theme.success }}>
              ${(resumen.totalMes - resumen.gastosGasolina).toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UberTab;