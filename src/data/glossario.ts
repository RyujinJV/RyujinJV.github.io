// Glossário: explicações curtas e simples dos termos técnicos do site.
// Aparecem quando a pessoa toca ou clica no termo sublinhado com pontinhos.
import type { Texto } from '../i18n/ui';

export const glossario: Record<string, Required<Texto>> = {
  devops: {
    pt: 'Jeito de trabalhar que junta quem cria o software e quem cuida dele funcionando, usando automação para entregar mudanças com mais rapidez e segurança.',
    en: 'A way of working that brings together the people who build software and the people who keep it running, using automation to ship changes faster and more safely.',
    es: 'Forma de trabajar que une a quienes crean el software y a quienes lo mantienen funcionando, usando automatización para entregar cambios con más rapidez y seguridad.',
  },
  cloud: {
    pt: 'Computação em nuvem: usar servidores, bancos de dados e outros serviços de empresas como AWS pela internet, em vez de ter as máquinas em casa ou na empresa.',
    en: 'Cloud computing: using servers, databases and other services from companies like AWS over the internet, instead of owning the machines.',
    es: 'Computación en la nube: usar servidores, bases de datos y otros servicios de empresas como AWS por internet, en lugar de tener las máquinas propias.',
  },
  linux: {
    pt: 'Sistema operacional gratuito usado na maioria dos servidores. O terminal é a tela onde se dão comandos digitando.',
    en: 'A free operating system used on most servers. The terminal is the screen where you type commands.',
    es: 'Sistema operativo gratuito usado en la mayoría de los servidores. La terminal es la pantalla donde se escriben comandos.',
  },
  git: {
    pt: 'Git guarda o histórico de cada mudança no código. O GitHub é um site para guardar esse código e trabalhar em equipe.',
    en: 'Git keeps the history of every change to the code. GitHub is a website to store that code and work as a team.',
    es: 'Git guarda el historial de cada cambio en el código. GitHub es un sitio para guardar ese código y trabajar en equipo.',
  },
  bash: {
    pt: 'Linguagem usada no terminal para automatizar tarefas, juntando vários comandos em um script.',
    en: 'A language used in the terminal to automate tasks by putting several commands together in a script.',
    es: 'Lenguaje usado en la terminal para automatizar tareas, juntando varios comandos en un script.',
  },
  redes: {
    pt: 'Como computadores conversam entre si: endereços IP, DNS, portas e protocolos como HTTP.',
    en: 'How computers talk to each other: IP addresses, DNS, ports and protocols like HTTP.',
    es: 'Cómo se comunican las computadoras: direcciones IP, DNS, puertos y protocolos como HTTP.',
  },
  python: {
    pt: 'Linguagem de programação fácil de ler, muito usada para automação e ferramentas de infraestrutura.',
    en: 'An easy-to-read programming language, widely used for automation and infrastructure tools.',
    es: 'Lenguaje de programación fácil de leer, muy usado para automatización y herramientas de infraestructura.',
  },
  docker: {
    pt: 'Ferramenta que empacota um programa com tudo o que ele precisa em um contêiner, para rodar igual em qualquer computador.',
    en: 'A tool that packs a program with everything it needs into a container, so it runs the same on any computer.',
    es: 'Herramienta que empaqueta un programa con todo lo que necesita en un contenedor, para que funcione igual en cualquier computadora.',
  },
  cicd: {
    pt: 'CI/CD é testar e publicar o código automaticamente a cada mudança. O GitHub Actions faz isso direto no GitHub.',
    en: 'CI/CD means testing and releasing code automatically on every change. GitHub Actions does this right inside GitHub.',
    es: 'CI/CD es probar y publicar el código automáticamente con cada cambio. GitHub Actions lo hace directamente en GitHub.',
  },
  sql: {
    pt: 'SQL é a linguagem para guardar e buscar dados em bancos de dados. PostgreSQL é um banco de dados gratuito e muito usado.',
    en: 'SQL is the language to store and query data in databases. PostgreSQL is a free and widely used database.',
    es: 'SQL es el lenguaje para guardar y consultar datos en bases de datos. PostgreSQL es una base de datos gratuita y muy usada.',
  },
  aws: {
    pt: 'Amazon Web Services: a maior empresa de computação em nuvem, com servidores, armazenamento e muitos outros serviços.',
    en: 'Amazon Web Services: the largest cloud provider, with servers, storage and many other services.',
    es: 'Amazon Web Services: el mayor proveedor de nube, con servidores, almacenamiento y muchos otros servicios.',
  },
  terraform: {
    pt: 'Ferramenta para criar servidores e redes escrevendo código, em vez de clicar em painéis. Isso se chama infraestrutura como código.',
    en: 'A tool to create servers and networks by writing code instead of clicking through dashboards. This is called infrastructure as code.',
    es: 'Herramienta para crear servidores y redes escribiendo código, en lugar de hacer clic en paneles. Se llama infraestructura como código.',
  },
  ansible: {
    pt: 'Ferramenta que configura muitos servidores de uma vez, seguindo uma receita escrita em arquivos.',
    en: 'A tool that configures many servers at once by following a recipe written in files.',
    es: 'Herramienta que configura muchos servidores a la vez, siguiendo una receta escrita en archivos.',
  },
  prometheus: {
    pt: 'Prometheus coleta números sobre a saúde de um sistema, como uso de memória. O Grafana mostra esses números em gráficos.',
    en: 'Prometheus collects numbers about a system’s health, like memory use. Grafana shows those numbers as charts.',
    es: 'Prometheus recoge números sobre la salud de un sistema, como el uso de memoria. Grafana muestra esos números en gráficos.',
  },
  kubernetes: {
    pt: 'Sistema que organiza muitos contêineres em vários servidores: liga, desliga, reinicia e distribui o trabalho.',
    en: 'A system that manages many containers across several servers: it starts, stops, restarts and spreads the work.',
    es: 'Sistema que organiza muchos contenedores en varios servidores: los inicia, detiene, reinicia y reparte el trabajo.',
  },
  opentelemetry: {
    pt: 'Padrão aberto para coletar registros, métricas e rastros de um sistema, e entender o que acontece dentro dele.',
    en: 'An open standard to collect logs, metrics and traces from a system, to understand what happens inside it.',
    es: 'Estándar abierto para recoger registros, métricas y trazas de un sistema, y entender lo que pasa dentro de él.',
  },
  cloudsec: {
    pt: 'Proteger sistemas na nuvem: quem pode acessar o quê, guardar senhas com segurança e corrigir falhas.',
    en: 'Protecting systems in the cloud: who can access what, storing secrets safely and fixing weaknesses.',
    es: 'Proteger sistemas en la nube: quién puede acceder a qué, guardar contraseñas con seguridad y corregir fallas.',
  },
  sre: {
    pt: 'Manter plataformas funcionando bem: medir a disponibilidade, reagir a falhas e evitar que elas se repitam.',
    en: 'Keeping platforms running well: measuring availability, responding to failures and preventing them from happening again.',
    es: 'Mantener las plataformas funcionando bien: medir la disponibilidad, responder a fallas y evitar que se repitan.',
  },
};
