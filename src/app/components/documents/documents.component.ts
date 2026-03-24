import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RagService } from '../../services/rag.service';
import { IngestedDocument } from '../../models/rag.models';
import { UploadComponent } from '../upload/upload.component';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [CommonModule, UploadComponent],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.css'
})
export class DocumentsComponent implements OnInit {
  private readonly ragService = inject(RagService);

  documents = signal<IngestedDocument[]>([]);
  isLoading = signal(true);
  deletingId = signal<number | null>(null);
  error = signal<string | null>(null);

  ngOnInit() {
    this.loadDocuments();
  }

  loadDocuments() {
    this.isLoading.set(true);
    this.error.set(null);
    this.ragService.getDocuments().subscribe({
      next: (docs) => { this.documents.set(docs); this.isLoading.set(false); },
      error: () => { this.error.set('Could not load documents.'); this.isLoading.set(false); }
    });
  }

  delete(id: number) {
    this.deletingId.set(id);
    this.ragService.deleteDocument(id).subscribe({
      next: () => {
        this.documents.update(docs => docs.filter(d => d.id !== id));
        this.deletingId.set(null);
      },
      error: () => this.deletingId.set(null)
    });
  }

  statusClass(status: string): string {
    return status === 'COMPLETED' ? 'status-ok' : status === 'FAILED' ? 'status-err' : 'status-pending';
  }
}
