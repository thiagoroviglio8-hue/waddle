import { useState } from 'react';
import { Activity, ArrowUpRight, Bot, Box, Cpu, Github, HardDrive, Layers3, LockKeyhole, Menu, Network, Plus, Server, Settings2, ShieldCheck, Terminal, X, Zap } from 'lucide-react';

const runtimes = ['Node.js', 'Python', 'Java', 'PHP', 'Ruby', 'Go'];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Resumen');
  const nav = [
    { name: 'Resumen', icon: Layers3 },
    { name: 'Aplicaciones', icon: Bot },
    { name: 'Recursos', icon: Cpu },
    { name: 'Ajustes', icon: Settings2 },
  ];

  return (
    <div className="app-shell">
      <aside className={menuOpen ? 'sidebar open' : 'sidebar'}>
        <a className="brand" href="#"><span className="brand-mark"><Zap size={19} /></span><span>ZENTRY<span className="brand-light">HOST</span><small>PRIVATE CONTROL PANEL</small></span></a>
        <div className="side-label">MENÚ PRINCIPAL</div>
        <nav>{nav.map(({name, icon: Icon}) => <button key={name} className={active === name ? 'nav-item selected' : 'nav-item'} onClick={() => {setActive(name); setMenuOpen(false);}}><Icon size={17}/>{name}</button>)}</nav>
        <div className="sidebar-bottom"><div className="secure-icon"><ShieldCheck size={17}/></div><strong>Espacio privado</strong><p>Panel diseñado para uso personal. El acceso real se habilitará al conectar la autenticación.</p><span className="status-pill"><i/> Fase de desarrollo</span></div>
      </aside>

      {menuOpen && <button className="scrim" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)} />}
      <main className="main">
        <header className="topbar"><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">{menuOpen ? <X/> : <Menu/>}</button><div className="crumb">ZentryHost <span>/</span> {active}</div><div className="top-actions"><span className="private-tag"><LockKeyhole size={13}/> ADMINISTRACIÓN PRIVADA</span><div className="avatar">Z</div></div></header>
        <section className="content">
          <div className="welcome-row"><div><div className="eyebrow"><span/> TU CENTRO DE CONTROL</div><h1>{active === 'Resumen' ? 'Todo bajo control.' : active}</h1><p className="subtitle">Administra tus aplicaciones desde un único lugar.</p></div><button className="primary-button" onClick={() => setActive('Aplicaciones')}><Plus size={17}/> Nueva aplicación</button></div>

          <div className="notice"><div className="notice-icon"><Activity size={18}/></div><div><strong>Tu panel está en preparación</strong><p>Esta es la primera interfaz visual de ZentryHost. Las métricas y acciones se conectarán cuando esté listo el backend.</p></div><span className="notice-label">PREVIEW</span></div>

          <div className="section-heading"><div><h2>Vista general</h2><p>Estado inicial del espacio de trabajo</p></div><span className="muted-label">DATOS DE EJEMPLO</span></div>
          <div className="stats-grid">
            <article className="stat-card"><div className="stat-top"><span>Aplicaciones</span><Bot size={17}/></div><div className="stat-value">0 <small>/ —</small></div><div className="stat-foot">Todavía no hay instancias conectadas</div></article>
            <article className="stat-card"><div className="stat-top"><span>Uso de CPU</span><Cpu size={17}/></div><div className="stat-value">— <small>%</small></div><div className="stat-foot">Esperando conexión con el servidor</div></article>
            <article className="stat-card"><div className="stat-top"><span>Memoria RAM</span><HardDrive size={17}/></div><div className="stat-value">— <small>GB</small></div><div className="stat-foot">Métricas aún no disponibles</div></article>
            <article className="stat-card"><div className="stat-top"><span>Estado del nodo</span><Server size={17}/></div><div className="stat-value state-value"><i/> Sin conectar</div><div className="stat-foot">El servidor de ejecución se configurará aparte</div></article>
          </div>

          <div className="lower-grid">
            <section className="panel-card"><div className="panel-title"><div><h2>Entornos disponibles</h2><p>Lenguajes previstos para tus aplicaciones</p></div><Network size={18}/></div><div className="runtime-list">{runtimes.map((r, i) => <div className="runtime" key={r}><span className="runtime-dot">{r.slice(0,1)}</span><strong>{r}</strong><span className="planned">PLANIFICADO</span></div>)}</div></section>
            <section className="panel-card"><div className="panel-title"><div><h2>Próximos pasos</h2><p>Preparación del proyecto</p></div><Terminal size={18}/></div><div className="check-list"><div><span className="check done">✓</span><span><strong>Crear la web inicial</strong><small>Interfaz preparada para Vercel</small></span></div><div><span className="check">2</span><span><strong>Desarrollar el backend</strong><small>API privada para administrar instancias</small></span></div><div><span className="check">3</span><span><strong>Preparar el servidor</strong><small>Contenedores aislados y límites de recursos</small></span></div><div><span className="check">4</span><span><strong>Conectar métricas y consola</strong><small>Estado real, logs y controles</small></span></div></div></section>
          </div>
          <footer><span>© {new Date().getFullYear()} ZentryHost</span><span>Construido para administración privada <ArrowUpRight size={13}/></span><a href="https://github.com/thiagoroviglio8-hue/waddle" target="_blank" rel="noreferrer"><Github size={14}/> GitHub</a></footer>
        </section>
      </main>
    </div>
  );
}

export default App;
