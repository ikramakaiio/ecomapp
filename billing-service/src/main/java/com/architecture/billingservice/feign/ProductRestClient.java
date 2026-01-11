package com.architecture.billingservice.feign;

import com.architecture.billingservice.model.Customer;
import com.architecture.billingservice.model.Product;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.hateoas.PagedModel;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name="inventory-service")
public interface ProductRestClient {
    @GetMapping("/products/{id}")
    Product findProductById(@PathVariable String id);
    @GetMapping("/products")
    PagedModel<Product> findAllProducts();
}
