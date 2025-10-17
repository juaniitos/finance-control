import React, { useState, useEffect } from 'react';
import { Moon, Sun, Save, Download, TrendingUp, TrendingDown } from 'lucide-react';
import { colors } from './theme';
import ProspectosTab from './components/ProspectosTab';
import ProyectosTab from './components/ProyectosTab';
import UberTab from './components/UberTab';
import HitosTab from './components/HitosTab';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  
  const [mes, setMes] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  
  // Estados para datos
  const [ingresos, setIngresos] = useState({
    empresa: 1223.05,
    uber: 0,
    freelance: 0,
    otros: 0
  });

  const [gastos, setGastos] = useState({
    produbanco1: 577.00,
    produbanco2: 314.04,
    guayaquil: 125.73,
    agua: 9.63,
    luz: 81.84,
    telefono: 11.65,
    internet: 43.13,
    celular: 18.97,
    guardiania: 30.00,
    gasolina: 90.00,
    alimentacion: 300.00,
    nutricionista: 70.00,
    medicamentos: 50.00,
    universidad: 0
  });

  const [bufferUsado, setBufferUsado] = useState(0);

  const theme = darkMode ? colors.dark : colors.light;

  // Guardar preferencia de tema
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.body.style.background = theme.background;
    document.body.style.color = theme.text;
  }, [darkMode, theme.background, theme.text]);

  // Calcular metas según mes
  const getMetas = () => {
    if (mes >= 37) return { uber: 400, freelance: 400 };
    if (mes >= 25) return { uber: 400, freelance: 350 };
    if (mes >= 13) return { uber: 400, freelance: 250 };
    if (mes >= 7) return { uber: 380, freelance: 150 };
    if (mes >= 4) return { uber: 350, freelance: 100 };
    return { uber: 320, freelance: 0 };
  };

  const metas = getMetas();

  // Cálculos
  const totalIngresos = Object.values(ingresos).reduce((a, b) => a + b, 0);
  const totalGastos = Object.values(gastos).reduce((a, b) => a + b, 0);
  const balance = totalIngresos - totalGastos - bufferUsado;
  const metaIngresosTotal = 1223.05 + metas.uber + metas.freelance;
  const adicionalGenerado = ingresos.uber + ingresos.freelance;

  // Guardar en localStorage
  const saveData = () => {
    const data = {
      mes,
      fecha: new Date().toISOString(),
      ingresos,
      gastos,
      bufferUsado,
      balance
    };
    localStorage.setItem(`finance_mes_${mes}`, JSON.stringify(data));
    
    // Animación de guardado
    const btn = document.querySelector('.save-btn');
    if (btn) {
      btn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        btn.style.transform = 'scale(1)';
        alert('💾 Datos guardados exitosamente');
      }, 150);
    }
  };

  // Cargar datos del mes
  useEffect(() => {
    const saved = localStorage.getItem(`finance_mes_${mes}`);
    if (saved) {
      const data = JSON.parse(saved);
      setIngresos(data.ingresos || {
        empresa: 1223.05,
        uber: 0,
        freelance: 0,
        otros: 0
      });
      setGastos(data.gastos || {
        produbanco1: 577.00,
        produbanco2: 314.04,
        guayaquil: 125.73,
        agua: 9.63,
        luz: 81.84,
        telefono: 11.65,
        internet: 43.13,
        celular: 18.97,
        guardiania: 30.00,
        gasolina: 90.00,
        alimentacion: 300.00,
        nutricionista: 70.00,
        medicamentos: 50.00,
        universidad: 0
      });
      setBufferUsado(data.bufferUsado || 0);
    }
  }, [mes]);

  // Exportar PDF
  const exportPDF = () => {
    window.print();
  };

  const tabs = [
    { icon: '📈', name: 'Seguimiento', id: 'seguimiento' },
    { icon: '💼', name: 'Prospectos', id: 'prospectos' },
    { icon: '📁', name: 'Proyectos', id: 'proyectos' },
    { icon: '🚗', name: 'Uber', id: 'uber' },
    { icon: '🎯', name: 'Hitos', id: 'hitos' }
  ];

  const styles = {
    header: {
      background: `linear-gradient(135deg, ${theme.primaryDark} 0%, ${theme.primary} 50%, ${theme.secondary} 100%)`,
      padding: '30px',
      boxShadow: darkMode ? '0 4px 20px rgba(253, 66, 247, 0.2)' : '0 4px 20px rgba(69, 63, 103, 0.3)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    },
    container: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '0 20px'
    },
    card: {
      background: theme.cardBg,
      borderRadius: '15px',
      padding: '25px',
      marginBottom: '20px',
      boxShadow: darkMode 
        ? `0 4px 15px rgba(115, 111, 141, 0.1)`
        : `0 4px 15px rgba(69, 63, 103, 0.15)`,
      border: `1px solid ${theme.border}`,
      transition: 'all 0.3s ease'
    },
    input: {
      padding: '12px',
      borderRadius: '8px',
      border: `2px solid ${theme.border}`,
      background: theme.inputBg,
      color: theme.text,
      fontSize: '1em',
      width: '100%',
      transition: 'all 0.3s ease',
      fontFamily: 'inherit'
    },
    button: {
      background: theme.primary,
      border: 'none',
      borderRadius: '10px',
      padding: '12px 24px',
      color: darkMode ? theme.text : '#ffffff',
      cursor: 'pointer',
      fontWeight: 'bold',
      fontSize: '1em',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    tab: {
      background: 'transparent',
      border: 'none',
      padding: '15px 25px',
      cursor: 'pointer',
      color: theme.text,
      fontSize: '1em',
      transition: 'all 0.3s',
      whiteSpace: 'nowrap',
      borderBottom: '3px solid transparent'
    },
    tabActive: {
      background: theme.surface,
      borderBottom: `3px solid ${theme.secondary}`,
      fontWeight: 'bold'
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: theme.background, transition: 'all 0.3s ease' }}>
      {/* Header */}
      <div style={styles.header}>
        <div style={{ ...styles.container, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <h1 style={{ fontSize: '2.5em', margin: 0, fontWeight: 'bold', color: '#ffffff' }}>
              💰 Control Financiero
            </h1>
            <p style={{ margin: '10px 0 0 0', opacity: 0.9, color: '#ffffff' }}>
              Plan de Salida de Deudas - 60 Meses
            </p>
          </div>
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                ...styles.button,
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                padding: 0,
                justifyContent: 'center'
              }}
              title={darkMode ? 'Modo claro' : 'Modo oscuro'}
            >
              {darkMode ? <Sun size={24} color="#ffffff" /> : <Moon size={24} color="#ffffff" />}
            </button>
            <button
              onClick={saveData}
              style={{ ...styles.button, background: theme.success }}
              className="save-btn"
            >
              <Save size={20} />
              <span className="hide-mobile">Guardar</span>
            </button>
            <button
              onClick={exportPDF}
              style={{ ...styles.button, background: theme.warning }}
            >
              <Download size={20} />
              <span className="hide-mobile">PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: theme.surface, borderBottom: `2px solid ${theme.border}`, position: 'sticky', top: '130px', zIndex: 99 }}>
        <div style={{ ...styles.container, display: 'flex', overflowX: 'auto' }}>
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              style={{
                ...styles.tab,
                ...(activeTab === idx ? styles.tabActive : {})
              }}
            >
              {tab.icon} <span className="hide-mobile">{tab.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ ...styles.container, padding: '30px 20px' }}>
        {/* TAB 0: SEGUIMIENTO */}
        {activeTab === 0 && (
          <div>
            {/* Mes Input */}
            <div style={styles.card}>
              <label style={{ color: theme.text, fontWeight: 'bold', display: 'block', marginBottom: '10px' }}>
                📅 Mes Actual (1-60):
              </label>
              <input
                type="number"
                min="1"
                max="60"
                value={mes}
                onChange={(e) => setMes(parseInt(e.target.value) || 1)}
                style={{ ...styles.input, fontSize: '1.2em', fontWeight: 'bold' }}
              />
            </div>

            {/* Metas del Período */}
            <div style={{
              ...styles.card,
              background: `linear-gradient(135deg, ${theme.primary}15, ${theme.surface})`,
              border: `2px solid ${theme.secondary}`
            }}>
              <h3 style={{ color: theme.text, marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                🎯 Metas Este Mes
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                <div style={{ textAlign: 'center', padding: '15px', background: theme.background, borderRadius: '10px' }}>
                  <div style={{ color: theme.textMuted, fontSize: '0.9em', marginBottom: '5px' }}>Meta Uber</div>
                  <div style={{ color: theme.secondary, fontSize: '1.8em', fontWeight: 'bold' }}>${metas.uber}</div>
                </div>
                <div style={{ textAlign: 'center', padding: '15px', background: theme.background, borderRadius: '10px' }}>
                  <div style={{ color: theme.textMuted, fontSize: '0.9em', marginBottom: '5px' }}>Meta Freelance</div>
                  <div style={{ color: theme.accent, fontSize: '1.8em', fontWeight: 'bold' }}>${metas.freelance}</div>
                </div>
                <div style={{ textAlign: 'center', padding: '15px', background: theme.background, borderRadius: '10px' }}>
                  <div style={{ color: theme.textMuted, fontSize: '0.9em', marginBottom: '5px' }}>Meta Total</div>
                  <div style={{ color: theme.primary, fontSize: '1.8em', fontWeight: 'bold' }}>${metas.uber + metas.freelance}</div>
                </div>
              </div>
            </div>

            {/* Ingresos */}
            <div style={styles.card}>
              <h2 style={{ color: theme.primary, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <TrendingUp size={28} />
                💰 INGRESOS
              </h2>
              
              <div style={{ display: 'grid', gap: '15px' }}>
                {[
                  { label: 'Ingreso Empresa (Fijo)', key: 'empresa', meta: 1223.05, readOnly: true },
                  { label: 'Ingreso Uber', key: 'uber', meta: metas.uber },
                  { label: 'Ingreso Freelance', key: 'freelance', meta: metas.freelance },
                  { label: 'Otros Ingresos', key: 'otros', meta: 0 }
                ].map(item => {
                  const diff = ingresos[item.key] - item.meta;
                  const diffColor = diff >= 0 ? theme.success : theme.error;
                  
                  return (
                    <div key={item.key} style={{
                      display: 'grid',
                      gridTemplateColumns: '2fr 1fr 1.5fr 1fr',
                      gap: '10px',
                      alignItems: 'center',
                      padding: '15px',
                      background: theme.surface,
                      borderRadius: '10px',
                      border: `1px solid ${theme.border}`
                    }}>
                      <div style={{ color: theme.text, fontWeight: '600' }}>{item.label}</div>
                      <div style={{ color: theme.textMuted, fontSize: '0.9em' }}>
                        Meta: ${item.meta.toFixed(2)}
                      </div>
                      <input
                        type="number"
                        value={ingresos[item.key]}
                        onChange={(e) => setIngresos({...ingresos, [item.key]: parseFloat(e.target.value) || 0})}
                        readOnly={item.readOnly}
                        style={{
                          ...styles.input,
                          padding: '10px',
                          fontWeight: 'bold',
                          cursor: item.readOnly ? 'not-allowed' : 'text'
                        }}
                        step="0.01"
                      />
                      <div style={{ color: diffColor, fontWeight: 'bold', textAlign: 'right', fontSize: '1.1em' }}>
                        {diff >= 0 ? '+' : ''}${diff.toFixed(2)}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{
                marginTop: '20px',
                padding: '20px',
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.primaryDark})`,
                borderRadius: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: '#ffffff'
              }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.3em' }}>TOTAL INGRESOS:</span>
                <span style={{ fontWeight: 'bold', fontSize: '1.8em' }}>${totalIngresos.toFixed(2)}</span>
              </div>
            </div>

            {/* Gastos */}
            <div style={styles.card}>
              <h2 style={{ color: theme.error, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <TrendingDown size={28} />
                📉 GASTOS FIJOS
              </h2>

              {/* Préstamos */}
              <h3 style={{ color: theme.textSecondary, marginBottom: '15px', fontSize: '1.1em' }}>💳 PRÉSTAMOS</h3>
              <div style={{ display: 'grid', gap: '10px', marginBottom: '20px' }}>
                {[
                  { label: 'Préstamo Produbanco Actual', key: 'produbanco1', esperado: 577.00 },
                  { label: 'Préstamo Produbanco NUEVO', key: 'produbanco2', esperado: 314.04 },
                  { label: 'Préstamo Banco Guayaquil', key: 'guayaquil', esperado: 125.73 }
                ].map(item => (
                  <div key={item.key} style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1.5fr',
                    gap: '10px',
                    alignItems: 'center',
                    padding: '12px',
                    background: theme.surface,
                    borderRadius: '8px'
                  }}>
                    <div style={{ color: theme.text }}>{item.label}</div>
                    <div style={{ color: theme.textMuted, fontSize: '0.85em' }}>
                      Esperado: ${item.esperado.toFixed(2)}
                    </div>
                    <input
                      type="number"
                      value={gastos[item.key]}
                      onChange={(e) => setGastos({...gastos, [item.key]: parseFloat(e.target.value) || 0})}
                      style={{ ...styles.input, padding: '8px' }}
                      step="0.01"
                    />
                  </div>
                ))}
              </div>

              {/* Servicios Básicos */}
              <h3 style={{ color: theme.textSecondary, marginBottom: '15px', fontSize: '1.1em' }}>🏠 SERVICIOS BÁSICOS</h3>
              <div style={{ display: 'grid', gap: '10px', marginBottom: '20px' }}>
                {[
                  { label: 'Agua', key: 'agua', esperado: 9.63 },
                  { label: 'Luz', key: 'luz', esperado: 81.84 },
                  { label: 'Teléfono', key: 'telefono', esperado: 11.65 },
                  { label: 'Internet', key: 'internet', esperado: 43.13 },
                  { label: 'Celular', key: 'celular', esperado: 18.97 }
                ].map(item => (
                  <div key={item.key} style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1.5fr',
                    gap: '10px',
                    alignItems: 'center',
                    padding: '12px',
                    background: theme.surface,
                    borderRadius: '8px'
                  }}>
                    <div style={{ color: theme.text }}>{item.label}</div>
                    <div style={{ color: theme.textMuted, fontSize: '0.85em' }}>
                      Esperado: ${item.esperado.toFixed(2)}
                    </div>
                    <input
                      type="number"
                      value={gastos[item.key]}
                      onChange={(e) => setGastos({...gastos, [item.key]: parseFloat(e.target.value) || 0})}
                      style={{ ...styles.input, padding: '8px' }}
                      step="0.01"
                    />
                  </div>
                ))}
              </div>

              {/* Gastos Varios */}
              <h3 style={{ color: theme.textSecondary, marginBottom: '15px', fontSize: '1.1em' }}>🛒 GASTOS VARIOS</h3>
              <div style={{ display: 'grid', gap: '10px', marginBottom: '20px' }}>
                {[
                  { label: 'Guardianía', key: 'guardiania', esperado: 30.00 },
                  { label: 'Gasolina', key: 'gasolina', esperado: 90.00 },
                  { label: 'Alimentación', key: 'alimentacion', esperado: 300.00 },
                  { label: 'Nutricionista', key: 'nutricionista', esperado: 70.00 },
                  { label: 'Medicamentos', key: 'medicamentos', esperado: 50.00 }
                ].map(item => (
                  <div key={item.key} style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1.5fr',
                    gap: '10px',
                    alignItems: 'center',
                    padding: '12px',
                    background: theme.surface,
                    borderRadius: '8px'
                  }}>
                    <div style={{ color: theme.text }}>{item.label}</div>
                    <div style={{ color: theme.textMuted, fontSize: '0.85em' }}>
                      Esperado: ${item.esperado.toFixed(2)}
                    </div>
                    <input
                      type="number"
                      value={gastos[item.key]}
                      onChange={(e) => setGastos({...gastos, [item.key]: parseFloat(e.target.value) || 0})}
                      style={{ ...styles.input, padding: '8px' }}
                      step="0.01"
                    />
                  </div>
                ))}
              </div>

              {/* Universidad */}
              <h3 style={{ color: theme.textSecondary, marginBottom: '15px', fontSize: '1.1em' }}>🎓 UNIVERSIDAD (desde mes 24)</h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr 1.5fr',
                gap: '10px',
                alignItems: 'center',
                padding: '12px',
                background: theme.surface,
                borderRadius: '8px'
              }}>
                <div style={{ color: theme.text }}>Mensualidad</div>
                <div style={{ color: theme.textMuted, fontSize: '0.85em' }}>
                  Esperado: ${mes >= 24 ? '160.00' : '0.00'}
                </div>
                <input
                  type="number"
                  value={gastos.universidad}
                  onChange={(e) => setGastos({...gastos, universidad: parseFloat(e.target.value) || 0})}
                  style={{ ...styles.input, padding: '8px' }}
                  step="0.01"
                />
              </div>

              <div style={{
                marginTop: '20px',
                padding: '20px',
                background: `linear-gradient(135deg, ${theme.error}, ${theme.warning})`,
                borderRadius: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: '#ffffff'
              }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.3em' }}>TOTAL GASTOS:</span>
                <span style={{ fontWeight: 'bold', fontSize: '1.8em' }}>${totalGastos.toFixed(2)}</span>
              </div>
            </div>

            {/* Balance Final */}
            <div style={{
              ...styles.card,
              background: balance >= 0 
                ? `linear-gradient(135deg, ${theme.success}15, ${theme.surface})`
                : `linear-gradient(135deg, ${theme.error}15, ${theme.surface})`,
              border: `3px solid ${balance >= 0 ? theme.success : theme.error}`
            }}>
              <h2 style={{ color: theme.text, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                💵 BALANCE FINAL
              </h2>
              
              <div style={{ display: 'grid', gap: '15px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2em', padding: '10px', background: theme.background, borderRadius: '8px' }}>
                  <span style={{ color: theme.text }}>Total Ingresos:</span>
                  <span style={{ color: theme.text, fontWeight: 'bold' }}>${totalIngresos.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2em', padding: '10px', background: theme.background, borderRadius: '8px' }}>
                  <span style={{ color: theme.text }}>Total Gastos:</span>
                  <span style={{ color: theme.text, fontWeight: 'bold' }}>${totalGastos.toFixed(2)}</span>
                </div>
                {mes <= 3 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2em', alignItems: 'center', padding: '10px', background: theme.background, borderRadius: '8px' }}>
                    <span style={{ color: theme.text }}>Buffer Usado (Meses 1-3):</span>
                    <input
                      type="number"
                      value={bufferUsado}
                      onChange={(e) => setBufferUsado(parseFloat(e.target.value) || 0)}
                      style={{
                        ...styles.input,
                        width: '140px',
                        padding: '8px',
                        fontWeight: 'bold'
                      }}
                      step="0.01"
                    />
                  </div>
                )}
              </div>

              <div style={{
                padding: '30px',
                background: theme.cardBg,
                borderRadius: '15px',
                boxShadow: `0 4px 20px ${darkMode ? 'rgba(253, 66, 247, 0.2)' : 'rgba(69, 63, 103, 0.2)'}`,
                border: `2px solid ${theme.borderDark}`
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                  <div>
                    <div style={{ color: theme.textMuted, marginBottom: '10px', fontSize: '1.1em' }}>Balance del Mes:</div>
                    <div style={{
                      fontSize: '3em',
                      fontWeight: 'bold',
                      color: balance >= 100 ? theme.success : (balance >= 0 ? theme.warning : theme.error),
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px'
                    }}>
                      {balance >= 0 ? <TrendingUp size={48} /> : <TrendingDown size={48} />}
                      ${balance.toFixed(2)}
                    </div>
                  </div>
                  <div style={{
                    padding: '20px 35px',
                    background: balance >= 0 ? theme.success : theme.error,
                    color: '#ffffff',
                    borderRadius: '15px',
                    fontWeight: 'bold',
                    fontSize: '1.5em',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                  }}>
                    {balance >= 100 ? '🟢 EXCELENTE' : (balance >= 0 ? '🟡 EQUILIBRADO' : '🔴 DÉFICIT')}
                  </div>
                </div>
              </div>

              {adicionalGenerado >= (metas.uber + metas.freelance) && (
                <div style={{
                  marginTop: '20px',
                  padding: '20px',
                  background: theme.success,
                  color: '#ffffff',
                  borderRadius: '12px',
                  fontWeight: 'bold',
                  fontSize: '1.1em',
                  textAlign: 'center',
                  boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)'
                }}>
                  🎉 ¡Felicidades! Alcanzaste tus metas de ingresos adicionales este mes
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 1: PROSPECTOS */}
        {activeTab === 1 && <ProspectosTab theme={theme} mes={mes} />}

        {/* TAB 2: PROYECTOS */}
        {activeTab === 2 && <ProyectosTab theme={theme} mes={mes} />}

        {/* TAB 3: UBER */}
        {activeTab === 3 && <UberTab theme={theme} mes={mes} />}

        {/* TAB 4: HITOS */}
        {activeTab === 4 && <HitosTab theme={theme} mes={mes} />}
      </div>
    </div>
  );
}

export default App;