package com.store.backend.product;

import com.store.backend.category.Category;
import com.store.backend.category.CategoryRepository;
import com.store.backend.exception.ConflictException;
import com.store.backend.exception.ResourceNotFoundException;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepo;

    @Mock
    private CategoryRepository categoryRepo;

    @InjectMocks
    private ProductService productService;

    @Test
    @DisplayName("Deve listar produtos com filtros")
    void shouldListFilteredProducts() {
        Category cat = new Category();
        cat.setId(1L);
        cat.setName("Hardware");

        Product p = new Product();
        p.setId(1L);
        p.setName("Teclado Mecânico");
        p.setSku("TEC-01");
        p.setPrice(BigDecimal.valueOf(250.0));
        p.setStockQuantity(10);
        p.setActive(true);
        p.setCategory(cat);

        when(productRepo.findFiltered(eq(1L), eq(true), eq("%teclado%")))
                .thenReturn(List.of(p));

        List<ProductResponse> result = productService.list(1L, true, "teclado");

        assertThat(result).hasSize(1);
        assertThat(result.get(0).name()).isEqualTo("Teclado Mecânico");
        verify(productRepo).findFiltered(1L, true, "%teclado%");
    }

    @Test
    @DisplayName("Deve buscar produto por ID com sucesso")
    void shouldFindProductById() {
        Category cat = new Category();
        cat.setId(1L);
        cat.setName("Hardware");

        Product p = new Product();
        p.setId(10L);
        p.setName("Monitor 4K");
        p.setSku("MON-4K");
        p.setPrice(BigDecimal.valueOf(1500.0));
        p.setStockQuantity(5);
        p.setActive(true);
        p.setCategory(cat);

        when(productRepo.findById(10L)).thenReturn(Optional.of(p));

        ProductResponse response = productService.findById(10L);

        assertThat(response.id()).isEqualTo(10L);
        assertThat(response.name()).isEqualTo("Monitor 4K");
    }

    @Test
    @DisplayName("Deve lançar ResourceNotFoundException ao buscar produto inexistente")
    void shouldThrowWhenProductNotFound() {
        when(productRepo.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> productService.findById(999L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("Produto");
    }

    @Test
    @DisplayName("Deve criar produto com SKU normalizado e categoria válida")
    void shouldCreateProductSuccessfully() {
        Category category = new Category();
        category.setId(1L);
        category.setName("Hardware");

        ProductRequest request = new ProductRequest(
                "Mouse Gamer", "ms-01", "Mouse óptico", BigDecimal.valueOf(120.0),
                15, "http://img.com/mouse.png", true, 1L, Map.of("dpi", "16000")
        );

        when(productRepo.existsBySkuIgnoreCase("MS-01")).thenReturn(false);
        when(categoryRepo.findById(1L)).thenReturn(Optional.of(category));
        when(productRepo.save(any(Product.class))).thenAnswer(inv -> {
            Product toSave = inv.getArgument(0);
            toSave.setId(100L);
            return toSave;
        });

        ProductResponse response = productService.create(request);

        assertThat(response.id()).isEqualTo(100L);
        assertThat(response.sku()).isEqualTo("MS-01");
        assertThat(response.name()).isEqualTo("Mouse Gamer");
        verify(productRepo).save(any(Product.class));
    }

    @Test
    @DisplayName("Deve lançar ConflictException ao tentar criar produto com SKU duplicado")
    void shouldThrowWhenSkuAlreadyExistsOnCreate() {
        ProductRequest request = new ProductRequest(
                "Mouse", "MS-01", "", BigDecimal.TEN, 1, "", true, 1L, null
        );

        when(productRepo.existsBySkuIgnoreCase("MS-01")).thenReturn(true);

        assertThatThrownBy(() -> productService.create(request))
                .isInstanceOf(ConflictException.class)
                .hasMessageContaining("Ja existe um produto com o SKU: MS-01");

        verify(productRepo, never()).save(any());
    }

    @Test
    @DisplayName("Deve lançar ResourceNotFoundException ao criar produto para categoria inexistente")
    void shouldThrowWhenCategoryDoesNotExistOnCreate() {
        ProductRequest request = new ProductRequest(
                "Mouse", "MS-99", "", BigDecimal.TEN, 1, "", true, 999L, null
        );

        when(productRepo.existsBySkuIgnoreCase("MS-99")).thenReturn(false);
        when(categoryRepo.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> productService.create(request))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("Categoria");

        verify(productRepo, never()).save(any());
    }

    @Test
    @DisplayName("Deve atualizar produto com sucesso")
    void shouldUpdateProductSuccessfully() {
        Category cat = new Category();
        cat.setId(1L);

        Product existing = new Product();
        existing.setId(20L);
        existing.setName("Antigo");
        existing.setSku("OLD-SKU");

        ProductRequest request = new ProductRequest(
                "Novo Nome", "new-sku", "Nova Desc", BigDecimal.valueOf(99.0),
                8, "img.png", true, 1L, Map.of()
        );

        when(productRepo.findById(20L)).thenReturn(Optional.of(existing));
        when(productRepo.existsBySkuIgnoreCaseAndIdNot("NEW-SKU", 20L)).thenReturn(false);
        when(categoryRepo.findById(1L)).thenReturn(Optional.of(cat));
        when(productRepo.save(any(Product.class))).thenAnswer(inv -> inv.getArgument(0));

        ProductResponse updated = productService.update(20L, request);

        assertThat(updated.name()).isEqualTo("Novo Nome");
        assertThat(updated.sku()).isEqualTo("NEW-SKU");
    }

    @Test
    @DisplayName("Deve remover produto com sucesso")
    void shouldDeleteProduct() {
        Product p = new Product();
        p.setId(50L);

        when(productRepo.findById(50L)).thenReturn(Optional.of(p));

        productService.delete(50L);

        verify(productRepo).delete(p);
    }
}
