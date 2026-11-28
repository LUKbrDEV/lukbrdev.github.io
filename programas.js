/* =========================================================
   LISTA DE PROGRAMAS — edite só este arquivo para
   adicionar, remover ou mudar programas do site.

   cor:    cor do ícone e do brilho da capa
   tags:   etiquetas curtas que aparecem no cartão
   icone:  ícone oficial do projeto: um endereço (https://...) ou um arquivo em
           public/icones (ex.: "icones/driveboy.svg").
   iconeReserva: arquivo usado se o ícone principal não carregar.
           Se nenhum carregar, aparece a inicial do nome na cor acima.
   github: "usuario/repositorio" -> o site busca sozinho a última Release
           no GitHub: versão atual, tamanho e o link do instalador (.exe)
   tipo: "gratis"     -> botão "Baixar" baixa direto o instalador da Release;
                         se a busca falhar, usa o link fixo em `download`.
   tipo: "assinatura" -> botão "Mais informações" abre o `site` do programa
   ========================================================= */
export const PROGRAMAS = [
  {
    id: "lukclips",
    tags: ["Cortes verticais", "Mapa de calor", "Legendas"],
    icone: "https://lukclips.pages.dev/apple-touch-icon.png",
    cor: "#c04fd8",
    iconeReserva: "icones/lukclips.svg",
    nome: "LukClips",
    tipo: "assinatura",
    categoria: "Vídeo",
    resumo: "Fábrica de cortes verticais: cole o link da live e saia com os clipes prontos para postar.",
    descricao:
      "O LukClips transforma lives e vídeos longos em cortes verticais prontos para TikTok, Reels e Shorts. " +
      "Cole o link, a plataforma é detectada sozinha, e o programa monta o corte com a câmera do streamer em cima " +
      "e a gameplay embaixo. Feito para clipadores que querem ganhar dinheiro com cortes.",
    recursos: [
      "Detecção automática da plataforma pelo link",
      "Layout câmera em cima + gameplay embaixo",
      "Mapa de calor e calor do chat para achar os melhores momentos",
      "Legendas e marca d'água",
      "Atualização automática"
    ],
    requisitos: "Windows 10 ou 11 (64 bits)",
    github: "LUKbrDEV/LukClips",
    versao: "3.0.2",
    planos: [
      { nome: "Mensal", preco: "R$ 19,90", detalhe: "por mês, todos os recursos" },
      { nome: "Trimestral", preco: "Ver no site", detalhe: "a cada 3 meses" },
      { nome: "Vitalício", preco: "R$ 139,90", detalhe: "pagamento único, versões beta, suporte prioritário e grupo VIP" }
    ],
    site: "https://lukclips.pages.dev"
  },
   {
    id: "lkgestao",              // sem espaços nem acentos; vira o link #meu-programa
    icone: "icones/lkgestao.png",
    cor: "#f39e01fa",                  // cor do brilho atrás do ícone
    tags: ["Sistema de gestão", "Controle de estoque", "Controle financeiro"],
    nome: "LKgestão",                  // nome do programa
    tipo: "assinatura",                  // ou "assinatura"
    categoria: "Gestão de negócios",              // categoria do programa
    resumo: "Programa de gestão para empresas, com controle de estoque, financeiro e relatórios.",
    descricao: "Gestão completa para empresas, com controle de estoque, financeiro, vendas e relatórios detalhados.",
    recursos: [
      "Controle de estoque com entrada e saída de produtos",
      "Controle financeiro com lançamentos e relatórios",
      "Controle de vendas com pedidos e faturas",
      "Cálculos automáticos de lucro e despesas",
    ],
    requisitos: "Windows 10 ou 11",
    versao: "0.5",
    tamanho: "104 MB",
    download: "",
    github: "https://github.com/LUKbrDEV/lkgestao"   // repositório com Releases: versão e download saem daqui
  },
    {
    id: "Orbita",              // sem espaços nem acentos; vira o link #meu-programa
    icone: "icones/orbita.png",
    cor: "#7e550a7a",                  // cor do brilho atrás do ícone
    tags: ["Otimização", "Limpeza e Fluidez"],
    nome: "Órbita",                  // nome do programa
    tipo: "gratis",                  // ou "assinatura"
    categoria: "Otimização",              // categoria do programa
    resumo: "Programa de otimização e limpeza em nível profundo do Windows, com interface moderna e intuitiva.",
    descricao: "Texto mais completo que aparece na página do programa.",
    recursos: [
      "Efetua limpeza de arquivos temporários e cache e outros",
      "Faz limpeza em nível de sistema, removendo arquivos inúteis e liberando espaço",
      "Otimizador de desempenho, melhorando a fluidez do Windows",
      "Interface moderna e intuitiva, fácil de usar"
    ],
    requisitos: "Windows 10 ou 11",
    versao: "1.0",
    tamanho: "104 MB",
    download: "https://github.com/LUKbrDEV/Orbita/releases/download/V1.1.0/Orbita-Portatil-1.1.0.exe",
    github: "https://github.com/LUKbrDEV/Orbita"   // repositório com Releases: versão e download saem daqui
  },
  {
    id: "driveboy",
    tags: ["Limpeza", "Otimização", "Windows 11"],
    icone: "icones/driveboy.svg",
    cor: "#00c8e0",
    nome: "DriveBoy",
    tipo: "gratis",
    categoria: "Otimização",
    resumo: "Otimizador e limpador para Windows, com visual no estilo Windows 11.",
    descricao:
      "O DriveBoy limpa arquivos temporários, libera espaço e otimiza o Windows. Abre sem pedir administrador " +
      "e só pede elevação nas funções que realmente precisam.",
    recursos: [
      "Limpeza de arquivos temporários e cache",
      "Otimizações do sistema",
      "Pede administrador só quando precisa",
      "Visual moderno no estilo Windows 11"
    ],
    requisitos: "Windows 10 ou 11",
    versao: "1.0",
    tamanho: "75 MB",
    github: "LUKbrDEV/DriveBoy",
    download: "https://github.com/LUKbrDEV/DriveBoy/releases/latest/download/DriveBoy.exe"
  },
  {
    id: "lukrecovery",
    tags: ["Varredura profunda", "HD externo", "Seleção de arquivos"],
    icone: "icones/lukrecovery.svg",
    cor: "#ca5010",
    nome: "LukRecovery",
    tipo: "gratis",
    categoria: "Recuperação",
    resumo: "Recupere arquivos de HDs formatados com varredura profunda.",
    descricao:
      "O LukRecovery reconhece todos os discos conectados (inclusive HD em case USB), faz uma varredura profunda " +
      "e mostra tudo que encontrou. Você escolhe tudo, pastas ou arquivos soltos para recuperar no computador.",
    recursos: [
      "Varredura profunda de discos formatados",
      "Reconhece HDs internos e externos (USB)",
      "Seleção de tudo, pastas ou arquivos",
      "Modo claro e modo escuro"
    ],
    requisitos: "Windows 10 ou 11",
    versao: "2.0",
    tamanho: "68,5 MB",
    github: "LUKbrDEV/LukRecovery",
    download: "https://github.com/LUKbrDEV/LukRecovery/releases/latest/download/LukRecovery-Setup.exe"
  },
  {
    id: "game-launcher",
    tags: ["Steam", "Epic Games", "Monitor de hardware"],
    icone: "icones/game-launcher.svg",
    cor: "#8764b8",
    nome: "Game Launcher",
    tipo: "gratis",
    categoria: "Jogos",
    resumo: "Todos os seus jogos da Steam, Epic e outros num lugar só, com aba de otimização.",
    descricao:
      "Um launcher bonito e fluido que encontra sozinho os jogos da Steam e da Epic, abre a pasta de instalação, " +
      "desinstala jogos e tem uma aba para otimizar o PC. A tela inicial mostra o hardware em tempo real.",
    recursos: [
      "Leitura automática de jogos Steam e Epic",
      "Adicionar, remover e desinstalar jogos",
      "Monitoramento do PC em tempo real",
      "Aba de otimização para jogos",
      "Modo claro e modo escuro"
    ],
    requisitos: "Windows 10 ou 11",
    github: "LUKbrDEV/GameLauncher"
  }
];

/* =========================================================
   SITES QUE VOCÊ DESENVOLVEU — aparecem na seção "Sites"
   status: "no-ar" ou "desenvolvimento" (em desenvolvimento com url mostra "Ver prévia")
   ========================================================= */
export const SITES = [
  {
    id: "mukiofertas",
    cor: "#f07a1a",
    iconeReserva: "icones/mukiofertas.svg",
    nome: "MukiOfertas",
    icone: "https://www.mukiofertas.com.br/apple-icon.png",
    status: "no-ar",
    tipo: "Site de ofertas",
    resumo: "Promoções e cupons das maiores lojas do Brasil, com coleta automática de ofertas, comunidade e grupos no WhatsApp e no Telegram.",
    tecnologias: ["Next.js", "Supabase", "Node.js"],
    url: "https://www.mukiofertas.com.br/"
  },
  {
    id: "natassha",
    cor: "#8a1c3a",
    iconeReserva: "icones/natassha.svg",
    nome: "Natassha Santos Advocacia",
    icone: "https://natasshasantos.adv.br/apple-icon.png",
    status: "no-ar",
    tipo: "Site institucional",
    resumo: "Site da advogada Natassha Santos, de Paracatu-MG, com visual sofisticado em vinho e dourado e efeitos 3D.",
    tecnologias: ["Next.js", "CSS"],
    url: "https://natasshasantos.adv.br"
  },
  {
    id: "lkbarber",
    cor: "#b08a4a",
    nome: "LKBarber",
    icone: "icones/lkbarber.png",
    status: "desenvolvimento",
    tipo: "App de agendamento · assinatura",
    resumo: "Agenda online para barbearias, instalável no celular. O cliente agenda em segundos sem cadastro; dono e barbeiros gerenciam horários e equipe no painel, com cobrança recorrente automática.",
    tecnologias: ["JavaScript", "PWA", "Supabase"],
    url: "https://lukbrdev.github.io/barbearia/"
  },
  {
    id: "protege-meu-cerrado",
    cor: "#1f7a45",
    iconeReserva: "icones/protege-meu-cerrado.svg",
    nome: "Protege meu Cerrado",
    icone: "https://www.protegemeucerrado.com.br/apple-touch-icon.png",
    status: "no-ar",
    tipo: "Plataforma ambiental",
    resumo: "Plataforma de relatos ambientais do Cerrado, com área para órgãos de segurança parceiros receberem as denúncias e painel administrativo.",
    tecnologias: ["Next.js", "React", "Vercel"],
    url: "https://www.protegemeucerrado.com.br/"
  }
];

/* =========================================================
   O QUE VOCÊ FAZ — aparece na seção "Sobre"
   ========================================================= */
export const AREAS = [
  {
    icone: "janela",
    titulo: "Programas para Windows",
    texto: "Aplicativos desktop com interface moderna no estilo Windows 11: otimização do sistema, recuperação de dados, launcher de jogos e edição de vídeo."
  },
  {
    icone: "web",
    titulo: "Sites e plataformas web",
    texto: "Sites institucionais, plataformas com login, painel administrativo e banco de dados, do design à publicação com domínio próprio."
  },
  {
    icone: "robo",
    titulo: "Automação e bots",
    texto: "Robôs que rodam sozinhos em servidor: coleta de dados, integração com APIs de lojas e postagem automática no Telegram e no WhatsApp."
  },
  {
    icone: "video",
    titulo: "Vídeo e conteúdo com IA",
    texto: "Ferramentas que geram cortes e vídeos curtos automaticamente, com narração por inteligência artificial, prontos para TikTok, Reels e Shorts."
  }
];

/* =========================================================
   FERRAMENTAS E TECNOLOGIAS — aparecem na seção "Tecnologias"
   ========================================================= */
export const TECNOLOGIAS = [
  { grupo: "Linguagens", itens: ["JavaScript", "TypeScript", "C#", "Python", "SQL"] },
  { grupo: "Front-end e desktop", itens: ["React", "Next.js", "HTML5", "CSS3", "Vite", "WPF"] },
  { grupo: "Back-end e APIs", itens: ["Node.js", ".NET", "APIs REST", "Webhooks", "WebSockets", "OAuth / JWT"] },
  { grupo: "Banco de dados", itens: ["PostgreSQL", "Supabase", "SQLite", "Redis"] },
  { grupo: "DevOps e infraestrutura", itens: ["Linux", "Docker", "Nginx", "Cloudflare", "Vercel", "CI/CD", "SSH"] },
  { grupo: "Ferramentas", itens: ["Git", "GitHub", "VS Code", "Visual Studio", "Postman", "npm"] }
];

/* Seus links de contato */
export const CONTATO = {
  github: "https://github.com/LUKbrDEV"
};
