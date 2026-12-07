# ryujin.dev · portfólio de João Victor Pires

Site pessoal de João Victor Pires, estudante de Desenvolvimento de Sistemas na Etec de Heliópolis, em formação em DevOps e Cloud.

**No ar:** https://ryujinjv.github.io

Em português, inglês e espanhol. Feito com foco em acessibilidade (WCAG 2.2 AA e eMAG) e com o dragão oriental da marca como barra de rolagem.

## Como rodar no seu computador

Precisa do [Node.js](https://nodejs.org) 22 ou mais novo.

```bash
npm install      # baixa as dependências (só na primeira vez)
npm run dev      # abre o site em http://localhost:4321 e atualiza a cada mudança
npm run build    # gera o site final na pasta dist/ (confere os tipos e aplica a CSP)
npm run preview  # mostra o site gerado, como vai ficar no ar
```

## Testes

```bash
npx playwright install chromium   # só na primeira vez
npm run build
npm test
```

Os testes verificam acessibilidade com o axe em todas as páginas e nos dois temas, a estrutura que o leitor de tela encontra, o painel, o dragão, o menu de comandos, os atalhos, a troca de idioma, o celular e que nenhum telefone aparece no site.

## Onde mudar cada coisa

| O quê | Arquivo |
| --- | --- |
| Textos da interface (PT, EN, ES) | `src/i18n/ui.ts` |
| Conhecimentos e roteiro de estudos (com progresso) | `src/data/conhecimentos.ts` |
| Explicações dos termos técnicos | `src/data/glossario.ts` |
| Cursos e certificados | `src/data/cursos.ts` |
| Projetos (e páginas de estudo de caso) | `src/data/projetos.ts` |
| Repositórios escondidos da lista do GitHub | `src/data/github.ts` |
| Histórico de mudanças | `src/data/mudancas.ts` e `CHANGELOG.md` |
| Página Agora | `src/components/NowPage.astro` |
| Mostrar o currículo | `src/data/flags.ts` (`CV_PUBLICO`) |
| E-mail, GitHub e LinkedIn | `src/data/perfil.ts` |

Para marcar progresso no roteiro, troque o `status` de um item para `'estudando'` ou `'concluido'`.

## Publicação

Cada envio para a branch `main` roda `.github/workflows/deploy.yml`: gera o site, roda os testes e só publica no GitHub Pages se tudo passar. Também há verificação de links (toda segunda-feira), nota do Lighthouse e o Dependabot avisando de atualizações.

### Google Search Console

1. Entre em https://search.google.com/search-console com a sua conta Google e adicione `https://ryujinjv.github.io/` como "Prefixo do URL".
2. Escolha a verificação por **tag HTML** e copie só o código de dentro de `content="..."`.
3. No GitHub, vá em *Settings → Secrets and variables → Actions → Variables* e crie a variável `PUBLIC_GSC_TOKEN` com esse código.
4. Rode o workflow "Publicar site" de novo e clique em "Verificar" no Search Console.
5. Envie o sitemap: `https://ryujinjv.github.io/sitemap-index.xml`.

### Imagens de prévia (redes sociais)

```bash
npm run og   # gera public/images/og/<pagina>-<idioma>.jpg
```

## Privacidade e segurança

- Telefone e endereço nunca entram no site, no currículo ou no cartão de contato.
- Sem cookies e sem ferramentas de rastreamento. Preferências ficam só no navegador de quem visita.
- O VLibras (gov.br) só é carregado se a pessoa ligar no painel.
- Política de segurança de conteúdo (CSP) em todas as páginas: `scripts/csp.mjs`.
- Para avisar de um problema de segurança: `/.well-known/security.txt`.

## Licença

Código sob a licença MIT (`LICENSE`). A foto, a marca do dragão e os textos pessoais não estão incluídos: veja `NOTICE.md`.
