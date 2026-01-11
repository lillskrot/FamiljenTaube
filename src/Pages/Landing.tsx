import { useState } from "react"
import Header from "../Components/Header"

export default function Landing() {
    const [namn, setNamn] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const formData = new FormData(e.target as HTMLFormElement)
        const submittedNamn = formData.get("namn") as string
        setNamn(submittedNamn + " Taube")
    }

    return (
        <>
            <div className="page landing">
                <h1>Taube</h1>
                <p className="text landing">Välkommen till familjen Taube</p>
                <form onSubmit={handleSubmit} className="formNamn">
                    <input type="text" id="namn" name="namn" placeholder="Ditt namn" className="inputStyling"/>
                    <button type="submit" className="button send"><span>Skicka</span></button>
                </form>
                <section className="scrollIcon">   
                    <a className="text scroll"><span></span>Skrolla</a>
                </section>
            </div>
            <Header namn={namn} />
        </>
    )
}

