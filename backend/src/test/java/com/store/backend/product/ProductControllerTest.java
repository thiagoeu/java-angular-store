package com.store.backend.product;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.store.backend.exception.GlobalExceptionHandler;
import com.store.backend.exception.ResourceNotFoundException;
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

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Map;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
class ProductControllerTest {

    private MockMvc mockMvc;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Mock
    private ProductService service;

    @InjectMocks
    private ProductController controller;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
    }

    @Test
    @DisplayName("GET /api/v1/products deve retornar 200 com lista de produtos filtrados")
    void shouldListProducts() throws Exception {
        ProductResponse product = new ProductResponse(
                1L, "Notebook", "NOTE-01", "Laptop i7", BigDecimal.valueOf(3500.0),
                5, "img.png", true, 2L, "Informática", Map.of(), OffsetDateTime.now(), OffsetDateTime.now()
        );

        when(service.list(2L, true, "note")).thenReturn(List.of(product));

        mockMvc.perform(get("/api/v1/products")
                        .param("categoryId", "2")
                        .param("active", "true")
                        .param("search", "note"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Notebook"))
                .andExpect(jsonPath("$[0].sku").value("NOTE-01"));
    }

    @Test
    @DisplayName("GET /api/v1/products/{id} deve retornar 200 quando produto existir")
    void shouldGetProductById() throws Exception {
        ProductResponse product = new ProductResponse(
                10L, "Mouse", "MS-01", "", BigDecimal.valueOf(50.0),
                20, "", true, 1L, "Periféricos", Map.of(), OffsetDateTime.now(), OffsetDateTime.now()
        );

        when(service.findById(10L)).thenReturn(product);

        mockMvc.perform(get("/api/v1/products/10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(10))
                .andExpect(jsonPath("$.name").value("Mouse"));
    }

    @Test
    @DisplayName("GET /api/v1/products/{id} deve retornar 404 quando produto não existir")
    void shouldReturn404WhenProductNotFound() throws Exception {
        when(service.findById(999L)).thenThrow(new ResourceNotFoundException("Produto", 999L));

        mockMvc.perform(get("/api/v1/products/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.title").value("Resource Not Found"));
    }

    @Test
    @DisplayName("POST /api/v1/products deve retornar 201 com header Location")
    void shouldCreateProduct() throws Exception {
        ProductRequest request = new ProductRequest(
                "Monitor", "MON-01", "Tela 24", BigDecimal.valueOf(800.0),
                10, "img.png", true, 1L, Map.of()
        );
        ProductResponse response = new ProductResponse(
                15L, "Monitor", "MON-01", "Tela 24", BigDecimal.valueOf(800.0),
                10, "img.png", true, 1L, "Monitores", Map.of(), OffsetDateTime.now(), OffsetDateTime.now()
        );

        when(service.create(any(ProductRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(header().string("Location", "/api/v1/products/15"))
                .andExpect(jsonPath("$.id").value(15))
                .andExpect(jsonPath("$.sku").value("MON-01"));
    }

    @Test
    @DisplayName("PUT /api/v1/products/{id} deve retornar 200 com produto atualizado")
    void shouldUpdateProduct() throws Exception {
        ProductRequest request = new ProductRequest(
                "Monitor Atualizado", "MON-01", "", BigDecimal.valueOf(850.0),
                8, "", true, 1L, Map.of()
        );
        ProductResponse response = new ProductResponse(
                15L, "Monitor Atualizado", "MON-01", "", BigDecimal.valueOf(850.0),
                8, "", true, 1L, "Monitores", Map.of(), OffsetDateTime.now(), OffsetDateTime.now()
        );

        when(service.update(eq(15L), any(ProductRequest.class))).thenReturn(response);

        mockMvc.perform(put("/api/v1/products/15")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Monitor Atualizado"));
    }

    @Test
    @DisplayName("DELETE /api/v1/products/{id} deve retornar 204 No Content")
    void shouldDeleteProduct() throws Exception {
        doNothing().when(service).delete(15L);

        mockMvc.perform(delete("/api/v1/products/15"))
                .andExpect(status().isNoContent());

        verify(service).delete(15L);
    }
}
