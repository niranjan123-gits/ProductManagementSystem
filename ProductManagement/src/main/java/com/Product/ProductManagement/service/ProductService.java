package com.Product.ProductManagement.service;

import com.Product.ProductManagement.Dto.ProductDto;
import com.Product.ProductManagement.Responses.ApiResponse;
import com.Product.ProductManagement.exceptions.DataNotFoundException;
import com.Product.ProductManagement.model.Product;
import com.Product.ProductManagement.repository.ProductRepository;
import com.Product.ProductManagement.utils.ModelMapperConfiguration;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.*;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final ModelMapper mapper;

    public ProductService( ProductRepository productRepository, ModelMapper mapper){
        this.productRepository=productRepository;
        this.mapper=mapper;
    }

    public ResponseEntity<ApiResponse>createdProducts(ProductDto productDto){
        Product product=mapper.map(productDto,Product.class);
        Product savedData=productRepository.save(product);
        mapper.map(savedData, ProductDto.class);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
    public ResponseEntity<ApiResponse> getAllProducts() {

        List<Product> productList = productRepository.findAll();

        List<ProductDto> dtoList = new ArrayList<>();

        for (Product product : productList) {
            ProductDto dto = mapper.map(product, ProductDto.class);
            dtoList.add(dto);
        }

        return ResponseEntity.ok(
                ApiResponse.success("Data Fetch Successfully", dtoList)
        );
    }
    public ResponseEntity<ApiResponse> getById( Long id) {

        Product product = productRepository.findById(id)
                .orElseThrow(() -> new DataNotFoundException("Data Not Found For Id: " + id));

        ProductDto productDto = mapper.map(product, ProductDto.class);

        return ResponseEntity.ok(ApiResponse.success("Data Fetched Successfully", productDto));
    }

    public ResponseEntity<ApiResponse>getUpdateById(Long id , ProductDto productDto){
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new DataNotFoundException("Data Not Found For Id: " + id));
        product.setProductName(productDto.getProductName());
        product.setDescription(productDto.getDescription());
        product.setPrice(productDto.getPrice());
        product.setStatus(productDto.getStatus());
      Product savedOne= productRepository.save(product);
        ProductDto saved=mapper.map(savedOne,ProductDto.class);
       return  ResponseEntity.ok(ApiResponse.success("Data updated sucessfully",saved));
    }

    public ResponseEntity<Void>DeleteById(Long id){
         productRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
