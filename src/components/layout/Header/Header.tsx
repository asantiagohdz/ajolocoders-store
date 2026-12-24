import { NavLink } from "react-router";
import "./header.css";

function Header() {
    return (
        <>
            <header>
                <section className="d-flex">
                    <img
                        className="talabera-header-img d-none lg:d-flex"
                        src="src/assets/img/logos/talabera-header-left.png"
                        alt="talabera"
                    />
                    <div className="drawer-menu ms-2 d-flex lg:d-none">
                        <button
                            className="btn-icon drawer-button"
                            type="button"
                            data-bs-toggle="drawer"
                            data-bs-target="#drawerExample"
                            aria-controls="drawerExample"
                        >
                            <i className="bi bi-list"></i>
                        </button>
                    </div>
                    <img
                        src="/src/assets/img/logos/ajolocoders_mascota_logo.png"
                        alt="Logo de AjoloCoders"
                        className="desktop-logo"
                    />
                </section>

                <dialog
                    className="drawer drawer-start"
                    id="drawerExample"
                    aria-labelledby="drawerExampleLabel"
                >
                    <div className="drawer-header align-items-start flex-column">
                        <div className="text-end w-100">
                            <button
                                type="button"
                                className="btn-icon"
                                data-bs-dismiss="drawer"
                                aria-label="Close"
                            >
                                <i className="bi bi-x"></i>
                            </button>
                        </div>
                        <img
                            src="/src/assets/img/logos/ajolocoders_mascota_logo.png"
                            alt="Logo de AjoloCoders"
                            className="drawer-logo"
                        />
                    </div>
                    <div className="drawer-body">
                        <div className="d-grid gap-2">
                            <button
                                className="btn-solid justify-content-start"
                                type="button"
                            >
                                <div>
                                    <i className="bi bi-house"></i>
                                </div>
                                <div>Inicio</div>
                            </button>
                            <button
                                className="btn-solid justify-content-start"
                                type="button"
                            >
                                <i className="bi bi-shop"></i>
                                Tienda
                            </button>
                            <button
                                className="btn-solid justify-content-start"
                                type="button"
                            >
                                <i className="bi bi-heart"></i>
                                Favoritos
                            </button>
                            <button
                                className="btn-solid justify-content-start"
                                type="button"
                            >
                                <i className="bi bi-person"></i>
                                Perfil
                            </button>
                            <button
                                className="btn-solid justify-content-start"
                                type="button"
                            >
                                <i className="bi bi-gear"></i>
                                Configuración
                            </button>
                        </div>
                    </div>
                </dialog>

                {/*desktop*/}
                <section className="header-izquierda d-flex align-items-center">
                    <nav className="header-nav d-none lg:d-flex">
                        <ul>
                            <li>
                                <NavLink
                                    to="/home"
                                    className={({ isActive }) =>
                                        isActive
                                            ? "nav-link nav-link-active"
                                            : "nav-link"
                                    }
                                >
                                    Inicio
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/store"
                                    className={({ isActive }) =>
                                        isActive
                                            ? "nav-link nav-link-active"
                                            : "nav-link"
                                    }
                                >
                                    Tienda
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/about-us"
                                    className={({ isActive }) =>
                                        isActive
                                            ? "nav-link nav-link-active"
                                            : "nav-link"
                                    }
                                >
                                    Nosotros
                                </NavLink>
                            </li>
                        </ul>
                    </nav>
                </section>
                {/*ELEMENTOS DE LA DERECHA*/}
                <div className="header-derecha">
                    <div className="buscador d-none xl:d-flex">
                        <input type="text" placeholder="Buscar productos..." />
                        <button type="button">
                            <i className="bi bi-search"></i>
                        </button>
                    </div>

                    <div className="iconos-header">
                        <a href="#" className="f-flex xl:d-none">
                            <i className="bi bi-search"></i>
                        </a>

                        <a href="#" className="d-none lg:d-flex">
                            <i className="bi bi-heart"></i>
                        </a>
                        <div id="logMen">
                            <button
                                className="btn-solid theme-primary user-toggle"
                                type="button"
                                data-bs-toggle="menu"
                                aria-expanded="false"
                                aria-label="cuentusu"
                            >
                                <i className="bi bi-person"></i>
                            </button>
                            <div className="menu">
                                <a
                                    className="menu-item"
                                    href="#"
                                    data-bs-toggle="dialog"
                                    data-bs-target="#loginDialog"
                                >
                                    Iniciar sesion
                                </a>
                                <a
                                    className="menu-item"
                                    href="#"
                                    data-bs-toggle="dialog"
                                    data-bs-target="#registerDialog"
                                >
                                    Crear cuenta
                                </a>
                            </div>
                        </div>

                        <a href="#">
                            <i className="bi bi-cart3"></i>
                        </a>
                        <a href="#">
                            <i className="bi bi-sun"></i>
                        </a>
                    </div>
                    <img
                        className="talabera-header-img d-none lg:d-flex"
                        src="/src/assets/img/logos/talabera-header-right.png"
                        alt="talabera"
                    />
                </div>
            </header>
        </>
    );
}

export default Header;
