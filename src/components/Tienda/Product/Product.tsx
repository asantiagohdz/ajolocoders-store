import "./Product.css";

function Product() {
    return (
        <>
            <article className="card product-card">
                <button
                    type="button"
                    className="btn-solid theme-secondary btn-favorite"
                    aria-label="Añadir a favoritos"
                >
                    <i className="bi bi-heart"></i>
                </button>

                <img
                    src="/src/assets/img/products/playera_ajolocoders.png"
                    alt="Producto AjoloDev"
                />

                <div className="card-body">
                    <h3 className="card-title product-name">
                        Playera AjoloDev
                    </h3>
                    <div className="product-footer d-flex justify-content-between align-items-center">
                        <span className="product-price">$000 MXN</span>
                        <button
                            type="button"
                            className="btn-solid theme-primary btn-add-cart"
                            aria-label="Añadir al carrito"
                        >
                            <i className="bi bi-cart3"></i>
                        </button>
                    </div>
                </div>
            </article>
        </>
    );
}

export default Product;
