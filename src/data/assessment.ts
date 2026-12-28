import type { MaturityLevelDefinition, QuestionItem } from "../types";

export const TOTAL_QUESTIONS = 10;

export const QUESTIONS: readonly QuestionItem[] = [
  {
    id: 1,
    shortLabel: "P1",
    text: "¿Dónde están hoy los archivos y planillas importantes de tu empresa?",
    options: [
      { value: 0, label: "En papel, WhatsApp o PCs sueltas" },
      { value: 1, label: "En varias carpetas o nubes sin orden" },
      { value: 2, label: "En la nube, pero con copias repetidas" },
      { value: 3, label: "Todo en un único lugar ordenado en la nube" },
    ],
  },
  {
    id: 2,
    shortLabel: "P2",
    text: "Cuando alguien necesita encontrar un documento o dato histórico, ¿qué pasa?",
    options: [
      { value: 0, label: "Hay que preguntar o buscar mucho tiempo" },
      { value: 1, label: "Se busca carpeta por carpeta o por mail" },
      { value: 2, label: "Se encuentra rápido por orden de carpetas" },
      { value: 3, label: "Al instante, con búsqueda o asistente interno" },
    ],
  },
  {
    id: 3,
    shortLabel: "P3",
    text: "¿Cómo se aprueban hoy las cuentas por pagar a proveedores, pagos o gastos?",
    options: [
      { value: 0, label: "En papel, llevando a firmar a mano" },
      { value: 1, label: "Por WhatsApp o mail, persiguiendo respuesta" },
      { value: 2, label: "Con planilla o formulario, pero control manual" },
      { value: 3, label: "Con un flujo digital de aprobaciones" },
    ],
  },
  {
    id: 4,
    shortLabel: "P4",
    text: "Cuando llegan correos con facturas, comprobantes o pedidos adjuntos, ¿cómo se guardan?",
    options: [
      { value: 0, label: "Quedan en el mail o se bajan sueltos" },
      { value: 1, label: "Alguien los baja, renombra y guarda a mano" },
      { value: 2, label: "Hay reglas simples, pero carga manual" },
      { value: 3, label: "Se ordenan solos en carpetas en la nube y avisan" },
    ],
  },
  {
    id: 5,
    shortLabel: "P5",
    text: "¿Cómo pasan los datos entre el correo, planillas y tu sistema de gestión?",
    options: [
      { value: 0, label: "Copiando y pegando todo a mano" },
      { value: 1, label: "Bajando y subiendo Excel cada tanto" },
      { value: 2, label: "Algunas cosas conectadas, mayoría a mano" },
      { value: 3, label: "Conectados, los datos fluyen solos" },
    ],
  },
  {
    id: 6,
    shortLabel: "P6",
    text: "Si hoy querés saber cuánto debés, qué se vendió o si falta stock, ¿cómo lo ves?",
    options: [
      { value: 0, label: "A ojo o esperando al cierre del mes" },
      { value: 1, label: "Cruzando varias planillas a mano" },
      { value: 2, label: "Con reportes armados cada semana o mes" },
      { value: 3, label: "En tableros que se actualizan solos" },
    ],
  },
  {
    id: 7,
    shortLabel: "P7",
    text: "¿Cómo usa hoy tu equipo herramientas de Inteligencia Artificial en el trabajo diario?",
    options: [
      { value: 0, label: "No se usan" },
      { value: 1, label: "Pruebas sueltas sin método" },
      { value: 2, label: "Uso frecuente para redactar o resumir" },
      { value: 3, label: "Con asistentes o instrucciones guardadas por área" },
    ],
  },
  {
    id: 8,
    shortLabel: "P8",
    text: "¿Usan IA conectada a documentos o procesos reales de la empresa?",
    options: [
      { value: 0, label: "No" },
      { value: 1, label: "Hicimos alguna prueba aislada" },
      { value: 2, label: "Sí, para consultar manuales o leer documentos" },
      { value: 3, label: "Sí, integrada en flujos (mails, facturas, clientes)" },
    ],
  },
  {
    id: 9,
    shortLabel: "P9",
    text: "¿Qué cuidados tienen con la seguridad de datos y el control de lo que genera la IA?",
    options: [
      { value: 0, label: "Ninguno, se sube todo a cuentas gratis" },
      { value: 1, label: "Consejos de palabra, sin reglas claras" },
      { value: 2, label: "Cuentas de empresa y revisión humana manual" },
      { value: 3, label: "Reglas claras, licencias seguras y control humano" },
    ],
  },
  {
    id: 10,
    shortLabel: "P10",
    text: "¿Cómo manejan el cambio tecnológico y la medición de tiempos del equipo?",
    options: [
      { value: 0, label: "Falta tiempo, siempre se hizo igual" },
      { value: 1, label: "Hay ganas, pero nadie mide ni lidera" },
      { value: 2, label: "Anotamos tareas repetitivas y hay referentes" },
      { value: 3, label: "Medimos horas ahorradas y mejoramos continuo" },
    ],
  },
];

export const MATURITY_LEVELS: readonly MaturityLevelDefinition[] = [
  {
    level: 1,
    name: "Operación dispersa",
    shortLabel: "Nivel 1",
    minScore: 0,
    maxScore: 8,
    nextSteps: [
      "Juntar los archivos clave en una única nube compartida por áreas (sin IA).",
      "Pasar un circuito trabado del papel a digital, como aprobar pagos a proveedores (sin IA).",
      "Anotar las 3 tareas más pesadas por persona y probar IA para redactar o resumir, sin datos sensibles.",
    ],
    whyItMatters:
      "Automatizar el desorden solo acelera errores; ordenar dónde viven los archivos y salir del papel es la base para ahorrar horas reales sin sumar personal.",
    barColor: "#8A8A8A",
  },
  {
    level: 2,
    name: "Procesos a mano",
    shortLabel: "Nivel 2",
    minScore: 9,
    maxScore: 16,
    nextSteps: [
      "Automatizar correos repetitivos para que adjuntos y facturas se guarden solos en carpetas ordenadas (sin IA).",
      "Reemplazar autorizaciones por WhatsApp o mail por un flujo digital de aprobaciones (sin IA).",
      "Guardar instrucciones de IA reutilizables por área y consultar manuales propios sin inventos (con IA).",
    ],
    whyItMatters:
      "Tu equipo ya trabaja en digital, pero pierde horas haciendo de puente manual entre correos, planillas y aprobaciones. Conectar lo que ya usan da el mayor retorno rápido.",
    barColor: "#666666",
  },
  {
    level: 3,
    name: "Flujos conectados",
    shortLabel: "Nivel 3",
    minScore: 17,
    maxScore: 24,
    nextSteps: [
      "Conectar compras, aprobaciones, pagos y control en tableros que se actualicen solos (sin IA).",
      "Sumar IA dentro de flujos ya ordenados para leer comprobantes o clasificar consultas (con IA).",
      "Fijar cuentas corporativas seguras y revisión humana obligatoria en salidas contables o legales.",
    ],
    whyItMatters:
      "Ya tienen orden operativo; el salto ahora es pasar de usar IA en un chat aparte a integrarla dentro de los procesos con reglas claras y revisión humana.",
    barColor: "#4D4D4D",
  },
  {
    level: 4,
    name: "Empresa ágil con IA",
    shortLabel: "Nivel 4",
    minScore: 25,
    maxScore: 30,
    nextSteps: [
      "Integrar los flujos operativos con el sistema contable o de gestión y sumar alertas de desvíos (sin IA).",
      "Escalar asistentes con supervisión humana conectados a las fuentes centrales del negocio (con IA).",
      "Medir cada trimestre las horas liberadas y definir en qué tareas de mayor valor reinvertirlas.",
    ],
    whyItMatters:
      "Con procesos ordenados y automatizados, la ventaja competitiva pasa por escalar el volumen de negocio sin agrandar proporcionalmente la estructura.",
    barColor: "#FF4F00",
  },
];
