import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/features/sumaha/dashboard';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'Dashboard — Sumaha Plant Management' }, { name: 'description', content: 'Overview of sample Sumaha chemical inventory, production batches, recovery, and document reviews.' }, { property: 'og:title', content: 'Dashboard — Sumaha Plant Management' }, { property: 'og:description', content: 'A clear overview of plant operations in the Sumaha demo workspace.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Dashboard,
});
