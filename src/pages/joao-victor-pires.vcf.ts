// Cartão de contato (vCard 3.0) gerado no build. Sem telefone e sem endereço, por decisão do João.
import type { APIRoute } from 'astro';
import { perfil } from '../data/perfil';

export const GET: APIRoute = ({ site }) => {
  const url = new URL('/', site).href;
  const linhas = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Pires;João Victor;;;',
    'FN:João Victor Pires',
    'NICKNAME:Ryujin',
    'TITLE:Estudante de Desenvolvimento de Sistemas (DevOps e Cloud)',
    `EMAIL;TYPE=INTERNET:${perfil.email}`,
    `URL:${url}`,
    `X-SOCIALPROFILE;TYPE=github:${perfil.github}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${perfil.linkedin}`,
    'END:VCARD',
  ];
  return new Response(linhas.join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/vcard; charset=utf-8' } });
};
