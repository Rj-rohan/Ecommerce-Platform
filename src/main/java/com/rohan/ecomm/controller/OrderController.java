package com.rohan.ecomm.controller;

import com.rohan.ecomm.dto.OrderRequest;
import com.rohan.ecomm.entity.Order;
import com.rohan.ecomm.entity.OrderStatus;
import com.rohan.ecomm.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Order placeOrder(@AuthenticationPrincipal UserDetails userDetails,
                            @Valid @RequestBody OrderRequest request) {
        return orderService.placeOrder(userDetails.getUsername(), request);
    }

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public List<Order> getMyOrders(@AuthenticationPrincipal UserDetails userDetails) {
        return orderService.getOrdersByUser(userDetails.getUsername());
    }

    @GetMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public Order getOrder(@AuthenticationPrincipal UserDetails userDetails,
                          @PathVariable Long id) {
        return orderService.getOrderById(id, userDetails.getUsername());
    }

    @PutMapping("/{id}/status")
    @ResponseStatus(HttpStatus.OK)
    @PreAuthorize("hasRole('ADMIN')")
    public Order updateStatus(@PathVariable Long id, @RequestParam OrderStatus status) {
        return orderService.updateOrderStatus(id, status);
    }
}
