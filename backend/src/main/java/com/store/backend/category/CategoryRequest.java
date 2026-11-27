package com.store.backend.category;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CategoryRequest(
        @NotBlank(message = "Nome da categoria e obrigatorio.")
        @Size(max = 100, message = "Nome da categoria deve ter no maximo 100 caracteres.")
        String name,

        @NotBlank(message = "Slug da categoria e obrigatorio.")
        @Size(max = 120, message = "Slug deve ter no maximo 120 caracteres.")
        @Pattern(regexp = "^[a-z0-9]+(?:-[a-z0-9]+)*$", message = "Slug deve usar apenas letras minusculas, numeros e hifens.")
        String slug,

        @Size(max = 500, message = "Descricao deve ter no maximo 500 caracteres.")
        String description
) {
}
