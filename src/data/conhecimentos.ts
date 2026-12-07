// Conhecimentos separados em três grupos, sem barras nem porcentagens.
// Fonte: disciplinas da Etec e respostas do João. Só entra em "praticado"
// o que ele confirmou que sabe explicar.
import type { Lang, Texto } from '../i18n/ui';
type Item = { nome: string } & Required<Texto>;

export const praticado: Item[] = [
  { nome: 'Lógica e algoritmos', pt: 'Técnicas de Programação de Algoritmos', en: 'Algorithm programming techniques', es: 'Técnicas de programación de algoritmos' },
  { nome: 'HTML, CSS e JavaScript', pt: 'Programação Web I e II', en: 'Web Programming I and II', es: 'Programación Web I y II' },
  { nome: 'MySQL', pt: 'Banco de Dados I, com noções de MongoDB', en: 'Databases I, plus MongoDB basics', es: 'Bases de Datos I, con nociones de MongoDB' },
  { nome: 'Análise de sistemas', pt: 'Requisitos e modelagem de sistemas', en: 'Requirements and system modeling', es: 'Requisitos y modelado de sistemas' },
  { nome: 'Arduino e C', pt: 'Sistemas Embarcados', en: 'Embedded systems', es: 'Sistemas embebidos' },
  { nome: 'MIT App Inventor', pt: 'Programação de Aplicativos Mobile I', en: 'Mobile app programming I', es: 'Programación de aplicaciones móviles I' },
  { nome: 'Inkscape', pt: 'Design Digital', en: 'Digital design', es: 'Diseño digital' },
  { nome: 'Node.js', pt: 'Usei em um projeto da escola e no curso Introdução a Node.js', en: 'Used in a school project and in an intro course', es: 'Lo usé en un proyecto de la escuela y en un curso de introducción' },
];

export const aprendendo: Item[] = [
  { nome: 'Redes e segurança', pt: 'Internet, protocolos e segurança da informação', en: 'Internet, protocols and information security', es: 'Internet, protocolos y seguridad de la información' },
  { nome: 'Banco de dados', pt: 'Banco de Dados II', en: 'Databases II', es: 'Bases de Datos II' },
  { nome: 'Testes de software', pt: 'Qualidade e teste de software', en: 'Software quality and testing', es: 'Calidad y pruebas de software' },
  { nome: 'Web e mobile', pt: 'Programação Web III e Mobile II', en: 'Web Programming III and Mobile II', es: 'Programación Web III y Móvil II' },
];

const NOMES: Record<string, { en: string; es: string }> = {
  'Lógica e algoritmos': { en: 'Logic and algorithms', es: 'Lógica y algoritmos' },
  'HTML, CSS e JavaScript': { en: 'HTML, CSS and JavaScript', es: 'HTML, CSS y JavaScript' },
  'Análise de sistemas': { en: 'Systems analysis', es: 'Análisis de sistemas' },
  'Arduino e C': { en: 'Arduino and C', es: 'Arduino y C' },
  'Redes e segurança': { en: 'Networks and security', es: 'Redes y seguridad' },
  'Banco de dados': { en: 'Databases', es: 'Bases de datos' },
  'Testes de software': { en: 'Software testing', es: 'Pruebas de software' },
  'Web e mobile': { en: 'Web and mobile', es: 'Web y móvil' },
  'Linux e terminal': { en: 'Linux and the terminal', es: 'Linux y la terminal' },
  'Git e GitHub': { en: 'Git and GitHub', es: 'Git y GitHub' },
  'Redes de computadores': { en: 'Computer networks', es: 'Redes de computadoras' },
  'SQL e PostgreSQL': { en: 'SQL and PostgreSQL', es: 'SQL y PostgreSQL' },
  'Fundamentos de AWS': { en: 'AWS fundamentals', es: 'Fundamentos de AWS' },
  'Prometheus e Grafana': { en: 'Prometheus and Grafana', es: 'Prometheus y Grafana' },
  'Segurança em Cloud': { en: 'Cloud security', es: 'Seguridad en la nube' },
  'Operação e confiabilidade de plataformas': { en: 'Platform operations and reliability', es: 'Operación y confiabilidad de plataformas' },
};
export const itemName = (nome: string, lang: Lang) => (lang === 'pt' ? nome : NOMES[nome]?.[lang] ?? nome);

// Roteiro de estudos definido pelo João (2026-12-07), em ordem de prioridade.
// Nada aqui é conhecimento dominado: é o que ele vai estudar.
// Para marcar progresso, troque o status de um item:
//   'nao' = não comecei · 'estudando' = estudando agora · 'concluido' = terminei
export type StatusEstudo = 'nao' | 'estudando' | 'concluido';
type ItemRoteiro = { nome: string; status: StatusEstudo; termo?: string };
type Fase = Required<Texto> & { itens: ItemRoteiro[] };

export const roteiro: Fase[] = [
  {
    pt: 'Fundamentos', en: 'Foundations', es: 'Fundamentos',
    itens: [
      { nome: 'Linux e terminal', status: 'nao', termo: 'linux' },
      { nome: 'Git e GitHub', status: 'nao', termo: 'git' },
      { nome: 'Bash', status: 'nao', termo: 'bash' },
      { nome: 'Redes de computadores', status: 'nao', termo: 'redes' },
      { nome: 'Python', status: 'nao', termo: 'python' },
    ],
  },
  {
    pt: 'Desenvolvimento e entrega', en: 'Development and delivery', es: 'Desarrollo y entrega',
    itens: [
      { nome: 'Docker', status: 'nao', termo: 'docker' },
      { nome: 'GitHub Actions (CI/CD)', status: 'nao', termo: 'cicd' },
      { nome: 'SQL e PostgreSQL', status: 'nao', termo: 'sql' },
      { nome: 'Fundamentos de AWS', status: 'nao', termo: 'aws' },
    ],
  },
  {
    pt: 'Infraestrutura e observabilidade', en: 'Infrastructure and observability', es: 'Infraestructura y observabilidad',
    itens: [
      { nome: 'Terraform', status: 'nao', termo: 'terraform' },
      { nome: 'Ansible', status: 'nao', termo: 'ansible' },
      { nome: 'Prometheus e Grafana', status: 'nao', termo: 'prometheus' },
    ],
  },
  {
    pt: 'Especialização', en: 'Specialization', es: 'Especialización',
    itens: [
      { nome: 'Kubernetes', status: 'nao', termo: 'kubernetes' },
      { nome: 'OpenTelemetry', status: 'nao', termo: 'opentelemetry' },
      { nome: 'Segurança em Cloud', status: 'nao', termo: 'cloudsec' },
      { nome: 'Operação e confiabilidade de plataformas', status: 'nao', termo: 'sre' },
    ],
  },
];

/** Próximo item do roteiro: o primeiro que ainda não foi concluído. */
export function proximoEstudo() {
  for (const f of roteiro) for (const i of f.itens) if (i.status !== 'concluido') return i;
  return undefined;
}
