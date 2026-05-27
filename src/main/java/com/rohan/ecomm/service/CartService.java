package com.rohan.ecomm.service;

import com.rohan.ecomm.dto.CartItemRequest;
import com.rohan.ecomm.entity.Cart;
import com.rohan.ecomm.entity.CartItem;
import com.rohan.ecomm.entity.Product;
import com.rohan.ecomm.exception.ResourceNotFoundException;
import com.rohan.ecomm.repository.CartItemRepository;
import com.rohan.ecomm.repository.CartRepository;
import com.rohan.ecomm.repository.ProductRepository;
import com.rohan.ecomm.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public Cart getCartByUserEmail(String email) {
        Long userId = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found")).getId();
        return cartRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));
    }

    public Cart addItem(String email, CartItemRequest request) {
        Cart cart = getCartByUserEmail(email);
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        cartItemRepository.findByCartIdAndProductId(cart.getId(), product.getId())
                .ifPresentOrElse(
                        item -> {
                            item.setQuantity(item.getQuantity() + request.getQuantity());
                            cartItemRepository.save(item);
                        },
                        () -> {
                            CartItem item = CartItem.builder()
                                    .cart(cart)
                                    .product(product)
                                    .quantity(request.getQuantity())
                                    .build();
                            cartItemRepository.save(item);
                        }
                );
        return cartRepository.findById(cart.getId()).orElseThrow();
    }

    public Cart updateItem(String email, Long itemId, Integer quantity) {
        Cart cart = getCartByUserEmail(email);
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));
        if (!item.getCart().getId().equals(cart.getId())) {
            throw new ResourceNotFoundException("Cart item not found");
        }
        if (quantity <= 0) {
            cartItemRepository.delete(item);
        } else {
            item.setQuantity(quantity);
            cartItemRepository.save(item);
        }
        return cartRepository.findById(cart.getId()).orElseThrow();
    }

    public void removeItem(String email, Long itemId) {
        Cart cart = getCartByUserEmail(email);
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));
        if (!item.getCart().getId().equals(cart.getId())) {
            throw new ResourceNotFoundException("Cart item not found");
        }
        cartItemRepository.delete(item);
    }

    public void clearCart(Cart cart) {
        cart.getItems().clear();
        cartRepository.save(cart);
    }
}
