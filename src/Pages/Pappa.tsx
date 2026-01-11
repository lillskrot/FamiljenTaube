import Header from "../Components/Header";

export default function PagePappa() {
    return (
        <>
            <div className="page landing">
                <h1>Pappa</h1>
                {/* <p className="text landing">Välkommen till Pappa</p> */}
                <p className="text bio">Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                <section className="scrollIcon">   
                    <a className="text scroll"><span></span>Skrolla</a>
                </section>
            </div>
            <Header namn="Pappa" />
        </>
    )
}

