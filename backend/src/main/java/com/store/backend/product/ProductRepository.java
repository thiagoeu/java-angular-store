package com.store.backend.product;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProductRepository extends JpaRepository<Product, Long> {

    boolean existsBySkuIgnoreCase(String sku);

    boolean existsBySkuIgnoreCaseAndIdNot(String sku, Long id);

    boolean existsByCategoryId(Long categoryId);

    @Query("""
            SELECT p FROM Product p
            JOIN FETCH p.category c
            WHERE (:categoryId IS NULL OR c.id = :categoryId)
              AND (:active IS NULL OR p.active = :active)
              AND (:searchPattern IS NULL
                   OR LOWER(p.name) LIKE :searchPattern
                   OR LOWER(COALESCE(p.description, '')) LIKE :searchPattern)
            ORDER BY p.name ASC
            """)
    List<Product> findFiltered(
            @Param("categoryId") Long categoryId,
            @Param("active") Boolean active,
            @Param("searchPattern") String searchPattern
    );
}
