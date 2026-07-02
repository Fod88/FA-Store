import React , {useState,useEffect} from "react";
import { Link , useParams} from "react-router-dom";
import Marquee from "react-fast-marquee";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import {addCart} from '../redux/actions/index'
import Navbar from "../component/navbar";
import Footer from "../component/footer";

function ProductId (){

    const {id} = useParams()
    const [product, setProduct] = useState([])
    const [similarProducts, setSimilarProducts] = useState([])
    const dispatch = useDispatch()

    const addProduct = (product) => {
        dispatch(addCart(product))
    }

    useEffect(()=>{
        const getProduct = async () =>{
            const response1 = await fetch(`https://fakestoreapi.com/products/${id}`)
            const data = await response1.json()
            setProduct(data)
            const response2 = await fetch(`https://fakestoreapi.com/products/category/${data.category}`)
            const data2 = await response2.json()
            setSimilarProducts(data2)
        };
        getProduct()
    }, [id])

    const showProduct = ()=>{

        return (
            <>
                <div className=" py-3">
                   <div className="d-flex row  justify-content-between my-5  ">
                     <div class="card col-12  col-lg-4 col border-0 p-3">
                        <img class="card-img-top" src={product.image} alt="Card "/> 
                    </div>

                    <div className=" col-12 col-lg-6 text-capitalize mt-5">
                        <h5 className=" fs-4 text-muted text-uppercase" > {product.category} </h5>
                        <h2 className="display-5"> {product.title} </h2>
                        <p className="fs-4 fw-lighter"> {product?.rating?.rate} {" "} 
                            <i className="fa fa-star"></i>
                        </p>
                        <p className="display-6"> ${product.price} </p>
                        <p className="fs-5 fw-light" > {product.description} </p>
                        <div className='card-body'>
                            <button type="button" className="btn btn-outline-dark" onClick={() => {
                                toast.success("Added to cart");
                                addProduct(product)
                                }}> Add to Cart </button>
                            <Link to={"/cart"} className="btn btn-dark mx-1" >Go to Cart</Link>
                        </div>

                    </div>
                   </div>

                </div>
            </>
        )
    }

    const showSimilarProduct = () => {

        return (
            <>
                <div className="d-flex ">
                    {
                        similarProducts.map((item) => {
                            return (
                                <div class="card text-center p-3 mx-3" >
                                <img class="card-img-top" src={item.image} alt="Card" width={300} height={300}/>
                                <div class="card-body">
                                    <h4 class="card-title fs-5"> {item.title.substring(0,15)} </h4>
                                </div>
                                    <div className='buttons'>
                                        <Link to={"/product/" + product.id} className="btn btn-dark mx-1" >Buy Now</Link>
                                        <button type="button" className="btn btn-dark" onClick={() => {
                                            toast.success("Added to cart");
                                            addProduct(product)
                                        }}> Add to Cart </button>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar/>
            <div className="container">
                <div className="row my-3">{showProduct()}</div>
                <h2 className="fs-2 my-5">You may also Like</h2>
                 <div className="d-none d-md-block">
                    <Marquee
                    pauseOnHover={true}
                    pauseOnClick={true}
                    speed={50}
                    >
                    {showSimilarProduct()}
                    </Marquee>
                </div>
            </div>

            <Footer/>
           
        </>
    )
}

export default ProductId;
