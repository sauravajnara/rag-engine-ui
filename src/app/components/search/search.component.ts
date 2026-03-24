import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RagService } from '../../services/rag.service';
import { RagResponse } from '../../models/rag.models';

interface HistoryItem {
  question: string;
  answer: string;
  evaluated: boolean;
  faithfulness?: number;
  answerRelevancy?: number;
  retrievedChunks?: string[];
}

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  private readonly ragService = inject(RagService);

  question = signal('');
  isLoading = signal(false);
  isError = signal(false);
  evaluateMode = signal(false);
  currentResult = signal<HistoryItem | null>(null);
  history = signal<HistoryItem[]>([]);
  expandedChunks = signal(false);

  submit() {
    const q = this.question().trim();
    if (!q || this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(false);
    this.currentResult.set(null);
    this.expandedChunks.set(false);

    if (this.evaluateMode()) {
      this.ragService.queryEvaluate(q).subscribe({
        next: (res: RagResponse) => {
          const item: HistoryItem = {
            question: q,
            answer: res.answer,
            evaluated: true,
            faithfulness: res.faithfulness,
            answerRelevancy: res.answerRelevancy,
            retrievedChunks: res.retrievedChunks
          };
          this.currentResult.set(item);
          this.history.update(h => [item, ...h]);
          this.question.set('');
          this.isLoading.set(false);
        },
        error: () => this.handleError()
      });
    } else {
      this.ragService.query(q).subscribe({
        next: (answer: string) => {
          const item: HistoryItem = { question: q, answer, evaluated: false };
          this.currentResult.set(item);
          this.history.update(h => [item, ...h]);
          this.question.set('');
          this.isLoading.set(false);
        },
        error: () => this.handleError()
      });
    }
  }

  private handleError() {
    this.isLoading.set(false);
    this.isError.set(true);
    this.currentResult.set({
      question: this.question(),
      answer: 'Failed to get a response. Is the backend running?',
      evaluated: false
    });
  }

  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submit();
    }
  }

  scoreColor(score: number): string {
    if (score >= 0.8) return 'score-high';
    if (score >= 0.6) return 'score-mid';
    return 'score-low';
  }
}
