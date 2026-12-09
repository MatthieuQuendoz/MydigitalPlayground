import React from "react"

import successIcon from "../assets/success.svg"
import warningIcon from "../assets/warning.svg"
import errorIcon from "../assets/error.svg"
import infoIcon from "../assets/info.svg"

export default function Banners({children, variant}) {

    let icon, colorClass, text;

    if (variant === "success") {
        icon = successIcon
        colorClass = "success"
        text = "Success"
    } if (variant === "warning") {
        icon = warningIcon
        colorClass = "warning"
            text ="Attention"
    } if (variant === "error") {
        icon = errorIcon
        colorClass = "error"
        text ="There is a problem with your application"
    } if (variant === "info") {
        icon = infoIcon
        colorClass = "info"
        text ="Update available"
    }

    return (
        <div className={"banner " + colorClass}>
            <div className="banner-icon">
                <img src={icon} alt="" />
            </div>
            <div>
                <p className="banner-title"> {text}  </p>
                {children && <p className="banner-text"> {children}</p>}
            </div>
        </div>
        
        
    )
}