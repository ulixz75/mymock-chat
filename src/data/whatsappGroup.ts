import { GroupConfig, GroupMember, Message, MockState } from '../types';

export const WHATSAPP_MEMBER_COLORS = [
  '#53bdeb', // Sky blue
  '#ff8a65', // Coral
  '#a5d6a7', // Mint green
  '#ce93d8', // Lavender
  '#ffd54f', // Amber
  '#4dd0e1', // Cyan
  '#f48fb1', // Pink
  '#81c784', // Sage
  '#ffb74d', // Orange
  '#90caf9', // Soft blue
  '#ef9a9a', // Soft red
  '#ba68c8', // Purple
];

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CALCULUS_323_GROUP_ICON = svgToDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#064e3b"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
    </defs>
    <rect width="256" height="256" rx="128" fill="url(#bg)"/>
    <circle cx="128" cy="128" r="112" fill="none" stroke="#10b981" stroke-width="4" stroke-opacity="0.35"/>
    <text x="128" y="122" text-anchor="middle" font-family="Georgia, serif" font-size="78" font-weight="bold" fill="#34d399">∫ dx</text>
    <text x="128" y="174" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="800" letter-spacing="2" fill="#f8fafc">CALC 323</text>
  </svg>`
);

export function createIllustratedAvatar(
  initials: string,
  bgA: string,
  bgB: string,
  skin: string,
  hair: string,
  shirt: string,
  hasGlasses = false
): string {
  return svgToDataUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgA}"/>
          <stop offset="100%" stop-color="${bgB}"/>
        </linearGradient>
      </defs>
      <rect width="128" height="128" rx="64" fill="url(#g)"/>
      <path d="M22 128c4-24 21-38 42-38s38 14 42 38z" fill="${shirt}"/>
      <circle cx="64" cy="54" r="24" fill="${skin}"/>
      <path d="M39 50c2-18 14-27 25-27s23 9 25 27c-5-8-14-12-25-12s-20 4-25 12z" fill="${hair}"/>
      <circle cx="55" cy="55" r="2.5" fill="#1e293b"/>
      <circle cx="73" cy="55" r="2.5" fill="#1e293b"/>
      ${hasGlasses ? `<rect x="47" y="49" width="15" height="11" rx="3" fill="none" stroke="#0f172a" stroke-width="2"/><rect x="66" y="49" width="15" height="11" rx="3" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="62" y1="54" x2="66" y2="54" stroke="#0f172a" stroke-width="2"/>` : ''}
      <path d="M57 65c4 4 10 4 14 0" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="86" y="88" width="32" height="24" rx="12" fill="#0f172a" fill-opacity="0.72"/>
      <text x="102" y="104" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff">${initials}</text>
    </svg>`
  );
}

export const CALCULUS_323_MEMBERS: GroupMember[] = [
  {
    id: 'prof-cruz',
    name: 'Profesor Cruz',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=256&h=256&q=80',
    color: '#34d399',
    role: 'host',
    subtitle: 'Host · Titular Calculus 323',
  },
  {
    id: 'm-02',
    name: 'Ana Sofía Méndez',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&h=256&q=80',
    color: '#53bdeb',
    role: 'member',
  },
  {
    id: 'm-03',
    name: 'Mateo Herrera',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&h=256&q=80',
    color: '#ff8a65',
    role: 'member',
  },
  {
    id: 'm-04',
    name: 'Valentina Castro',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80',
    color: '#ce93d8',
    role: 'member',
  },
  {
    id: 'm-05',
    name: 'Diego Navarro',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80',
    color: '#ffd54f',
    role: 'member',
  },
  {
    id: 'm-06',
    name: 'Camila Paredes',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80',
    color: '#f48fb1',
    role: 'member',
  },
  {
    id: 'm-07',
    name: 'Sebastián Ríos',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=256&h=256&q=80',
    color: '#4dd0e1',
    role: 'member',
  },
  {
    id: 'm-08',
    name: 'Lucía Vargas',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&h=256&q=80',
    color: '#a5d6a7',
    role: 'member',
  },
  {
    id: 'm-09',
    name: 'Andrés Guzmán',
    avatar: createIllustratedAvatar('AG', '#1e3a8a', '#3b82f6', '#f1c27d', '#1e293b', '#0ea5e9', true),
    color: '#ffb74d',
    role: 'member',
  },
  {
    id: 'm-10',
    name: 'Mariana Peña',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256&q=80',
    color: '#90caf9',
    role: 'member',
  },
  {
    id: 'm-11',
    name: 'Gabriel Ortega',
    avatar: createIllustratedAvatar('GO', '#065f46', '#10b981', '#e0ac69', '#0f172a', '#14b8a6', false),
    color: '#ef9a9a',
    role: 'member',
  },
  {
    id: 'm-12',
    name: 'Isabella Flores',
    avatar: createIllustratedAvatar('IF', '#831843', '#ec4899', '#ffdbac', '#451a03', '#f43f5e', true),
    color: '#ba68c8',
    role: 'member',
  },
  {
    id: 'm-13',
    name: 'Tomás Delgado',
    avatar: createIllustratedAvatar('TD', '#4c1d95', '#8b5cf6', '#f1c27d', '#292524', '#6366f1', false),
    color: '#53bdeb',
    role: 'member',
  },
  {
    id: 'm-14',
    name: 'Paula Jiménez',
    avatar: createIllustratedAvatar('PJ', '#7c2d12', '#f97316', '#ffdbac', '#78350f', '#fb923c', false),
    color: '#a5d6a7',
    role: 'member',
  },
  {
    id: 'm-15',
    name: 'Nicolás Cabrera',
    avatar: createIllustratedAvatar('NC', '#0f766e', '#2dd4bf', '#c68642', '#0f172a', '#0284c7', true),
    color: '#ffd54f',
    role: 'member',
  },
  {
    id: 'm-16',
    name: 'Fernanda Silva',
    avatar: createIllustratedAvatar('FS', '#9f1239', '#fb7185', '#f1c27d', '#1c1917', '#e11d48', false),
    color: '#ce93d8',
    role: 'member',
  },
  {
    id: 'm-17',
    name: 'Emiliano Rojas',
    avatar: createIllustratedAvatar('ER', '#1e293b', '#475569', '#e0ac69', '#18181b', '#22c55e', false),
    color: '#4dd0e1',
    role: 'member',
  },
  {
    id: 'm-18',
    name: 'Daniela Morales',
    avatar: createIllustratedAvatar('DM', '#6b21a8', '#a855f7', '#ffdbac', '#451a03', '#8b5cf6', true),
    color: '#ff8a65',
    role: 'member',
  },
  {
    id: 'm-19',
    name: 'Alejandro Vega',
    avatar: createIllustratedAvatar('AV', '#0369a1', '#38bdf8', '#c68642', '#0f172a', '#2563eb', false),
    color: '#81c784',
    role: 'member',
  },
  {
    id: 'm-20',
    name: 'Renata Domínguez',
    avatar: createIllustratedAvatar('RD', '#b45309', '#f59e0b', '#f1c27d', '#27272a', '#d97706', false),
    color: '#f48fb1',
    role: 'member',
  },
  {
    id: 'm-21',
    name: 'Santiago Molina',
    avatar: createIllustratedAvatar('SM', '#312e81', '#6366f1', '#e0ac69', '#1e293b', '#4f46e5', true),
    color: '#90caf9',
    role: 'member',
  },
  {
    id: 'm-22',
    name: 'Valeria Ibarra',
    avatar: createIllustratedAvatar('VI', '#047857', '#34d399', '#ffdbac', '#3f2e21', '#10b981', false),
    color: '#ffb74d',
    role: 'member',
  },
];

export const CALCULUS_323_GROUP_CONFIG: GroupConfig = {
  groupName: 'Calculus 323',
  groupIcon: CALCULUS_323_GROUP_ICON,
  description: 'Grupo oficial de Calculus 323 · Dudas, guías y fechas de exámenes.',
  members: CALCULUS_323_MEMBERS,
};

export const CALCULUS_323_MESSAGES: Message[] = [
  {
    id: 'c323-sys-1',
    sender: 'system',
    type: 'system',
    text: 'Profesor Cruz creó el grupo "Calculus 323"',
    time: '08:00 AM',
    status: 'read',
  },
  {
    id: 'c323-1',
    sender: 'other',
    senderId: 'prof-cruz',
    type: 'text',
    text: '¡Buenos días a todos! Bienvenidos a Calculus 323. ¿Todos pudieron descargar ya el temario y la guía de derivadas parciales?',
    time: '08:05 AM',
    status: 'read',
    reactions: [{ emoji: '👍', count: 14 }],
  },
  {
    id: 'c323-2',
    sender: 'other',
    senderId: 'm-02',
    type: 'text',
    text: 'Hola profe Cruz, ¿el primer parcial entra hasta integrales múltiples o solo hasta regla de la cadena en varias variables?',
    time: '08:08 AM',
    status: 'read',
  },
  {
    id: 'c323-3',
    sender: 'other',
    senderId: 'm-03',
    type: 'text',
    text: '¿Alguien sabe si la tarea 2 se entrega en PDF escrito a mano o necesariamente en LaTeX?',
    time: '08:11 AM',
    status: 'read',
  },
  {
    id: 'c323-4',
    sender: 'other',
    senderId: 'm-04',
    type: 'text',
    text: 'Profe Cruz, en el ejercicio 4 de límites en ℝ², ¿qué trayectoria recomiendan probar primero para verificar si no existe?',
    time: '08:14 AM',
    status: 'read',
  },
  {
    id: 'c323-5',
    sender: 'other',
    senderId: 'm-05',
    type: 'text',
    text: '¿A qué hora son las asesorías de los jueves en el edificio B?',
    time: '08:17 AM',
    status: 'read',
  },
  {
    id: 'c323-6',
    sender: 'other',
    senderId: 'm-06',
    type: 'text',
    text: '¿Alguien tiene los apuntes de la clase de ayer sobre plano tangente y aproximación lineal?',
    time: '08:19 AM',
    status: 'read',
  },
  {
    id: 'c323-7',
    sender: 'other',
    senderId: 'm-07',
    type: 'text',
    text: 'En el problema 7, ¿el vector gradiente siempre apunta en la dirección de máximo crecimiento de la función, verdad?',
    time: '08:22 AM',
    status: 'read',
  },
  {
    id: 'c323-8',
    sender: 'other',
    senderId: 'm-08',
    type: 'text',
    text: 'Profesor, ¿podemos llevar calculadora científica al examen o únicamente el formulario impreso?',
    time: '08:25 AM',
    status: 'read',
  },
  {
    id: 'c323-9',
    sender: 'other',
    senderId: 'm-09',
    type: 'text',
    text: '¿La derivada direccional requiere normalizar el vector u para que sea unitario antes de hacer el producto punto?',
    time: '08:28 AM',
    status: 'read',
  },
  {
    id: 'c323-10',
    sender: 'other',
    senderId: 'm-10',
    type: 'text',
    text: '¿Alguien ya resolvió el inciso c) de multiplicadores de Lagrange? ¿Cuánto les dio el valor de λ?',
    time: '08:31 AM',
    status: 'read',
  },
  {
    id: 'c323-11',
    sender: 'other',
    senderId: 'm-11',
    type: 'text',
    text: '¿El cambio a coordenadas polares se puede adaptar cuando la región de integración es una elipse?',
    time: '08:34 AM',
    status: 'read',
  },
  {
    id: 'c323-12',
    sender: 'other',
    senderId: 'm-12',
    type: 'text',
    text: 'Profe, ¿subirá la grabación de la sesión de repaso al aula virtual hoy por la tarde?',
    time: '08:37 AM',
    status: 'read',
  },
  {
    id: 'c323-13',
    sender: 'other',
    senderId: 'm-13',
    type: 'text',
    text: '¿Cómo identifico rápido si un punto crítico es punto silla usando el criterio de la matriz Hessiana?',
    time: '08:40 AM',
    status: 'read',
  },
  {
    id: 'c323-14',
    sender: 'other',
    senderId: 'm-14',
    type: 'text',
    text: '¿Alguien quiere hacer grupo de estudio hoy a las 4 PM en la biblioteca para practicar integrales dobles?',
    time: '08:43 AM',
    status: 'read',
    reactions: [{ emoji: '🙋', count: 5 }],
  },
  {
    id: 'c323-15',
    sender: 'other',
    senderId: 'm-15',
    type: 'text',
    text: 'En coordenadas esféricas, ¿el jacobiano es ρ² sen(φ) o r² sen(θ)? Siempre confundo los ángulos.',
    time: '08:46 AM',
    status: 'read',
  },
  {
    id: 'c323-16',
    sender: 'other',
    senderId: 'm-16',
    type: 'text',
    text: '¿Hasta qué hora está abierto el buzón de entrega en la plataforma este domingo?',
    time: '08:49 AM',
    status: 'read',
  },
  {
    id: 'c323-17',
    sender: 'other',
    senderId: 'm-17',
    type: 'text',
    text: '¿Para aplicar el Teorema de Green la curva cerrada siempre debe estar orientada en sentido antihorario?',
    time: '08:52 AM',
    status: 'read',
  },
  {
    id: 'c323-18',
    sender: 'other',
    senderId: 'm-18',
    type: 'text',
    text: 'Profesor Cruz, ¿los ejercicios impares del Stewart capítulo 14 también cuentan para puntos extra?',
    time: '08:55 AM',
    status: 'read',
  },
  {
    id: 'c323-19',
    sender: 'other',
    senderId: 'm-19',
    type: 'text',
    text: '¿Alguien me explica intuitivamente por qué se anula el rotacional cuando el campo vectorial es conservativo?',
    time: '08:58 AM',
    status: 'read',
  },
  {
    id: 'c323-20',
    sender: 'other',
    senderId: 'm-20',
    type: 'text',
    text: '¿El proyecto final de Calculus 323 se presentará de forma individual o en parejas?',
    time: '09:01 AM',
    status: 'read',
  },
  {
    id: 'c323-21',
    sender: 'other',
    senderId: 'm-21',
    type: 'text',
    text: 'En integrales triples con coordenadas cilíndricas, ¿qué orden de integración conviene más para el ejercicio 12?',
    time: '09:04 AM',
    status: 'read',
  },
  {
    id: 'c323-22',
    sender: 'other',
    senderId: 'm-22',
    type: 'text',
    text: '¿Podrían confirmar en qué salón nos toca el laboratorio de cálculo este miércoles?',
    time: '09:07 AM',
    status: 'read',
  },
  {
    id: 'c323-23',
    sender: 'other',
    senderId: 'prof-cruz',
    type: 'text',
    text: '¡Excelentes preguntas! Hoy a las 5 PM les subo un resumen con todas las respuestas, formulario oficial y lista de ejercicios. ¿Alguien necesita tutoría previa?',
    time: '09:12 AM',
    status: 'read',
    reactions: [{ emoji: '❤️', count: 9 }, { emoji: '🙏', count: 6 }],
  },
];

export function getGroupConfig(state: MockState): GroupConfig {
  if (state.groupConfig && state.groupConfig.members && state.groupConfig.members.length > 0) {
    return state.groupConfig;
  }
  return CALCULUS_323_GROUP_CONFIG;
}

export function getGroupSubtitle(groupConfig: GroupConfig): string {
  const names = groupConfig.members
    .slice(0, 4)
    .map((m) => (m.role === 'host' ? `${m.name} (Host)` : m.name.split(' ')[0]));
  const suffix = groupConfig.members.length > 4 ? `, +${groupConfig.members.length - 4} más` : '';
  return `${groupConfig.members.length} miembros · ${names.join(', ')}${suffix}`;
}
