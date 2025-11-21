import {useState,useEffect} from 'react';
import ProductService from '../Service/ProductService';
import {Link} from 'react-router-dom';

const Home=()=>{

  
    const[productList, setproductList]=useState([]);
    useEffect(() => {
    ProductService.getAllProducts()
      .then((res) => {
        console.log(res.data);
        setproductList(res.data.data); 
      })
      .catch(err => console.log(err));
}, []);

const loadProducts = () => {
  ProductService.getAllProducts()
    .then((res) => {
      setproductList(res.data.data);
    })
    .catch(err => console.log(err));
};
useEffect(() => {
  loadProducts();
}, []);

const deleteProduct = (id) => {
  console.log("Deleting ID:", id);            
  ProductService.deleteProduct(id)
    .then((res) => {
      console.log("Delete Response:", res.data);
      loadProducts();                       
    })
    .catch(err => console.log("Delete Error:", err));
};
    return (
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                    <div className="card">
                        <div className="card-body">
                            <div className="card-header fs-3 text-center">
                                All Product List
                            </div>
<table class="table">
  <thead>
    <tr>
     <th>SL nO</th>
      <th scope="col">Product Name</th>
      <th scope="col">Product Description</th>
      <th scope="col">Price</th>
       <th scope="col">Status</th>
       <th scope='col'>Edit</th>
       <th scope='col'>Delete</th>
    </tr>
  </thead>
  <tbody>

   { productList.map((p,num)=>(
    <tr >
        <td>{num+1}</td>
      <td>{p.productName}</td>
      <td>{p.description}</td>
      <td>{p.price}</td>
      <td>{p.status}</td>
      <td>
        <Link to={"/editProduct/"+p.id} className="btn btn-sm btn-primary">Edit</Link>
      </td>
      <td>
        <button  
  onClick={() => deleteProduct(p.id)} 
  className="btn btn-sm btn-danger"
>
  Delete
</button>
      </td>
</tr>
    ))
}
  </tbody>
</table>

          </div>
              </div>
               </div>
          </div>

        </div>
    )
}
export default Home;