'use client';

import { useEffect, useState } from 'react';

const services = [
  { n: '01', title: 'Identité visuelle', text: 'Des designs sur mesure qui reflètent l’histoire unique de votre marque.' },
  { n: '02', title: 'Créations print', text: 'Des supports graphiques pensés pour donner de la force à vos messages.' },
  { n: '03', title: 'Contenu digital', text: 'Des visuels de haute qualité pour capter et engager votre public.' },
  { n: '04', title: 'Vidéos & stop motion', text: 'Des formats créatifs pour donner du mouvement à vos idées.' },
];

const projects = [
  { id: 'identite-visuelle', title: 'Identité visuelle', category: 'Branding', note: 'Une identité pensée sur mesure.', tone: 'cream' },
  { id: 'creations-print', title: 'Créations Print', category: 'Print', note: 'Des compositions graphiques qui font passer le message.', tone: 'ink' },
  { id: 'contenu-digital', title: 'Contenu digital', category: 'Digital', note: 'Des visuels conçus pour les usages d’aujourd’hui.', tone: 'acid' },
  { id: 'videos-stop-motion', title: 'Vidéos & Stop Motion', category: 'Motion', note: 'Quand l’image prend vie.', tone: 'rose' },
];

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('is-visible')), { threshold: .08 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return <main>
    <header className="nav">
      <a href="#top" className="brand">AGATHE<br/><span>CHEVRIER</span></a>
      <button className="menuBtn" onClick={() => setMenu(!menu)} aria-label="Ouvrir le menu">{menu ? 'FERMER' : 'MENU'}</button>
      <nav className={menu ? 'navlinks open' : 'navlinks'}>
        <a href="#work" onClick={() => setMenu(false)}>Portfolio</a><a href="#services" onClick={() => setMenu(false)}>Services</a><a href="#about" onClick={() => setMenu(false)}>À propos</a><a href="#contact" onClick={() => setMenu(false)}>Contact</a>
      </nav>
    </header>

    <section id="top" className="hero">
      <div className="heroMeta"><span>GRAPHISTE</span><span>MONTPELLIER · FRANCE</span></div>
      <div className="heroTitle"><span>Des idées,</span><em>des couleurs,</em><span>des projets</span><strong>qui prennent forme.</strong></div>
      <div className="heroBottom"><p>Design, communication et projets créatifs sur-mesure.</p><a className="circleCta" href="#work">Voir<br/>les projets <span>↘</span></a></div>
      <div className="heroStamp">A<br/>C</div>
    </section>

    <section className="intro"><Reveal><p className="eyebrow">01 / L’APPROCHE</p><h2>Créer des visuels<br/><i>qui vous ressemblent.</i></h2></Reveal><Reveal className="introCopy"><p>Passionnée par la création, Agathe met son imagination et son savoir-faire au service de projets singuliers. Une collaboration de confiance pour transformer les idées en créations qui prennent vie.</p><a href="#about" className="textLink">Découvrir l’univers d’Agathe <span>↗</span></a></Reveal></section>

    <section id="work" className="work"><div className="sectionHead"><p className="eyebrow">02 / SÉLECTION</p><h2>Travaux <i>choisis.</i></h2><span>Les créations restent au centre de l’expérience.</span></div><div className="projectGrid">{projects.map((p, i) => <Reveal key={p.id} className={`project project-${i + 1}`}><a href={`#${p.id}`}><div className={`art ${p.tone}`}><span className="artNumber">0{i + 1}</span><span className="artLabel">{p.category}</span><div className="artType">{p.title.split(' ').map((w, j) => <span key={j}>{w}</span>)}</div><div className="artShape" /></div><div className="projectInfo"><h3>{p.title}</h3><span>{p.note}</span><b>↗</b></div></a></Reveal>)}</div></section>

    <section id="services" className="services"><div className="sectionHead"><p className="eyebrow">03 / SAVOIR-FAIRE</p><h2>Ce que je<br/><i>crée.</i></h2></div><div className="serviceList">{services.map(s => <Reveal key={s.n} className="service"><span>{s.n}</span><h3>{s.title}</h3><p>{s.text}</p><b>↗</b></Reveal>)}</div></section>

    <section id="about" className="about"><div className="aboutPortrait"><div className="portraitInner"><span>AGATHE<br/>CHEVRIER</span><small>GRAPHISTE</small></div></div><div className="aboutText"><p className="eyebrow">04 / À PROPOS</p><h2>Votre idée.<br/><i>Mon regard.</i></h2><p>Passionnée par la création, j’aime mettre mon imagination et mon savoir-faire au service de vos projets. Mon objectif : créer des visuels inspirants qui reflètent votre univers et séduisent votre public.</p><p>Chaque projet commence par une collaboration de confiance. On échange, on cherche, on compose — jusqu’à ce que votre idée devienne une création qui vous ressemble.</p><a className="textLink" href="mailto:agathe.chevrier.pro@gmail.com">Parlons de votre projet <span>↗</span></a></div></section>

    <section className="statement"><p>« Soyez vous-même,<br/><i>les autres sont déjà pris.</i> »</p><span>Oscar Wilde</span></section>

    <section id="contact" className="contact"><div><p className="eyebrow">05 / CONTACT</p><h2>Votre marque<br/><i>mérite de briller.</i></h2><p>Dans un monde saturé de messages, votre marque mérite de laisser une impression durable.</p></div><a href="mailto:agathe.chevrier.pro@gmail.com" className="mail">agathe.chevrier.pro@gmail.com <span>↗</span></a></section>

    <footer><div className="footerBrand">AGATHE CHEVRIER</div><div><span>Graphiste · Design · Communication</span><a href="#top">Retour en haut ↑</a></div><small>© {new Date().getFullYear()} Agathe Chevrier</small></footer>
  </main>
}
