package com.store.backend.settings;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class StoreSettingsService {

    public static final String DEFAULT_STORE_NAME = "Minha Loja";
    public static final String DEFAULT_DESCRIPTION = "Catalogo online adaptavel para qualquer segmento de negocio.";
    public static final String DEFAULT_CURRENCY_CODE = "BRL";
    public static final String DEFAULT_CURRENCY_SYMBOL = "R$";
    public static final String DEFAULT_PRIMARY_COLOR = "#0284c7";
    public static final String DEFAULT_ACCENT_COLOR = "#059669";
    public static final String DEFAULT_THEME_PRESET = "ocean-blue";
    public static final String DEFAULT_HEADER_BG_COLOR = "#ffffff";
    public static final String DEFAULT_HEADER_TEXT_COLOR = "#0284c7";
    public static final String DEFAULT_PAGE_BG_COLOR = "#f8fafc";
    public static final String DEFAULT_TEXT_COLOR = "#1e293b";
    public static final String DEFAULT_FOOTER_BG_COLOR = "#ffffff";
    public static final String DEFAULT_FOOTER_TEXT_COLOR = "#94a3b8";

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
        settings.setThemePreset(request.themePreset() == null || request.themePreset().isBlank() ? DEFAULT_THEME_PRESET : request.themePreset().trim());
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
        defaults.setStoreName(DEFAULT_STORE_NAME);
        defaults.setDescription(DEFAULT_DESCRIPTION);
        defaults.setCurrencyCode(DEFAULT_CURRENCY_CODE);
        defaults.setCurrencySymbol(DEFAULT_CURRENCY_SYMBOL);
        defaults.setPrimaryColor(DEFAULT_PRIMARY_COLOR);
        defaults.setAccentColor(DEFAULT_ACCENT_COLOR);
        defaults.setLogoUrl("");
        defaults.setThemePreset(DEFAULT_THEME_PRESET);
        defaults.setHeaderBgColor(DEFAULT_HEADER_BG_COLOR);
        defaults.setHeaderTextColor(DEFAULT_HEADER_TEXT_COLOR);
        defaults.setPageBgColor(DEFAULT_PAGE_BG_COLOR);
        defaults.setTextColor(DEFAULT_TEXT_COLOR);
        defaults.setFooterBgColor(DEFAULT_FOOTER_BG_COLOR);
        defaults.setFooterTextColor(DEFAULT_FOOTER_TEXT_COLOR);
        return repository.save(defaults);
    }
}
