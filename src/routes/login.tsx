import { createFileRoute } from '@tanstack/react-router';
import { Login } from '@/features/sumaha/login';
export const Route = createFileRoute('/login')({
  head: () => ({ meta: [{ title: 'Sign in — Sumaha Plant Management' }, { name: 'description', content: 'Sign in in the Sumaha plant management demo. Sample records only.' }, { property: 'og:title', content: 'Sign in — Sumaha' }, { property: 'og:description', content: 'Manage and explore sample plant records in the sign in workspace.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Login,
});
