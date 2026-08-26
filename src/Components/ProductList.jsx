import { MdAddShoppingCart } from "react-icons/md";
import { BiSolidEdit } from "react-icons/bi";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { useEffect, useState } from "react";
import service from "../Services/product.service"
import { Link } from "react-router-dom";
import { useParams, useNavigate} from "react-router-dom";

function ProductList() {
    const [product, setProduct] = useState([]);
    const navigate = useNavigate();
    const {id} = useParams();

const init = async () => {
    try {
        const response = await service.getAll();
        console.log('Printing employees data', response.data);
        setProduct(response.data)
    }
    catch (error) {
        console.log('Something went wrong', error);
    }
}

const handleDelete = async(id)=>
{
    const response = service.remove(id);
    console.log('removed employee data', response.data);
    init();
}



useEffect(() => {
    init();
}, [])
    return (
        <>
            <div className="container mt-3 border border-2 bg-light">
                <div className="d-flex justify-content-between">
                    <div>
                        <h3 className="fw-bold">PRODUCTS</h3>
                        <h5 className="text-black-50">Manage all Your products</h5>
                    </div>
                    <div>
                        <button className="btn btn-primary mt-3"><Link to="/add-product" className="ps-2 fw-bold text-white text-decoration-none"><MdAddShoppingCart className="fw-bold me-2" />Add Product</Link></button>
                    </div>
                </div>

                <div className="card shadow-sm my-4 mx-4">
                    <div className="card-header">
                        <h5 className="mb-0">Product List</h5>
                    </div>
                    <div className="card-body">
                        <table className="table table-hover table-striped w-100 table-bordered">
                            <thead>
                                <tr>
                                    <th className="bg-dark text-white text-center">Id</th>
                                    <th className="bg-dark text-white text-center">Product Name</th>
                                    <th className="bg-dark text-white text-center">Category</th>
                                    <th className="bg-dark text-white text-center">Price</th>
                                    <th className="bg-dark text-white text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    product.map((p) => (
                                        <tr key={p.id}>
                                            <td>{p.id}</td>
                                            <td>{p.product_name}</td>
                                            <td>{p.category}</td>
                                            <td>₹{p.price}</td>
                                            <td>
                                                <div className="btn-group gap-3 d-flex justfy-content-between">
                                                    <button type="button" className="btn btn-outline-primary rounded btn-sm" onClick={()=>navigate(`/edit/${p.id}`)}><BiSolidEdit className="fs-2" /></button>
                                                    <button type="button" className="btn btn-outline-danger rounded btn-sm" onClick={()=>handleDelete(p.id)}><MdOutlineDeleteOutline className="fs-2" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}
export default ProductList;