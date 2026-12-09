import upload from "../assets/upload.svg"


export default function Card({children}) {

    return(
        <div className="card">
            <div className="badge">
                <img src={upload} />
            </div>
            <div>
                <p className="card-title"> Easy Deployment </p>
                {children && <p className="card-text"> {children} </p>}
            </div>
        </div>
    )
}