package com.store.backend.settings;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StoreSettingsServiceTest {

    @Mock
    private StoreSettingsRepository repository;

    @InjectMocks
    private StoreSettingsService service;

    @Test
    @DisplayName("Deve retornar configurações existentes quando presentes")
    void shouldReturnExistingSettings() {
        StoreSettings settings = new StoreSettings();
        settings.setId(1L);
        settings.setStoreName("Loja Existente");
        settings.setDescription("Loja online");
        settings.setCurrencyCode("BRL");
        settings.setCurrencySymbol("R$");
        settings.setPrimaryColor("#000000");
        settings.setAccentColor("#111111");
        settings.setThemePreset("emerald-dark");
        settings.setHeaderBgColor("#121212");
        settings.setHeaderTextColor("#ffffff");
        settings.setPageBgColor("#181818");
        settings.setTextColor("#e0e0e0");
        settings.setFooterBgColor("#101010");
        settings.setFooterTextColor("#888888");

        when(repository.findById(StoreSettings.DEFAULT_ID)).thenReturn(Optional.of(settings));

        StoreSettingsResponse response = service.getSettings();

        assertThat(response.storeName()).isEqualTo("Loja Existente");
        assertThat(response.themePreset()).isEqualTo("emerald-dark");
        verify(repository, never()).save(any());
    }

    @Test
    @DisplayName("Deve criar e retornar configurações padrão quando não encontradas no banco")
    void shouldCreateDefaultSettingsWhenNotFound() {
        when(repository.findById(StoreSettings.DEFAULT_ID)).thenReturn(Optional.empty());
        when(repository.save(any(StoreSettings.class))).thenAnswer(inv -> inv.getArgument(0));

        StoreSettingsResponse response = service.getSettings();

        assertThat(response.storeName()).isEqualTo(StoreSettingsService.DEFAULT_STORE_NAME);
        assertThat(response.currencyCode()).isEqualTo(StoreSettingsService.DEFAULT_CURRENCY_CODE);
        assertThat(response.themePreset()).isEqualTo(StoreSettingsService.DEFAULT_THEME_PRESET);
        verify(repository).save(any(StoreSettings.class));
    }

    @Test
    @DisplayName("Deve atualizar configurações com sucesso")
    void shouldUpdateSettingsSuccessfully() {
        StoreSettings existing = new StoreSettings();
        existing.setId(1L);
        existing.setStoreName("Antiga");

        StoreSettingsRequest request = new StoreSettingsRequest(
                "Nova Loja", "Descricao Atualizada", "USD", "$",
                "#ff0000", "#00ff00", "http://logo.png", "modern-light",
                "#ffffff", "#000000", "#f0f0f0", "#333333", "#ffffff", "#666666"
        );

        when(repository.findById(StoreSettings.DEFAULT_ID)).thenReturn(Optional.of(existing));
        when(repository.save(any(StoreSettings.class))).thenAnswer(inv -> inv.getArgument(0));

        StoreSettingsResponse response = service.updateSettings(request);

        assertThat(response.storeName()).isEqualTo("Nova Loja");
        assertThat(response.currencyCode()).isEqualTo("USD");
        assertThat(response.primaryColor()).isEqualTo("#ff0000");
        assertThat(response.themePreset()).isEqualTo("modern-light");
    }
}
