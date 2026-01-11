import Header from "../Components/Header"

export default function Landing() {
    return (
        <>
            <div className="page landing">
                <h1>Taube</h1>
                <p className="text landing">Välkommen till familjen Taube</p>
                <section className="scrollIcon">   
                    <a className="text scroll"><span></span>Skrolla</a>
                </section>
            </div>
            <Header />
        </>
    )
}

