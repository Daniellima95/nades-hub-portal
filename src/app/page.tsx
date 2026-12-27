import { ArrowUpRight, Download, Crosshair, Map, Users, Newspaper, ShieldCheck, ChevronRight } from "lucide-react";

const features = [
  { icon: Crosshair, title: "Utilitárias", text: "Encontre smokes, flashes e molotovs para melhorar suas jogadas." },
  { icon: Map, title: "Mapas", text: "Explore mapas e posições de Counter-Strike 2." },
  { icon: Users, title: "Comunidade", text: "Compartilhe conhecimento e descubra contribuições de outros jogadores." },
  { icon: Newspaper, title: "Notícias", text: "Acompanhe novidades do cenário de Counter-Strike 2." },
];

export default function Home() {
  const downloadUrl = process.env.NEXT_PUBLIC_DOWNLOAD_URL || "";
  const version = process.env.NEXT_PUBLIC_APP_VERSION || "Em breve";

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Crosshair size={22}/></span><span>NADES <b>HUB</b></span></a>
        <nav><a href="#recursos">Recursos</a><a href="#sobre">Sobre</a><a href="#download">Download</a></nav>
        <a className="nav-cta" href="#download">Baixar aplicativo <ArrowUpRight size={16}/></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> CENTRAL DE UTILITÁRIAS DE CS2</div>
          <h1>Domine cada<br/><em>pixel do mapa.</em></h1>
          <p className="lead">Conhecimento, precisão e comunidade. Encontre as utilitárias que fazem a diferença nas suas partidas de Counter-Strike 2.</p>
          <div className="hero-actions">
            <a className="button primary" href="#download"><Download size={18}/> Baixar Nades Hub</a>
            <a className="text-link" href="#recursos">Conhecer o portal <ChevronRight size={17}/></a>
          </div>
          <div className="hero-meta"><span><ShieldCheck size={16}/> Download oficial</span><span>Android</span><span>Counter-Strike 2</span></div>
        </div>
        <div className="hero-art" aria-label="Ilustração abstrata de mira tática">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="target"><div className="target-inner"><Crosshair size={82} strokeWidth={1}/></div></div>
          <div className="art-tag tag-top">UTILITY DATABASE <b>01</b></div>
          <div className="art-tag tag-bottom"><span className="pulse"/> PRECISION IS EVERYTHING</div>
          <div className="coord">DUST 2 / 31.07.24</div>
        </div>
      </section>

      <section className="ticker"><span>SMOKES</span><i>✳</i><span>FLASHES</span><i>✳</i><span>MOLotovs</span><i>✳</i><span>MAP KNOWLEDGE</span><i>✳</i><span>COMMUNITY</span></section>

      <section className="section" id="recursos">
        <div className="section-heading"><div><div className="eyebrow">O ECOSSISTEMA</div><h2>Mais que um aplicativo.</h2></div><p>Um ponto de encontro para quem quer aprender, compartilhar e evoluir no CS2.</p></div>
        <div className="feature-grid">{features.map(({icon: Icon,title,text},i)=><article className="feature" key={title}><div className="feature-top"><span>0{i+1}</span><Icon size={23}/></div><h3>{title}</h3><p>{text}</p><span className="feature-arrow"><ArrowUpRight size={18}/></span></article>)}</div>
      </section>

      <section className="download-section" id="download">
        <div><div className="eyebrow">NADES HUB PARA ANDROID</div><h2>Seu próximo round<br/>começa aqui.</h2><p>Baixe o aplicativo pelo canal oficial. A versão e o link serão atualizados quando a nova versão estiver pronta.</p></div>
        <div className="download-card"><div className="download-icon"><Download size={25}/></div><div><b>Nades Hub APK</b><small>Versão: {version}</small><small>Android · Arquivo APK</small></div>{downloadUrl ? <a className="button primary" href={downloadUrl} target="_blank" rel="noreferrer">Baixar APK <ArrowUpRight size={17}/></a> : <span className="button disabled">Download em breve</span>}</div>
      </section>

      <section className="about" id="sobre"><div className="eyebrow">FEITO PARA A COMUNIDADE</div><h2>Conhecimento compartilhado.<br/><em>Jogadas inesquecíveis.</em></h2><p>O Nades Hub reúne ferramentas e conteúdo para ajudar jogadores a entender melhor cada mapa e cada utilitária.</p></section>

      <footer><a className="brand" href="#"><span className="brand-mark"><Crosshair size={20}/></span><span>NADES <b>HUB</b></span></a><span>Projeto independente da comunidade de CS2.</span><span>© {new Date().getFullYear()} Nades Hub</span></footer>
    </main>
  );
}
