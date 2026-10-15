import { createFileRoute } from '@tanstack/react-router';
import { Production } from '@/features/sumaha/production';
export const Route = createFileRoute('/production')({
  validateSearch: (search: Record<string, unknown>): { action?: string | undefined; status?: string | undefined } => ({ action: typeof search['action'] === 'string' ? search['action'] : undefined, status: typeof search['status'] === 'string' ? search['status'] : undefined }),
  head: () => ({ meta: [{ title: 'Production & Recovery — Sumaha Plant Management' }, { name: 'description', content: 'Production & Recovery in the Sumaha plant management demo. Sample records only.' }, { property: 'og:title', content: 'Production & Recovery — Sumaha' }, { property: 'og:description', content: 'Manage and explore sample plant records in the production & recovery workspace.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Production,
});
