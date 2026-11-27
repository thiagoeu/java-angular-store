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
        String themePreset,
        String headerBgColor,
        String headerTextColor,
        String pageBgColor,
        String textColor,
        String footerBgColor,
        String footerTextColor,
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
                entity.getThemePreset() == null ? "ocean-blue" : entity.getThemePreset(),
                entity.getHeaderBgColor() == null ? "#ffffff" : entity.getHeaderBgColor(),
                entity.getHeaderTextColor() == null ? "#0284c7" : entity.getHeaderTextColor(),
                entity.getPageBgColor() == null ? "#f8fafc" : entity.getPageBgColor(),
                entity.getTextColor() == null ? "#1e293b" : entity.getTextColor(),
                entity.getFooterBgColor() == null ? "#ffffff" : entity.getFooterBgColor(),
                entity.getFooterTextColor() == null ? "#94a3b8" : entity.getFooterTextColor(),
                entity.getUpdatedAt()
        );
    }
}
