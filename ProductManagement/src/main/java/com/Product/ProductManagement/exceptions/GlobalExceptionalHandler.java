package com.Product.ProductManagement.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import javax.xml.crypto.Data;
import java.time.LocalDateTime;
import java.util.*;

@RestControllerAdvice
public class GlobalExceptionalHandler {

    @ExceptionHandler(DataNotFoundException.class)
    public ResponseEntity<Map<String,Object>> DataNotFound(DataNotFoundException ex){
        HashMap<String,Object>response=new HashMap<>();
        response.put("message","Data not Found Per particular Id");
        response.put("timeStamp", LocalDateTime.now());
        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }
}
