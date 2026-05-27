package com.rohan.ecomm.controller;

import com.rohan.ecomm.dto.CartItemRequest;
import com.rohan.ecomm.entity.Cart;
import com.rohan.ecomm.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public Cart getCart(@AuthenticationPrincipal UserDetails userDetails) {
        return cartService.getCartByUserEmail(userDetails.getUsername());
    }

    @PostMapping("/items")
    @ResponseStatus(HttpStatus.OK)
    public Cart addItem(@AuthenticationPrincipal UserDetails userDetails,
                        @Valid @RequestBody CartItemRequest request) {
        return cartService.addItem(userDetails.getUsername(), request);
    }

    @PutMapping("/items/{itemId}")
    @ResponseStatus(HttpStatus.OK)
    public Cart updateItem(@AuthenticationPrincipal UserDetails userDetails,
                           @PathVariable Long itemId,
                           @RequestParam Integer quantity) {
        return cartService.updateItem(userDetails.getUsername(), itemId, quantity);
    }

    @DeleteMapping("/items/{itemId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeItem(@AuthenticationPrincipal UserDetails userDetails,
                           @PathVariable Long itemId) {
        cartService.removeItem(userDetails.getUsername(), itemId);
    }
}
