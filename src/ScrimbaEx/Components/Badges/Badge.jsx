import React from "react"

export default function Badge({children, color, round}) {

    return (
        <div className={`${round ? "badge-round" : "badge"} badge--${color}`}>
            <p className="text-badge"> {children} </p>
        </div>
        
    )
}