import { Component, inject, OnInit, signal } from '@angular/core';
import { ContactService } from '../../../services/contact-service';
import { Contact } from '../../../models/contact';

@Component({
  selector: 'app-contact-list',
  standalone: false,
  styleUrl: './contact-list.css',
  templateUrl: './contact-list.html',
})
export class ContactList implements OnInit {

  protected contactService=inject(ContactService);
  contacts=signal<Contact[]>([]);

  ngOnInit(): void {
    this.getContactList();
  }

   getContactList(){
    this.contactService.getAll().subscribe(response=>{
      this.contacts.set(response.data ?? []);
    })
   }

  deleteContact(contact:Contact){
    const confirmed = confirm(`${contact.email} adresine sahip iletişimi silmek ıstedıgınıze emın mısınz?`);
    if(!confirmed) return;

    this.contactService.delete(contact.id).subscribe({
      next:()=>{this.getContactList()},
      error:()=>{alert("hata oluştu")}
    })
  }


}
