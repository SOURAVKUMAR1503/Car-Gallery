function Filter() {
    return (
        <main>
            <section className="models-section" id="models">

                <div className="filter-wrapper">

                    <div className="filters" id="filters">

                        <button className="filter-btn active" data-filter="all">
                            ALL MODELS
                        </button>

                        <button className="filter-btn" data-filter="chiron">
                            AUDI
                        </button>

                        <button className="filter-btn" data-filter="veyron">
                            FERRARI
                        </button>

                        <button className="filter-btn" data-filter="tourbillon">
                            FORD
                        </button>

                        <button className="filter-btn" data-filter="bolide">
                            BENZ
                        </button>

                        <button className="filter-btn" data-filter="legacy">
                            PORSCHE
                        </button>

                    </div>

                    <div className="sort-box">

                        <span>SORT BY</span>

                        <select id="sortSelect">
                            <option value="latest">LATEST</option>
                            <option value="oldest">OLDEST</option>
                            <option value="speed">TOP SPEED</option>
                            <option value="power">POWER</option>
                        </select>

                    </div>

                </div>

            </section>

        </main>
    )
}

export default Filter