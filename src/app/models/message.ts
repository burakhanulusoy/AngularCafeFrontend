// Backend'deki enum'un karşılığı (JSON'da yazı olarak geliyor)
export type MessageStatus = 'Pending' | 'Read' | 'Irrelevant' | 'Replied';

// Listede gelen veri (content YOK)
export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  messageStatus: MessageStatus;
  createdAt: string;
}

// Detayda gelen veri (Message'ın hepsi + content)
export interface MessageDetail extends Message {
  content: string;
}

// Sitedeki formdan gönderilen veri
export interface CreateMessage {
  name: string;
  email: string;
  subject: string;
  content: string;
}

// Durum güncellerken gönderilen veri
export interface UpdateMessageStatus {
  id: string;
  messageStatus: MessageStatus;
}

// Her durumun Türkçe adı ve rozet rengi (tek yerde tanımlı)
export const MESSAGE_STATUSES: { value: MessageStatus; label: string; badgeClass: string }[] = [
  { value: 'Pending',    label: 'Bekliyor',   badgeClass: 'text-bg-warning' },
  { value: 'Read',       label: 'Okundu',     badgeClass: 'text-bg-info' },
  { value: 'Replied',    label: 'Yanıtlandı', badgeClass: 'text-bg-success' },
  { value: 'Irrelevant', label: 'İlgisiz',    badgeClass: 'text-bg-secondary' }
];
