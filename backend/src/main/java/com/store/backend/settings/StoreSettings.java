package com.store.backend.settings;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.OffsetDateTime;

@Entity
@Table(name = "store_settings")
public class StoreSettings {

    public static final Long DEFAULT_ID = 1L;

    @Id
    private Long id = DEFAULT_ID;

    @Column(name = "store_name", nullable = false, length = 120)
    private String storeName;

    @Column(name = "description", length = 500)
    private String description;

    @Column(name = "currency_code", nullable = false, length = 3)
    private String currencyCode;

    @Column(name = "currency_symbol", nullable = false, length = 10)
    private String currencySymbol;

    @Column(name = "primary_color", nullable = false, length = 9)
    private String primaryColor = "#0284c7";

    @Column(name = "accent_color", nullable = false, length = 9)
    private String accentColor = "#059669";

    @Column(name = "logo_url", length = 500)
    private String logoUrl;

    @Column(name = "theme_preset", nullable = false, length = 30)
    private String themePreset = "ocean-blue";

    @Column(name = "header_bg_color", nullable = false, length = 9)
    private String headerBgColor = "#ffffff";

    @Column(name = "header_text_color", nullable = false, length = 9)
    private String headerTextColor = "#0284c7";

    @Column(name = "page_bg_color", nullable = false, length = 9)
    private String pageBgColor = "#f8fafc";

    @Column(name = "text_color", nullable = false, length = 9)
    private String textColor = "#1e293b";

    @Column(name = "footer_bg_color", nullable = false, length = 9)
    private String footerBgColor = "#ffffff";

    @Column(name = "footer_text_color", nullable = false, length = 9)
    private String footerTextColor = "#94a3b8";

    @Column(name = "updated_at", nullable = false)
    private OffsetDateTime updatedAt;

    @PrePersist
    @PreUpdate
    void touch() {
        this.updatedAt = OffsetDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getStoreName() {
        return storeName;
    }

    public void setStoreName(String storeName) {
        this.storeName = storeName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCurrencyCode() {
        return currencyCode;
    }

    public void setCurrencyCode(String currencyCode) {
        this.currencyCode = currencyCode;
    }

    public String getCurrencySymbol() {
        return currencySymbol;
    }

    public void setCurrencySymbol(String currencySymbol) {
        this.currencySymbol = currencySymbol;
    }

    public String getPrimaryColor() {
        return primaryColor;
    }

    public void setPrimaryColor(String primaryColor) {
        this.primaryColor = primaryColor;
    }

    public String getAccentColor() {
        return accentColor;
    }

    public void setAccentColor(String accentColor) {
        this.accentColor = accentColor;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
    }

    public String getThemePreset() {
        return themePreset;
    }

    public void setThemePreset(String themePreset) {
        this.themePreset = themePreset;
    }

    public String getHeaderBgColor() {
        return headerBgColor;
    }

    public void setHeaderBgColor(String headerBgColor) {
        this.headerBgColor = headerBgColor;
    }

    public String getHeaderTextColor() {
        return headerTextColor;
    }

    public void setHeaderTextColor(String headerTextColor) {
        this.headerTextColor = headerTextColor;
    }

    public String getPageBgColor() {
        return pageBgColor;
    }

    public void setPageBgColor(String pageBgColor) {
        this.pageBgColor = pageBgColor;
    }

    public String getTextColor() {
        return textColor;
    }

    public void setTextColor(String textColor) {
        this.textColor = textColor;
    }

    public String getFooterBgColor() {
        return footerBgColor;
    }

    public void setFooterBgColor(String footerBgColor) {
        this.footerBgColor = footerBgColor;
    }

    public String getFooterTextColor() {
        return footerTextColor;
    }

    public void setFooterTextColor(String footerTextColor) {
        this.footerTextColor = footerTextColor;
    }

    public OffsetDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(OffsetDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
