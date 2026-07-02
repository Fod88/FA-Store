import React from "react";
import { useSelector,useDispatch } from "react-redux";
import {addCart , delCart} from "../redux/actions/index"
import { Link } from "react-router-dom";
import Navbar from "../component/navbar"
import Footer from "../component/footer"
function Cart () {

    const state = useSelector(state => state.handleCart)
    const dispatch = useDispatch()

    const EmptyCart = ()=>{
        
        return (
            <>
                <div className="container text-center bg-light py-5">
                    <h2 className="display-5 my-4">Your Cart is Empty</h2>
                    <Link to={"/home"} className="btn btn-outline-dark my-2">
                    <i className="fa fa-arrow-left"></i> Continue Shopping</Link>
                </div>
            </>
        )
    }

    const addItem = (product) =>{
        dispatch(addCart(product))
    }

    const removeItem = (product) => {
        dispatch(delCart(product))
    }

    const showProduct = () => {
        
        let subtotal = 0;
        let shipping = 30;
        let totalItems = 0;

        state.map((item) =>{
            return (subtotal += item.price * item.qty)
        })

        state.map((item) =>{
            return (totalItems +=  item.qty)
        })

        return (
            <section className="">
                <div className="row">
                   <div className="col-lg-8">
                     <div className="card ">
                        <div className="card-header mb-2">
                            <h5>Item List</h5>
                        </div>
                        {
                            state.map((item) => {
                                return (
                                    <>
                                        <div className="row ps-2 " key={item.id}>
                                            <img src={item.image} className="col-12 me-5 " alt={item.title} style={{ width: "100px", height: "100px", objectFit: "contain" }}/>
                                            <h4 className="col-12 col-lg-5 fs-6 mt-4 ">{item.title}</h4>
                                            <div className="col-12 col-lg-4 mt-2">
                                                <div className=" d-flex mt-3 ms-3 col-lg-2 col-12 text-center">
                                                    <button type="button" className="btn fw-light"
                                                    onClick={()=> removeItem(item)}> <i className="fa fa-minus"></i> </button>

                                                    <p className="h5 mx-5"> {item.qty}</p>

                                                    <button type="button" className="btn fw-light"
                                                    onClick={()=>addItem(item)}><i className="fa fa-plus"></i> </button>
                                                </div>
                                                <p className="mx-5 "> {item.qty} X {item.price} </p>
                                            </div>

                                        </div>
                                        <hr className=" text-center"/>
                                    </>
                                )
                            })
                        }

                    </div>
                   </div>

                   <div className="col-md-4">
                <div className="card mb-4">
                  <div className="card-header py-3 bg-light">
                    <h5 className="mb-0">Order Summary</h5>
                  </div>
                  <div className="card-body">
                    <ul className="list-group list-group-flush">
                      <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 pb-0">
                        Products ({totalItems})<span>${Math.round(subtotal)}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                        Shipping
                        <span>${shipping}</span>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 mb-3">
                        <div>
                          <strong>Total amount</strong>
                        </div>
                        <span>
                          <strong>${Math.round(subtotal + shipping)}</strong>
                        </span>
                      </li>
                    </ul>

                    <Link
                      to="/checkout"
                      className="btn btn-dark btn-lg btn-block"
                    >
                      Go to checkout
                    </Link>
                  </div>
                </div>
              </div>
                </div>
            </section>
        )
    }

    
    return (
        <>
            <Navbar/>
            <div className="container">
                <div className="head text-center my-4">
                    <h2 className="fs-1">Cart</h2>
                    <hr/>
                </div>
                <div className="container">
                    {state.length > 0 ? showProduct() : EmptyCart()}
                </div>
            </div>
            <Footer/>
        </>
    )
}

export default Cart