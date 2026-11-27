package com.store.backend.product;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

public record ProductResponse(
        Long id,
        String name,
        String sku,
        String description,
        BigDecimal price,
        Integer stockQuantity,
        String imageUrl,
        boolean active,
        Long categoryId,
        String categoryName,
        Map<String, String> attributes,
        OffsetDateTime createdAt,
        OffsetDateTime updatedAt
) {
    public static ProductResponse from(Product p) {
        return new ProductResponse(
                p.getId(),
                p.getName(),
                p.getSku(),
                p.getDescription(),
                p.getPrice(),
                p.getStockQuantity(),
                p.getImageUrl(),
                p.isActive(),
                p.getCategory().getId(),
                p.getCategory().getName(),
                p.getAttributes() == null ? Map.of() : new LinkedHashMap<>(p.getAttributes()),
                p.getCreatedAt(),
                p.getUpdatedAt()
        );
    }
}
