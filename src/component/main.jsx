import React from "react";

function Main(){


    return (
        < div className="px-3">
            <div className="card  m-auto " style={{"width":"98%"}}>
            <img className="card-img-top img-fluid" src="../assets/main.png.jpg" alt="Main"/>
            <div className="card-img-overlay d-flex flex-column justify-content-center ms-lg-3 ms-sm-0 text-light">
                <h4 className="card-title fs-1 fw-light ms-lg-4 ms-sm-0 ">New Season Arrivals</h4>
                <p className="card-text fs-5 ms-4 d-none d-sm-block">This is a wider card with supporting text below as a natural lead-in to additional content.
                     This content is a little bit longer.</p>
            </div>
            </div>
        </div>
    )
}

export default Main;