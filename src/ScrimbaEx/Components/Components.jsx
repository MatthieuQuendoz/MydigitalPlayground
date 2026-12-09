import React from "react"
import { Link } from "react-router"

import "./components.css"
import Badge from "./components/Badge"
import Banners from "./components/Banners"
import Card from "./components/Card"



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

            <section>
                <p> Reusable Card</p>
                <Card> 
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </Card>
                <br/> <br/>
                <Card />
            </section>
        </main>
    )
}
