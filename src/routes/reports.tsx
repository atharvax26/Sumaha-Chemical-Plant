import { createFileRoute } from '@tanstack/react-router';
import { Reports } from '@/features/sumaha/reports';
export const Route = createFileRoute('/reports')({
  head: () => ({ meta: [{ title: 'Reports & Analytics — Sumaha Plant Management' }, { name: 'description', content: 'Reports & Analytics in the Sumaha plant management demo. Sample records only.' }, { property: 'og:title', content: 'Reports & Analytics — Sumaha' }, { property: 'og:description', content: 'Manage and explore sample plant records in the reports & analytics workspace.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Reports,
});
