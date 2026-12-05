// Listede ve detayda gelen veri
export interface History {
  id: string;
  description: string;
  createdYear: string;
  mainDescription: string;
  imageUrl: string;            // backend'den gelen resim ADRESİ
  description2: string;
}

// Eklerken gönderilen veri
export interface CreateHistory {
  description: string;
  createdYear: string;
  mainDescription: string;
  imageFile: File | null;      // kullanıcının seçtiği DOSYA
  description2: string;
}

// Güncellerken gönderilen veri
export interface UpdateHistory {
  id: string;
  description: string;
  createdYear: string;
  mainDescription: string;
  imageFile: File | null;      // yeni resim seçilmezse null
  description2: string;
}
