import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RagService } from '../../services/rag.service';
import { RagStats } from '../../models/rag.models';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.css'
})
export class StatsComponent implements OnInit {
  private readonly ragService = inject(RagService);

  stats = signal<RagStats | null>(null);
  isLoading = signal(true);
  error = signal<string | null>(null);

  ngOnInit() { this.load(); }

  load() {
    this.isLoading.set(true);
    this.error.set(null);
    this.ragService.getStats().subscribe({
      next: (s) => { this.stats.set(s); this.isLoading.set(false); },
      error: () => { this.error.set('Could not load stats.'); this.isLoading.set(false); }
    });
  }

  pct(val: number): string { return (val * 100).toFixed(1) + '%'; }
  ms(val: number): string  { return val.toFixed(0) + ' ms'; }
}
