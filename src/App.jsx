import React from "react"
import { BrowserRouter, Routes, Route } from "react-router"
import Log from "./pages/Log"
import Home from "./pages/Home"
import Scrimba from "./pages/Scrimba"

import Tenzies from "./ScrimbaEx/Tenzies/Tenzies"
import Impiccato from "./ScrimbaEx/Impiccato/Impiccato"
import QuizShow from "./ScrimbaEx/QuizShow/QuizShow"
import Components from "./ScrimbaEx/Components/Components"



export default function App() {
    
    return (
        <main>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/log" element={<Log />} />
                    <Route path="/scrimba" element={<Scrimba />} />
                    <Route path="/tenzies" element={<Tenzies />} />
                    <Route path="/impiccato" element={<Impiccato />} />
                    <Route path="/quizShow" element={<QuizShow />} />
                    <Route path="/components" element={<Components />} />

                </Routes>
            </BrowserRouter>
        </main>

    )
}
