import { createFileRoute } from '@tanstack/react-router';
import { BatchDetail } from '@/features/sumaha/production';
export const Route = createFileRoute('/production_/$id')({
  head: () => ({ meta: [{ title: 'Batch details — Sumaha' }, { name: 'description', content: 'Review and edit a sample batch details record in Sumaha.' }, { property: 'og:title', content: 'Batch details — Sumaha' }, { property: 'og:description', content: 'Sample batch details for the Sumaha plant management demonstration.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: DetailPage,
});
function DetailPage() { const { id } = Route.useParams(); return <BatchDetail id={id}/>; }
