// Histórico de mudanças do site (aparece na página "Mudanças no site" e no CHANGELOG.md).
// A mais nova fica no topo.
import type { Texto } from '../i18n/ui';
export type Mudanca = { data: string; versao: string; titulo: Required<Texto>; itens: Required<Texto>[] };

export const mudancas: Mudanca[] = [
  {
    data: '2026-12-07', versao: '0.3',
    titulo: { pt: 'Espanhol e mais ajudas', en: 'Spanish and more help', es: 'Español y más ayudas' },
    itens: [
      { pt: 'Versão em espanhol do site inteiro.', en: 'Spanish version of the whole site.', es: 'Versión en español de todo el sitio.' },
      { pt: 'Menu de comandos (Ctrl + K), lista de atalhos (?) e destaque da seção atual no menu.', en: 'Command menu (Ctrl + K), shortcut list (?) and the current section highlighted in the menu.', es: 'Menú de comandos (Ctrl + K), lista de atajos (?) y la sección actual destacada en el menú.' },
      { pt: 'Perfis prontos de acessibilidade, fonte OpenDyslexic, modo leitura e controle de tamanho do texto.', en: 'Accessibility quick profiles, OpenDyslexic font, reading mode and a text-size slider.', es: 'Perfiles de accesibilidad listos, fuente OpenDyslexic, modo lectura y control de tamaño del texto.' },
      { pt: 'Termos técnicos explicados, versão em linguagem simples do Sobre e opção de continuar de onde parou.', en: 'Explained technical terms, a plain-language About, and an option to continue where you stopped.', es: 'Términos técnicos explicados, una versión en lenguaje sencillo de Sobre mí y la opción de seguir donde te quedaste.' },
      { pt: 'Dragão de rolagem com marcas das seções; clicar na cabeça volta ao topo.', en: 'Scroll dragon with section marks; clicking the head goes back to the top.', es: 'Dragón de desplazamiento con marcas de las secciones; hacer clic en la cabeza vuelve arriba.' },
      { pt: 'Novas páginas: Agora, Como eu trabalho, Links e esta página de mudanças.', en: 'New pages: Now, How I work, Links and this changelog.', es: 'Páginas nuevas: Ahora, Cómo trabajo, Enlaces y esta página de cambios.' },
      { pt: 'Roteiro de estudos com progresso e atividade recente do GitHub.', en: 'Study plan with progress and recent GitHub activity.', es: 'Plan de estudio con progreso y actividad reciente de GitHub.' },
      { pt: 'Testes automáticos, verificação de links e de acessibilidade, fontes e foto mais leves.', en: 'Automated tests, link and accessibility checks, lighter fonts and photo.', es: 'Pruebas automáticas, revisión de enlaces y de accesibilidad, fuentes y foto más livianas.' },
    ],
  },
  {
    data: '2026-12-07', versao: '0.2',
    titulo: { pt: 'Acessibilidade e o dragão de rolagem', en: 'Accessibility and the scroll dragon', es: 'Accesibilidad y el dragón de desplazamiento' },
    itens: [
      { pt: 'Painel de acessibilidade com correção de cores para 8 tipos de daltonismo, Libras (VLibras) e leitura em voz alta.', en: 'Accessibility panel with color correction for 8 types of color blindness, Libras (VLibras) and read-aloud.', es: 'Panel de accesibilidad con corrección de color para 8 tipos de daltonismo, Libras (VLibras) y lectura en voz alta.' },
      { pt: 'O dragão virou a barra de rolagem, do lado direito.', en: 'The dragon became the scrollbar, on the right side.', es: 'El dragón se convirtió en la barra de desplazamiento, del lado derecho.' },
      { pt: 'Página de acessibilidade e manual da marca em inglês.', en: 'Accessibility page and brand guide in English.', es: 'Página de accesibilidad y manual de la marca en inglés.' },
    ],
  },
  {
    data: '2026-12-07', versao: '0.1',
    titulo: { pt: 'Primeira versão', en: 'First version', es: 'Primera versión' },
    itens: [
      { pt: 'Site em português e inglês, com tema céu noturno e céu ao amanhecer.', en: 'Site in Portuguese and English, with night sky and dawn sky themes.', es: 'Sitio en portugués e inglés, con temas de cielo nocturno y cielo del amanecer.' },
      { pt: 'Pode ser instalado como app e funciona sem internet.', en: 'Can be installed as an app and works offline.', es: 'Se puede instalar como app y funciona sin conexión.' },
      { pt: 'Identidade visual com o dragão oriental dourado.', en: 'Brand identity with the golden eastern dragon.', es: 'Identidad visual con el dragón oriental dorado.' },
    ],
  },
];
