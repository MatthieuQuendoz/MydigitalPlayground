import React from "react"
import { Link } from "react-router"
import Confetti from "react-confetti"
import { clsx } from "clsx"
import Badge from "./Badge"
import "./components.css"
import Banners from "./Banners"


export default function Components() {

    const badgeColors = ["gray", "red", "azure-alt", "green", "blue", "indigo", "purple", "pink"];

    const badgeElements = badgeColors.map(color => {
        return <Badge key={color} color={color}> Badge </Badge>
    }) 

    const badgeRoundElements = badgeColors.map(color => {
        return <Badge key={color} color={color} round={"round"} > Badge </Badge>
    }) 

    const bannersType = ["success", "info", "warning", "error"];

    const bannersElements = bannersType.map(type => {
        return <Banners key={type} variant={type}> </Banners>
    }) 

    const bannersElementsText = bannersType.map(type => {
        return <Banners key={type} variant={type}> Lorem ipsum dolor sit amet consectetur adipisicing elit. </Banners>
    }) 

    return (
        <main>
            <header>
                <h1> Components </h1>
                <p> Reusable components</p>
            </header>

            <section className="components">
                <p> Reusable Tag</p>
                <div className="badge-row">{badgeElements}</div>
                <br />
                <div className="badge-row">{badgeRoundElements}</div>
            </section>
                <br />
            <section>
                <p> Reusable Banners</p>
                <div className="banners-layout">
                    <div className="banners-group">{bannersElementsText}</div>
                    <div className="banners-group">{bannersElements}</div>
                </div>
            </section>
        </main>
    )
}
