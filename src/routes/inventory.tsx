import { createFileRoute } from '@tanstack/react-router';
import { Inventory } from '@/features/sumaha/inventory';
export const Route = createFileRoute('/inventory')({
  validateSearch: (search: Record<string, unknown>): { action?: string | undefined; status?: string | undefined } => ({ action: typeof search['action'] === 'string' ? search['action'] : undefined, status: typeof search['status'] === 'string' ? search['status'] : undefined }),
  head: () => ({ meta: [{ title: 'Chemicals & Inventory — Sumaha Plant Management' }, { name: 'description', content: 'Chemicals & Inventory in the Sumaha plant management demo. Sample records only.' }, { property: 'og:title', content: 'Chemicals & Inventory — Sumaha' }, { property: 'og:description', content: 'Manage and explore sample plant records in the chemicals & inventory workspace.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Inventory,
});
