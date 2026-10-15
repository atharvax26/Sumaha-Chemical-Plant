import { createFileRoute } from '@tanstack/react-router';
import { SettingsPage } from '@/features/sumaha/settings';
export const Route = createFileRoute('/settings')({
  head: () => ({ meta: [{ title: 'Settings — Sumaha Plant Management' }, { name: 'description', content: 'Settings in the Sumaha plant management demo. Sample records only.' }, { property: 'og:title', content: 'Settings — Sumaha' }, { property: 'og:description', content: 'Manage and explore sample plant records in the settings workspace.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: SettingsPage,
});
