import { createFileRoute } from '@tanstack/react-router';
import { Assistant } from '@/features/sumaha/assistant';
export const Route = createFileRoute('/assistant')({
  head: () => ({ meta: [{ title: 'AI Assistant — Sumaha Plant Management' }, { name: 'description', content: 'AI Assistant in the Sumaha plant management demo. Sample records only.' }, { property: 'og:title', content: 'AI Assistant — Sumaha' }, { property: 'og:description', content: 'Manage and explore sample plant records in the ai assistant workspace.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Assistant,
});
