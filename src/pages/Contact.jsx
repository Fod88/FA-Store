import React from "react";
import Navbar from "../component/navbar"
import Footer from "../component/footer";
function Contact () {
    
    return (
        <>
            <Navbar/>
            <div className=" container my-4 body">
                <h2 className="fs-1 text-center">Contact Us</h2>
                <hr />
                 <form action="/action_page.php" className="col-10 col-md-4 m-auto my-5">
                <div className="mb-3 mt-3">
                    <label for="name" className="form-label">Name</label>
                    <input type="text" className="form-control" id="name" placeholder="Enter Your Name" name="name"/>
                </div>
                <div className="mb-3">
                    <label for="email" className="form-label">Email</label>
                    <input type="email" className="form-control" id="email" placeholder="name@example.com" name="email"/>
                </div>
                <div className="mb-3 mt-3">
                    <label for="message">Message</label>
                    <textarea className="form-control" rows="5" id="message" name="text"></textarea>
                </div>
                <div className="text-center">
                    <button type="submit" className="btn btn-warning  px-4  m-auto ">Send</button>
                </div>
            </form>
            </div>
           
           <Footer/>
        </>
    )
}

export default Contact