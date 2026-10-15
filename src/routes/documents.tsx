import { createFileRoute } from '@tanstack/react-router';
import { Documents } from '@/features/sumaha/documents';
export const Route = createFileRoute('/documents')({
  head: () => ({ meta: [{ title: 'Documents — Sumaha Plant Management' }, { name: 'description', content: 'Documents in the Sumaha plant management demo. Sample records only.' }, { property: 'og:title', content: 'Documents — Sumaha' }, { property: 'og:description', content: 'Manage and explore sample plant records in the documents workspace.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Documents,
});
