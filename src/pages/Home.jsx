
import React from "react";
import Navbar from "../component/navbar";
import Main from "../component/main"
import Footer from "../component/footer";
import Products from "../component/products";
const Home = ()=>{
    return (
        <div className="">
            <Navbar/>
            <Main/>
            <Products/>
            <Footer/>
        </div>
    )
}

export default Home