package com.architecture.billingservice.web;


import com.architecture.billingservice.entities.Bill;
import com.architecture.billingservice.feign.CustomerRestClient;
import com.architecture.billingservice.feign.ProductRestClient;
import com.architecture.billingservice.repository.BillRepository;
import com.architecture.billingservice.repository.ProductItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class BillRestController {
    @Autowired
    private ProductItemRepository productItemRepository;
    @Autowired
    private BillRepository billRepository;
    @Autowired
    private CustomerRestClient customerRestClient;
    @Autowired
    private ProductRestClient productRestClient;
    @GetMapping(path = "/bills/{id}")
    public Bill getBill(@PathVariable Long id){
            Bill bill= billRepository.findById(id).get();
            bill.setCustomer(customerRestClient.findCustomerById(bill.getCustomerId()));
            bill.getProductItems().forEach(productItem -> {
                productItem.setProduct(productRestClient.findProductById(productItem.getProductId()));
            });
            return bill;
    }

}
