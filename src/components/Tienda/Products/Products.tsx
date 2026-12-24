import Product from "../Product/Product";

function Products() {
    return (
        <>
            <div className="container justify-content-end">
                <div className="row g-4">
                    <div className="col-12 md:col-6 lg:col-4">
                        <Product></Product>
                    </div>

                    <div className="col-12 md:col-6 lg:col-4">
                        <div className="card text-center">
                            <div className="card-img-top espacio-imagen"></div>
                            <div className="card-body">
                                <h5 className="card-title">Producto 2</h5>
                                <p className="card-text">$199.00</p>
                                <a href="#" className="btn btn-primary">
                                    Ver producto
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 md:col-6 lg:col-4">
                        <div className="card text-center">
                            <div className="card-img-top espacio-imagen"></div>
                            <div className="card-body">
                                <h5 className="card-title">Producto 3</h5>
                                <p className="card-text">$199.00</p>
                                <a href="#" className="btn btn-primary">
                                    Ver producto
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 md:col-6 lg:col-4">
                        <div className="card text-center">
                            <div className="card-img-top espacio-imagen"></div>
                            <div className="card-body">
                                <h5 className="card-title">Producto 4</h5>
                                <p className="card-text">$199.00</p>
                                <a href="#" className="btn btn-primary">
                                    Ver producto
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 md:col-6 lg:col-4">
                        <div className="card text-center">
                            <div className="card-img-top espacio-imagen"></div>
                            <div className="card-body">
                                <h5 className="card-title">Producto 5</h5>
                                <p className="card-text">$199.00</p>
                                <a href="#" className="btn btn-primary">
                                    Ver producto
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 md:col-6 lg:col-4">
                        <div className="card text-center">
                            <div className="card-img-top espacio-imagen"></div>
                            <div className="card-body">
                                <h5 className="card-title">Producto 6</h5>
                                <p className="card-text">$199.00</p>
                                <a href="#" className="btn btn-primary">
                                    Ver producto
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Products;
