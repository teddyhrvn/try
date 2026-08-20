```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>Agathe Chevrier — Graphiste & Designer</title>
  <meta
    name="description"
    content="Agathe Chevrier — Graphiste indépendante. Design, communication et projets créatifs sur-mesure."
  >

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

  <link
    href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  >

  <style>
    :root {
      --bg: #f3f0e9;
      --text: #111111;
      --muted: #66635d;
      --line: #111111;
      --accent: #ff5c35;
      --white: #ffffff;
      --pad: clamp(20px, 4vw, 64px);
      --display: clamp(4.5rem, 13vw, 13rem);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: "Manrope", sans-serif;
      overflow-x: hidden;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    button {
      font: inherit;
    }

    ::selection {
      background: var(--text);
      color: var(--bg);
    }

    /* ---------------- NAV ---------------- */

    nav {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 100;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 22px var(--pad);
      mix-blend-mode: difference;
      color: white;
    }

    .logo {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: .05em;
      text-transform: uppercase;
    }

    .nav-links {
      display: flex;
      gap: 28px;
      font-family: "DM Mono", monospace;
      font-size: 11px;
      text-transform: uppercase;
    }

    .nav-links a {
      position: relative;
    }

    .nav-links a::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: -5px;
      width: 100%;
      height: 1px;
      background: currentColor;
      transform: scaleX(0);
      transform-origin: right;
      transition: transform .35s ease;
    }

    .nav-links a:hover::after {
      transform: scaleX(1);
      transform-origin: left;
    }

    /* ---------------- HERO ---------------- */

    .hero {
      min-height: 100svh;
      padding: 150px var(--pad) 40px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .hero-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      font-family: "DM Mono", monospace;
      font-size: 11px;
      text-transform: uppercase;
    }

    .hero-title {
      margin-top: auto;
      margin-bottom: 40px;
      line-height: .78;
      letter-spacing: -.07em;
      font-size: var(--display);
      font-weight: 700;
      text-transform: uppercase;
    }

    .hero-title span {
      display: block;
    }

    .hero-title .indent {
      margin-left: 12vw;
    }

    .hero-bottom {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      align-items: end;
    }

    .hero-description {
      max-width: 470px;
      font-size: clamp(17px, 2vw, 24px);
      line-height: 1.25;
      letter-spacing: -.025em;
    }

    .hero-cta {
      justify-self: end;
      width: 125px;
      height: 125px;
      border-radius: 50%;
      background: var(--accent);
      display: grid;
      place-items: center;
      text-align: center;
      font-family: "DM Mono", monospace;
      font-size: 10px;
      text-transform: uppercase;
      transition:
        transform .45s cubic-bezier(.2,.8,.2,1),
        background .3s ease;
    }

    .hero-cta:hover {
      transform: rotate(10deg) scale(1.08);
      background: var(--text);
      color: var(--bg);
    }

    /* ---------------- MARQUEE ---------------- */

    .marquee {
      overflow: hidden;
      border-top: 1px solid var(--line);
      border-bottom: 1px solid var(--line);
      padding: 14px 0;
      white-space: nowrap;
    }

    .marquee-track {
      display: inline-flex;
      gap: 45px;
      animation: marquee 22s linear infinite;
      font-family: "DM Mono", monospace;
      font-size: 11px;
      text-transform: uppercase;
    }

    @keyframes marquee {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }

    /* ---------------- WORK ---------------- */

    .section {
      padding: 130px var(--pad);
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1px solid var(--line);
      padding-bottom: 18px;
      margin-bottom: 70px;
    }

    .section-title {
      font-family: "DM Mono", monospace;
      font-size: 12px;
      text-transform: uppercase;
    }

    .section-number {
      font-family: "DM Mono", monospace;
      font-size: 11px;
    }

    .work-intro {
      font-size: clamp(38px, 6vw, 85px);
      line-height: .95;
      letter-spacing: -.055em;
      max-width: 1050px;
      margin-bottom: 110px;
    }

    .project {
      display: grid;
      grid-template-columns: minmax(130px, .35fr) minmax(0, 1fr);
      gap: 50px;
      margin-bottom: 130px;
    }

    .project-meta {
      padding-top: 8px;
      font-family: "DM Mono", monospace;
      font-size: 10px;
      text-transform: uppercase;
      line-height: 1.7;
    }

    .project-visual {
      min-height: 550px;
      background: #dedbd2;
      position: relative;
      overflow: hidden;
      display: grid;
      place-items: center;
    }

    .project-visual::before {
      content: "VISUEL DU PROJET";
      font-family: "DM Mono", monospace;
      font-size: 10px;
      letter-spacing: .1em;
      opacity: .4;
    }

    .project-visual span {
      position: absolute;
      inset: 20px;
      border: 1px solid rgba(17,17,17,.25);
    }

    .project-title {
      font-size: clamp(35px, 5vw, 75px);
      letter-spacing: -.055em;
      line-height: .9;
      margin-top: 18px;
    }

    .project:nth-of-type(even) {
      grid-template-columns: minmax(0, 1fr) minmax(130px, .35fr);
    }

    .project:nth-of-type(even) .project-meta {
      order: 2;
    }

    /* ---------------- SERVICES ---------------- */

    .services {
      border-top: 1px solid var(--line);
    }

    .service {
      display: grid;
      grid-template-columns: 80px 1fr auto;
      align-items: center;
      gap: 30px;
      padding: 28px 0;
      border-bottom: 1px solid var(--line);
      transition: padding .4s ease;
    }

    .service:hover {
      padding-left: 25px;
      padding-right: 25px;
    }

    .service-number {
      font-family: "DM Mono", monospace;
      font-size: 11px;
    }

    .service-name {
      font-size: clamp(35px, 5vw, 75px);
      letter-spacing: -.055em;
      line-height: .9;
    }

    .service-arrow {
      font-size: 28px;
      transition: transform .4s ease;
    }

    .service:hover .service-arrow {
      transform: translateX(10px) rotate(-45deg);
    }

    /* ---------------- ABOUT ---------------- */

    .about {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 80px;
      align-items: start;
    }

    .about-title {
      font-size: clamp(70px, 11vw, 160px);
      line-height: .78;
      letter-spacing: -.075em;
      text-transform: uppercase;
    }

    .about-text {
      padding-top: 10px;
      max-width: 550px;
      font-size: clamp(19px, 2vw, 28px);
      line-height: 1.3;
      letter-spacing: -.025em;
    }

    .about-text p + p {
      margin-top: 30px;
    }

    /* ---------------- MANIFESTO ---------------- */

    .manifesto {
      background: var(--text);
      color: var(--bg);
      min-height: 80svh;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .manifesto-label {
      font-family: "DM Mono", monospace;
      font-size: 11px;
      text-transform: uppercase;
      margin-bottom: 50px;
    }

    .manifesto-title {
      font-size: clamp(65px, 12vw, 190px);
      line-height: .78;
      letter-spacing: -.08em;
      text-transform: uppercase;
    }

    .manifesto-title span {
      display: block;
    }

    .manifesto-title span:nth-child(2) {
      margin-left: 16vw;
    }

    .manifesto-title span:nth-child(3) {
      margin-left: 5vw;
    }

    /* ---------------- CONTACT ---------------- */

    .contact {
      min-height: 85svh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .contact-title {
      font-size: clamp(70px, 12vw, 180px);
      line-height: .78;
      letter-spacing: -.08em;
      text-transform: uppercase;
    }

    .contact-bottom {
      display: flex;
      justify-content: space-between;
      align-items: end;
      gap: 30px;
    }

    .email {
      font-size: clamp(18px, 2.5vw, 34px);
      border-bottom: 1px solid var(--text);
      padding-bottom: 5px;
      transition: opacity .3s ease;
    }

    .email:hover {
      opacity: .5;
    }

    .contact-label {
      font-family: "DM Mono", monospace;
      font-size: 11px;
      text-transform: uppercase;
    }

    /* ---------------- FOOTER ---------------- */

    footer {
      padding: 25px var(--pad);
      border-top: 1px solid var(--line);
      display: flex;
      justify-content: space-between;
      font-family: "DM Mono", monospace;
      font-size: 10px;
      text-transform: uppercase;
    }

    /* ---------------- RESPONSIVE ---------------- */

    @media (max-width: 768px) {

      nav {
        padding: 18px 20px;
      }

      .nav-links {
        gap: 14px;
      }

      .hero {
        padding: 110px 20px 25px;
      }

      .hero-top {
        font-size: 9px;
      }

      .hero-title {
        font-size: clamp(4rem, 19vw, 8rem);
        margin-bottom: 50px;
      }

      .hero-title .indent {
        margin-left: 8vw;
      }

      .hero-bottom {
        grid-template-columns: 1fr;
      }

      .hero-cta {
        width: 95px;
        height: 95px;
        justify-self: start;
      }

      .section {
        padding: 85px 20px;
      }

      .work-intro {
        margin-bottom: 65px;
      }

      .project,
      .project:nth-of-type(even) {
        display: block;
        margin-bottom: 85px;
      }

      .project-meta,
      .project:nth-of-type(even) .project-meta {
        order: initial;
        margin-bottom: 15px;
      }

      .project-visual {
        min-height: 70vw;
      }

      .project-title {
        margin-top: 15px;
      }

      .service {
        grid-template-columns: 40px 1fr auto;
        gap: 10px;
      }

      .service:hover {
        padding-left: 10px;
        padding-right: 10px;
      }

      .service-name {
        font-size: clamp(28px, 8vw, 55px);
      }

      .about {
        grid-template-columns: 1fr;
        gap: 55px;
      }

      .about-title {
        font-size: clamp(75px, 21vw, 130px);
      }

      .manifesto {
        min-height: 70svh;
      }

      .manifesto-title {
        font-size: clamp(60px, 17vw, 110px);
      }

      .contact {
        min-height: 75svh;
      }

      .contact-title {
        font-size: clamp(65px, 18vw, 115px);
      }

      .contact-bottom {
        flex-direction: column;
        align-items: start;
      }

      footer {
        gap: 15px;
        flex-direction: column;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      html {
        scroll-behavior: auto;
      }

      *,
      *::before,
      *::after {
        animation-duration: .01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: .01ms !important;
      }
    }
  </style>
</head>

<body>

  <nav>
    <a href="#" class="logo">Agathe Chevrier</a>

    <div class="nav-links">
      <a href="#work">Work</a>
      <a href="#services">Services</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>

  <main>

    <!-- HERO -->

    <section class="hero">

      <div class="hero-top">
        <span>Graphiste indépendante</span>
        <span>Portfolio — 2026</span>
      </div>

      <h1 class="hero-title">
        <span>Agathe</span>
        <span class="indent">Chevrier</span>
      </h1>

      <div class="hero-bottom">

        <p class="hero-description">
          Design, communication et projets créatifs sur-mesure.
        </p>

        <a href="#work" class="hero-cta">
          Explorer<br>les projets
        </a>

      </div>

    </section>


    <!-- MARQUEE -->

    <div class="marquee">
      <div class="marquee-track">
        <span>Identité visuelle</span>
        <span>✦</span>
        <span>Créations Print</span>
        <span>✦</span>
        <span>Contenu digital</span>
        <span>✦</span>
        <span>Vidéo & Stop Motion</span>
        <span>✦</span>

        <span>Identité visuelle</span>
        <span>✦</span>
        <span>Créations Print</span>
        <span>✦</span>
        <span>Contenu digital</span>
        <span>✦</span>
        <span>Vidéo & Stop Motion</span>
        <span>✦</span>
      </div>
    </div>


    <!-- WORK -->

    <section class="section" id="work">

      <div class="section-header">
        <span class="section-title">Selected Work</span>
        <span class="section-number">01 — 04</span>
      </div>

      <p class="work-intro">
        Des identités, des images et des expériences pensées pour donner
        forme aux idées.
      </p>

      <!-- PROJECT PLACEHOLDER 01 -->

      <article class="project">

        <div class="project-meta">
          <span>01</span><br>
          Identité visuelle
        </div>

        <div>
          <div class="project-visual">
            <span></span>
          </div>

          <h2 class="project-title">
            Projet à remplacer
          </h2>
        </div>

      </article>


      <!-- PROJECT PLACEHOLDER 02 -->

      <article class="project">

        <div class="project-meta">
          <span>02</span><br>
          Création Print
        </div>

        <div>
          <div class="project-visual">
            <span></span>
          </div>

          <h2 class="project-title">
            Projet à remplacer
          </h2>
        </div>

      </article>


      <!-- PROJECT PLACEHOLDER 03 -->

      <article class="project">

        <div class="project-meta">
          <span>03</span><br>
          Contenu digital
        </div>

        <div>
          <div class="project-visual">
            <span></span>
          </div>

          <h2 class="project-title">
            Projet à remplacer
          </h2>
        </div>

      </article>


      <!-- PROJECT PLACEHOLDER 04 -->

      <article class="project">

        <div class="project-meta">
          <span>04</span><br>
          Vidéo & Stop Motion
        </div>

        <div>
          <div class="project-visual">
            <span></span>
          </div>

          <h2 class="project-title">
            Projet à remplacer
          </h2>
        </div>

      </article>

    </section>


    <!-- SERVICES -->

    <section class="section" id="services">

      <div class="section-header">
        <span class="section-title">Expertise</span>
        <span class="section-number">02</span>
      </div>

      <div class="services">

        <a href="#work" class="service">
          <span class="service-number">01</span>
          <span class="service-name">Identité visuelle</span>
          <span class="service-arrow">↗</span>
        </a>

        <a href="#work" class="service">
          <span class="service-number">02</span>
          <span class="service-name">Créations Print</span>
          <span class="service-arrow">↗</span>
        </a>

        <a href="#work" class="service">
          <span class="service-number">03</span>
          <span class="service-name">Contenu digital</span>
          <span class="service-arrow">↗</span>
        </a>

        <a href="#work" class="service">
          <span class="service-number">04</span>
          <span class="service-name">Vidéo & Stop Motion</span>
          <span class="service-arrow">↗</span>
        </a>

      </div>

    </section>


    <!-- ABOUT -->

    <section class="section" id="about">

      <div class="section-header">
        <span class="section-title">About</span>
        <span class="section-number">03</span>
      </div>

      <div class="about">

        <h2 class="about-title">
          Qui<br>
          est<br>
          Agathe ?
        </h2>

        <div class="about-text">

          <p>
            Passionnée par la création, j’aime mettre mon imagination
            et mon savoir-faire au service de vos projets.
          </p>

          <p>
            Mon objectif : créer des visuels inspirants qui reflètent
            votre univers et séduisent votre public.
          </p>

        </div>

      </div>

    </section>


    <!-- MANIFESTO -->

    <section class="section manifesto">

      <span class="manifesto-label">
        Une approche créative
      </span>

      <h2 class="manifesto-title">
        <span>Votre</span>
        <span>marque</span>
        <span>mérite de briller.</span>
      </h2>

    </section>


    <!-- CONTACT -->

    <section class="section contact" id="contact">

      <div class="section-header">
        <span class="section-title">Contact</span>
        <span class="section-number">04</span>
      </div>

      <h2 class="contact-title">
        Parlons<br>
        du projet.
      </h2>

      <div class="contact-bottom">

        <span class="contact-label">
          Une idée ? Un projet ? Une identité à créer ?
        </span>

        <a
          class="email"
          href="mailto:agathe.chevrier.pro@gmail.com"
        >
          agathe.chevrier.pro@gmail.com
        </a>

      </div>

    </section>

  </main>


  <footer>
    <span>© Agathe Chevrier</span>
    <span>Graphiste indépendante</span>
    <span>Retour en haut ↑</span>
  </footer>

</body>
</html>
```