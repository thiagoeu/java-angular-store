package com.store.backend.product;

import com.store.backend.category.Category;
import com.store.backend.category.CategoryRepository;
import com.store.backend.exception.ConflictException;
import com.store.backend.exception.ResourceNotFoundException;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProductService {

    private final ProductRepository productRepo;
    private final CategoryRepository categoryRepo;

    public ProductService(ProductRepository productRepo, CategoryRepository categoryRepo) {
        this.productRepo = productRepo;
        this.categoryRepo = categoryRepo;
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> list(Long categoryId, Boolean active, String search) {
        String searchPattern = (search == null || search.isBlank())
                ? null
                : "%" + search.trim().toLowerCase(Locale.ROOT) + "%";

        return productRepo.findFiltered(categoryId, active, searchPattern).stream()
                .map(ProductResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public ProductResponse findById(Long id) {
        Product product = loadProductOrFail(id);
        return ProductResponse.from(product);
    }

    @Transactional
    public ProductResponse create(ProductRequest request) {
        String normalizedSku = request.sku().trim().toUpperCase(Locale.ROOT);
        if (productRepo.existsBySkuIgnoreCase(normalizedSku)) {
            throw new ConflictException("Ja existe um produto com o SKU: " + normalizedSku);
        }

        Category category = loadCategoryOrFail(request.categoryId());

        Product product = new Product();
        mapRequestToProduct(request, product, category, normalizedSku);

        return ProductResponse.from(productRepo.save(product));
    }

    @Transactional
    public ProductResponse update(Long id, ProductRequest request) {
        Product product = loadProductOrFail(id);
        String normalizedSku = request.sku().trim().toUpperCase(Locale.ROOT);

        if (productRepo.existsBySkuIgnoreCaseAndIdNot(normalizedSku, id)) {
            throw new ConflictException("Ja existe outro produto com o SKU: " + normalizedSku);
        }

        Category category = loadCategoryOrFail(request.categoryId());
        mapRequestToProduct(request, product, category, normalizedSku);

        return ProductResponse.from(productRepo.save(product));
    }

    @Transactional
    public void delete(Long id) {
        Product product = loadProductOrFail(id);
        productRepo.delete(product);
    }

    private Product loadProductOrFail(Long id) {
        return productRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Produto nao encontrado para o id: " + id));
    }

    private Category loadCategoryOrFail(Long categoryId) {
        return categoryRepo.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Categoria informada nao existe: " + categoryId));
    }

    private void mapRequestToProduct(ProductRequest request, Product product, Category category, String normalizedSku) {
        product.setName(request.name().trim());
        product.setSku(normalizedSku);
        product.setDescription(request.description() == null ? "" : request.description().trim());
        product.setPrice(request.price());
        product.setStockQuantity(request.stockQuantity());
        product.setImageUrl(request.imageUrl() == null ? "" : request.imageUrl().trim());
        product.setActive(request.active() == null || request.active());
        product.setCategory(category);
        product.setAttributes(request.attributes());
    }
}
