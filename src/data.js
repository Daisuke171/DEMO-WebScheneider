// src/data.js
export const productos = [
  { id: 1, nombre: "Variador de velocidad Altivar 212", skillRequerida: "Instalación Altivar", area: "Energía" },
  { id: 2, nombre: "Sistema UPS línea APC", skillRequerida: "Mantenimiento de UPS", area: "Cooling" },
  { id: 3, nombre: "Interruptor MasterPact MTZ", skillRequerida: "Certificación MasterPact", area: "Energía" },
  { id: 4, nombre: "Controlador Lógico PLC Modicon M241", skillRequerida: "Programación Modicon", area: "Automatización" },
  { id: 5, nombre: "Aire Acondicionado de Precisión InRow", skillRequerida: "Mantenimiento InRow", area: "Cooling" },
  { id: 6, nombre: "Tablero de Distribución PrismaSeT", skillRequerida: "Armado PrismaSeT", area: "Energía" },
  { id: 7, nombre: "Plataforma EcoStruxure IT", skillRequerida: "Despliegue EcoStruxure", area: "Software" }
];

export const tecnicos = [
  {
    id: 1, legajo: "T-001", nombre: "Leonardo Schmidt", email: "lschmidt@empresa.com", origen: "Propio", area: "Energía",
    skills: [
      { nombre: "Instalación Altivar", vencimiento: "2027-10-15" }
    ]
  },
  {
    id: 2, legajo: "P-042", nombre: "Martín Gomez", email: "mgomez@partner.com", origen: "Partner", area: "Cooling",
    skills: [
      { nombre: "Mantenimiento de UPS", vencimiento: "2026-05-10" }
    ]
  },
  {
    id: 3, legajo: "T-015", nombre: "Damián Silva", email: "dsilva@empresa.com", origen: "Propio", area: "Energía",
    skills: [
      { nombre: "Instalación Altivar", vencimiento: "2023-01-20" }
    ]
  },
  {
    id: 4, legajo: "T-022", nombre: "Valeria Ríos", email: "vrios@empresa.com", origen: "Propio", area: "Automatización",
    skills: [
      { nombre: "Programación Modicon", vencimiento: "2028-02-28" },
      { nombre: "Instalación Altivar", vencimiento: "2027-08-10" }
    ]
  },
  {
    id: 5, legajo: "P-089", nombre: "Carlos Menéndez", email: "cmenendez@partner.com", origen: "Partner", area: "Energía",
    skills: [
      { nombre: "Certificación MasterPact", vencimiento: "2026-04-15" },
      { nombre: "Armado PrismaSeT", vencimiento: "2025-11-30" }
    ]
  },
  {
    id: 6, legajo: "T-034", nombre: "Sofía Castro", email: "scastro@empresa.com", origen: "Propio", area: "Cooling",
    skills: [
      { nombre: "Mantenimiento InRow", vencimiento: "2027-12-01" },
      { nombre: "Mantenimiento de UPS", vencimiento: "2029-01-15" }
    ]
  },
  {
    id: 7, legajo: "P-112", nombre: "Andrés Ferrara", email: "aferrara@partner.com", origen: "Partner", area: "Software",
    skills: [
      { nombre: "Despliegue EcoStruxure", vencimiento: "2026-08-20" }
    ]
  },
  {
    id: 8, legajo: "T-041", nombre: "Julieta Domínguez", email: "jdominguez@empresa.com", origen: "Propio", area: "Energía",
    skills: [
      { nombre: "Certificación MasterPact", vencimiento: "2024-06-10" },
      { nombre: "Instalación Altivar", vencimiento: "2026-04-05" }
    ]
  }
];