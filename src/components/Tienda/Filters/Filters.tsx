import "./Filters.css";

function Filters() {
    return (
        <>
            <section className="card filters-card">
                <div className="row">
                    <div className="col-12">
                        <h3 className="filters-title">
                            <i className="bi bi-filter me-1"></i>Filtros
                        </h3>
                    </div>
                    <div className="col-12">
                        <div className="accordion">
                            <details
                                className="accordion-item"
                                name="accordionExample"
                                open
                            >
                                <summary className="accordion-header">
                                    <h3>Categoría</h3>
                                    <i className="bi bi-chevron-down accordion-icon"></i>
                                </summary>
                                <div className="accordion-body">
                                    <div className="form-field">
                                        <input
                                            type="checkbox"
                                            id="checkLabel"
                                            className="check"
                                            checked
                                        />
                                        <label htmlFor="checkLabel">
                                            Playeras
                                        </label>
                                    </div>
                                    <div className="form-field">
                                        <input
                                            type="checkbox"
                                            id="sudaderas"
                                            className="check"
                                        />
                                        <label htmlFor="sudaderas">
                                            Sudaderas
                                        </label>
                                    </div>
                                    <div className="form-field">
                                        <input
                                            type="checkbox"
                                            id="tazas"
                                            className="check"
                                        />
                                        <label htmlFor="tazas">Tazas</label>
                                    </div>
                                    <div className="form-field">
                                        <input
                                            type="checkbox"
                                            id="bolsas"
                                            className="check"
                                        />
                                        <label htmlFor="bolsas">Bolsas</label>
                                    </div>
                                    <div className="form-field">
                                        <input
                                            type="checkbox"
                                            id="accesorios"
                                            className="check"
                                        />
                                        <label htmlFor="accesorios">
                                            Accesorios
                                        </label>
                                    </div>
                                    <div className="form-field">
                                        <input
                                            type="checkbox"
                                            id="stickers"
                                            className="check"
                                        />
                                        <label htmlFor="stickers">
                                            Stickers
                                        </label>
                                    </div>
                                </div>
                            </details>
                            <details
                                className="accordion-item"
                                name="accordionExample2"
                                open
                            >
                                <summary className="accordion-header">
                                    <h3>Precio</h3>
                                    <i className="bi bi-chevron-down accordion-icon"></i>
                                </summary>
                                <div className="accordion-body">
                                    <div className="form-field">
                                        <input
                                            className="radio"
                                            name="radios"
                                            type="radio"
                                            id="radioLabel"
                                            checked
                                        />
                                        <label htmlFor="radioLabel">
                                            Todos
                                        </label>
                                    </div>
                                    <div className="form-field">
                                        <input
                                            className="radio"
                                            name="radios"
                                            type="radio"
                                            id="tag1"
                                        />
                                        <label htmlFor="tag1">$0 - $199</label>
                                    </div>
                                    <div className="form-field">
                                        <input
                                            className="radio"
                                            name="radios"
                                            type="radio"
                                            id="tag2"
                                        />
                                        <label htmlFor="tag2">
                                            $199 - $299
                                        </label>
                                    </div>
                                    <div className="form-field">
                                        <input
                                            className="radio"
                                            name="radios"
                                            type="radio"
                                            id="tag3"
                                        />
                                        <label htmlFor="tag3">
                                            $300 en adelante
                                        </label>
                                    </div>
                                </div>
                            </details>
                        </div>
                    </div>
                    <div className="col-12">
                        <button type="button" className="btn btn-reset">
                            <i className="bi bi-arrow-counterclockwise"></i>
                            Limpiar filtros
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Filters;
