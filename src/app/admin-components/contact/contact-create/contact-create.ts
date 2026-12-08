import { Component, inject, signal } from '@angular/core';
import { ContactService } from '../../../services/contact-service';
import { Router } from '@angular/router';
import { CreateContact } from '../../../models/contact';

@Component({
  selector: 'app-contact-create',
  standalone: false,
  styleUrl: './contact-create.css',
  templateUrl: './contact-create.html',
})
export class ContactCreate {

 protected contactService=inject(ContactService);
 protected router =inject(Router);

 errors=signal<string[]>([]);

 newContact:CreateContact={address:'',email:'',closingHour:null,mapUrl:'',phoneNumber:'',startingHour:null}

 createContact(){
  this.errors.set([]);
  this.contactService.create(this.newContact).subscribe({
    next:()=>{this.router.navigate(['/admin/contact'])},
    error:(err)=>{
       const messages = err.error?.errors?.map((e: any) => e.errorMessage) ?? ["Bir hata oluştu"];
      this.errors.set(messages);
    }
  })
 }





}
