package com.store.backend.category;

import java.time.OffsetDateTime;

public record CategoryResponse(
        Long id,
        String name,
        String slug,
        String description,
        OffsetDateTime createdAt,
        OffsetDateTime updatedAt
) {
    public static CategoryResponse from(Category category) {
        return new CategoryResponse(
                category.getId(),
                category.getName(),
                category.getSlug(),
                category.getDescription(),
                category.getCreatedAt(),
                category.getUpdatedAt()
        );
    }
}
