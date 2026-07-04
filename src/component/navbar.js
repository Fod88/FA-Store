
import {React} from "react";

import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = ()=>{

  const state = useSelector(state => state.handleCart)

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light px-5 py-3 pt-4  sticky-top">
  <div className="container">
    <NavLink className="navbar-brand h1 fs-4 fw-bold bold" to = "/ "> React Ecommerce </NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse   " id="mynavbar">
      <ul className="navbar-nav me-auto m-auto text-center ">
        <li className="nav-item mx-2">
          <NavLink className = "nav-link" to = "/"> Home </NavLink>
        </li>
        <li className="nav-item mx-2">
          <NavLink className = "nav-link" to = "/product"> Products </NavLink>
        </li>
        <li className="nav-item mx-2">
          <NavLink className = "nav-link" to = "/About"> About </NavLink>
        </li>
        <li className="nav-item mx-2">
          <NavLink className = "nav-link" to = "/contact"> Contact </NavLink>
        </li>
      </ul>
      <div className="button ">
        <NavLink  to="/login" className="btn btn-outline-dark mx-2 d-md-inline d-block"><i className="fa fa-sign-in"></i> Login</NavLink>
        <NavLink  to="/register" className="btn btn-outline-dark mx-2 d-md-inline d-block my-md-0 my-2"><i className="fa fa-user-plus"></i> Register</NavLink>
        <NavLink  to="/cart" className="btn btn-outline-dark mx-2 d-md-inline d-block "><i className="fa fa-shopping-cart"></i> Cart ({state.length})</NavLink>
      </div>
    </div>
  </div>
</nav>
    )

}

export default Navbar