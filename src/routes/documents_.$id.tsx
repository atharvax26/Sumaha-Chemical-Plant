import { createFileRoute } from '@tanstack/react-router';
import { DocumentReview } from '@/features/sumaha/documents';
export const Route = createFileRoute('/documents_/$id')({
  head: () => ({ meta: [{ title: 'Document review — Sumaha' }, { name: 'description', content: 'Review and edit a sample document review record in Sumaha.' }, { property: 'og:title', content: 'Document review — Sumaha' }, { property: 'og:description', content: 'Sample document review for the Sumaha plant management demonstration.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: DetailPage,
});
function DetailPage() { const { id } = Route.useParams(); return <DocumentReview id={id}/>; }
