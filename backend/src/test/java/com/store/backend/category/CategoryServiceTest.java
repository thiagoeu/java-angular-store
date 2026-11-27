package com.store.backend.category;

import com.store.backend.exception.ConflictException;
import com.store.backend.exception.ResourceNotFoundException;
import com.store.backend.product.ProductRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CategoryServiceTest {

    @Mock
    private CategoryRepository categoryRepo;

    @Mock
    private ProductRepository productRepo;

    @InjectMocks
    private CategoryService categoryService;

    @Test
    @DisplayName("Deve listar todas as categorias ordenadas por nome")
    void shouldListAllCategories() {
        Category cat1 = new Category();
        cat1.setId(1L);
        cat1.setName("Eletrônicos");
        cat1.setSlug("eletronicos");

        when(categoryRepo.findAllByOrderByNameAsc()).thenReturn(List.of(cat1));

        List<CategoryResponse> result = categoryService.listAll();

        assertThat(result).hasSize(1);
        assertThat(result.get(0).name()).isEqualTo("Eletrônicos");
        verify(categoryRepo).findAllByOrderByNameAsc();
    }

    @Test
    @DisplayName("Deve buscar categoria por ID com sucesso")
    void shouldFindCategoryById() {
        Category cat = new Category();
        cat.setId(1L);
        cat.setName("Móveis");
        cat.setSlug("moveis");

        when(categoryRepo.findById(1L)).thenReturn(Optional.of(cat));

        CategoryResponse response = categoryService.findById(1L);

        assertThat(response).isNotNull();
        assertThat(response.id()).isEqualTo(1L);
        assertThat(response.name()).isEqualTo("Móveis");
    }

    @Test
    @DisplayName("Deve lançar ResourceNotFoundException ao buscar ID inexistente")
    void shouldThrowWhenCategoryNotFound() {
        when(categoryRepo.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> categoryService.findById(999L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("Categoria");
    }

    @Test
    @DisplayName("Deve criar categoria com sucesso quando slug não existe")
    void shouldCreateCategorySuccessfully() {
        CategoryRequest request = new CategoryRequest("Roupas", "roupas", "Vestuário geral");

        when(categoryRepo.existsBySlugIgnoreCase("roupas")).thenReturn(false);
        when(categoryRepo.save(any(Category.class))).thenAnswer(invocation -> {
            Category toSave = invocation.getArgument(0);
            toSave.setId(10L);
            return toSave;
        });

        CategoryResponse response = categoryService.create(request);

        assertThat(response.id()).isEqualTo(10L);
        assertThat(response.name()).isEqualTo("Roupas");
        assertThat(response.slug()).isEqualTo("roupas");
        verify(categoryRepo).save(any(Category.class));
    }

    @Test
    @DisplayName("Deve lançar ConflictException ao tentar criar categoria com slug duplicado")
    void shouldThrowConflictWhenSlugAlreadyExistsOnCreate() {
        CategoryRequest request = new CategoryRequest("Livros", "livros", "Descrição");

        when(categoryRepo.existsBySlugIgnoreCase("livros")).thenReturn(true);

        assertThatThrownBy(() -> categoryService.create(request))
                .isInstanceOf(ConflictException.class)
                .hasMessageContaining("Ja existe uma categoria cadastrada com o slug: livros");

        verify(categoryRepo, never()).save(any());
    }

    @Test
    @DisplayName("Deve atualizar categoria com sucesso")
    void shouldUpdateCategorySuccessfully() {
        Category existing = new Category();
        existing.setId(2L);
        existing.setName("Antigo");
        existing.setSlug("antigo");

        CategoryRequest request = new CategoryRequest("Novo Nome", "novo-slug", "Nova desc");

        when(categoryRepo.findById(2L)).thenReturn(Optional.of(existing));
        when(categoryRepo.existsBySlugIgnoreCaseAndIdNot("novo-slug", 2L)).thenReturn(false);
        when(categoryRepo.save(any(Category.class))).thenAnswer(inv -> inv.getArgument(0));

        CategoryResponse updated = categoryService.update(2L, request);

        assertThat(updated.name()).isEqualTo("Novo Nome");
        assertThat(updated.slug()).isEqualTo("novo-slug");
    }

    @Test
    @DisplayName("Deve lançar ConflictException ao atualizar se novo slug já pertencer a outra categoria")
    void shouldThrowConflictWhenSlugExistsOnUpdate() {
        Category existing = new Category();
        existing.setId(2L);
        existing.setName("Cat 2");
        existing.setSlug("cat-2");

        CategoryRequest request = new CategoryRequest("Cat 2", "slug-ocupado", "");

        when(categoryRepo.findById(2L)).thenReturn(Optional.of(existing));
        when(categoryRepo.existsBySlugIgnoreCaseAndIdNot("slug-ocupado", 2L)).thenReturn(true);

        assertThatThrownBy(() -> categoryService.update(2L, request))
                .isInstanceOf(ConflictException.class)
                .hasMessageContaining("Ja existe outra categoria utilizando o slug: slug-ocupado");
    }

    @Test
    @DisplayName("Deve remover categoria quando não há produtos vinculados")
    void shouldRemoveCategorySuccessfully() {
        Category existing = new Category();
        existing.setId(5L);

        when(categoryRepo.findById(5L)).thenReturn(Optional.of(existing));
        when(productRepo.existsByCategoryId(5L)).thenReturn(false);

        categoryService.remove(5L);

        verify(categoryRepo).delete(existing);
    }

    @Test
    @DisplayName("Deve lançar ConflictException ao tentar remover categoria com produtos vinculados")
    void shouldThrowConflictWhenDeletingCategoryWithProducts() {
        Category existing = new Category();
        existing.setId(5L);

        when(categoryRepo.findById(5L)).thenReturn(Optional.of(existing));
        when(productRepo.existsByCategoryId(5L)).thenReturn(true);

        assertThatThrownBy(() -> categoryService.remove(5L))
                .isInstanceOf(ConflictException.class)
                .hasMessageContaining("Nao e possivel remover a categoria pois existem produtos vinculados a ela.");

        verify(categoryRepo, never()).delete(any());
    }
}
