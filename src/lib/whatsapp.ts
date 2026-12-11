import {
  formatCOP,
  STORE_CONFIG,
  type DiamondPackage,
  type PaymentMethod,
} from '../data/store';

export interface WhatsAppOrderInput {
  playerName: string;
  playerId: string;
  pkg: DiamondPackage;
  quantity: number;
  paymentMethod: PaymentMethod;
}

export function normalizePlayerId(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function validateOrderInput(input: {
  playerName: string;
  playerId: string;
}): { valid: boolean; nameError?: string; idError?: string } {
  const cleanName = input.playerName.trim();
  const cleanId = normalizePlayerId(input.playerId);

  const nameError =
    cleanName.length < 2
      ? 'Ingresa tu nombre o apodo de jugador.'
      : undefined;

  const idError =
    cleanId.length < 6 || cleanId.length > 13
      ? 'El ID de Free Fire debe tener entre 6 y 13 dígitos numéricos.'
      : undefined;

  return {
    valid: !nameError && !idError,
    nameError,
    idError,
  };
}

export function buildWhatsAppMessage(order: WhatsAppOrderInput): string {
  const safeQty = Math.max(1, Math.floor(order.quantity));
  const total = order.pkg.price * safeQty;
  const cleanName = order.playerName.trim() || 'Por confirmar';
  const cleanId = normalizePlayerId(order.playerId) || 'Por confirmar';

  return [
    `Hola RANKED, quiero confirmar una recarga para Free Fire:`,
    `- Nombre / Apodo: ${cleanName}`,
    `- ID de jugador: ${cleanId}`,
    `- Paquete: ${order.pkg.label}`,
    `- Cantidad: ${safeQty}`,
    `- Precio unitario: ${formatCOP(order.pkg.price)}`,
    `- Método preferido: ${order.paymentMethod}`,
    `- Total estimado: ${formatCOP(total)}`,
    `Quedo atento para coordinar los datos de pago.`,
  ].join('\n');
}

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return STORE_CONFIG.whatsappBaseUrl;
  }
  return `${STORE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
