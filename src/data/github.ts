// Configuração da lista "Atividade no GitHub".
// A lista é buscada na API pública do GitHub quando o site é gerado (build).
// Nunca aparecem: forks, repositórios arquivados, privados, nada com "sigep" no nome
// e os nomes colocados em `esconder`.
export const github = {
  usuario: 'RyujinJV',
  maximo: 6,
  /** Nomes exatos de repositórios que não devem aparecer no site. */
  esconder: [] as string[],
  /** Qualquer repositório cujo nome bata com estes padrões fica fora. */
  padroesBloqueados: [/sigep/i],
};
