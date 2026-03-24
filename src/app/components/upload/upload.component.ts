import { Component, inject, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RagService } from '../../services/rag.service';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.css'
})
export class UploadComponent {
  private readonly ragService = inject(RagService);

  uploaded = output<void>();

  isDragging = signal(false);
  isUploading = signal(false);
  statusMessage = signal<string | null>(null);
  isError = signal(false);

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging.set(true);
  }

  onDragLeave() {
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging.set(false);
    const file = event.dataTransfer?.files[0];
    if (file) this.uploadFile(file);
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) this.uploadFile(file);
    input.value = '';
  }

  private uploadFile(file: File) {
    const allowed = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword', 'text/plain'];
    if (!allowed.includes(file.type)) {
      this.statusMessage.set('Only PDF, DOCX, DOC, and TXT files are supported.');
      this.isError.set(true);
      return;
    }

    this.isUploading.set(true);
    this.statusMessage.set(null);

    this.ragService.upload(file).subscribe({
      next: (res) => {
        this.isUploading.set(false);
        this.statusMessage.set(res.message || 'Document ingested successfully.');
        this.isError.set(false);
        this.uploaded.emit();
      },
      error: () => {
        this.isUploading.set(false);
        this.statusMessage.set('Upload failed. Is the backend running?');
        this.isError.set(true);
      }
    });
  }
}
