package com.store.backend.settings;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class StoreSettingsService {

    private final StoreSettingsRepository repository;

    public StoreSettingsService(StoreSettingsRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public StoreSettingsResponse getSettings() {
        StoreSettings settings = repository.findById(StoreSettings.DEFAULT_ID)
                .orElseGet(this::createDefaultSettings);
        return StoreSettingsResponse.from(settings);
    }

    @Transactional
    public StoreSettingsResponse updateSettings(StoreSettingsRequest request) {
        StoreSettings settings = repository.findById(StoreSettings.DEFAULT_ID)
                .orElseGet(this::createDefaultSettings);

        settings.setStoreName(request.storeName().trim());
        settings.setDescription(request.description() == null ? "" : request.description().trim());
        settings.setCurrencyCode(request.currencyCode().trim().toUpperCase());
        settings.setCurrencySymbol(request.currencySymbol().trim());
        settings.setPrimaryColor(request.primaryColor().trim());
        settings.setAccentColor(request.accentColor().trim());
        settings.setLogoUrl(request.logoUrl() == null ? "" : request.logoUrl().trim());
        settings.setThemePreset(request.themePreset() == null || request.themePreset().isBlank() ? "ocean-blue" : request.themePreset().trim());
        settings.setHeaderBgColor(request.headerBgColor().trim());
        settings.setHeaderTextColor(request.headerTextColor().trim());
        settings.setPageBgColor(request.pageBgColor().trim());
        settings.setTextColor(request.textColor().trim());
        settings.setFooterBgColor(request.footerBgColor().trim());
        settings.setFooterTextColor(request.footerTextColor().trim());

        StoreSettings saved = repository.save(settings);
        return StoreSettingsResponse.from(saved);
    }

    private StoreSettings createDefaultSettings() {
        StoreSettings defaults = new StoreSettings();
        defaults.setId(StoreSettings.DEFAULT_ID);
        defaults.setStoreName("Minha Loja");
        defaults.setDescription("Catalogo online adaptavel para qualquer segmento de negocio.");
        defaults.setCurrencyCode("BRL");
        defaults.setCurrencySymbol("R$");
        defaults.setPrimaryColor("#0284c7");
        defaults.setAccentColor("#059669");
        defaults.setLogoUrl("");
        defaults.setThemePreset("ocean-blue");
        defaults.setHeaderBgColor("#ffffff");
        defaults.setHeaderTextColor("#0284c7");
        defaults.setPageBgColor("#f8fafc");
        defaults.setTextColor("#1e293b");
        defaults.setFooterBgColor("#ffffff");
        defaults.setFooterTextColor("#94a3b8");
        return repository.save(defaults);
    }
}
