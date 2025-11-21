import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductService from "../Service/ProductService";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    productName: "",
    description: "",
    price: "",
    status: ""
  });

  useEffect(() => {
    ProductService.getProductById(id)
      .then((res) => {
        const product = res.data.data;

        setForm({
          productName: product.productName,
          description: product.description,
          price: product.price,
          status: product.status
        });
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    ProductService.updateProduct(id, form)
      .then(() => {
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <h3>Edit Product</h3>
      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label>Product Name</label>
          <input
            name="productName"
            value={form.productName}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="form-control"
          ></textarea>
        </div>

        <div className="mb-3">
          <label>Price</label>
          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label>Status</label>
          <input
            name="status"
            value={form.status}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <button className="btn btn-success">Update</button>
      </form>
    </div>
  );
};

export default EditProduct;
