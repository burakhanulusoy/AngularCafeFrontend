import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { HistoryService } from '../../services/history-service';
import { History } from '../../models/history';

@Component({
  selector: 'app-history-section',
  standalone: false,
  templateUrl: './history-section.html',
  styleUrl: './history-section.css',
})
export class HistorySection implements OnInit {

  private historyService = inject(HistoryService);

  protected readonly apiBaseUrl = 'https://localhost:7250';

  // Gösterilecek tek kayıt: son eklenen
  protected history = signal<History | null>(null);

  // Kaç yıldır açık: bu yıl - kuruluş yılı
  protected yearsActive = computed(() => {
    const history = this.history();
    if (!history) return null;

    const foundedYear = Number(history.createdYear);
    return new Date().getFullYear() - foundedYear;
  });

  ngOnInit(): void {
    this.historyService.getAll().subscribe(response => {
      const histories = response.data ?? [];
      this.history.set(histories.at(-1) ?? null);
    });
  }
}
