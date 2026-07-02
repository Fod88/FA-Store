import React from "react";
import { useSelector } from "react-redux";
import Navbar from "../component/navbar";
import { Link } from "react-router-dom";
import Footer from "../component/footer";


function Checkout(){
    const state = useSelector(state => state.handleCart)

    const EmptyCart = ()=>{
        
        return (
            <>
                <div className="container text-center bg-light py-5 mt-3">
                    <h2 className="display-5 my-4">No item in Cart</h2>
                    <Link to={"/home"} className="btn btn-outline-dark my-2">
                    <i className="fa fa-arrow-left"></i> Continue Shopping</Link>
                </div>
            </>
        )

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
                        <div className="card-header">
                            <h5>Billing address</h5>
                        </div>
                        <div className="card-body">
                             <form action="/action_page.php">
                                <div className="row">
                                    <div class="mb-3 col-lg-6 col-sm-12">
                                        <label for="name" class="form-label">first Name</label>
                                        <input type="text" class="form-control" required id="fname" placeholder="" name="fname"/>
                                        <div className="invalid-feedback">
                                            Address is required.
                                        </div>
                                    </div>
                                    <div class="mb-3 col-lg-6 col-sm-12">
                                        <label for="name" class="form-label">last Name</label>
                                        <input type="text" class="form-control" required id="lname" placeholder="" name="lname"/>
                                        <div className="invalid-feedback">
                                            Address is required.
                                        </div>
                                    </div>
                                </div>
                                    <div class="mb-3 col-lg-6 col-sm-12">
                                        <label for="email" class="form-label">Email</label>
                                        <input type="email" class="form-control" required id="email" placeholder="you@example.com" name="email"/>
                                        <div className="invalid-feedback">
                                            Address is required.
                                        </div>
                                    </div>
                                    <div class="mb-3 col-lg-6 col-sm-12">
                                        <label for="address" class="form-label">Address</label>
                                        <input type="text" class="form-control" required id="address" placeholder="123 Main St" name="address"/>
                                        <div className="invalid-feedback">
                                            Address is required.
                                        </div>
                                    </div>
                                    <div class="mb-3 col-lg-6 col-sm-12">
                                        <label for="address" class="form-label">Address (Optional)</label>
                                        <input type="text" class="form-control" id="address" placeholder="Apartmen suite" name="address"/>

                                    </div>
                                    <div className="row">
                                        <div className="col-md-5 my-1">
                                        <label for="country" className="form-label">
                                        Country
                                        </label>
                                        <br />
                                        <select className="form-select" id="country" required>
                                        <option value="">Choose...</option>
                                        <option>India</option>
                                        </select>
                                        <div className="invalid-feedback">
                                        Please select a valid country.
                                        </div>
                                    </div>
                                        <div className="col-md-4 my-1">
                                        <label for="country" className="form-label">
                                        State
                                        </label>
                                        <br />
                                        <select className="form-select" id="state" required>
                                        <option value="">Choose...</option>
                                        <option>Punjab</option>
                                        </select>
                                        <div className="invalid-feedback">
                                        Please provide a valid state.
                                        </div>
                                    </div>
                                        <div class="mb-3 col-lg-3 col-sm-12">
                                        <label for="zip" class="form-label">Zip </label>
                                        <input type="text" class="form-control" id="address" placeholder="" name="address"/>
                                    </div>
                                    </div>
                                    <hr />
                                    <div className="row">
                                    <div class="mb-3 col-lg-6 col-sm-12">
                                        <label for="name" class="form-label">Name on Card</label>
                                        <input type="text" class="form-control" id="fname" placeholder="" name="fname"/>
                                        <small className="text-muted">
                                            Full name as displayed on card
                                        </small>
                                    </div>
                                    <div class="mb-3 col-lg-6 col-sm-12">
                                        <label for="card" class="form-label">Credit Card Number</label>
                                        <input type="text" class="form-control" id="card" placeholder="" name="card"/>
                                        <div className="invalid-feedback">
                                            Num of Card is required.
                                        </div>
                                    </div>
                                </div>
                                    <div className="row">
                                    <div class="mb-3 col-lg-3 col-sm-12">
                                        <label for="expiration" class="form-label">Expiration</label>
                                        <input type="text" class="form-control" id="expiration" placeholder="" name="expiration"/>
                                    </div>
                                    <div class="mb-3 col-lg-3 col-sm-12">
                                        <label for="cvv" class="form-label">CVV</label>
                                        <input type="text" class="form-control" id="cvv" placeholder="" name="cvv"/>
                                        <div className="invalid-feedback">
                                            Num of Card is required.
                                        </div>
                                    </div>
                                </div>

                                <hr/>
                                
                            <button type="submit" class="btn btn-primary w-100 disabled">Continue to Checkout </button>
                        </form>
                        </div>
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
                    <h2 className="fs-1">Checkout</h2>
                    <hr/>
                </div>
                {state.length > 0 ? showProduct() : EmptyCart()}
            </div>
            <Footer/>
        </>
    )
}

export default Checkout