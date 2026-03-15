import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'tallertaus@gmail.com',
    pass: 'liju epsu cllz mvib' // Tu contraseña de aplicación
  }
});

// --- RUTA 1: ALERTAS (Botón Rojo / Individual) ---
app.post('/api/alertas', async (req, res) => {
  const { alertas } = req.body;

  try {
    for (const tecnico of alertas) {
      const mailOptions = {
        from: 'tallertaus@gmail.com',
        // Se envía al administrador Y al técnico
        to: `deadmanwonderland171@gmail.com, ${tecnico.email}`, 
        subject: `⚠️ ALERTA CRÍTICA: Skill ${tecnico.estado.texto} - ${tecnico.nombre}`,
        html: `
          <div style="font-family: sans-serif; border: 1px solid #e11d48; padding: 20px;">
            <h2 style="color: #e11d48;">Aviso de Estado Crítico</h2>
            <p>Se informa que el técnico <strong>${tecnico.nombre}</strong> (Legajo: ${tecnico.legajo}) 
               tiene su certificación en <strong>${tecnico.skillNombre}</strong> en estado: <strong>${tecnico.estado.texto}</strong>.</p>
            <p>Fecha de vencimiento registrada: <strong>${tecnico.vencimiento}</strong></p>
            <hr />
            <p style="font-size: 0.8em; color: #666;">Este es un aviso automático del Sistema de Gestión de Skills.</p>
          </div>
        `
      };
      await transporter.sendMail(mailOptions);
    }
    res.status(200).json({ message: 'Alertas enviadas correctamente' });
  } catch (error) {
    console.error("Error en /api/alertas:", error);
    res.status(500).json({ error: 'Error al enviar alertas' });
  }
});

// --- RUTA 2: RECORDATORIOS (Botón Naranja - 3 meses) ---
app.post('/api/recordatorios', async (req, res) => {
  const { destinatarios } = req.body;

  try {
    for (const tecnico of destinatarios) {
      const mailOptions = {
        from: 'tallertaus@gmail.com',
        // Se envía al administrador Y al técnico
        to: `deadmanwonderland171@gmail.com, ${tecnico.email}`,
        subject: `⏳ Recordatorio preventivo: Vencimiento de Skill - ${tecnico.nombre}`,
        html: `
          <div style="font-family: sans-serif; border: 1px solid #f59e0b; padding: 20px;">
            <h2 style="color: #f59e0b;">Recordatorio Preventivo</h2>
            <p>Hola <strong>${tecnico.nombre}</strong>,</p>
            <p>Te recordamos que tu certificación en <strong>${tecnico.skillNombre}</strong> vencerá el día <strong>${tecnico.vencimiento}</strong> (en menos de 3 meses).</p>
            <p>Área: ${tecnico.area}</p>
            <p>Por favor, coordinar la renovación con tiempo.</p>
          </div>
        `
      };
      await transporter.sendMail(mailOptions);
    }
    res.status(200).json({ message: 'Recordatorios enviados correctamente' });
  } catch (error) {
    console.error("Error en /api/recordatorios:", error);
    res.status(500).json({ error: 'Error al enviar recordatorios' });
  }
});

app.listen(3001, () => {
  console.log('✅ Servidor corriendo en el puerto 3001');
});