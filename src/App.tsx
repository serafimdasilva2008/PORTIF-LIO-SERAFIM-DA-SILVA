import React, { useState } from 'react';
import {
  Code2,
  Database,
  Smartphone,
  Server,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  CheckCircle2,
  Layers,
  Terminal,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';

interface Project {
  title: string;
  category: string;
  problem: string;
  solution: string;
  highlights: string[];
  techs: string[];
  liveUrl?: string;
  repoUrl?: string;
  imagePlaceholder: string;
}

const PROJECTS: Project[] = [
  {
    title: 'Sistema de Gestão Comercial & Plantões',
    category: 'Aplicação Web Full-Stack • Mobile-First',
    problem:
      'Equipes comerciais perdiam tempo com planilhas descentralizadas, materiais de venda soltos em grupos de mensagens e falta de controle sobre escalas de atendimento.',
    solution:
      'Plataforma web completa com controle de acesso por perfil (Administrador e Corretor), gestão de escalas de plantão, relatórios de atividades e centralização de materiais de venda.',
    highlights: [
      'Interface otimizada para uso rápido em smartphones na rua',
      'Autenticação segura e separação rigorosa de rotas administrativas',
      'Upload e gerenciamento de imagens em nuvem'
    ],
    techs: ['React', 'TypeScript', 'Node.js', 'MySQL', 'Cloudinary'],
    liveUrl: '#', // Coloque o link de demo quando hospedar
    imagePlaceholder: 'Dashboard & Mobile View — Gestão de Equipes'
  },
  {
    title: '[Nome do Projeto 2 — Ex: Sistema de Agendamento]',
    category: 'Projeto Técnico • Gestão & Automação',
    problem:
      'Dificuldade no controle de horários disponíveis, conflitos de agenda e histórico de atendimentos realizados.',
    solution:
      'Sistema web com verificação automática de conflitos de horário, painel administrativo para gestão de disponibilidade e histórico completo de registros.',
    highlights: [
      'Validação inteligente contra conflitos de horários',
      'Painel de controle intuitivo para gestores',
      'Banco de dados relacional estruturado'
    ],
    techs: ['React', 'JavaScript', 'Node.js', 'MySQL'],
    repoUrl: 'https://github.com/seu-usuario/projeto-2',
    imagePlaceholder: 'Tela Principal — Controle de Agendamentos'
  },
  {
    title: '[Nome do Projeto 3 — Ex: Controle de Estoque & Vendas]',
    category: 'Projeto Técnico • Operacional',
    problem:
      'Falta de visibilidade sobre entrada e saída de produtos e dificuldade para gerar relatórios rápidos de movimentação.',
    solution:
      'Aplicação CRUD completa com alertas de estoque mínimo, categorização de itens e exportação de dados operacionais.',
    highlights: [
      'Busca e filtragem instantânea de registros',
      'Controle de permissões por nível de usuário',
      'Layout responsivo para desktop e tablet'
    ],
    techs: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'SQL'],
    repoUrl: 'https://github.com/seu-usuario/projeto-3',
    imagePlaceholder: 'Visão Geral — Painel de Estoque'
  }
];

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Personalize seus links aqui
  const contactInfo = {
    name: '[Seu Nome Completo]',
    role: 'Desenvolvedor Full-Stack',
    whatsappNumber: '5581999999999', // Formato: 55 + DDD + Número
    whatsappMessage: encodeURIComponent(
      'Olá! Vi seu portfólio e gostaria de conversar sobre o desenvolvimento de um sistema.'
    ),
    email: 'seuemail@exemplo.com',
    github: 'https://github.com/seu-usuario',
    linkedin: 'https://linkedin.com/in/seu-usuario'
  };

  const whatsappLink = `https://wa.me/${contactInfo.whatsappNumber}?text=${contactInfo.whatsappMessage}`;

  return (
    <div style={styles.page}>
      {/* NAVBAR */}
      <header style={styles.header}>
        <div style={styles.containerNav}>
          <a href="#" style={styles.logo}>
            <Terminal size={22} color="#38bdf8" />
            <span>
              {contactInfo.name.split(' ')[0]}
              <span style={{ color: '#38bdf8' }}>.dev</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav style={styles.desktopNav}>
            <a href="#sobre" style={styles.navLink}>Sobre</a>
            <a href="#projetos" style={styles.navLink}>Projetos</a>
            <a href="#stack" style={styles.navLink}>Tecnologias</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer" style={styles.navCta}>
              Entrar em contato
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={styles.mobileMenuBtn}
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div style={styles.mobileDropdown}>
            <a href="#sobre" onClick={() => setMobileMenuOpen(false)} style={styles.mobileLink}>
              Sobre
            </a>
            <a href="#projetos" onClick={() => setMobileMenuOpen(false)} style={styles.mobileLink}>
              Projetos
            </a>
            <a href="#stack" onClick={() => setMobileMenuOpen(false)} style={styles.mobileLink}>
              Tecnologias
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              style={{ ...styles.navCta, textAlign: 'center', marginTop: '8px' }}
            >
              Falar no WhatsApp
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section style={styles.heroSection}>
        <div style={styles.container}>
          <div style={styles.badge}>
            <span style={styles.badgeDot} />
            Disponível para projetos sob medida e oportunidades
          </div>

          <h1 style={styles.heroTitle}>
            Transformo processos manuais em{' '}
            <span style={styles.gradientText}>sistemas web rápidos, seguros</span> e fáceis de usar.
          </h1>

          <p style={styles.heroSubtitle}>
            Olá, sou <strong>{contactInfo.name}</strong> — Desenvolvedor Full-Stack com formação
            técnica em Desenvolvimento de Sistemas. Construo aplicações completas do banco de dados
            à interface mobile para ajudar empresas a organizarem suas operações.
          </p>

          <div style={styles.heroActions}>
            <a href="#projetos" style={styles.primaryBtn}>
              Ver Projetos Práticos <ArrowRight size={18} />
            </a>
            <a href={whatsappLink} target="_blank" rel="noreferrer" style={styles.secondaryBtn}>
              <MessageSquare size={18} /> Conversar no WhatsApp
            </a>
          </div>

          <div style={styles.socialRow}>
            <a href={contactInfo.github} target="_blank" rel="noreferrer" style={styles.socialLink}>
              <Github size={20} /> GitHub
            </a>
            <a href={contactInfo.linkedin} target="_blank" rel="noreferrer" style={styles.socialLink}>
              <Linkedin size={20} /> LinkedIn
            </a>
            <a href={`mailto:${contactInfo.email}`} style={styles.socialLink}>
              <Mail size={20} /> {contactInfo.email}
            </a>
          </div>
        </div>
      </section>

      {/* SOBRE / DIFERENCIAIS */}
      <section id="sobre" style={styles.sectionAlt}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Foco em resultado e experiência do usuário</h2>
          <p style={styles.sectionDesc}>
            Com 3 anos de formação técnica intensiva em Desenvolvimento de Sistemas, meu foco vai
            além de escrever código: projeto ferramentas pensadas para quem realmente vai usá-las no
            dia a dia.
          </p>

          <div style={styles.gridThree}>
            <div style={styles.card}>
              <Smartphone size={28} color="#38bdf8" style={{ marginBottom: '12px' }} />
              <h3 style={styles.cardTitle}>Design Mobile-First</h3>
              <p style={styles.cardText}>
                Interfaces rápidas e responsivas que funcionam perfeitamente tanto no celular da
                equipe externa quanto no computador da gestão.
              </p>
            </div>

            <div style={styles.card}>
              <Server size={28} color="#38bdf8" style={{ marginBottom: '12px' }} />
              <h3 style={styles.cardTitle}>Arquitetura & Segurança</h3>
              <p style={styles.cardText}>
                APIs estruturadas, autenticação via tokens, controle de permissões por perfil de
                usuário e proteção de dados sensíveis.
              </p>
            </div>

            <div style={styles.card}>
              <Layers size={28} color="#38bdf8" style={{ marginBottom: '12px' }} />
              <h3 style={styles.cardTitle}>Entrega Ponta a Ponta</h3>
              <p style={styles.cardText}>
                Da modelagem do banco de dados relacional à publicação em nuvem, entregando o
                sistema pronto para operação real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Projetos em Destaque</h2>
          <p style={styles.sectionDesc}>
            Soluções desenvolvidas para resolver problemas reais de organização, controle e
            produtividade.
          </p>

          <div style={styles.projectsList}>
            {PROJECTS.map((project, index) => (
              <article key={index} style={styles.projectCard}>
                {/* Área visual para você substituir pela tag <img> com o print do sistema */}
                <div style={styles.projectPreview}>
                  <Code2 size={36} color="#38bdf8" />
                  <span style={styles.previewLabel}>{project.imagePlaceholder}</span>
                  <span style={styles.previewHint}>
                    (Substitua este bloco por uma &lt;img /&gt; com o print da tela)
                  </span>
                </div>

                <div style={styles.projectContent}>
                  <span style={styles.projectCategory}>{project.category}</span>
                  <h3 style={styles.projectTitle}>{project.title}</h3>

                  <div style={styles.problemSolutionBox}>
                    <p style={styles.psText}>
                      <strong style={{ color: '#f87171' }}>O Problema:</strong> {project.problem}
                    </p>
                    <p style={styles.psText}>
                      <strong style={{ color: '#34d399' }}>A Solução:</strong> {project.solution}
                    </p>
                  </div>

                  <ul style={styles.highlightsList}>
                    {project.highlights.map((item, idx) => (
                      <li key={idx} style={styles.highlightItem}>
                        <CheckCircle2 size={16} color="#38bdf8" style={{ flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={styles.techTags}>
                    {project.techs.map((tech, idx) => (
                      <span key={idx} style={styles.techTag}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div style={styles.projectLinks}>
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={styles.primaryBtnSmall}
                      >
                        Ver Demonstração <ExternalLink size={15} />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={styles.secondaryBtnSmall}
                      >
                        <Github size={15} /> Código no GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STACK TECNOLÓGICA */}
      <section id="stack" style={styles.sectionAlt}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Tecnologias & Ferramentas</h2>
          <p style={styles.sectionDesc}>
            Conjunto de tecnologias modernas que utilizo para construir aplicações escaláveis e de
            fácil manutenção.
          </p>

          <div style={styles.gridThree}>
            <div style={styles.card}>
              <h3 style={styles.stackHeading}>
                <Code2 size={20} color="#38bdf8" /> Front-End
              </h3>
              <div style={styles.stackTagsWrap}>
                {['React', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Design Responsivo', 'Vite'].map(
                  (item) => (
                    <span key={item} style={styles.stackPill}>
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            <div style={styles.card}>
              <h3 style={styles.stackHeading}>
                <Server size={20} color="#38bdf8" /> Back-End
              </h3>
              <div style={styles.stackTagsWrap}>
                {['Node.js', 'Express', 'APIs REST', 'Autenticação JWT / Bearer', 'Regras de Negócio'].map(
                  (item) => (
                    <span key={item} style={styles.stackPill}>
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            <div style={styles.card}>
              <h3 style={styles.stackHeading}>
                <Database size={20} color="#38bdf8" /> Banco & Infraestrutura
              </h3>
              <div style={styles.stackTagsWrap}>
                {['MySQL', 'Modelagem Relacional', 'Git & GitHub', 'Cloudinary', 'Deploy em Nuvem'].map(
                  (item) => (
                    <span key={item} style={styles.stackPill}>
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL / RODAPÉ */}
      <footer style={styles.footer}>
        <div style={styles.container}>
          <div style={styles.ctaBox}>
            <h2 style={styles.ctaTitle}>Precisa tirar um sistema do papel?</h2>
            <p style={styles.ctaText}>
              Vamos conversar sobre como organizar os processos da sua empresa com uma aplicação
              sob medida.
            </p>
            <a href={whatsappLink} target="_blank" rel="noreferrer" style={styles.primaryBtn}>
              <MessageSquare size={18} /> Iniciar Conversa no WhatsApp
            </a>
          </div>

          <div style={styles.footerBottom}>
            <span>
              © {new Date().getFullYear()} {contactInfo.name}. Todos os direitos reservados.
            </span>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a href={contactInfo.github} target="_blank" rel="noreferrer" style={styles.footerLink}>
                GitHub
              </a>
              <a href={contactInfo.linkedin} target="_blank" rel="noreferrer" style={styles.footerLink}>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ESTILOS INLINE RESPONSIVOS E AUTOCONTIDOS */
const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#090d16',
    color: '#f1f5f9',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    lineHeight: 1.6,
    margin: 0
  },
  container: {
    maxWidth: '1080px',
    margin: '0 auto',
    padding: '0 20px'
  },
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    backgroundColor: 'rgba(9, 13, 22, 0.88)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid #1e293b'
  },
  containerNav: {
    maxWidth: '1080px',
    margin: '0 auto',
    padding: '16px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#f8fafc',
    textDecoration: 'none'
  },
  desktopNav: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px'
  },
  navLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: 500
  },
  navCta: {
    backgroundColor: '#0284c7',
    color: '#ffffff',
    padding: '8px 16px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: 600
  },
  mobileMenuBtn: {
    display: 'none', // Pode ser ativado via media query no index.css se desejar
    background: 'none',
    border: 'none',
    color: '#f8fafc',
    cursor: 'pointer'
  },
  mobileDropdown: {
    display: 'flex',
    flexDirection: 'column',
    padding: '16px 20px',
    backgroundColor: '#0f172a',
    borderBottom: '1px solid #1e293b',
    gap: '12px'
  },
  mobileLink: {
    color: '#cbd5e1',
    textDecoration: 'none',
    fontSize: '1rem'
  },
  heroSection: {
    padding: '84px 0 72px',
    borderBottom: '1px solid #1e293b'
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    border: '1px solid rgba(56, 189, 248, 0.25)',
    color: '#38bdf8',
    padding: '6px 14px',
    borderRadius: '999px',
    fontSize: '0.85rem',
    fontWeight: 500,
    marginBottom: '24px'
  },
  badgeDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#34d399'
  },
  heroTitle: {
    fontSize: 'clamp(2rem, 5vw, 3.25rem)',
    fontWeight: 800,
    lineHeight: 1.15,
    letterSpacing: '-0.02em',
    marginBottom: '20px',
    maxWidth: '820px'
  },
  gradientText: {
    background: 'linear-gradient(90deg, #38bdf8, #818cf8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  heroSubtitle: {
    fontSize: '1.1rem',
    color: '#94a3b8',
    maxWidth: '680px',
    marginBottom: '32px'
  },
  heroActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '14px',
    marginBottom: '36px'
  },
  primaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#0284c7',
    color: '#ffffff',
    padding: '12px 22px',
    borderRadius: '8px',
    fontWeight: 600,
    textDecoration: 'none',
    fontSize: '0.98rem'
  },
  secondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    border: '1px solid #334155',
    padding: '12px 22px',
    borderRadius: '8px',
    fontWeight: 600,
    textDecoration: 'none',
    fontSize: '0.98rem'
  },
  socialRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px'
  },
  socialLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '0.92rem'
  },
  section: {
    padding: '72px 0'
  },
  sectionAlt: {
    padding: '72px 0',
    backgroundColor: '#0d1320',
    borderTop: '1px solid #1e293b',
    borderBottom: '1px solid #1e293b'
  },
  sectionTitle: {
    fontSize: '1.85rem',
    fontWeight: 700,
    marginBottom: '10px',
    color: '#f8fafc'
  },
  sectionDesc: {
    color: '#94a3b8',
    maxWidth: '640px',
    marginBottom: '40px',
    fontSize: '1.02rem'
  },
  gridThree: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px'
  },
  card: {
    backgroundColor: '#111827',
    border: '1px solid #1f2937',
    borderRadius: '12px',
    padding: '24px'
  },
  cardTitle: {
    fontSize: '1.15rem',
    fontWeight: 600,
    marginBottom: '8px',
    color: '#f8fafc'
  },
  cardText: {
    color: '#94a3b8',
    fontSize: '0.95rem',
    margin: 0
  },
  projectsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px'
  },
  projectCard: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    backgroundColor: '#111827',
    border: '1px solid #1f2937',
    borderRadius: '14px',
    overflow: 'hidden'
  },
  projectPreview: {
    backgroundColor: '#0f172a',
    borderRight: '1px solid #1f2937',
    minHeight: '240px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    textAlign: 'center',
    gap: '10px'
  },
  previewLabel: {
    fontWeight: 600,
    color: '#e2e8f0',
    fontSize: '1rem'
  },
  previewHint: {
    fontSize: '0.8rem',
    color: '#64748b'
  },
  projectContent: {
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  projectCategory: {
    fontSize: '0.8rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: '#38bdf8'
  },
  projectTitle: {
    fontSize: '1.35rem',
    fontWeight: 700,
    margin: 0,
    color: '#f8fafc'
  },
  problemSolutionBox: {
    backgroundColor: '#090d16',
    padding: '14px 16px',
    borderRadius: '8px',
    border: '1px solid #1e293b',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  psText: {
    margin: 0,
    fontSize: '0.92rem',
    color: '#cbd5e1'
  },
  highlightsList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  highlightItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.9rem',
    color: '#94a3b8'
  },
  techTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '4px'
  },
  techTag: {
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    color: '#38bdf8',
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '0.8rem',
    fontWeight: 600
  },
  projectLinks: {
    display: 'flex',
    gap: '12px',
    marginTop: '8px'
  },
  primaryBtnSmall: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#0284c7',
    color: '#fff',
    padding: '8px 14px',
    borderRadius: '6px',
    fontSize: '0.85rem',
    fontWeight: 600,
    textDecoration: 'none'
  },
  secondaryBtnSmall: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#1e293b',
    color: '#e2e8f0',
    padding: '8px 14px',
    borderRadius: '6px',
    fontSize: '0.85rem',
    fontWeight: 600,
    textDecoration: 'none'
  },
  stackHeading: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '1.1rem',
    marginBottom: '16px',
    color: '#f8fafc'
  },
  stackTagsWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  stackPill: {
    backgroundColor: '#1e293b',
    color: '#cbd5e1',
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '0.85rem'
  },
  footer: {
    padding: '64px 0 32px'
  },
  ctaBox: {
    backgroundColor: '#111827',
    border: '1px solid #1e293b',
    borderRadius: '16px',
    padding: '40px 24px',
    textAlign: 'center',
    marginBottom: '48px'
  },
  ctaTitle: {
    fontSize: '1.65rem',
    fontWeight: 700,
    marginBottom: '10px'
  },
  ctaText: {
    color: '#94a3b8',
    maxWidth: '520px',
    margin: '0 auto 24px'
  },
  footerBottom: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    borderTop: '1px solid #1e293b',
    paddingTop: '24px',
    color: '#64748b',
    fontSize: '0.88rem'
  },
  footerLink: {
    color: '#94a3b8',
    textDecoration: 'none'
  }
};

export default App;