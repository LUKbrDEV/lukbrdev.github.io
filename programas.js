/* =========================================================
   LISTA DE PROGRAMAS — edite só este arquivo para
   adicionar, remover ou mudar programas do site.

   cor:    cor do ícone do programa (usada se não houver imagem)
   icone:  imagem do ícone, colocada em public/icones (ex.: "icones/driveboy.svg").
           Se o arquivo não existir, aparece a inicial do nome na cor acima.
   github: "usuario/repositorio" -> o site busca sozinho a última Release
           no GitHub: versão atual, tamanho e o link do instalador (.exe)
   tipo: "gratis"     -> botão "Baixar" baixa direto o instalador da Release;
                         se a busca falhar, usa o link fixo em `download`.
   tipo: "assinatura" -> botão "Mais informações" abre o `site` do programa
   ========================================================= */
export const PROGRAMAS = [
  {
    id: "lukclips",
    icone: "icones/lukclips.svg",
    cor: "#0067c0",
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
    id: "driveboy",
    icone: "icones/driveboy.svg",
    cor: "#0f7b0f",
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
   status: "no-ar" ou "desenvolvimento"
   ========================================================= */
export const SITES = [
  {
    id: "mukiofertas",
    nome: "MukiOfertas",
    icone: "icones/mukiofertas.svg",
    status: "no-ar",
    tipo: "Site de ofertas",
    resumo: "Promoções e cupons das maiores lojas do Brasil, com coleta automática de ofertas, comunidade e grupos no WhatsApp e no Telegram.",
    tecnologias: ["Next.js", "Supabase", "Automação"],
    url: "https://www.mukiofertas.com.br/"
  },
  {
    id: "natassha",
    nome: "Natassha Santos Advocacia",
    icone: "icones/natassha.svg",
    status: "no-ar",
    tipo: "Site institucional",
    resumo: "Site da advogada Natassha Santos, de Paracatu-MG, com visual sofisticado em vinho e dourado e efeitos 3D.",
    tecnologias: ["Next.js", "CSS"],
    url: "https://natasshasantos.adv.br"
  },
  {
    id: "protege-meu-cerrado",
    nome: "Protege meu Cerrado",
    icone: "icones/protege-meu-cerrado.svg",
    status: "desenvolvimento",
    tipo: "Plataforma ambiental",
    resumo: "Plataforma de relatos ambientais do Cerrado, com área para órgãos de segurança parceiros receberem as denúncias e painel administrativo.",
    tecnologias: ["Next.js", "Painel admin"],
    url: ""
  }
];

/* Seus links de contato */
export const CONTATO = {
  github: "https://github.com/LUKbrDEV"
};
