import Header from "../Components/Header";

export default function PageLeo() {
    return (
        <>
            <div className="page landing">
                <h1>Leo</h1>
                {/* <p className="text landing">Välkommen till Leo</p> */}
                <p className="text bio">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <section className="scrollIcon">   
                    <a className="text scroll"><span></span>Skrolla</a>
                </section>
            </div>
            <Header namn="Leo" />
        </>
    )
}

