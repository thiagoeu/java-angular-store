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
        String currencySymbol,

        @NotBlank(message = "Cor primaria e obrigatoria.")
        @Pattern(regexp = "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$", message = "Cor primaria deve estar no formato hexadecimal (ex.: #0284c7).")
        String primaryColor,

        @NotBlank(message = "Cor de destaque e obrigatoria.")
        @Pattern(regexp = "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$", message = "Cor de destaque deve estar no formato hexadecimal (ex.: #059669).")
        String accentColor,

        @Size(max = 500, message = "URL do logotipo deve ter no maximo 500 caracteres.")
        String logoUrl,

        @Size(max = 30, message = "Preset de tema deve ter no maximo 30 caracteres.")
        String themePreset,

        @NotBlank(message = "Cor de fundo do cabecalho e obrigatoria.")
        @Pattern(regexp = "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$", message = "Cor de fundo do cabecalho deve estar no formato hexadecimal (ex.: #ffffff).")
        String headerBgColor,

        @NotBlank(message = "Cor de texto do cabecalho e obrigatoria.")
        @Pattern(regexp = "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$", message = "Cor de texto do cabecalho deve estar no formato hexadecimal (ex.: #0284c7).")
        String headerTextColor,

        @NotBlank(message = "Cor de fundo da pagina e obrigatoria.")
        @Pattern(regexp = "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$", message = "Cor de fundo da pagina deve estar no formato hexadecimal (ex.: #f8fafc).")
        String pageBgColor,

        @NotBlank(message = "Cor do texto principal e obrigatoria.")
        @Pattern(regexp = "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$", message = "Cor do texto principal deve estar no formato hexadecimal (ex.: #1e293b).")
        String textColor,

        @NotBlank(message = "Cor de fundo do rodape e obrigatoria.")
        @Pattern(regexp = "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$", message = "Cor de fundo do rodape deve estar no formato hexadecimal (ex.: #ffffff).")
        String footerBgColor,

        @NotBlank(message = "Cor de texto do rodape e obrigatoria.")
        @Pattern(regexp = "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$", message = "Cor de texto do rodape deve estar no formato hexadecimal (ex.: #94a3b8).")
        String footerTextColor
) {
}
