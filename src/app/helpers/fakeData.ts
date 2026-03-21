export interface DataItem {
  id: number;
  name: string;
  email: string;
  age: number;
  phone: string;
  address: string;
  city: string;
  status: 'active' | 'inactive' | 'pending';
  role: 'admin' | 'user' | 'guest';
  createdAt: string;
  salary: number;
}

export const DATA: DataItem[] = Array.from({ length: 300 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  age: Math.floor(Math.random() * 50) + 20,
  phone: `+1-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}-${Math.floor(Math.random() * 9000) + 1000}`,
  address: `${Math.floor(Math.random() * 999) + 1} ${['Main', 'Oak', 'Elm', 'Pine', 'Maple'][Math.floor(Math.random() * 5)]} St`,
  city: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego'][Math.floor(Math.random() * 8)],
  status: ['active', 'inactive', 'pending'][Math.floor(Math.random() * 3)] as 'active' | 'inactive' | 'pending',
  role: ['admin', 'user', 'guest'][Math.floor(Math.random() * 3)] as 'admin' | 'user' | 'guest',
  createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
  salary: Math.floor(Math.random() * 100000) + 30000,
}));