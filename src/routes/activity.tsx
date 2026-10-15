import { createFileRoute } from '@tanstack/react-router';
import { ActivityHistory } from '@/features/sumaha/activity';
export const Route = createFileRoute('/activity')({
  head: () => ({ meta: [{ title: 'Activity History — Sumaha Plant Management' }, { name: 'description', content: 'Activity History in the Sumaha plant management demo. Sample records only.' }, { property: 'og:title', content: 'Activity History — Sumaha' }, { property: 'og:description', content: 'Manage and explore sample plant records in the activity history workspace.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: ActivityHistory,
});
