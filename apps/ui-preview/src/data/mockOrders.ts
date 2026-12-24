import type { PublicOrderTrackingResult } from '@laundryflow/shared-types';

/**
 * Local mock data ONLY for demonstrating UI components in the standalone UI Edition.
 * No database or backend connection is required.
 */
const mockTrackingDatabase: Record<
  string,
  { phoneLast4: string; result: PublicOrderTrackingResult }
> = {
  'DL-2026-8F4K': {
    phoneLast4: '4821',
    result: {
      orderCode: 'DL-2026-8F4K',
      customerInitial: 'H***a',
      serviceName: 'Wash & Iron (4.5 kg)',
      status: 'ironing',
      paymentStatus: 'paid',
      totalAmountLabel: '$15.75',
      estimatedReadyLabel: 'Today, 17:30',
      updatedAtLabel: '10 mins ago',
      stepsCompleted: 4,
    },
  },
  'DL-2026-3M9P': {
    phoneLast4: '1104',
    result: {
      orderCode: 'DL-2026-3M9P',
      customerInitial: 'D***d',
      serviceName: 'Express Laundry (3.0 kg)',
      status: 'ready',
      paymentStatus: 'unpaid',
      totalAmountLabel: '$14.40',
      estimatedReadyLabel: 'Ready now',
      updatedAtLabel: '2 mins ago',
      stepsCompleted: 5,
    },
  },
};

export async function lookupMockOrder(
  orderCode: string,
  phoneLast4: string
): Promise<PublicOrderTrackingResult | null> {
  await new Promise((resolve) => setTimeout(resolve, 280));
  const record = mockTrackingDatabase[orderCode.toUpperCase()];
  if (!record || record.phoneLast4 !== phoneLast4) return null;
  return record.result;
}
