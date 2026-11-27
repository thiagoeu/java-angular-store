package com.store.backend.product;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.util.Map;

public record ProductRequest(
        @NotBlank(message = "Nome do produto e obrigatorio.")
        @Size(max = 150, message = "Nome do produto deve ter no maximo 150 caracteres.")
        String name,

        @NotBlank(message = "SKU do produto e obrigatorio.")
        @Size(max = 80, message = "SKU deve ter no maximo 80 caracteres.")
        String sku,

        String description,

        @NotNull(message = "Preco e obrigatorio.")
        @DecimalMin(value = "0.00", message = "Preco deve ser maior ou igual a zero.")
        BigDecimal price,

        @NotNull(message = "Quantidade em estoque e obrigatoria.")
        @Min(value = 0, message = "Estoque deve ser maior ou igual a zero.")
        Integer stockQuantity,

        @Size(max = 500, message = "URL da imagem deve ter no maximo 500 caracteres.")
        String imageUrl,

        Boolean active,

        @NotNull(message = "Categoria e obrigatoria.")
        Long categoryId,

        Map<String, String> attributes
) {
}
