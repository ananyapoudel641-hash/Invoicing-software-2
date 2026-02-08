export enum Currency {
  KES = 'KES',
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP'
}

export enum InvoiceStatus {
  UNPAID = 'UNPAID',
  PARTIALLY_PAID = 'PARTIALLY_PAID',
  PAID = 'PAID'
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  kraPin: string; // Kenyan Revenue Authority PIN
  vatNo?: string;
  country: string;
  preferredCurrency: Currency;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number; // Percentage, e.g., 16 for 16% VAT
}

export interface Invoice {
  id: string;
  number: string; // e.g., INV-001
  customerId: string;
  date: string; // ISO Date
  dueDate: string; // ISO Date
  currency: Currency;
  exchangeRate: number; // Rate against base currency (KES) usually, or 1 if same
  items: InvoiceItem[];
  notes?: string;
  // Computed fields (stored for history integrity)
  subtotal: number;
  taxTotal: number;
  total: number;
  status: InvoiceStatus;
}

export interface Payment {
  id: string;
  invoiceId: string;
  date: string;
  amount: number;
  currency: Currency;
  method: 'CASH' | 'BANK_TRANSFER' | 'MPESA' | 'CHEQUE' | 'CARD';
  reference: string;
}

export interface CompanyDetails {
  name: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  kraPin: string;
  vatNo: string;
  bankDetails: string;
}
