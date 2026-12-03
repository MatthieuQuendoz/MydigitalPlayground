import React from "react"
import { Link } from "react-router"
import Confetti from "react-confetti"
import { clsx } from "clsx"
import Badge from "./Badges/Badge"
import "./components.css"


export default function Components() {

    const badgeColors = ["gray", "red", "azure-alt", "green", "blue", "indigo", "purple", "pink"];

    const badgeElements = badgeColors.map(color => {
        return <Badge key={color} color={color}> Badge </Badge>
    }) 

    const badgeRoundElements = badgeColors.map(color => {
        return <Badge key={color} color={color} round={"round"} > Badge </Badge>
    }) 

    return (
        <main>
            <header>
                <h1> Components </h1>
                <p> Reusable components</p>
            </header>

            <section>
                <p> Reusable Tag</p>
                <div className="badge-row">{badgeElements}</div>
                <br />
                <div className="badge-row">{badgeRoundElements}</div>
            </section>
        </main>
    )
}
