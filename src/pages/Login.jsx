import React from "react";
import Navbar from "../component/navbar"
import Footer from "../component/footer";
import { Link } from "react-router-dom";
function Login () {
    
    return (
        <>
            <Navbar/>
             <div className=" container my-5 body">
                <h2 className="fs-1 text-center">Login</h2>
                <hr />
                 <form action="/action_page.php" className="col-10 col-md-4 m-auto my-5">
                <div className="mb-3 mt-3">
                    <label for="email" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="email" placeholder="name@example.com" name="email"/>
                </div>
                <div className="mb-3">
                    <label for="pwd" className="form-label">Password</label>
                    <input type="password" className="form-control" id="pwd" placeholder="Password" name="pwd"/>
                </div>
                <div className="mb-3 mt-4">
                    New Here? <Link to={"/register"} className="text-info">Register</Link>
                </div>
                <div className="text-center my-5">
                    <button type="submit" className="btn btn-warning  px-4  m-auto ">Login</button>
                </div>
            </form>
            </div>
           
           <Footer/>
        </>
    )
}

export default Login