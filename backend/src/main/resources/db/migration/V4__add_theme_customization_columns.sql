ALTER TABLE store_settings ADD COLUMN theme_preset VARCHAR(30) NOT NULL DEFAULT 'ocean-blue';
ALTER TABLE store_settings ADD COLUMN header_bg_color VARCHAR(9) NOT NULL DEFAULT '#ffffff';
ALTER TABLE store_settings ADD COLUMN header_text_color VARCHAR(9) NOT NULL DEFAULT '#0284c7';
ALTER TABLE store_settings ADD COLUMN page_bg_color VARCHAR(9) NOT NULL DEFAULT '#f8fafc';
ALTER TABLE store_settings ADD COLUMN text_color VARCHAR(9) NOT NULL DEFAULT '#1e293b';
ALTER TABLE store_settings ADD COLUMN footer_bg_color VARCHAR(9) NOT NULL DEFAULT '#ffffff';
ALTER TABLE store_settings ADD COLUMN footer_text_color VARCHAR(9) NOT NULL DEFAULT '#94a3b8';
