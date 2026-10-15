import { createFileRoute } from '@tanstack/react-router';
import { ChemicalDetail } from '@/features/sumaha/inventory';
export const Route = createFileRoute('/inventory_/$id')({
  head: () => ({ meta: [{ title: 'Chemical details — Sumaha' }, { name: 'description', content: 'Review and edit a sample chemical details record in Sumaha.' }, { property: 'og:title', content: 'Chemical details — Sumaha' }, { property: 'og:description', content: 'Sample chemical details for the Sumaha plant management demonstration.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: DetailPage,
});
function DetailPage() { const { id } = Route.useParams(); return <ChemicalDetail id={id}/>; }
