import { Link } from "react-router"


export default function Scrimba() {
    return (
        <main>
            <header>
            <h1>Scrimba</h1>
            <p> Scrimba is how I'm learning to code again, here you can found some of my excercise!</p>
            </header>

            <nav>
                <p> React basic</p>
                <Link className="link" to="/Tenzies"> Tenzies </Link>
                <Link className="link" to="/Impiccato"> L'impiccato </Link>
                <Link className="link" to="/QuizShow"> Quiz Show </Link>
            </nav>
            <nav>
                <p> React Advanced</p>
                <Link className="link" to="/Components"> Components </Link>
            </nav>

            <br />
            <nav>

                <Link className="link" to="/">Back to the Home</Link>
            </nav>
            
        </main>
    )
}