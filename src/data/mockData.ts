export interface Vehicle {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: 'Gasolina' | 'Diésel' | 'Híbrido' | 'Eléctrico' | 'GLP';
  transmission: 'Manual' | 'Automático';
  power: number;
  color: string;
  doors: number;
  location: string;
  province: string;
  description: string;
  features: string[];
  images: string[];
  sellerId: string;
  sellerName: string;
  sellerPhone: string;
  createdAt: string;
  views: number;
  isFeatured: boolean;
  vehicleType: 'Coche' | 'Moto' | 'Furgoneta' | 'Camión';
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  vehicleId: string;
  vehicleTitle: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  avatar: string;
  joinedAt: string;
  vehiclesCount: number;
  rating: number;
  verified: boolean;
}

export const vehicles: Vehicle[] = [
  {
    id: '1',
    title: 'BMW Serie 3 320d M Sport',
    brand: 'BMW',
    model: 'Serie 3',
    year: 2022,
    price: 38500,
    mileage: 25000,
    fuel: 'Diésel',
    transmission: 'Automático',
    power: 190,
    color: 'Negro',
    doors: 4,
    location: 'Madrid',
    province: 'Madrid',
    description: 'BMW Serie 3 en perfecto estado. Único propietario, todos los servicios en concesionario oficial. Equipamiento M Sport completo con navegación profesional, asientos deportivos y llantas de 19 pulgadas.',
    features: ['Navegación', 'Cámara trasera', 'Sensores aparcamiento', 'Faros LED', 'Techo solar', 'Asientos calefactados'],
    images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop'],
    sellerId: 'u1',
    sellerName: 'Carlos García',
    sellerPhone: '+34 612 345 678',
    createdAt: '2026-03-15T10:00:00',
    views: 245,
    isFeatured: true,
    vehicleType: 'Coche',
  },
  {
    id: '2',
    title: 'Audi A4 Avant 2.0 TDI S-Line',
    brand: 'Audi',
    model: 'A4',
    year: 2021,
    price: 32900,
    mileage: 45000,
    fuel: 'Diésel',
    transmission: 'Automático',
    power: 163,
    color: 'Gris',
    doors: 5,
    location: 'Barcelona',
    province: 'Barcelona',
    description: 'Audi A4 Avant con paquete S-Line exterior e interior. Muy bien cuidado, libro de revisiones al día. Ideal para familia.',
    features: ['Virtual Cockpit', 'Apple CarPlay', 'Android Auto', 'Control crucero adaptativo', 'Portón eléctrico'],
    images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop'],
    sellerId: 'u2',
    sellerName: 'María López',
    sellerPhone: '+34 623 456 789',
    createdAt: '2026-03-14T14:30:00',
    views: 189,
    isFeatured: true,
    vehicleType: 'Coche',
  },
  {
    id: '3',
    title: 'Mercedes-Benz Clase C 200 AMG Line',
    brand: 'Mercedes-Benz',
    model: 'Clase C',
    year: 2023,
    price: 45000,
    mileage: 12000,
    fuel: 'Gasolina',
    transmission: 'Automático',
    power: 204,
    color: 'Blanco',
    doors: 4,
    location: 'Valencia',
    province: 'Valencia',
    description: 'Mercedes Clase C de última generación con acabado AMG Line. Tecnología MBUX de última generación, asistente de conducción activo.',
    features: ['MBUX', 'Burmester', 'Head-up display', 'Asistente de conducción', 'Carga inalámbrica', 'Ambient lighting'],
    images: ['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop'],
    sellerId: 'u3',
    sellerName: 'Antonio Martínez',
    sellerPhone: '+34 634 567 890',
    createdAt: '2026-03-16T09:15:00',
    views: 312,
    isFeatured: true,
    vehicleType: 'Coche',
  },
  {
    id: '4',
    title: 'Volkswagen Golf GTI 2.0 TSI',
    brand: 'Volkswagen',
    model: 'Golf',
    year: 2022,
    price: 35500,
    mileage: 18000,
    fuel: 'Gasolina',
    transmission: 'Automático',
    power: 245,
    color: 'Rojo',
    doors: 5,
    location: 'Sevilla',
    province: 'Sevilla',
    description: 'Golf GTI con todas las opciones. Diferencial autoblocante, asientos deportivos, cuadro digital. Revisiones en Volkswagen.',
    features: ['Digital Cockpit Pro', 'Diferencial autoblocante', 'Asientos Viena', 'Faros IQ.Light', 'Discover Pro'],
    images: ['https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&h=600&fit=crop'],
    sellerId: 'u4',
    sellerName: 'Laura Sánchez',
    sellerPhone: '+34 645 678 901',
    createdAt: '2026-03-13T16:45:00',
    views: 178,
    isFeatured: false,
    vehicleType: 'Coche',
  },
  {
    id: '5',
    title: 'Tesla Model 3 Long Range',
    brand: 'Tesla',
    model: 'Model 3',
    year: 2023,
    price: 42000,
    mileage: 8000,
    fuel: 'Eléctrico',
    transmission: 'Automático',
    power: 366,
    color: 'Azul',
    doors: 4,
    location: 'Bilbao',
    province: 'Vizcaya',
    description: 'Tesla Model 3 Long Range con Autopilot mejorado. Autonomía real de 550km. Supercharger gratis de por vida.',
    features: ['Autopilot', 'Techo de cristal', 'Audio premium', 'Conectividad premium', 'Supercharger gratis'],
    images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop'],
    sellerId: 'u5',
    sellerName: 'Iñaki Etxebarria',
    sellerPhone: '+34 656 789 012',
    createdAt: '2026-03-17T11:00:00',
    views: 423,
    isFeatured: true,
    vehicleType: 'Coche',
  },
  {
    id: '6',
    title: 'SEAT León FR 1.5 TSI',
    brand: 'SEAT',
    model: 'León',
    year: 2022,
    price: 24500,
    mileage: 32000,
    fuel: 'Gasolina',
    transmission: 'Manual',
    power: 150,
    color: 'Gris',
    doors: 5,
    location: 'Zaragoza',
    province: 'Zaragoza',
    description: 'SEAT León FR con acabado deportivo. Coche muy dinámico y económico. Perfecto estado, siempre en garaje.',
    features: ['Full Link', 'Virtual Cockpit', 'Llantas 18"', 'Faros Full LED', 'Climatizador tri-zona'],
    images: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop'],
    sellerId: 'u6',
    sellerName: 'Pedro Navarro',
    sellerPhone: '+34 667 890 123',
    createdAt: '2026-03-12T08:30:00',
    views: 156,
    isFeatured: false,
    vehicleType: 'Coche',
  },
  {
    id: '7',
    title: 'Toyota RAV4 Hybrid AWD',
    brand: 'Toyota',
    model: 'RAV4',
    year: 2023,
    price: 39900,
    mileage: 15000,
    fuel: 'Híbrido',
    transmission: 'Automático',
    power: 222,
    color: 'Verde',
    doors: 5,
    location: 'Málaga',
    province: 'Málaga',
    description: 'RAV4 Hybrid con tracción total AWD-i. Consumo medio de 5.5L/100km. Garantía oficial Toyota hasta 2028.',
    features: ['Safety Sense 2.0', 'JBL Premium Audio', 'Head-up display', 'Cámara 360°', 'Wireless charging'],
    images: ['https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=800&h=600&fit=crop'],
    sellerId: 'u7',
    sellerName: 'Ana Ruiz',
    sellerPhone: '+34 678 901 234',
    createdAt: '2026-03-18T07:00:00',
    views: 287,
    isFeatured: true,
    vehicleType: 'Coche',
  },
  {
    id: '8',
    title: 'Ducati Monster 821',
    brand: 'Ducati',
    model: 'Monster',
    year: 2021,
    price: 9800,
    mileage: 8500,
    fuel: 'Gasolina',
    transmission: 'Manual',
    power: 109,
    color: 'Rojo',
    doors: 0,
    location: 'Barcelona',
    province: 'Barcelona',
    description: 'Ducati Monster 821 en estado impecable. Escape Termignoni homologado, puños calefactables. Siempre en garaje.',
    features: ['Escape Termignoni', 'Puños calefactables', 'Quickshifter', 'ABS Cornering', 'Modos de conducción'],
    images: ['https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&h=600&fit=crop'],
    sellerId: 'u8',
    sellerName: 'Jordi Puig',
    sellerPhone: '+34 689 012 345',
    createdAt: '2026-03-11T12:00:00',
    views: 134,
    isFeatured: false,
    vehicleType: 'Moto',
  },
];

export const messages: Message[] = [
  {
    id: 'm1',
    senderId: 'u2',
    senderName: 'María López',
    receiverId: 'current',
    vehicleId: '1',
    vehicleTitle: 'BMW Serie 3 320d M Sport',
    content: 'Hola, ¿el precio es negociable? Estoy muy interesada en el coche.',
    timestamp: '2026-03-18T10:30:00',
    isRead: false,
  },
  {
    id: 'm2',
    senderId: 'u3',
    senderName: 'Antonio Martínez',
    receiverId: 'current',
    vehicleId: '2',
    vehicleTitle: 'Audi A4 Avant 2.0 TDI S-Line',
    content: '¿Podría verlo este fin de semana? Vivo en Barcelona y me vendría bien.',
    timestamp: '2026-03-18T09:15:00',
    isRead: false,
  },
  {
    id: 'm3',
    senderId: 'u4',
    senderName: 'Laura Sánchez',
    receiverId: 'current',
    vehicleId: '1',
    vehicleTitle: 'BMW Serie 3 320d M Sport',
    content: '¿Tiene el historial de mantenimiento completo?',
    timestamp: '2026-03-17T18:45:00',
    isRead: true,
  },
];

export const currentUser: User = {
  id: 'current',
  name: 'Juan Pérez',
  email: 'juan.perez@email.com',
  phone: '+34 612 345 678',
  location: 'Madrid',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
  joinedAt: '2024-06-15T00:00:00',
  vehiclesCount: 3,
  rating: 4.8,
  verified: true,
};

export const brands = ['Audi', 'BMW', 'Mercedes-Benz', 'Volkswagen', 'SEAT', 'Toyota', 'Tesla', 'Ford', 'Renault', 'Peugeot', 'Citroën', 'Hyundai', 'Kia', 'Mazda', 'Honda', 'Ducati', 'Yamaha', 'Kawasaki'];

export const provinces = ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Zaragoza', 'Málaga', 'Murcia', 'Palma de Mallorca', 'Las Palmas', 'Bilbao', 'Alicante', 'Córdoba', 'Valladolid', 'Vigo', 'Gijón'];

export const fuelTypes = ['Gasolina', 'Diésel', 'Híbrido', 'Eléctrico', 'GLP'];

export const vehicleTypes = ['Coche', 'Moto', 'Furgoneta', 'Camión'];

export const stats = {
  totalVehicles: 15847,
  totalUsers: 8432,
  soldThisMonth: 1245,
  averagePrice: 24500,
};

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(price);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('es-ES').format(num);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffHours < 1) return 'Hace unos minutos';
  if (diffHours < 24) return `Hace ${diffHours}h`;
  if (diffDays === 1) return 'Ayer';
  if (diffDays < 7) return `Hace ${diffDays} días`;
  return formatDate(dateString);
}
