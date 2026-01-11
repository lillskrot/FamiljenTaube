import Landing from "../Pages/Landing"

interface HeaderProps {
    namn: string
}

export default function Header({ namn }: HeaderProps) {
    return (
        <header className="header">
            <div className="header logo">
                <button className="button header__button header__button--home" onClick={() => window.location.href = "/"}>
                    <p className="text header__button-text home">Taube</p>
                </button>
            </div>

            <button className="button header__button" onClick={() => window.location.href = "/leo"}>
                <p className="text header__button-text">Leo</p>
            </button>

            <button className="button header__button" onClick={() => window.location.href = "/linnea"}>
                <p className="text header__button-text">Linnéa</p>
            </button>

            <button className="button header__button" onClick={() => window.location.href = "/mamma"}>
                <p className="text header__button-text">Mamma</p>
            </button>

            <button className="button header__button" onClick={() => window.location.href = "/pappa"}>
                <p className="text header__button-text">Pappa</p>
            </button>
            <div className="name">
                <p className="text header__button-text">{namn}</p>
            </div>
        </header>
    )
}

