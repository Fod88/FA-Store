import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../component/navbar";


const PageNotFound = () =>{
        const NOtFound = ()=>{
        
        return (
            <>
                <div className="container text-center bg-light py-5 mt-3">
                    <h2 className="display-5 my-4">404: Page Not Found</h2>
                    <Link to={"/home"} className="btn btn-outline-dark my-2">
                    <i className="fa fa-arrow-left"></i> Go Back to Home </Link>
                </div>
            </>
        )

    }
    return (
        <>
            <Navbar/>
            <div>
                {NOtFound()}
            </div>

        </>
    )
}

export default PageNotFound;