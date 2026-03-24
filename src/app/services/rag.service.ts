import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { QueryResponse, RagResponse, RagStats, IngestedDocument, UploadResponse } from '../models/rag.models';

@Injectable({ providedIn: 'root' })
export class RagService {
  private readonly http = inject(HttpClient);
  private readonly base = '/api';

  query(question: string): Observable<string> {
    const params = new HttpParams().set('question', question);
    return this.http.get(`${this.base}/rag/query`, { params, responseType: 'text' });
  }

  queryEvaluate(question: string): Observable<RagResponse> {
    const params = new HttpParams().set('question', question);
    return this.http.get<RagResponse>(`${this.base}/rag/query/evaluate`, { params });
  }

  getStats(): Observable<RagStats> {
    return this.http.get<RagStats>(`${this.base}/rag/stats`);
  }

  getDocuments(): Observable<IngestedDocument[]> {
    return this.http.get<IngestedDocument[]>(`${this.base}/documents`);
  }

  upload(file: File): Observable<UploadResponse> {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<UploadResponse>(`${this.base}/documents/upload`, form);
  }

  deleteDocument(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/documents/${id}`);
  }
}
