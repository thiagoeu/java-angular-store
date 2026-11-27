package com.store.backend.settings;

import java.time.OffsetDateTime;

public record StoreSettingsResponse(
        Long id,
        String storeName,
        String description,
        String currencyCode,
        String currencySymbol,
        OffsetDateTime updatedAt
) {
    public static StoreSettingsResponse from(StoreSettings entity) {
        return new StoreSettingsResponse(
                entity.getId(),
                entity.getStoreName(),
                entity.getDescription(),
                entity.getCurrencyCode(),
                entity.getCurrencySymbol(),
                entity.getUpdatedAt()
        );
    }
}
