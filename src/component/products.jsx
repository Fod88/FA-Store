import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/actions/index";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

const Products = () => {
    const [data, setData] = useState([]);
    const [filiter, setFiliter] = useState([]);

    const dispatch = useDispatch();

    const addProduct = (product) => {
        dispatch(addCart(product));
    };

    useEffect(() => {
        const getProduct = async () => {
            try {
                const response = await fetch("https://fakestoreapi.com/products/");
                const data = await response.json();

                setData(data);
                setFiliter(data);
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        };

        getProduct();
    }, []);

    const filiterProduct = (cat) => {
        const updated = data.filter((item) => item.category === cat);
        setFiliter(updated);
    };

    const ShowProducts = () => {
        return (
            <>
                <div className="buttons text-center py-5">
                    <button
                        type="button"
                        className="btn btn-outline-dark btn-sm m-1"
                        onClick={() => setFiliter(data)}
                    >
                        All
                    </button>

                    <button
                        type="button"
                        className="btn btn-outline-dark btn-sm m-1"
                        onClick={() => filiterProduct("men's clothing")}
                    >
                        Men's Clothing
                    </button>

                    <button
                        type="button"
                        className="btn btn-outline-dark btn-sm m-1"
                        onClick={() => filiterProduct("women's clothing")}
                    >
                        Women's Clothing
                    </button>

                    <button
                        type="button"
                        className="btn btn-outline-dark btn-sm m-1"
                        onClick={() => filiterProduct("jewelery")}
                    >
                        Jewelery
                    </button>

                    <button
                        type="button"
                        className="btn btn-outline-dark btn-sm m-1"
                        onClick={() => filiterProduct("electronics")}
                    >
                        Electronics
                    </button>
                </div>

                {filiter.map((product) => (
                    <div
                        className="col-lg-4 col-md-6 col-sm-12 mt-3 text-center"
                        key={product.id}
                    >
                        <div className="card text-center h-100">
                            <img
                                className="card-img-top p-3"
                                src={product.image}
                                alt={product.title}
                                height="300"
                            />

                            <div className="card-body">
                                <h5 className="card-title">
                                    {product.title.substring(0, 12)}
                                </h5>

                                <p className="card-text">
                                    {product.description.substring(0, 90)}
                                </p>
                            </div>

                            <ul className="list-group list-group-flush">
                                <li className="list-group-item fs-4 fw-light">
                                    ${product.price}
                                </li>
                            </ul>

                            <div className="card-body">
                                <Link
                                    to={`/product/${product.id}`}
                                    className="btn btn-dark mx-1"
                                >
                                    Buy Now
                                </Link>

                                <button
                                    type="button"
                                    className="btn btn-dark"
                                    onClick={() => {
                                        toast.success("Added to cart");
                                        addProduct(product);
                                    }}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </>
        );
    };

    return (
        <>
            <div className="container my-3 py-3">
                <div className="row">
                    <div className="col-12">
                        <h2 className="display-5 text-center">
                            Latest Products
                        </h2>
                        <hr />
                    </div>
                </div>

                <div className="row justify-content-center">
                    <ShowProducts />
                </div>
            </div>
        </>
    );
};

export default Products;