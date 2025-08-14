export default function Footer() {
  return (
    <footer>
      <p><i class="fa-solid fa-location-dot"></i> Calle Ejemplo 123, Madrid | <i class="fa-brands fa-whatsapp"></i> 600 123 456</p>
      <div className="social-icons">
          <a href="https://tiktok.com" target="_blank" rel="noreferrer">
            <i class="fa-brands fa-tiktok"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      <p><i class="fa-regular fa-copyright"></i> {new Date().getFullYear()} Barbería Checa. Todos los derechos reservados.</p>
      <p>Designed by <a href="https://www.checasweb.com" target="_blank" rel="noopener noreferrer" style={{ color: "#baa58a", fontWeight: "bold" }}>ChecasWeb</a></p>
    </footer>
  );
}
