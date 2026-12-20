import React, { useState } from 'react';
import {
  Code2,
  Database,
  Smartphone,
  Server,
  ExternalLink,
  Mail,
  MessageSquare,
  CheckCircle2,
  Layers,
  Terminal,
  Menu,
  X,
  ArrowRight,
  Trophy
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
  image?: string;
  imagePlaceholder: string;
}

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const PROJECTS: Project[] = [
  {
    title: 'Sistema de Gestão Comercial & Plantões (AWA Construtora)',
    category: 'Aplicação Web Full-Stack • Mobile-First',
    problem:
      'Equipes comerciais perdiam tempo com planilhas descentralizadas, materiais de venda soltos em grupos de mensagens e falta de controle sobre escalas de atendimento.',
    solution:
      'Plataforma web completa com controle de acesso por perfil (Administrador e Corretor), calendário interativo de escalas de plantão, gestão de empreendimentos e centralização de materiais de venda.',
    highlights: [
      'Calendário visual com status em tempo real de vagas disponíveis e ocupadas',
      'Autenticação segura e separação rigorosa de rotas administrativas',
      'Upload e gerenciamento de imagens em nuvem (Cloudinary)'
    ],
    techs: ['React', 'TypeScript', 'Node.js', 'MySQL', 'Cloudinary'],
    liveUrl: '#',
    repoUrl: 'https://github.com/serafimdasilva2008',
    image: '/PAINEL AWA CONSTRUTORA.png',
    imagePlaceholder: 'Dashboard & Mobile View — Gestão de Equipes'
  },
  {
    title: 'Integra Escolar (Projeto Acadêmico)',
    category: 'Projeto Técnico • Gestão & Comunicação Escolar',
    problem:
      'Processos manuais e descentralizados para o envio de atestados médicos e autorização de saída antecipada de estudantes geravam atrasos e falta de histórico confiável.',
    solution:
      'Portal web voltado a responsáveis e gestão escolar que centraliza o envio de documentos (PDF/imagem), solicitações de liberação e histórico completo de ações.',
    highlights: [
      'Fluxo simples para envio de atestados e justificativas em PDF ou imagem',
      'Autorização de saída antecipada com confirmação da escola',
      'Registro centralizado em histórico e gestão de estudantes vinculados'
    ],
    techs: ['React', 'JavaScript', 'Node.js', 'MySQL'],
    image: '/INTEGRA ESCOLAR INTERFACE.png',
    imagePlaceholder: 'Tela Principal — Integra Escolar'
  },
  {
    title: 'CONFRA 2026 — Campeonato Interno de Futebol',
    category: 'Projeto Sob Demanda • Caruaru - PE',
    problem:
      'A organização e os participantes dependiam de atualizações manuais demoradas para acompanhar classificação, placares, artilharia e cartões durante o torneio.',
    solution:
      'Sistema web para gestão completa de campeonato em pontos corridos, com atualização automática da tabela de classificação, controle de súmula, histórico de partidas e estatísticas individuais.',
    highlights: [
      'Regras automatizadas (3 pts vitória normal, 2 pts pênaltis, 0 derrota)',
      'Abas de Classificação, Destaques, Cadastros, Súmula, Histórico e Premiações',
      'Filtro instantâneo de jogadores por nome, time e posição'
    ],
    techs: ['React', 'JavaScript', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/serafimdasilva2008',
    image: '/CONFRA 2026 AT.png',
    imagePlaceholder: 'Tabela & Estatísticas — CONFRA 2026'
  }
];

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const contactInfo = {
    name: 'Serafim',
    role: 'Desenvolvedor Full-Stack',
    whatsappNumber: '5581974017919',
    whatsappMessage: encodeURIComponent(
      'Olá! Vi seu portfólio e gostaria de conversar sobre o desenvolvimento de um sistema.'
    ),
    email: 'serafimdasilva2008@gmail.com',
    github: 'https://github.com/serafimdasilva2008',
    linkedin: 'https://www.linkedin.com/in/serafim-da-silva-131976456/'
  };

  const whatsappLink = `https://wa.me/${contactInfo.whatsappNumber}?text=${contactInfo.whatsappMessage}`;

  return (
    <div style={styles.page}>
      {/* NAVBAR */}
      <header style={styles.header}>
        <div style={styles.containerNav}>
          <a href="#" style={styles.logo}>
            <img
              src="/SERAFIM PERFIL.jpeg"
              alt={contactInfo.name}
              style={styles.profileAvatar}
            />
            <Terminal size={22} color="#38bdf8" />
            <span>
              {contactInfo.name.split(' ')[0]}
              <span style={{ color: '#38bdf8' }}>.dev</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="desktop-nav">
            <a href="#sobre" style={styles.navLink}>Sobre</a>
            <a href="#projetos" style={styles.navLink}>Projetos</a>
            <a href="#stack" style={styles.navLink}>Tecnologias</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer" style={styles.navCta}>
              Entrar em contato
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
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
      <section className="hero-section" style={styles.heroSection}>
        <div style={styles.container}>
          <div className="hero-layout">
            {/* Texto à esquerda */}
            <div className="hero-text">
              <div style={styles.badge}>
                <span style={styles.badgeDot} />
                Disponível para projetos sob medida e oportunidades
              </div>

              <h1 style={styles.heroTitle}>
                Transformando processos manuais em{' '}
                <span style={styles.gradientText}>sistemas web rápidos, seguros</span> e fáceis de usar.
              </h1>

              <p style={styles.heroSubtitle}>
                Olá, sou <strong>{contactInfo.name}</strong> — Desenvolvedor Full-Stack com formação
                técnica em Desenvolvimento de Sistemas. Atuando em aplicações do banco de dados
                à interfaces mobile para ajudar empresas a organizarem suas operações.
              </p>

              <div className="hero-actions" style={styles.heroActions}>
                <a href="#projetos" style={styles.primaryBtn}>
                  Ver Projetos Práticos <ArrowRight size={18} />
                </a>
                <a href={whatsappLink} target="_blank" rel="noreferrer" style={styles.secondaryBtn}>
                  <MessageSquare size={18} /> Conversar no WhatsApp
                </a>
              </div>

              <div className="hero-social-row" style={styles.socialRow}>
                <a href={contactInfo.github} target="_blank" rel="noreferrer" style={styles.socialLink}>
                  <GithubIcon size={20} /> GitHub
                </a>
                <a href={contactInfo.linkedin} target="_blank" rel="noreferrer" style={styles.socialLink}>
                  <LinkedinIcon size={20} /> LinkedIn
                </a>
                <a href={`mailto:${contactInfo.email}`} style={styles.socialLink}>
                  <Mail size={20} /> {contactInfo.email}
                </a>
              </div>
            </div>

            {/* Foto grande flutuante à direita (link para o GitHub) */}
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noreferrer"
              className="hero-photo-link"
              title="Ver perfil no GitHub"
            >
              <img
                src="/SERAFIM FOTO PRINCIPAL.jpeg"
                alt={`Foto de ${contactInfo.name}`}
                className="hero-photo-img"
              />
            </a>
          </div>
        </div>
      </section>

      {/* SOBRE / DIFERENCIAIS */}
      <section id="sobre" className="section-block" style={styles.sectionAlt}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Foco em{' '}
            <span style={styles.gradientText}>Resultados</span> e na Experiência do Usuário</h2>
          <p style={styles.sectionDesc}>
            Com 3 anos de formação técnica em Desenvolvimento de Sistemas e medalhas em
            olimpíadas nacionais, uno raciocínio lógico a uma visão prática de produto e mercado.
          </p>

          <div style={styles.gridThree}>
            <div className="hover-card" style={styles.card}>
              <Smartphone size={28} color="#38bdf8" style={{ marginBottom: '12px' }} />
              <h3 style={styles.cardTitle}>Design Mobile-First</h3>
              <p style={styles.cardText}>
                Interfaces rápidas e responsivas que funcionam perfeitamente tanto no celular da
                equipe externa quanto no computador da gestão.
              </p>
            </div>

            <div className="hover-card" style={styles.card}>
              <Server size={28} color="#38bdf8" style={{ marginBottom: '12px' }} />
              <h3 style={styles.cardTitle}>Arquitetura & Segurança</h3>
              <p style={styles.cardText}>
                APIs estruturadas, autenticação via tokens, controle de permissões por perfil de
                usuário e proteção de dados sensíveis.
              </p>
            </div>

            <div className="hover-card" style={styles.card}>
              <Layers size={28} color="#38bdf8" style={{ marginBottom: '12px' }} />
              <h3 style={styles.cardTitle}>Entrega Ponta a Ponta</h3>
              <p style={styles.cardText}>
                Da modelagem do banco de dados relacional à publicação em nuvem, entregando o
                sistema pronto para operação real.
              </p>
            </div>

            <div className="hover-card" style={styles.card}>
              <Trophy size={28} color="#fbbf24" style={{ marginBottom: '12px' }} />
              <h3 style={styles.cardTitle}>Medalhista Nacional</h3>
              <p style={styles.cardText}>
                Reconhecimento em olimpíadas científicas nacionais, como OBMEP, ONC e OP. Como comprovação para base analítica,
                disciplina e resolução de problemas sob pressão.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="section-block" style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Projetos em Destaque</h2>
          <p style={styles.sectionDesc}>
            Soluções desenvolvidas para resolver problemas reais de organização, controle e
            produtividade.
          </p>

          <div style={styles.projectsList}>
            {PROJECTS.map((project, index) => (
              <article key={index} className="hover-card project-card" style={styles.projectCard}>
                <div
                  className="project-preview"
                  style={{
                    ...styles.projectPreview,
                    padding: project.image ? 0 : '24px',
                    overflow: 'hidden'
                  }}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        minHeight: '220px',
                        objectFit: 'cover',
                        display: 'block'
                      }}
                    />
                  ) : (
                    <>
                      <Code2 size={36} color="#38bdf8" />
                      <span style={styles.previewLabel}>{project.imagePlaceholder}</span>
                    </>
                  )}
                </div>

                <div className="project-content" style={styles.projectContent}>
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
                        <GithubIcon size={15} /> Código no GitHub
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
      <section id="stack" className="section-block" style={styles.sectionAlt}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Tecnologias & Ferramentas</h2>
          <p style={styles.sectionDesc}>
            Conjunto de tecnologias modernas que utilizo para construir aplicações escaláveis e de
            fácil manutenção.
          </p>

          <div style={styles.gridThree}>
            <div className="hover-card" style={styles.card}>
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

            <div className="hover-card" style={styles.card}>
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

            <div className="hover-card" style={styles.card}>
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
          <div className="cta-box" style={styles.ctaBox}>
            <h2 style={styles.ctaTitle}>Precisa tirar um sistema do papel?</h2>
            <p style={styles.ctaText}>
              Vamos conversar sobre como organizar os processos da sua empresa com uma aplicação
              sob medida.
            </p>
            <a href={whatsappLink} target="_blank" rel="noreferrer" style={styles.primaryBtn}>
              <MessageSquare size={18} /> Iniciar Conversa no WhatsApp
            </a>
          </div>

          <div className="footer-bottom" style={styles.footerBottom}>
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
  profileAvatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    objectFit: 'cover',
    objectPosition: '70% 35%',
    border: '2px solid #38bdf8',
    flexShrink: 0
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
    backgroundColor: '#34d399',
    flexShrink: 0
  },
  heroTitle: {
    fontSize: 'clamp(1.85rem, 5vw, 3.25rem)',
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
    fontSize: '1.05rem',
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
    fontSize: '0.92rem',
    wordBreak: 'break-all'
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
    fontSize: 'clamp(1.5rem, 4vw, 1.85rem)',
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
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
    alignItems: 'flex-start',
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
    flexWrap: 'wrap',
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