package com.store.backend.settings;

import java.time.OffsetDateTime;

public record StoreSettingsResponse(
        Long id,
        String storeName,
        String description,
        String currencyCode,
        String currencySymbol,
        String primaryColor,
        String accentColor,
        String logoUrl,
        OffsetDateTime updatedAt
) {
    public static StoreSettingsResponse from(StoreSettings entity) {
        return new StoreSettingsResponse(
                entity.getId(),
                entity.getStoreName(),
                entity.getDescription(),
                entity.getCurrencyCode(),
                entity.getCurrencySymbol(),
                entity.getPrimaryColor() == null ? "#0284c7" : entity.getPrimaryColor(),
                entity.getAccentColor() == null ? "#059669" : entity.getAccentColor(),
                entity.getLogoUrl(),
                entity.getUpdatedAt()
        );
    }
}
