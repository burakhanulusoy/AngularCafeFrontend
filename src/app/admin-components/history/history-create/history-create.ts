import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { HistoryService } from '../../../services/history-service';
import { CreateHistory } from '../../../models/history';

@Component({
  selector: 'app-history-create',
  standalone: false,
  styleUrl: './history-create.css',
  templateUrl: './history-create.html',
})
export class HistoryCreate {

  private historyService = inject(HistoryService);

  private router = inject(Router);

  errors = signal<string[]>([]);

  newHistory: CreateHistory = {

    description: '',
    createdYear: '',
    mainDescription: '',
    description2: '',
    imageFile: null
  };

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.newHistory.imageFile = file;
  }

  createHistory() {
    this.errors.set([]);

    this.historyService.create(this.newHistory).subscribe({
      next: () => {
        this.router.navigate(['/admin/history']);
      },
      error: (err) => {
        const messages = err.error?.errors?.map((e: any) => e.errorMessage) ?? ["Bir hata oluştu"];
        this.errors.set(messages);
      }
    });
  }
}
