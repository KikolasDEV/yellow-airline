export type StripeMode = 'test' | 'live';

export type OrderStripeMode = { environment: string; stripeMode: string | null };

export const getOrderStripeMode = (order: OrderStripeMode): StripeMode => {
  if (!['development', 'test', 'staging', 'production'].includes(order.environment)) {
    throw new Error('Invalid order environment');
  }
  // NULL identifies orders created before mode was persisted. Never reinterpret
  // those using today's configuration: their original production contract was live.
  const mode = order.stripeMode ?? (order.environment === 'production' ? 'live' : 'test');
  if (mode !== 'test' && mode !== 'live') throw new Error('Invalid order Stripe mode');
  if (mode === 'live' && order.environment !== 'production') throw new Error('Invalid live order environment');
  return mode;
};
