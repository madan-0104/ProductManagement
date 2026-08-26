import { useState, useEffect } from "react";
import service from "../Services/product.service";
import { useNavigate, useParams } from "react-router-dom";

function AddProduct() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState({
        product_name: "",
        category: "",
        price: ""
    });

    const getProduct = async () => {
        try {
            const response = await service.get(id);

            console.log("Product fetched:", response.data);

            setProduct(response.data);

        } catch (error) {
            console.log("Something went wrong:", error);
        }
    };

    useEffect(() => {
        if (id) {
            getProduct();
        }
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            if (id) {

                const response = await service.update(product);

                console.log("Product is updated:", response.data);

            } else {

                const response = await service.create(product);

                console.log("Product is created:", response.data);
            }

            navigate("/");

        } catch (error) {
            console.log("Something went wrong:", error);
        }
    };
    return (
        <>
            <div className="container mt-3 shadow d-flex justify-content-center">
                <div className="card my-3 w-75 px-3 py-3">
                    <h2 className="card-title fw-bold">{id ? "Update Product" : "Add Product"}</h2>
                    <form className="card-body" onSubmit={handleSubmit}>

                        <label className="card-title fw-bold">Enter Product Name:</label>
                        <div className="form-floating mb-3 mt-1">
                            <input type="text" className="form-control" placeholder="bla" value={product.product_name}
                                onChange={(e) => {
                                    setProduct({ ...product, product_name: e.target.value });
                                }
                                } />
                            <label>Product Name</label>
                        </div>

                        <label className="card-title fw-bold">Category:</label>
                        <select className="form-select mb-3 mt-1" value={product.category}
                            onChange={(e) => {
                                setProduct({ ...product, category: e.target.value })
                            }
                            }>
                            <option value="">Select Category</option>
                            <option value="Mobile">Mobile</option>
                            <option value="Laptop">Laptop</option>
                            <option value="Audio">Audio</option>
                            <option value="Accessories">Accessories</option>
                        </select>

                        <label className="card-title fw-bold">Enter Price:</label>
                        <div className="form-floating mb-3 mt-1">
                            <input type="number" className="form-control" placeholder="bla" value={product.price}
                                onChange={(e) => {
                                    setProduct({ ...product, price: e.target.value })
                                }
                                } />
                            <label>Price</label>
                        </div>

                        <div className="btn-group gap-3 w-25">

                            <button
                                type="button"
                                className="btn btn-light border rounded"
                                onClick={() => navigate("/")}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="btn btn-primary rounded"
                            >
                                {id ? "Update" : "Submit"}
                            </button>

                        </div>
                    </form>

                </div>
            </div>
        </>
    )
}
export default AddProduct;