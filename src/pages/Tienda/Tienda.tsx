import Filters from "../../components/Tienda/Filters/Filters";
import Products from "../../components/Tienda/Products/Products";
import "./Tienda.css";

function Tienda() {
    return (
        <>
            <main className="tienda-container">
                <section className="container">
                    <div className="section-heading">
                        <h2>Categorías</h2>
                    </div>
                </section>
                <section className="container">
                    <div className="row">
                        <div className="col-12 md:col-3">
                            <section>
                                <Filters></Filters>
                            </section>
                        </div>
                        <div className="col-12 md:col-9">
                            <section>
                                <Products></Products>
                            </section>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}

export default Tienda;
