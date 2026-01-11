
import Header from "../Components/Header";

export default function PageMamma() {
    return (
        <>
            <div className="page landing">
                <h1>Mamma</h1>
                {/* <p className="text landing">Välkommen till Mamma</p> */}
                <p className="text bio">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                <section className="scrollIcon">   
                    <a className="text scroll"><span></span>Skrolla</a>
                </section>
            </div>
            <Header namn="Mamma" />
        </>
    )
}

