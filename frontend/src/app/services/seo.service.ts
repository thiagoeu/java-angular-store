import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  updateTitle(title: string): void {
    this.titleService.setTitle(title);
    this.metaService.updateTag({ property: 'og:title', content: title });
  }

  updateDescription(description: string): void {
    if (!description) return;
    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ property: 'og:description', content: description });
  }

  updateImage(imageUrl: string): void {
    if (!imageUrl) return;
    this.metaService.updateTag({ property: 'og:image', content: imageUrl });
  }

  updatePageMeta(params: { title: string; description?: string; imageUrl?: string }): void {
    this.updateTitle(params.title);
    if (params.description) {
      this.updateDescription(params.description);
    }
    if (params.imageUrl) {
      this.updateImage(params.imageUrl);
    }
  }
}
