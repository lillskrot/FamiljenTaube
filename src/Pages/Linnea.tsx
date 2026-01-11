
import Header from "../Components/Header";

export default function PageLinnea() {
    return (
        <>
            <div className="page landing">
                <h1>Linnéa</h1>
                {/* <p className="text landing">Välkommen till Linnea</p> */}
                <p className="text bio">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <section className="scrollIcon">   
                    <a className="text scroll"><span></span>Skrolla</a>
                </section>
            </div>
            <Header namn="Linnéa" />
        </>
    )
}

