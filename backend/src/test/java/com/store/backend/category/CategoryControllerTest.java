package com.store.backend.category;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.store.backend.exception.ConflictException;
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

import java.time.OffsetDateTime;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
class CategoryControllerTest {

    private MockMvc mockMvc;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Mock
    private CategoryService service;

    @InjectMocks
    private CategoryController controller;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
    }

    @Test
    @DisplayName("GET /api/v1/categories deve retornar 200 com lista de categorias")
    void shouldReturnAllCategories() throws Exception {
        CategoryResponse cat = new CategoryResponse(1L, "Eletrônicos", "eletronicos", "Desc", OffsetDateTime.now(), OffsetDateTime.now());
        when(service.listAll()).thenReturn(List.of(cat));

        mockMvc.perform(get("/api/v1/categories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Eletrônicos"))
                .andExpect(jsonPath("$[0].slug").value("eletronicos"));
    }

    @Test
    @DisplayName("GET /api/v1/categories/{id} deve retornar 200 quando encontrada")
    void shouldReturnCategoryById() throws Exception {
        CategoryResponse cat = new CategoryResponse(1L, "Móveis", "moveis", "", OffsetDateTime.now(), OffsetDateTime.now());
        when(service.findById(1L)).thenReturn(cat);

        mockMvc.perform(get("/api/v1/categories/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Móveis"));
    }

    @Test
    @DisplayName("GET /api/v1/categories/{id} deve retornar 404 quando não encontrada")
    void shouldReturn404WhenNotFound() throws Exception {
        when(service.findById(99L)).thenThrow(new ResourceNotFoundException("Categoria", 99L));

        mockMvc.perform(get("/api/v1/categories/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.title").value("Resource Not Found"));
    }

    @Test
    @DisplayName("POST /api/v1/categories deve retornar 201 com header Location")
    void shouldCreateCategory() throws Exception {
        CategoryRequest request = new CategoryRequest("Roupas", "roupas", "Vestuário");
        CategoryResponse response = new CategoryResponse(10L, "Roupas", "roupas", "Vestuário", OffsetDateTime.now(), OffsetDateTime.now());

        when(service.create(any(CategoryRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/categories")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(header().string("Location", "/api/v1/categories/10"))
                .andExpect(jsonPath("$.id").value(10))
                .andExpect(jsonPath("$.name").value("Roupas"));
    }

    @Test
    @DisplayName("POST /api/v1/categories deve retornar 409 quando slug duplicado")
    void shouldReturn409OnConflict() throws Exception {
        CategoryRequest request = new CategoryRequest("Roupas", "roupas", "");
        when(service.create(any(CategoryRequest.class))).thenThrow(new ConflictException("Slug existente"));

        mockMvc.perform(post("/api/v1/categories")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.title").value("Conflict"));
    }

    @Test
    @DisplayName("PUT /api/v1/categories/{id} deve retornar 200 com categoria atualizada")
    void shouldUpdateCategory() throws Exception {
        CategoryRequest request = new CategoryRequest("Novo Nome", "novo-slug", "");
        CategoryResponse response = new CategoryResponse(1L, "Novo Nome", "novo-slug", "", OffsetDateTime.now(), OffsetDateTime.now());

        when(service.update(eq(1L), any(CategoryRequest.class))).thenReturn(response);

        mockMvc.perform(put("/api/v1/categories/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Novo Nome"));
    }

    @Test
    @DisplayName("DELETE /api/v1/categories/{id} deve retornar 204 No Content")
    void shouldDeleteCategory() throws Exception {
        doNothing().when(service).remove(1L);

        mockMvc.perform(delete("/api/v1/categories/1"))
                .andExpect(status().isNoContent());

        verify(service).remove(1L);
    }
}
