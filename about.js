export async function aboutPage() {
  return `
    <div class="about-hero">
      <div class="container">
        <h1>Built for people who like to see the process.</h1>
        <p>Frame &amp; Grain is a demo storefront — a capstone project showing a modular frontend, client-side routing, and a fast, lightweight build, wrapped around a small analog-photography catalog.</p>
      </div>
    </div>
    <div class="container about-grid">
      <div class="item">
        <h3>Modular by design</h3>
        <p>Every part of this page — header, product card, cart row, router — is an isolated ES module you can reuse or swap independently.</p>
      </div>
      <div class="item">
        <h3>Routes without a server</h3>
        <p>Navigation runs entirely client-side on hash routes, so the whole app works on any static host with zero rewrite configuration.</p>
      </div>
      <div class="item">
        <h3>Light by default</h3>
        <p>Product imagery is inline vector, not photographs, so the entire catalog ships in a fraction of the size a photo-based store would need.</p>
      </div>
    </div>
  `;
}
