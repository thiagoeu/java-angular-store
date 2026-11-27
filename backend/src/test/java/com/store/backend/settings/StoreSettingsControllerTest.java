package com.store.backend.settings;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.store.backend.exception.GlobalExceptionHandler;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.time.OffsetDateTime;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@ExtendWith(MockitoExtension.class)
class StoreSettingsControllerTest {

    private MockMvc mockMvc;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Mock
    private StoreSettingsService service;

    @InjectMocks
    private StoreSettingsController controller;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
    }

    @Test
    @DisplayName("GET /api/v1/store-settings deve retornar 200 com configurações da loja")
    void shouldGetStoreSettings() throws Exception {
        StoreSettingsResponse response = new StoreSettingsResponse(
                1L, "Store Demo", "Desc", "BRL", "R$",
                "#0284c7", "#059669", "", "ocean-blue",
                "#ffffff", "#0284c7", "#f8fafc", "#1e293b",
                "#ffffff", "#94a3b8", OffsetDateTime.now()
        );

        when(service.getSettings()).thenReturn(response);

        mockMvc.perform(get("/api/v1/store-settings"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.storeName").value("Store Demo"))
                .andExpect(jsonPath("$.currencyCode").value("BRL"))
                .andExpect(jsonPath("$.themePreset").value("ocean-blue"));
    }

    @Test
    @DisplayName("PUT /api/v1/store-settings deve retornar 200 com configurações atualizadas")
    void shouldUpdateStoreSettings() throws Exception {
        StoreSettingsRequest request = new StoreSettingsRequest(
                "Nova Loja", "Nova Desc", "USD", "$",
                "#000000", "#111111", "http://logo.png", "modern-light",
                "#ffffff", "#000000", "#fafafa", "#222222",
                "#ffffff", "#555555"
        );

        StoreSettingsResponse response = new StoreSettingsResponse(
                1L, "Nova Loja", "Nova Desc", "USD", "$",
                "#000000", "#111111", "http://logo.png", "modern-light",
                "#ffffff", "#000000", "#fafafa", "#222222",
                "#ffffff", "#555555", OffsetDateTime.now()
        );

        when(service.updateSettings(any(StoreSettingsRequest.class))).thenReturn(response);

        mockMvc.perform(put("/api/v1/store-settings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.storeName").value("Nova Loja"))
                .andExpect(jsonPath("$.currencyCode").value("USD"))
                .andExpect(jsonPath("$.themePreset").value("modern-light"));
    }
}
