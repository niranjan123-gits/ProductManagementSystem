import axios from "axios";
const API_URL="http://localhost:8081"

class  ProductService{

    saveProduct(product){
      return  axios.post(API_URL+"/api/products", product);

    }

    getAllProducts(){
        return axios.get(API_URL+"/api/products");
    }

    getProductById(id) {
    return axios.get(`${API_URL}/api/products/${id}`);
  }

deleteProduct(id) {
  return axios.delete(`${API_URL}/api/products/${id}`);
}
  updateProduct(id, product) {
  return axios.put(`${API_URL}/api/products/${id}`, product);
}
}

export default new ProductService;