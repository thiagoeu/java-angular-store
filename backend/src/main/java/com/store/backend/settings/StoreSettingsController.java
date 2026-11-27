package com.store.backend.settings;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/store-settings")
public class StoreSettingsController {

    private final StoreSettingsService service;

    public StoreSettingsController(StoreSettingsService service) {
        this.service = service;
    }

    @GetMapping
    public StoreSettingsResponse get() {
        return service.getSettings();
    }

    @PutMapping
    public StoreSettingsResponse update(@Valid @RequestBody StoreSettingsRequest request) {
        return service.updateSettings(request);
    }
}
