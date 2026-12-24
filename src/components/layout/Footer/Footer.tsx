import "./footer.css";

function Footer() {
    return (
        <>
            <footer className="footer" id="footer">
                <div className="footer-container">
                    <div className="footer-brand">
                        <img
                            src="/src/assets/img/logos/ajolocoders_mascota_logo.png"
                            alt="Logo AjoloCoders"
                            className="footer-logo"
                        />

                        <h3>AjoloCoders Store</h3>

                        <p>
                            Descubre productos únicos y encuentra todo lo que
                            necesitas en nuestra tienda. Calidad y estilo en un
                            solo lugar.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h3>Explora</h3>

                        <ul>
                            <li>
                                <a href="#inicio">Inicio</a>
                            </li>
                            <li>
                                <a href="#categorias">Categorías</a>
                            </li>
                            <li>
                                <a href="#productos">Productos</a>
                            </li>
                            <li>
                                <a href="sobre-nosotros.html">Nosotros</a>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-social">
                        <h3>Síguenos</h3>

                        <ul>
                            <li>
                                <a
                                    href="#"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                >
                                    <i
                                        className="bi bi-instagram"
                                        aria-hidden="true"
                                    ></i>
                                    <span>Instagram</span>
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                >
                                    <i
                                        className="bi bi-facebook"
                                        aria-hidden="true"
                                    ></i>
                                    <span>Facebook</span>
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="TikTok"
                                >
                                    <i
                                        className="bi bi-tiktok"
                                        aria-hidden="true"
                                    ></i>
                                    <span>TikTok</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h3>Contacto</h3>

                        <p>¿Tienes alguna duda o comentario?</p>

                        <p className="footer-contact-message">
                            Estamos para ayudarte.
                        </p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        &copy; 2026 AjoloCoders Store. Todos los derechos
                        reservados.
                    </p>
                </div>
            </footer>
        </>
    );
}

export default Footer;
