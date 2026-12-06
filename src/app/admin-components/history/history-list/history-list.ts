import { History } from '../../../models/history';
import { HistoryService } from './../../../services/history-service';
import { Component, inject, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-history-list',
  standalone: false,
  styleUrl: './history-list.css',
  templateUrl: './history-list.html',
})
export class HistoryList implements OnInit {

  private historyService=inject(HistoryService);

  histories=signal<History[]>([]);
  protected apiBaseUrl = 'https://localhost:7250';


  ngOnInit(): void {
    this.getHistoriesList();
  }

  getHistoriesList(){

     this.historyService.getAll().subscribe(response=>{
      this.histories.set(response.data ?? []);
     })

  }

  deleteHistory(history:History){
    const confirmed =confirm(`${history.description} açıklamalı tarihi silmek istiyor musunuz?`);


    if(!confirmed) return;

    this.historyService.delete(history.id).subscribe({
      next:()=>{
        this.getHistoriesList();
      },
      error:()=>{
        alert("Silinmedi bir hata oluştu");
      }
    });




  };


}
