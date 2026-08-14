export function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <h4>Frame &amp; Grain</h4>
            <p style="max-width:32ch">Cameras, film, and darkroom supplies for people who like to see the process.</p>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><a href="#/">Full catalog</a></li>
              <li><a href="#/?category=Cameras">Cameras</a></li>
              <li><a href="#/?category=Film">Film</a></li>
              <li><a href="#/?category=Darkroom">Darkroom</a></li>
            </ul>
          </div>
          <div>
            <h4>Info</h4>
            <ul>
              <li><a href="#/about">About</a></li>
              <li><a href="#/cart">Cart</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">© 2026 Frame &amp; Grain — demo capstone project, not a real store.</div>
      </div>
    </footer>
  `;
}
