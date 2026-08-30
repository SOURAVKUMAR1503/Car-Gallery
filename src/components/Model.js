const p1 = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85";
const p2 = "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=85";
const p3 = "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=85";
const p4 = "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85";
const p5 = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85";
const p6 = "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1200&q=85";

function Model() {
    return (
        <main>
            <section className="models-section" id="models">
                <div className="model-grid" id="modelGrid">


                    <article className="model-card" data-category="chiron" data-index="1" data-speed="325" data-power="640">

                        <div className="card-image">

                            <img src={p1} alt="one"></img>

                                <span className="model-number">01</span>

                                <button className="heart-btn">
                                    <i className="fa-regular fa-heart"></i>
                                </button>

                        </div>

                        <div className="card-content">

                            <div className="card-heading">
                                <div>
                                    <h2>PORSCHE 911 TURBO</h2>

                                    <p>
                                        Ultimate grand touring performance.
                                        <br></br>
                                            Quad-turbo W16 engineering.
                                    </p>
                                </div>

                                <button className="arrow-btn">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </button>
                            </div>

                            <div className="specs">

                                <div>
                                    <i className="fa-solid fa-bolt"></i>
                                    <strong>1,578 HP</strong>
                                    <small>POWER</small>
                                </div>

                                <div>
                                    <strong>2.4 s</strong>
                                    <small>0–100 KM/H</small>
                                </div>

                                <div>
                                    <strong>440 KM/H</strong>
                                    <small>TOP SPEED</small>
                                </div>

                            </div>

                        </div>

                    </article>


                    
                    <article className="model-card" data-category="tourbillon" data-index="2" data-speed="350" data-power="1015">

                        <div className="card-image">

                            <img src={p2}  alt="two"></img>

                                <span className="model-number">02</span>

                                <button className="heart-btn">
                                    <i className="fa-regular fa-heart"></i>
                                </button>

                                <span className="new-badge">NEW</span>

                        </div>

                        <div className="card-content">

                            <div className="card-heading">

                                <div>

                                    <h2>AUDI R8</h2>

                                    <p>
                                        A new era of Car performance.
                                        <br></br>
                                            V16 hybrid. Extraordinary innovation.
                                    </p>

                                </div>

                                <button className="arrow-btn">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </button>

                            </div>

                            <div className="specs">

                                <div>
                                    <i className="fa-solid fa-bolt"></i>
                                    <strong>1,800 HP</strong>
                                    <small>POWER</small>
                                </div>

                                <div>
                                    <strong>2.0 s</strong>
                                    <small>0–100 KM/H</small>
                                </div>

                                <div>
                                    <strong>445 KM/H</strong>
                                    <small>TOP SPEED</small>
                                </div>

                            </div>

                        </div>

                    </article>


                    
                    <article className="model-card" data-category="veyron" data-index="3" data-speed="355" data-power="780">

                        <div className="card-image">

                            <img src={p3}  alt="three"></img>

                                <span className="model-number">03</span>

                                <button className="heart-btn">
                                    <i className="fa-regular fa-heart"></i>
                                </button>

                        </div>

                        <div className="card-content">

                            <div className="card-heading">

                                <div>

                                    <h2>MERCEDES BENZ M2</h2>

                                    <p>
                                        An icon of automotive engineering.
                                        <br></br>
                                            Quad-turbo W16 performance.
                                    </p>

                                </div>

                                <button className="arrow-btn">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </button>

                            </div>

                            <div className="specs">

                                <div>
                                    <i className="fa-solid fa-bolt"></i>
                                    <strong>1,200 HP</strong>
                                    <small>POWER</small>
                                </div>

                                <div>
                                    <strong>2.5 s</strong>
                                    <small>0–100 KM/H</small>
                                </div>

                                <div>
                                    <strong>431 KM/H</strong>
                                    <small>TOP SPEED</small>
                                </div>

                            </div>

                        </div>

                    </article>



                    <article className="model-card" data-category="bolide" data-index="4" data-speed="306" data-power="666">

                        <div className="card-image">

                            <img src={p4} alt="four"></img>

                                <span className="model-number">04</span>

                                <button className="heart-btn">
                                    <i className="fa-regular fa-heart"></i>
                                </button>

                        </div>

                        <div className="card-content">

                            <div className="card-heading">

                                <div>

                                    <h2>FERRARI F80</h2>

                                    <p>
                                        Track-focused. Extreme performance.
                                        <br></br>
                                            Born for the circuit.
                                    </p>

                                </div>

                                <button className="arrow-btn">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </button>

                            </div>

                            <div className="specs">

                                <div>
                                    <i className="fa-solid fa-bolt"></i>
                                    <strong>1,600 HP</strong>
                                    <small>POWER</small>
                                </div>

                                <div>
                                    <strong>2.2 s</strong>
                                    <small>0–100 KM/H</small>
                                </div>

                                <div>
                                    <strong>500 KM/H</strong>
                                    <small>TOP SPEED</small>
                                </div>

                            </div>

                        </div>

                    </article>


                    
                    <article className="model-card" data-category="chiron" data-index="5" data-speed="310" data-power="640">

                        <div className="card-image">

                            <img src={p5} alt="five"></img>

                                <span className="model-number">05</span>

                                <button className="heart-btn">
                                    <i className="fa-regular fa-heart"></i>
                                </button>

                        </div>

                        <div className="card-content">

                            <div className="card-heading">

                                <div>

                                    <h2>FORD MUSTAG GT</h2>

                                    <p>
                                        Aerodynamic. Exclusive. Extraordinary.
                                        <br></br>
                                            Created for driving enthusiasts.
                                    </p>

                                </div>

                                <button className="arrow-btn">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </button>

                            </div>

                            <div className="specs">

                                <div>
                                    <i className="fa-solid fa-bolt"></i>
                                    <strong>1,578 HP</strong>
                                    <small>POWER</small>
                                </div>

                                <div>
                                    <strong>2.4 s</strong>
                                    <small>0–100 KM/H</small>
                                </div>

                                <div>
                                    <strong>380 KM/H</strong>
                                    <small>TOP SPEED</small>
                                </div>

                            </div>

                        </div>

                    </article>


                    
                    <article className="model-card" data-category="legacy" data-index="6" data-speed="355" data-power="814">

                        <div className="card-image">

                            <img src={p6} alt="six"></img>

                                <span className="model-number">06</span>

                                <button className="heart-btn">
                                    <i className="fa-regular fa-heart"></i>
                                </button>

                        </div>

                        <div className="card-content">

                            <div className="card-heading">

                                <div>

                                    <h2>AUDI M4 COMPETITION</h2>

                                    <p>
                                        A roadster reimagined.
                                        <br></br>
                                            Timeless design. Modern performance.
                                    </p>

                                </div>

                                <button className="arrow-btn">
                                    <i className="fa-solid fa-arrow-right"></i>
                                </button>

                            </div>

                            <div className="specs">

                                <div>
                                    <i className="fa-solid fa-bolt"></i>
                                    <strong>1,600 HP</strong>
                                    <small>POWER</small>
                                </div>

                                <div>
                                    <strong>2.5 s</strong>
                                    <small>0–100 KM/H</small>
                                </div>

                                <div>
                                    <strong>431 KM/H</strong>
                                    <small>TOP SPEED</small>
                                </div>

                            </div>

                        </div>

                    </article>

                </div>

            </section>


            <section className="feature-section" id="about">

                <div className="feature-content">

                    <span className="eyebrow">
                        BEYOND PERFORMANCE
                    </span>

                    <h2>
                        DESIGNED TO INSPIRE.
                        <br></br>
                            BUILT TO DOMINATE.
                    </h2>

                    <p>
                        Every curve, every detail, every roar —
                        <br></br>
                            crafted with passion.
                    </p>

                    <a href="#models" className="collection-btn">
                        <span>EXPLORE ALL MODELS</span>
                        <i className="fa-solid fa-arrow-right"></i>
                    </a>

                </div>
           </section>
        </main>
    )
}

export default Model
