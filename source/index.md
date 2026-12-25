---
title: Home
date: 2026-12-25 09:00:00
---

<style>
/* Homepage-only layout overrides: keep the landing page outside the blog-card chrome. */
body:has(.research-home) #page-header { display: none !important; }
body:has(.research-home) #aside-content { display: none !important; }
body:has(.research-home) #content-inner { max-width: 1240px !important; padding-top: 2.2rem !important; }
body:has(.research-home) #recent-posts { width: 100% !important; }
body:has(.research-home) #recent-posts > .recent-post-item:has(.research-home) {
  width: 100% !important; max-width: none !important; margin: 0 !important;
  padding: 0 !important; border: 0 !important; border-radius: 0 !important;
  background: transparent !important; box-shadow: none !important;
}
body:has(.research-home) #article-container { padding: 0 !important; }
body:has(.research-home) .research-home { max-width: 1160px; margin: 0 auto; }
@media (max-width: 768px) {
  body:has(.research-home) #content-inner { padding: 1rem !important; }
}
</style>

<script>
(function () {
  function markLandingPage() {
    if (document.querySelector('.research-home')) {
      document.body.classList.add('home-landing');
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', markLandingPage);
  } else {
    markLandingPage();
  }
})();
</script>

<div class="research-home">
  <section class="research-hero-v2">
    <div class="hero-copy">
      <div class="hero-eyebrow"><span></span> THEORETICAL CONDENSED MATTER PHYSICS</div>
      <h1>Quantum matter,<br><em>seen through geometry.</em></h1>
      <p class="hero-lead">Exploring how the geometry and topology of quantum states shape electronic phases, superconductivity, and non-Hermitian phenomena.</p>
      <div class="hero-actions">
        <a class="action-primary" href="/research/">Explore research <span>↗</span></a>
        <a class="action-secondary" href="/knowledge/">Enter knowledge base <span>→</span></a>
      </div>
      <div class="hero-meta"><span>QUANTUM GEOMETRY</span><b></b><span>SUPERCONDUCTIVITY</span><b></b><span>NON-HERMITIAN PHYSICS</span></div>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit orbit-three"></div>
      <div class="orbit-core"><span>Q</span><small>GEOMETRY</small></div>
      <span class="orbit-label label-top">Berry curvature</span>
      <span class="orbit-label label-right">Quantum metric</span>
      <span class="orbit-label label-bottom">Band topology</span>
      <span class="orbit-dot dot-one"></span><span class="orbit-dot dot-two"></span><span class="orbit-dot dot-three"></span>
    </div>
    <div class="hero-index">RESEARCH &nbsp; / &nbsp; NOTES &nbsp; / &nbsp; IDEAS</div>
  </section>

  <section class="home-section">
    <div class="section-heading"><div><span class="section-kicker">01 / RESEARCH</span><h2>Questions that guide my research</h2></div><a href="/research/">Research overview <span>→</span></a></div>
    <p class="section-intro">A common thread across these topics is the role of quantum-state geometry in understanding the properties of matter.</p>
    <div class="research-grid">
      <a class="research-card" href="/knowledge/#quantum-geometry"><span class="card-number">01</span><div class="card-symbol">◇</div><h3>Quantum Geometry</h3><p>How do Berry curvature, quantum metric, and non-Abelian geometry encode the structure and response of quantum states?</p><span class="card-link">Explore topic ↗</span></a>
      <a class="research-card" href="/knowledge/#superconductivity"><span class="card-number">02</span><div class="card-symbol">⌁</div><h3>Superconductivity</h3><p>How does band geometry influence pairing, superfluid response, and superconducting instabilities?</p><span class="card-link">Explore topic ↗</span></a>
      <a class="research-card" href="/knowledge/#non-hermitian"><span class="card-number">03</span><div class="card-symbol">⟷</div><h3>Non-Hermitian Physics</h3><p>How should band geometry, topology, and Wannier descriptions be formulated in open systems?</p><span class="card-link">Explore topic ↗</span></a>
      <a class="research-card" href="/knowledge/#flat-bands"><span class="card-number">04</span><div class="card-symbol">∥</div><h3>Flat Bands & Many-Body Physics</h3><p>How do quantum geometry and interactions cooperate to produce correlated phases and instabilities?</p><span class="card-link">Explore topic ↗</span></a>
    </div>
  </section>

  <section class="home-knowledge">
    <div class="knowledge-copy"><span class="section-kicker">02 / PERSONAL KNOWLEDGE BASE</span><h2>From fundamental concepts<br>to research ideas.</h2><p>A growing, organized notebook of physical intuition, mathematical derivations, literature notes, and computational techniques. Built to connect ideas rather than simply collect articles.</p><a class="knowledge-link" href="/knowledge/">Browse the knowledge base <span>↗</span></a></div>
    <div class="knowledge-features"><div><span>01</span><strong>Concepts & foundations</strong><small>Definitions, principles, and physical pictures</small></div><div><span>02</span><strong>Mathematical derivations</strong><small>Detailed calculations and useful identities</small></div><div><span>03</span><strong>Literature & connections</strong><small>Key papers, open questions, related topics</small></div><div><span>04</span><strong>Computational methods</strong><small>Numerical tools and reproducible workflows</small></div></div>
  </section>

  <section class="home-section latest-section">
    <div class="section-heading"><div><span class="section-kicker">03 / LATEST WRITING</span><h2>Notes and ongoing learning</h2></div><a href="/archives/">Browse all notes <span>→</span></a></div>
    <p class="section-intro">A growing collection of concise roadmaps and technical notes. Each article is designed to connect formal ideas with their physical meaning.</p>
    <div class="latest-grid">
      <a class="latest-card" href="/2026/12/25/quantum-geometry-roadmap/">
        <span class="latest-type">FOUNDATIONS · READING ROADMAP</span>
        <h3>A Roadmap to Quantum Geometry</h3>
        <p>Berry phase, quantum metric, the quantum geometric tensor, and their role in condensed matter physics.</p>
        <span class="latest-more">Read the note <b>↗</b></span>
      </a>
      <a class="latest-card" href="/2026/12/25/non-hermitian-physics-roadmap/">
        <span class="latest-type">BAND THEORY · READING ROADMAP</span>
        <h3>A Roadmap to Non-Hermitian Band Theory</h3>
        <p>Biorthogonal states, the skin effect, generalized Brillouin zones, and non-Bloch geometry.</p>
        <span class="latest-more">Read the note <b>↗</b></span>
      </a>
    </div>
  </section>

  <section class="home-about">
    <div><span class="section-kicker">A LITTLE ABOUT THIS SITE</span><h2>A workspace for curiosity.</h2></div>
    <p>This website is both an academic profile and a long-term research notebook. It brings together research interests, published work, technical notes, and ideas developed along the way.</p>
    <a href="/about/">More about me <span>→</span></a>
  </section>
</div>
