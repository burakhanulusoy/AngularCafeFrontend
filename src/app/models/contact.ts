// Listede ve detayda gelen veri
export interface Contact {
  id: string;
  address: string;
  phoneNumber: string;
  email: string;
  mapUrl: string | null;
  startingHour: string;
  closingHour: string;
}

// Eklerken gönderilen veri
export interface CreateContact {
  address: string;
  phoneNumber: string;
  email: string;
  mapUrl: string | null;          // ← DEĞİŞTİ: boşsa null gönderilecek
  startingHour: string | null;    // ← DEĞİŞTİ: boşsa null gönderilecek
  closingHour: string | null;     // ← DEĞİŞTİ: boşsa null gönderilecek
}

// Güncellerken gönderilen veri
export interface UpdateContact {
  id: string;
  address: string;
  phoneNumber: string;
  email: string;
  mapUrl: string | null;          // ← DEĞİŞTİ
  startingHour: string | null;    // ← DEĞİŞTİ
  closingHour: string | null;     // ← DEĞİŞTİ
}
