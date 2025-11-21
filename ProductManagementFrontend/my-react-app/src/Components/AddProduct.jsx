
import React from 'react'
import {useState} from 'react';
import ProductService from '../Service/ProductService';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
    const  navigate=useNavigate();

    const[form,setForm]=useState({
        "productName":"",
        "description":"",
        "price":"",
        "status":"",
})

const[product,setProduct]=useState([]);

const handleEvent=(e)=>{
    const{name,value}=e.target;
    setForm({...form, [name]: value })
}
    
const handleSubmit=(e)=>{
 e.preventDefault();
  const updated = [...product, form];
  setProduct(updated);

  ProductService.saveProduct(form)
  .then((res)=>console.log(res));

    setForm({
        productName: "",
        description: "",
        price: "",
        status: "",
      });
  console.log("Updated list:", form);

    }
   const logout=()=>{
       navigate("/")
   }

  return (
    <div>
       <h3> AddProduct</h3>
        <div className="container my-4">
      <div className="card shadow-sm mx-auto" style={{ maxWidth: 720 }}>
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Product Form</h5>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            
            {/* Product Name */}
            <div className="mb-3">
              <label className="form-label">Product Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter product name"
                name="productName"
                onChange={handleEvent}
                value={form.productName}
              />
            </div>

            {/* Description */}
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Enter description"
                name="description"
                onChange={handleEvent}
                value={form.description}
              ></textarea>
            </div>
            {/* Price */}
            <div className="mb-3">
              <label className="form-label">Price</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter price"
                name="price"
                onChange={handleEvent}
                value={form.price}
              />
            </div>

            {/* Status as Textbox */}
            <div className="mb-3">
              <label className="form-label">Status</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter status (Available / Out of Stock / etc)"
                name="status"
                onChange={handleEvent}
                value={form.status}
              />
            </div>

            {/* Buttons */}
            <div className="text-end">
              <button className="btn btn-secondary me-2" type="button" onClick={logout}>
                Cancel
              </button>
              <button className="btn btn-primary" type="submit">
                Save
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>

        
        </div>
  )
}

export default AddProduct