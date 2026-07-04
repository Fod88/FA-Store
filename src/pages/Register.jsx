import React from "react";
import Navbar from "../component/navbar"
import Footer from "../component/footer";
import { Link } from "react-router-dom";
function Login () {
    
    return (
        <>
            <Navbar/>
             <div className=" container my-5">
                <h2 className="fs-1 text-center">Register</h2>
                <hr />
                <form action="/action_page.php" className="col-10 m-auto col-md-4  m-md-auto  my-5">
                    <div className="mb-3 mt-3">
                        <label for="name" className="form-label">Full Name</label>
                        <input type="text" className="form-control w-100" id="name" placeholder="Enter Your Name" name="name"/>
                    </div>
                    <div className="mb-3 mt-3">
                        <label for="email" className="form-label">Email address</label>
                        <input type="email" className="form-control" id="email" placeholder="name@example.com" name="email"/>
                    </div>
                    <div className="mb-3">
                        <label for="pwd" className="form-label">Password</label>
                        <input type="password" className="form-control" id="pwd" placeholder="Password" name="pwd"/>
                    </div>
                    <div className="mb-3 mt-4">
                        Already has an account? <Link to={"/login"} className="text-info">Login</Link>
                    </div>
                    <div className="text-center my-5">
                        <button type="submit" className="btn btn-warning  px-4  m-auto ">Register</button>
                    </div>
            </form>
            </div>
           
           <Footer/>
        </>
    )
}

export default Login