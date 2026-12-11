export type PackageCategory = 'recargas' | 'promocion' | 'membresias';

export type PaymentMethod = 'Nequi' | 'PayPal';

export interface DiamondPackage {
  id: string;
  diamonds: number | null;
  label: string;
  price: number;
  category: PackageCategory;
  note: string;
  featured?: boolean;
}

export const STORE_CONFIG = {
  brandName: 'RANKED',
  phoneDisplay: '301 772 1148',
  phoneRaw: '3017721148',
  whatsappBaseUrl: 'https://wa.me/573017721148',
  currency: 'COP',
  locale: 'es-CO',
  heroImage: '/src/assets/images/ranked_hero_character_1797008149374.jpg',
  packImage: '/src/assets/images/ranked_diamond_pack_1797008150066.jpg',
  assistantAvatar: '/src/assets/images/ranked_assistant_avatar_1797008150145.jpg',
} as const;

export const PROMOTION_PACKAGE: DiamondPackage = {
  id: 'promo-primera-6000',
  diamonds: 6000,
  label: '6.000 Diamantes · Primera recarga',
  price: 150000,
  category: 'promocion',
  note: 'Válido por primera recarga · Entrega manual por ID',
  featured: true,
};

export const CATALOG_PACKAGES: DiamondPackage[] = [
  {
    id: 'ff-100',
    diamonds: 100,
    label: '100 Diamantes',
    price: 3500,
    category: 'recargas',
    note: 'Recarga inicial · Solo con ID',
  },
  {
    id: 'ff-310',
    diamonds: 310,
    label: '310 Diamantes',
    price: 10000,
    category: 'recargas',
    note: 'Recarga estándar · Solo con ID',
  },
  {
    id: 'ff-520',
    diamonds: 520,
    label: '520 Diamantes',
    price: 16500,
    category: 'recargas',
    note: 'Ideal para pase o skins · Solo con ID',
  },
  {
    id: 'ff-1060',
    diamonds: 1060,
    label: '1.060 Diamantes',
    price: 35000,
    category: 'recargas',
    note: 'Paquete intermedio · Solo con ID',
  },
  {
    id: 'ff-2180',
    diamonds: 2180,
    label: '2.180 Diamantes',
    price: 65000,
    category: 'recargas',
    note: 'Paquete alto rendimiento · Solo con ID',
  },
  {
    id: 'ff-6000',
    diamonds: 6000,
    label: '6.000 Diamantes',
    price: 160000,
    category: 'recargas',
    note: 'Paquete estándar · Solo con ID',
  },
  PROMOTION_PACKAGE,
  {
    id: 'promo-12000',
    diamonds: 12000,
    label: '12.000 Diamantes',
    price: 320000,
    category: 'promocion',
    note: 'Paquete pro · Solo con ID',
  },
  {
    id: 'promo-18000',
    diamonds: 18000,
    label: '18.000 Diamantes',
    price: 480000,
    category: 'promocion',
    note: 'Paquete escuadra · Solo con ID',
  },
  {
    id: 'promo-24000',
    diamonds: 24000,
    label: '24.000 Diamantes',
    price: 640000,
    category: 'promocion',
    note: 'Paquete élite · Solo con ID',
  },
  {
    id: 'promo-30000',
    diamonds: 30000,
    label: '30.000 Diamantes',
    price: 800000,
    category: 'promocion',
    note: 'Paquete máximo · Solo con ID',
  },
  {
    id: 'ff-semanal',
    diamonds: null,
    label: 'Tarjeta Semanal',
    price: 9500,
    category: 'membresias',
    note: 'Membresía de 7 días · Confirmación manual',
  },
  {
    id: 'ff-mensual',
    diamonds: null,
    label: 'Tarjeta Mensual',
    price: 36000,
    category: 'membresias',
    note: 'Membresía de 30 días · Confirmación manual',
  },
];

export const PAYMENT_METHODS: Array<{
  id: PaymentMethod;
  name: string;
  availability: string;
  description: string;
}> = [
  {
    id: 'Nequi',
    name: 'Nequi',
    availability: 'Transferencia nacional en COP',
    description:
      'Los datos reales de transferencia se comparten al confirmar tu pedido directamente por WhatsApp.',
  },
  {
    id: 'PayPal',
    name: 'PayPal',
    availability: 'Pagos internacionales',
    description:
      'El enlace o correo real de cobro se coordina de forma manual en el chat de confirmación.',
  },
];

export function formatCOP(amount: number): string {
  return `$${amount.toLocaleString('es-CO')} COP`;
}
