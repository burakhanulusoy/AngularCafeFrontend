import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HistoryService } from '../../../services/history-service';
import { UpdateHistory } from '../../../models/history';

@Component({
  selector: 'app-history-update',
  standalone: false,
  styleUrl: './history-update.css',
  templateUrl: './history-update.html',
})
export class HistoryUpdate implements OnInit {

  private historyService = inject(HistoryService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  apiBaseUrl = 'https://localhost:7250';

  errors = signal<string[]>([]);

  history = signal<UpdateHistory>({
    id: '',
    description: '',
    createdYear: '',
    mainDescription: '',
    description2: '',
    imageFile: null
  });

  currentImageUrl = signal<string>('');

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;

    this.historyService.getById(id).subscribe(response => {
      if (response.data) {
        this.history.set({
          id: response.data.id,
          description: response.data.description,
          createdYear: response.data.createdYear,
          mainDescription: response.data.mainDescription,
          description2: response.data.description2,
          imageFile: null
        });

        this.currentImageUrl.set(response.data.imageUrl);
      }
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.history().imageFile = file;
  }

  updateHistory() {
    this.errors.set([]);

    this.historyService.update(this.history()).subscribe({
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
