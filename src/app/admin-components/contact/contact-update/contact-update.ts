import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContactService } from '../../../services/contact-service';
import { UpdateContact } from '../../../models/contact';

@Component({
  selector: 'app-contact-update',
  standalone: false,
  styleUrl: './contact-update.css',
  templateUrl: './contact-update.html',
})
export class ContactUpdate implements OnInit {

  private contactService = inject(ContactService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  errors = signal<string[]>([]);

  contact = signal<UpdateContact>({
    id: '',
    address: '',
    phoneNumber: '',
    email: '',
    mapUrl: '',
    startingHour: null,
    closingHour: null
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;

    this.contactService.getById(id).subscribe(response => {
      if (response.data) {
        this.contact.set({
          id: response.data.id,
          address: response.data.address,
          phoneNumber: response.data.phoneNumber,
          email: response.data.email,
          mapUrl: response.data.mapUrl ?? '',
          startingHour: response.data.startingHour.substring(0, 5),
          closingHour: response.data.closingHour.substring(0, 5)
        });
      }
    });
  }

  updateContact() {
    this.errors.set([]);

    this.contactService.update(this.contact()).subscribe({
      next: () => { this.router.navigate(['/admin/contact']); },
      error: (err) => {
        const messages = err.error?.errors?.map((e: any) => e.errorMessage) ?? ["Bir hata oluştu"];
        this.errors.set(messages);
      }
    });
  }
}
