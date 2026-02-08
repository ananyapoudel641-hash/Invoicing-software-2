import { CompanyDetails, Currency, Customer, Invoice, InvoiceStatus, Payment } from './types';

export const COMPANY_DETAILS: CompanyDetails = {
  name: "Air Masters Limited",
  address: "P.O. Box 12345-00100, Westlands, Nairobi, Kenya",
  phone: "+254 700 000 000",
  email: "accounts@airmasters.co.ke",
  website: "www.airmasters.co.ke",
  kraPin: "P051234567Z",
  vatNo: "0123456K",
  bankDetails: "KCB Bank, Westlands Branch. Acc: 1122334455"
};

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'c1',
    name: 'Safari Tours Ltd',
    email: 'finance@safaritours.co.ke',
    phone: '+254 711 222 333',
    address: 'Karen Road, Nairobi',
    kraPin: 'P055555555A',
    country: 'Kenya',
    preferredCurrency: Currency.KES
  },
  {
    id: 'c2',
    name: 'Global Tech Solutions',
    email: 'accounts@globaltech.com',
    phone: '+1 555 0192',
    address: 'Silicon Valley, CA, USA',
    kraPin: '',
    country: 'USA',
    preferredCurrency: Currency.USD
  }
];

export const MOCK_INVOICES: Invoice[] = [
  {
    id: 'inv1',
    number: 'INV-2023-001',
    customerId: 'c1',
    date: '2023-10-01',
    dueDate: '2023-10-15',
    currency: Currency.KES,
    exchangeRate: 1,
    items: [
      { id: 'i1', description: 'NBO-MBA Return Ticket (KQ)', quantity: 2, unitPrice: 15000, taxRate: 16 }
    ],
    subtotal: 30000,
    taxTotal: 4800,
    total: 34800,
    status: InvoiceStatus.PARTIALLY_PAID
  },
  {
    id: 'inv2',
    number: 'INV-2023-002',
    customerId: 'c2',
    date: '2023-10-05',
    dueDate: '2023-10-20',
    currency: Currency.USD,
    exchangeRate: 150,
    items: [
      { id: 'i2', description: 'Consultancy Services', quantity: 1, unitPrice: 1000, taxRate: 0 }
    ],
    subtotal: 1000,
    taxTotal: 0,
    total: 1000,
    status: InvoiceStatus.UNPAID
  }
];

export const MOCK_PAYMENTS: Payment[] = [
  {
    id: 'p1',
    invoiceId: 'inv1',
    date: '2023-10-10',
    amount: 20000,
    currency: Currency.KES,
    method: 'MPESA',
    reference: 'QKH123456'
  }
];
