import { Component, inject, signal } from '@angular/core';
import { HttpRequestService } from '../../http/http-request.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface ViewedFile {
  filename: string;
  mimeType: string;
  endpoint: string;
}

@Component({
  selector: 'app-file-viewer',
  imports: [],
  templateUrl: './file-viewer.component.html',
  styleUrl: './file-viewer.component.scss'
})
export class FileViewerComponent {
  private readonly client = inject(HttpRequestService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly isOpen = signal(false);
  readonly isLoading = signal(false);
  readonly previewUrl = signal<string | SafeResourceUrl |  null>(null);
  readonly currentFile = signal<ViewedFile | null>(null);

  /** URL brute (non sanitizée), conservée séparément pour le téléchargement réel. */
  private rawBlobUrl: string | null = null;


  get isImage(): boolean {
    return this.currentFile()?.mimeType.startsWith('image/') ?? false;
  }

  get isPdf(): boolean {
    return this.currentFile()?.mimeType === 'application/pdf';
  }

  get isText(): boolean {
    return this.currentFile()?.mimeType.startsWith('text/') ?? false;
  }

  get hasPreview(): boolean {
    return this.isImage || this.isPdf || this.isText;
  }

  open(file: ViewedFile): void {
    this.currentFile.set(file);
    this.isOpen.set(true);
    this.isLoading.set(true);
    this.previewUrl.set(null);

    this.client.downloadFile(file.endpoint).subscribe({
      next: (blob) => {
        this.rawBlobUrl = URL.createObjectURL(blob);
        this.previewUrl.set(this.sanitizer.bypassSecurityTrustResourceUrl(this.rawBlobUrl));
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Erreur lors du chargement du fichier :', err);
        this.isLoading.set(false);
      },
    });
  }

  close(): void {
    const url = this.rawBlobUrl;
    if (url) URL.revokeObjectURL(url);
    this.isOpen.set(false);
    this.previewUrl.set(null);
    this.currentFile.set(null);
  }

  download(): void {
    const file = this.currentFile();
    const url = this.rawBlobUrl;
    if (!file || !url) return;

    const link = document.createElement('a');
    link.href = url;
    link.download = file.filename;
    link.click();
  }
}
