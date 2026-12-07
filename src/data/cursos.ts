// Certificados conferidos (lidos dos PDFs enviados pelo Joao em 2026-12-07).
// Só entra aqui o que tem certificado com código de verificação.
export type Curso = {
  nome: { pt: string; en: string; es: string };
  instituicao: string;
  horas: number;
  data: string; // AAAA-MM-DD, data de conclusão impressa no certificado
  verificar: string; // link público de verificação
  codigo?: string; // código para digitar na página de verificação, quando o link não leva direto
};

export const cursos: Curso[] = [
  {
    nome: { pt: 'Lógica de Programação para Web', en: 'Programming Logic for the Web', es: 'Lógica de Programación para la Web' },
    instituicao: 'Venturus · TIC em Trilhas',
    horas: 36,
    data: '2025-04-22',
    verificar: 'https://ticemtrilhas.org.br/certificate-validation?code=d6e9c342-05f3-414f-9f18-211488255c4b',
  },
  {
    nome: { pt: 'Introdução a Node.js', en: 'Introduction to Node.js', es: 'Introducción a Node.js' },
    instituicao: 'Venturus · TIC em Trilhas',
    horas: 30,
    data: '2025-04-08',
    verificar: 'https://ticemtrilhas.org.br/certificate-validation?code=39eb2869-dc59-4925-bae1-380dbf62f4e6',
  },
  {
    nome: { pt: 'Mercado de TI e suas tecnologias', en: 'The IT market and its technologies', es: 'El mercado de TI y sus tecnologías' },
    instituicao: 'iTalents',
    horas: 60,
    data: '2024-11-24',
    verificar: 'https://lms.italents.com.br/certificado',
    codigo: '12b20f77-105d-4ad6-9669-09799056c156',
  },
  {
    nome: { pt: 'Processo criativo e ideação', en: 'Creative process and ideation', es: 'Proceso creativo e ideación' },
    instituicao: 'iTalents',
    horas: 60,
    data: '2024-09-30',
    verificar: 'https://lms.italents.com.br/certificado',
    codigo: '096b5a51-11d6-4577-b650-635474405d8a',
  },
  {
    nome: { pt: 'Fundamentos de User eXperience (UX)', en: 'User eXperience (UX) fundamentals', es: 'Fundamentos de User eXperience (UX)' },
    instituicao: 'iTalents',
    horas: 60,
    data: '2024-06-21',
    verificar: 'https://lms.italents.com.br/certificado',
    codigo: '7b92e4c4-1eec-4ff7-b48f-3eceb47a8bc9',
  },
  {
    nome: { pt: 'Core Skills 2024', en: 'Core Skills 2024', es: 'Core Skills 2024' },
    instituicao: 'iTalents',
    horas: 60,
    data: '2024-04-13',
    verificar: 'https://lms.italents.com.br/certificado',
    codigo: '93b3a9a8-96f5-478f-9695-f6465d800228',
  },
];
