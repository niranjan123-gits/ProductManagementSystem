package com.Product.ProductManagement.controller;


import com.Product.ProductManagement.Dto.ProductDto;
import com.Product.ProductManagement.Responses.ApiResponse;
import com.Product.ProductManagement.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins="http://localhost:3000")
@RequestMapping("/api/products")
public class ProductController {
    private final ProductService productService;
    public ProductController(ProductService productService){
        this.productService=productService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse>createdProduct(@RequestBody ProductDto productDto){
        return  productService.createdProducts(productDto);
    }
    @GetMapping
    public ResponseEntity<ApiResponse>getallProducts(){
        return productService.getAllProducts();
    }
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse>getById(@PathVariable Long id){
        return productService.getById(id);
    }
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse>updateById(@PathVariable Long id, @RequestBody ProductDto productDto){
           return productService.getUpdateById(id, productDto);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?>DeleteById(@PathVariable Long id){
         productService.DeleteById(id);
        return ResponseEntity.ok("Product deleted successfully");
    }

}
