import { useState } from 'react';
import { tecnicos, productos } from './data';
import './App.css';

function App() {
  const [mostrarModal, setMostrarModal] = useState(false);
  const [mostrarModalRecordatorio, setMostrarModalRecordatorio] = useState(false);

  // --- ESTADOS PARA LOS FILTROS ---
  const [busqueda, setBusqueda] = useState('');
  const [filtroArea, setFiltroArea] = useState('');
  const [filtroProducto, setFiltroProducto] = useState('');

  // Función para determinar el estado de la fecha
  const obtenerEstadoSkill = (fechaVencimiento) => {
    const hoy = new Date();
    const vencimiento = new Date(fechaVencimiento);
    const diferenciaMeses = (vencimiento - hoy) / (1000 * 60 * 60 * 24 * 30);

    if (diferenciaMeses < 0) return { clase: 'badge-danger', texto: 'Vencida', meses: diferenciaMeses };
    if (diferenciaMeses <= 3) return { clase: 'badge-warning', texto: 'Próxima a vencer', meses: diferenciaMeses };
    return { clase: 'badge-success', texto: 'Vigente', meses: diferenciaMeses };
  };

  // Aplanamos los datos base (al usar ...tecnico, el campo "email" ya pasa automáticamente a la tabla)
  const datosBase = tecnicos.flatMap(tecnico => 
    tecnico.skills.map(skill => {
      const estado = obtenerEstadoSkill(skill.vencimiento);
      return {
        ...tecnico,
        skillNombre: skill.nombre,
        vencimiento: skill.vencimiento,
        estado: estado
      };
    })
  );

  // --- LÓGICA DE FILTRADO PARA LA TABLA PRINCIPAL ---
  const datosFiltrados = datosBase.filter(fila => {
    const coincideBusqueda = fila.nombre.toLowerCase().includes(busqueda.toLowerCase()) || 
                             fila.legajo.toLowerCase().includes(busqueda.toLowerCase());
    const coincideArea = filtroArea === '' || fila.area === filtroArea;
    let coincideProducto = true;
    if (filtroProducto !== '') {
      const productoSeleccionado = productos.find(p => p.id === parseInt(filtroProducto));
      if (productoSeleccionado) {
        coincideProducto = fila.skillNombre === productoSeleccionado.skillRequerida;
      }
    }
    return coincideBusqueda && coincideArea && coincideProducto;
  });

  // --- FILTROS PARA LOS MODALES ---
  const alertas = datosBase.filter(dato => dato.estado.clase !== 'badge-success');
  const recordatorios = datosBase.filter(dato => dato.estado.meses >= 0 && dato.estado.meses <= 3);

  const areasUnicas = [...new Set(tecnicos.map(t => t.area))];

  // --- FUNCIONES DE ENVÍO DE CORREOS ---
  const enviarMailIndividual = async (tecnico) => {
    try {
      const response = await fetch('http://localhost:3001/api/alertas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alertas: [tecnico] })
      });
      if (response.ok) alert(`Correo enviado a los planners y al técnico (${tecnico.email}).`);
    } catch (error) {
      alert("Error conectando con el servidor de mails.");
    }
  };

  const enviarMailATodos = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/alertas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alertas: alertas })
      });
      if (response.ok) {
        alert(`¡Se han enviado las alertas masivas con éxito!`);
        setMostrarModal(false);
      }
    } catch (error) {
      alert("Error conectando con el servidor de mails.");
    }
  };

  const confirmarEnvioRecordatorios = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/recordatorios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destinatarios: recordatorios })
      });
      if (response.ok) {
        alert("Recordatorios enviados correctamente desde el servidor.");
        setMostrarModalRecordatorio(false);
      }
    } catch (error) {
      alert("Error conectando con el servidor Node.js.");
    }
  };

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Panel de Técnicos y Skills</h1>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            className="btn btn-warning" 
            style={{ backgroundColor: '#ffc107', color: '#000', border: 'none' }} 
            onClick={() => setMostrarModalRecordatorio(true)}
          >
            Notificar Próximos Vencimientos ({recordatorios.length})
          </button>
          
          <button className="btn btn-danger" onClick={() => setMostrarModal(true)}>
            Revisar Alertas ({alertas.length})
          </button>
        </div>
      </header>

      {/* --- PANEL DE FILTROS --- */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px', border: '1px solid #eaeaea' }}>
        <input 
          type="text" 
          placeholder="Buscar por nombre o legajo..." 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', flex: 1 }}
        />
        <select 
          value={filtroArea} 
          onChange={(e) => setFiltroArea(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', flex: 1 }}
        >
          <option value="">Todas las áreas</option>
          {areasUnicas.map((area, index) => (
            <option key={index} value={area}>{area}</option>
          ))}
        </select>
        <select 
          value={filtroProducto} 
          onChange={(e) => setFiltroProducto(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', flex: 1 }}
        >
          <option value="">Buscar por Producto...</option>
          {productos.map(prod => (
            <option key={prod.id} value={prod.id}>
              {prod.nombre} (Requiere: {prod.skillRequerida})
            </option>
          ))}
        </select>
      </div>

      {/* --- TABLA PRINCIPAL (SIN EL CORREO) --- */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Legajo</th>
              <th>Nombre</th>
              <th>Origen</th>
              <th>Área</th>
              <th>Certificación (Skill)</th>
              <th>Vencimiento</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {datosFiltrados.length > 0 ? (
              datosFiltrados.map((fila, index) => (
                <tr key={index}>
                  <td><code>{fila.legajo}</code></td>
                  <td><strong>{fila.nombre}</strong></td>
                  <td>{fila.origen}</td>
                  <td>{fila.area}</td>
                  <td>{fila.skillNombre}</td>
                  <td>{fila.vencimiento}</td>
                  <td>
                    <span className={`badge ${fila.estado.clase}`}>
                      {fila.estado.texto}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>
                  No se encontraron técnicos con esos filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* --- MODAL DE ALERTAS ORIGINAL (Vencidos y por vencer) --- */}
      {mostrarModal && (
        <div className="modal-overlay" onClick={() => setMostrarModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h2>⚠️ Certificaciones a revisar</h2>
              <button className="btn btn-outline btn-small" onClick={() => setMostrarModal(false)}>X</button>
            </div>
            
            <p style={{ marginBottom: '20px', marginTop: '10px' }}>
              Los siguientes técnicos tienen certificaciones vencidas o próximas a vencer. Se les enviará un correo a ellos y a supervisión.
            </p>

            <table style={{ marginBottom: '20px', width: '100%' }}>
              <thead>
                <tr>
                  <th>Técnico</th>
                  <th>Email</th> {/* NUEVA COLUMNA EN EL MODAL */}
                  <th>Skill</th>
                  <th>Estado</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {alertas.map((alerta, index) => (
                  <tr key={index}>
                    <td>{alerta.nombre}</td>
                    <td>{alerta.email}</td> {/* DATO DEL EMAIL */}
                    <td>{alerta.skillNombre}</td>
                    <td>
                      <span className={`badge ${alerta.estado.clase}`}>
                        {alerta.estado.texto}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="btn btn-small" 
                        onClick={() => enviarMailIndividual(alerta)}>
                        Notificar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="modal-actions" style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={() => setMostrarModal(false)}>Cancelar</button>
              <button className="btn btn-danger" onClick={enviarMailATodos}>Enviar alerta a TODOS</button>
            </div>
          </div>
        </div>
      )}

      {/* --- NUEVO MODAL DE RECORDATORIOS (Solo los de 3 meses) --- */}
      {mostrarModalRecordatorio && (
        <div className="modal-overlay" onClick={() => setMostrarModalRecordatorio(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h2>⏳ Confirmar envío de recordatorios</h2>
              <button className="btn btn-outline btn-small" onClick={() => setMostrarModalRecordatorio(false)}>X</button>
            </div>
            
            <p style={{ marginBottom: '20px', marginTop: '10px' }}>
              Se enviará un correo a los técnicos y coordinadores avisando que las siguientes skills vencen en <strong>menos de 3 meses</strong>:
            </p>

            <table style={{ marginBottom: '20px', width: '100%' }}>
              <thead>
                <tr>
                  <th>Técnico</th>
                  <th>Email</th> {/* NUEVA COLUMNA EN EL MODAL */}
                  <th>Skill</th>
                  <th>Vencimiento</th>
                </tr>
              </thead>
              <tbody>
                {recordatorios.map((rec, index) => (
                  <tr key={index}>
                    <td>{rec.nombre}</td>
                    <td>{rec.email}</td> {/* DATO DEL EMAIL */}
                    <td>{rec.skillNombre}</td>
                    <td><span className="badge badge-warning">{rec.vencimiento}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="modal-actions" style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={() => setMostrarModalRecordatorio(false)}>Cancelar</button>
              <button className="btn" style={{ backgroundColor: '#198754' }} onClick={confirmarEnvioRecordatorios}>Confirmar y Enviar Mails</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;