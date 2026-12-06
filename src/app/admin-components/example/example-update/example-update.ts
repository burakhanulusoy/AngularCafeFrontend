import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExampleService } from '../../../services/example-service';
import { UpdateExample } from '../../../models/example';

@Component({
  selector: 'app-example-update',
  standalone: false,
  styleUrl: './example-update.css',
  templateUrl: './example-update.html',
})
export class ExampleUpdate implements OnInit {

  private exampleService = inject(ExampleService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  protected apiBaseUrl = "https://localhost:7250";

  errors = signal<string[]>([]);

  example = signal<UpdateExample>({ id: "", name: "", imageFile: null });

  currentImageUrl = signal<string>('');

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;

    this.exampleService.getById(id).subscribe(response => {
      if (response.data) {
        this.example.set({
          id: response.data.id,
          name: response.data.name,
          imageFile: null
        });

        this.currentImageUrl.set(response.data.imageUrl);
      }
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.example().imageFile = file;
  }

  updateExample() {
    this.errors.set([]);

    this.exampleService.update(this.example()).subscribe({
      next: () => { this.router.navigate(['/admin/example']); },
      error: (err) => {
        const messages = err.error?.errors?.map((e: any) => e.errorMessage) ?? ["Bir hata oluştu"];
        this.errors.set(messages);
      }
    });
  }
}
