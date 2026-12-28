export const SITE = {
  title: 'Leôncio Rodrigues',
  description:
    'System Design, Arquitetura de Software, Produtos Digitais na Era da IA e Liderança Técnica, com profundidade e na prática.',
  url: 'https://leonciosr.github.io',
  lang: 'pt-BR',
  author: {
    name: 'Leôncio Rodrigues',
    role: 'Engenheiro de software · Staff Engineer · Empreendedor',
    bio: 'Escrevo sobre System Design, Arquitetura de Software, Produtos Digitais na Era da IA e Liderança Técnica, compartilhando o que aprendo no caminho.',
  },
  nav: [
    { label: 'Início', href: '/' },
    { label: 'Trilhas', href: '/trilhas/', requires: 'trilhas' },
    { label: 'Séries', href: '/series/', requires: 'series' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Sobre', href: '/sobre/' },
    { label: 'Contato', href: '/contato/' },
  ],
  social: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/leonciosr' },
    { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/5519996808547' },
    { id: 'x', label: 'X', href: 'https://twitter.com/leonciosr' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/leonciosr' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/leonciosr' },
    { id: 'pinterest', label: 'Pinterest', href: 'https://pinterest.com/leonciodsr' },
  ],
} as const;
