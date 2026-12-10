import { useState } from 'react';
import {
  Activity, ArrowUpRight, Bot, Cpu, Github, HardDrive, Layers3,
  LockKeyhole, Menu, Network, Plus, Server, Settings2, ShieldCheck,
  Terminal, X, Zap, AlertTriangle, CircleHelp
} from 'lucide-react';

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

  const selectPage = (name) => {
    setActive(name);
    setMenuOpen(false);
  };

  const pageCopy = {
    Resumen: ['Todo bajo control.', 'Estado general del panel y del nodo de ejecución.'],
    Aplicaciones: ['Tus aplicaciones', 'Aquí aparecerán tus bots y aplicaciones cuando se conecte el backend.'],
    Recursos: ['Recursos del servidor', 'Las métricas reales estarán disponibles al conectar el nodo.'],
    Ajustes: ['Configuración', 'Preferencias y seguridad de tu espacio privado.'],
  };

  const [heading, description] = pageCopy[active];

  return (
    <div className="app-shell">
      <aside className={menuOpen ? 'sidebar open' : 'sidebar'}>
        <a className="brand" href="#inicio" onClick={() => selectPage('Resumen')}>
          <span className="brand-mark"><Zap size={19} /></span>
          <span>ZENTRY<span className="brand-light">HOST</span><small>PRIVATE CONTROL PANEL</small></span>
        </a>
        <div className="side-label">MENÚ PRINCIPAL</div>
        <nav aria-label="Navegación principal">
          {nav.map(({ name, icon: Icon }) => (
            <button key={name} type="button" aria-current={active === name ? 'page' : undefined}
              className={active === name ? 'nav-item selected' : 'nav-item'}
              onClick={() => selectPage(name)}>
              <Icon size={17} />{name}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-icon"><ShieldCheck size={17} /></div>
          <strong>Espacio privado</strong>
          <p>La autenticación todavía no está implementada. No uses este panel para administrar servicios reales hasta protegerlo.</p>
          <span className="status-pill"><i /> Fase de desarrollo</span>
        </div>
      </aside>

      {menuOpen && <button className="scrim" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)} />}
      <main className="main" id="inicio">
        <header className="topbar">
          <button className="mobile-menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}>
            {menuOpen ? <X /> : <Menu />}
          </button>
          <div className="crumb">ZentryHost <span>/</span> {active}</div>
          <div className="top-actions">
            <span className="private-tag"><LockKeyhole size={13} /> ADMINISTRACIÓN PRIVADA</span>
            <div className="avatar" aria-label="Perfil de administrador">Z</div>
          </div>
        </header>

        <section className="content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><span /> TU CENTRO DE CONTROL</div>
              <h1>{heading}</h1>
              <p className="subtitle">{description}</p>
            </div>
            {active === 'Aplicaciones' && (
              <button className="primary-button" type="button" onClick={() => window.alert('La creación de aplicaciones estará disponible cuando se implemente y asegure el backend.')}>
                <Plus size={17} /> Nueva aplicación
              </button>
            )}
          </div>

          <div className="notice" role="status">
            <div className="notice-icon"><AlertTriangle size={18} /></div>
            <div>
              <strong>Panel visual: backend todavía desconectado</strong>
              <p>Los datos son de muestra. No hay inicio de sesión, ejecución de bots, consola ni métricas reales conectadas.</p>
            </div>
            <span className="notice-label">PREVIEW</span>
          </div>

          {active === 'Resumen' && <>
            <div className="section-heading">
              <div><h2>Vista general</h2><p>Estado actual de la instalación</p></div>
              <span className="muted-label">SIN DATOS REALES</span>
            </div>
            <div className="stats-grid">
              <article className="stat-card"><div className="stat-top"><span>Aplicaciones</span><Bot size={17} /></div><div className="stat-value">0 <small>/ —</small></div><div className="stat-foot">No hay instancias conectadas</div></article>
              <article className="stat-card"><div className="stat-top"><span>Uso de CPU</span><Cpu size={17} /></div><div className="stat-value">— <small>%</small></div><div className="stat-foot">Esperando conexión con el nodo</div></article>
              <article className="stat-card"><div className="stat-top"><span>Memoria RAM</span><HardDrive size={17} /></div><div className="stat-value">— <small>GB</small></div><div className="stat-foot">Métricas aún no disponibles</div></article>
              <article className="stat-card"><div className="stat-top"><span>Estado del nodo</span><Server size={17} /></div><div className="stat-value state-value"><i /> Sin conectar</div><div className="stat-foot">El servidor se configura por separado</div></article>
            </div>
            <div className="lower-grid">
              <section className="panel-card">
                <div className="panel-title"><div><h2>Entornos previstos</h2><p>Lenguajes que se planea soportar</p></div><Network size={18} /></div>
                <div className="runtime-list">{runtimes.map((runtime) => <div className="runtime" key={runtime}><span className="runtime-dot">{runtime.slice(0, 1)}</span><strong>{runtime}</strong><span className="planned">PLANIFICADO</span></div>)}</div>
              </section>
              <section className="panel-card">
                <div className="panel-title"><div><h2>Próximos pasos</h2><p>Trabajo pendiente</p></div><Terminal size={18} /></div>
                <div className="check-list">
                  <div><span className="check done">✓</span><span><strong>Interfaz inicial</strong><small>Diseño web preparado para Vercel</small></span></div>
                  <div><span className="check">2</span><span><strong>Autenticación segura</strong><small>Proteger el acceso de administrador</small></span></div>
                  <div><span className="check">3</span><span><strong>Backend y base de datos</strong><small>API privada para gestionar instancias</small></span></div>
                  <div><span className="check">4</span><span><strong>Nodo y ejecución aislada</strong><small>Contenedores, límites y registros</small></span></div>
                </div>
              </section>
            </div>
          </>}

          {active === 'Aplicaciones' && <section className="panel-card empty-state">
            <div className="empty-icon"><Bot size={25} /></div>
            <h2>Aún no hay aplicaciones</h2>
            <p>Primero hay que instalar la API y conectar un nodo seguro. Después podrás crear, iniciar, detener y revisar tus bots desde aquí.</p>
            <span className="status-pill"><i /> Función pendiente</span>
          </section>}

          {active === 'Recursos' && <section className="panel-card empty-state">
            <div className="empty-icon"><Activity size={25} /></div>
            <h2>Sin métricas disponibles</h2>
            <p>CPU, memoria, almacenamiento y actividad de red se mostrarán cuando el nodo envíe datos autenticados.</p>
            <span className="status-pill"><i /> Nodo desconectado</span>
          </section>}

          {active === 'Ajustes' && <div className="settings-grid">
            <section className="panel-card"><div className="panel-title"><div><h2>Cuenta y acceso</h2><p>Seguridad del administrador</p></div><LockKeyhole size={18} /></div><div className="setting-row"><div><strong>Inicio de sesión</strong><small>Autenticación aún no implementada</small></div><span className="planned">PENDIENTE</span></div><div className="setting-row"><div><strong>Verificación en dos pasos</strong><small>Se configurará junto con la autenticación</small></div><span className="planned">PENDIENTE</span></div></section>
            <section className="panel-card"><div className="panel-title"><div><h2>Información del proyecto</h2><p>Estado de la instalación</p></div><CircleHelp size={18} /></div><div className="setting-row"><div><strong>Frontend</strong><small>React + Vite</small></div><span className="planned">WEB</span></div><div className="setting-row"><div><strong>Backend</strong><small>Todavía no conectado</small></div><span className="planned">PENDIENTE</span></div><div className="setting-row"><div><strong>Proveedor web</strong><small>Preparado para Vercel</small></div><span className="planned">CONFIGURAR</span></div></section>
          </div>}

          <footer>
            <span>© {new Date().getFullYear()} ZentryHost</span>
            <span>Panel privado en desarrollo <ArrowUpRight size={13} /></span>
            <a href="https://github.com/thiagoroviglio8-hue/waddle" target="_blank" rel="noreferrer"><Github size={14} /> GitHub</a>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
