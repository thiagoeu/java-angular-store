package com.store.backend.settings;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record StoreSettingsRequest(
        @NotBlank(message = "Nome da loja e obrigatorio.")
        @Size(max = 120, message = "Nome da loja deve ter no maximo 120 caracteres.")
        String storeName,

        @Size(max = 500, message = "Descricao deve ter no maximo 500 caracteres.")
        String description,

        @NotBlank(message = "Codigo da moeda e obrigatorio.")
        @Pattern(regexp = "^[A-Za-z]{3}$", message = "Codigo da moeda deve conter exatamente 3 letras (ex.: BRL, USD).")
        String currencyCode,

        @NotBlank(message = "Simbolo da moeda e obrigatorio.")
        @Size(max = 10, message = "Simbolo da moeda deve ter no maximo 10 caracteres.")
        String currencySymbol
) {
}
