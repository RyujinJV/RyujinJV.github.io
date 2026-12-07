// Projetos do portfólio. Status sempre real.
// "publicados" fica vazio até o João confirmar quais projetos podem aparecer
// (os de grupo precisam do ok da equipe).
export type Status = 'planejado' | 'andamento' | 'concluido';
import type { Texto } from '../i18n/ui';
export type Projeto = {
  nome: string;
  status: Status;
  pt: string;
  en: string;
  es?: string;
  tecnologias?: string[];
  repo?: string;
  demo?: string;
  /** Página própria do projeto (estudo de caso). Só para projetos publicados. */
  pagina?: {
    slug: string; // parte do endereço: /projetos/<slug>/, /en/projects/<slug>/ e /es/proyectos/<slug>/
    ano: number;
    papel: Texto; // o que o João fez (ex.: "projeto individual", "fiz a API em equipe de 4")
    problema: Texto;
    solucao: Texto;
    decisoes?: Texto[]; // decisões técnicas e por quê
    aprendizados: Texto[];
    proximosPassos?: Texto[];
    imagem?: { src: string; alt: Texto }; // em /public/images/projetos/
  };
};

// Como adicionar um projeto com página própria (exemplo; não é um projeto real):
// {
//   nome: 'Nome do projeto', status: 'concluido', pt: 'Resumo em uma frase.', en: 'One-sentence summary.',
//   tecnologias: ['Docker', 'GitHub Actions'], repo: 'https://github.com/RyujinJV/...',
//   pagina: {
//     slug: 'nome-do-projeto', ano: 2027,
//     papel: { pt: 'Projeto individual.', en: 'Solo project.' },
//     problema: { pt: '...', en: '...' }, solucao: { pt: '...', en: '...' },
//     aprendizados: [{ pt: '...', en: '...' }],
//   },
// },

export const publicados: Projeto[] = [];

export const proximos: Projeto[] = [
  {
    nome: 'Cloud-Native Delivery Pipeline',
    status: 'planejado',
    pt: 'Uma aplicação simples com validação, construção e publicação automatizadas.',
    en: 'A simple application with automated validation, build and release.',
    es: 'Una aplicación sencilla con validación, construcción y publicación automatizadas.',
  },
  {
    nome: 'Observability & Reliability Lab',
    status: 'planejado',
    pt: 'Laboratório para acompanhar a saúde de uma aplicação e investigar problemas.',
    en: 'A lab to monitor an application’s health and investigate problems.',
    es: 'Laboratorio para seguir la salud de una aplicación e investigar problemas.',
  },
  {
    nome: 'Infrastructure as Code Lab',
    status: 'planejado',
    pt: 'Descrever e versionar infraestrutura com código.',
    en: 'Describing and versioning infrastructure as code.',
    es: 'Describir y versionar infraestructura con código.',
  },
];
