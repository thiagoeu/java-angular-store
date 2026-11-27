package com.store.backend.category;

import com.store.backend.exception.ConflictException;
import com.store.backend.exception.ResourceNotFoundException;
import com.store.backend.product.ProductRepository;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepo;
    private final ProductRepository productRepo;

    public CategoryService(CategoryRepository categoryRepo, ProductRepository productRepo) {
        this.categoryRepo = categoryRepo;
        this.productRepo = productRepo;
    }

    @Transactional(readOnly = true)
    public List<CategoryResponse> listAll() {
        return categoryRepo.findAllByOrderByNameAsc().stream()
                .map(CategoryResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public CategoryResponse findById(Long categoryId) {
        Category found = loadCategoryOrFail(categoryId);
        return CategoryResponse.from(found);
    }

    @Transactional
    public CategoryResponse create(CategoryRequest payload) {
        String normalizedSlug = payload.slug().trim().toLowerCase(Locale.ROOT);
        if (categoryRepo.existsBySlugIgnoreCase(normalizedSlug)) {
            throw new ConflictException("Ja existe uma categoria cadastrada com o slug: " + normalizedSlug);
        }

        Category entity = new Category();
        entity.setName(payload.name().trim());
        entity.setSlug(normalizedSlug);
        entity.setDescription(payload.description() == null ? "" : payload.description().trim());

        return CategoryResponse.from(categoryRepo.save(entity));
    }

    @Transactional
    public CategoryResponse update(Long categoryId, CategoryRequest payload) {
        Category entity = loadCategoryOrFail(categoryId);
        String normalizedSlug = payload.slug().trim().toLowerCase(Locale.ROOT);

        if (categoryRepo.existsBySlugIgnoreCaseAndIdNot(normalizedSlug, categoryId)) {
            throw new ConflictException("Ja existe outra categoria utilizando o slug: " + normalizedSlug);
        }

        entity.setName(payload.name().trim());
        entity.setSlug(normalizedSlug);
        entity.setDescription(payload.description() == null ? "" : payload.description().trim());

        return CategoryResponse.from(categoryRepo.save(entity));
    }

    @Transactional
    public void remove(Long categoryId) {
        Category entity = loadCategoryOrFail(categoryId);
        if (productRepo.existsByCategoryId(categoryId)) {
            throw new ConflictException("Nao e possivel remover a categoria pois existem produtos vinculados a ela.");
        }
        categoryRepo.delete(entity);
    }

    private Category loadCategoryOrFail(Long categoryId) {
        return categoryRepo.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Categoria nao encontrada para o id: " + categoryId));
    }
}
