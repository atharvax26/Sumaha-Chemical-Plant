export type Chemical = { id: string; name: string; category: string; quantity: number; unit: string; minimum: number; location: string; updated: string; description?: string };
export type Batch = { id: string; date: string; chemicalId: string; input: number; output: number; unit: string; outputUnit: string; status: string; operator: string; notes: string };
export type PlantDocument = { id: string; name: string; category: string; date: string; status: string; url?: string; mime?: string; reference?: string; chemical?: string; quantity?: string; unit?: string; remarks?: string };
export type Activity = { id: string; date: string; module: string; action: string; description: string; reference: string };
export type Movement = { id: string; chemicalId: string; type: string; quantity: number; date: string; reference: string; remarks: string };
export type PlantData = { chemicals: Chemical[]; batches: Batch[]; documents: PlantDocument[]; activities: Activity[]; movements: Movement[] };
export const apiConfig = { baseUrl: import.meta.env['VITE_API_BASE_URL'] || '', useMock: import.meta.env['VITE_USE_MOCK_API'] !== 'false' };
export async function apiRequest<T>(path: string, options?: RequestInit): Promise<T> {
  if (!apiConfig.baseUrl) throw new Error('The separate plant API is not configured.');
  const response = await fetch(`${apiConfig.baseUrl}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...options?.headers } });
  if (!response.ok) throw new Error('The plant service could not complete this request.');
  return response.json() as Promise<T>;
}
const names = ['Isopropyl Alcohol', 'Ethyl Acetate', 'Butyl Acetate', 'Acetone', 'Methanol', 'Toluene', 'Mixed Solvent', 'Recovered IPA'];
const quantities = [2850, 1950, 320, 1480, 210, 1680, 940, 1250];
export function initialPlantData(): PlantData {
  const chemicals = names.map((name, i) => ({ id: `CH-${String(i + 1).padStart(3, '0')}`, name, category: i > 5 ? 'Recovered solvents' : i === 3 ? 'Process materials' : 'Raw solvents', quantity: quantities[i] ?? 0, unit: 'kg', minimum: i === 2 ? 500 : i === 4 ? 300 : 250, location: `Tank ${String.fromCharCode(65 + i)}`, updated: '2026-10-15' }));
  const batches: Batch[] = Array.from({ length: 28 }, (_, i) => ({ id: `BATCH-2026-${String(i + 1).padStart(3, '0')}`, date: `2026-${String(5 + Math.floor(i / 5)).padStart(2, '0')}-${String(3 + (i % 5) * 5).padStart(2, '0')}`, chemicalId: chemicals[i % 6]?.id ?? 'CH-001', input: 1100 + (i % 5) * 160, output: 810 + (i % 5) * 125, unit: 'kg', outputUnit: 'kg', status: i < 19 ? 'Completed' : i < 24 ? 'In progress' : i < 26 ? 'Draft' : 'On hold', operator: 'Demo operator', notes: 'Illustrative solvent recovery batch. Process details are not verified.' }));
  batches.push(...Array.from({ length: 9 }, (_, i) => ({ id: `BATCH-2026-${String(i + 29).padStart(3, '0')}`, date: `2026-10-${String(3 + i).padStart(2, '0')}`, chemicalId: chemicals[i % 6]?.id ?? 'CH-001', input: 1200 + (i % 3) * 200, output: 950 + (i % 3) * 140, unit: 'kg', outputUnit: 'kg', status: i < 5 ? 'Completed' : i < 8 ? 'In progress' : 'Draft', operator: 'Demo operator', notes: 'Illustrative batch record.' })));
  const documents = Array.from({ length: 12 }, (_, i) => ({ id: `DOC-${String(i + 1).padStart(3, '0')}`, name: `${i % 3 === 0 ? 'Production register' : i % 3 === 1 ? 'Purchase invoice' : 'Inventory register'} — ${String(i + 1).padStart(2, '0')}.pdf`, category: i % 3 === 0 ? 'Production Register' : i % 3 === 1 ? 'Purchase Invoice' : 'Inventory Register', date: `2026-10-${String(15 - i).padStart(2, '0')}`, status: i < 4 ? 'Needs review' : i === 4 ? 'Processing failed' : i === 5 ? 'Pending processing' : 'Verified', reference: `DEMO-REF-${i + 1}`, chemical: names[i % 6] || 'Sample material', quantity: '1200', unit: 'kg' }));
  const activities = [
    { module: 'Production', action: 'Batch created', description: 'New recovery batch recorded', reference: 'BATCH-2026-037' },
    { module: 'Inventory', action: 'Stock received', description: 'Isopropyl Alcohol stock updated', reference: 'CH-001' },
    { module: 'Documents', action: 'Document uploaded', description: 'Production register added for review', reference: 'DOC-001' },
    { module: 'Documents', action: 'Review required', description: 'Purchase invoice extraction completed', reference: 'DOC-002' },
    { module: 'Production', action: 'Batch completed', description: 'Recovery output recorded', reference: 'BATCH-2026-033' },
  ].map((a, i) => ({ ...a, id: `ACT-${i + 1}`, date: `2026-10-15T${String(10 - i).padStart(2, '0')}:30:00` }));
  return { chemicals, batches, documents, activities, movements: [{ id: 'MOV-001', chemicalId: 'CH-001', type: 'Stock in', quantity: 500, date: '2026-10-15', reference: 'DEMO-IN-001', remarks: 'Illustrative receipt' }] };
}
export const plantService = {
  async load(): Promise<PlantData> { return apiConfig.useMock ? initialPlantData() : apiRequest<PlantData>('/api/dashboard'); },
  async authenticate(email: string, password: string) { if (apiConfig.useMock) throw new Error('Real sign-in is not connected. Please use Enter demo.'); return apiRequest('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }); },
  async chat(prompt: string, data: PlantData): Promise<string> {
    if (!apiConfig.useMock) return (await apiRequest<{ message: string }>('/api/ai/chat', { method: 'POST', body: JSON.stringify({ message: prompt }) })).message;
    await new Promise(resolve => setTimeout(resolve, 700));
    const q = prompt.toLowerCase();
    if (q.includes('low') || q.includes('running')) return `In the demo inventory, ${data.chemicals.filter(c => c.quantity < c.minimum).map(c => `${c.name}: ${c.quantity.toLocaleString()} ${c.unit} (minimum ${c.minimum} ${c.unit})`).join('; ') || 'no chemicals are below their thresholds'}. Check the Inventory page before taking action.`;
    if (q.includes('inventory') || q.includes('stock')) return `The demo inventory tracks ${data.chemicals.length} chemicals. ${Object.entries(totalsByUnit(data.chemicals)).map(([u, n]) => `${n.toLocaleString()} ${u} currently recorded`).join('; ')}. These are illustrative figures, not official plant records.`;
    if (q.includes('production') || q.includes('batch')) return `The demo includes ${data.batches.filter(b => b.date.startsWith('2026-10')).length} October batches. ${data.batches.filter(b => b.status === 'Completed').length} batches are marked completed across all sample months. Visit Production & Recovery for individual records.`;
    if (q.includes('document') || q.includes('review')) return `${data.documents.filter(d => d.status === 'Needs review').length} sample documents need verification; ${data.documents.filter(d => d.status === 'Processing failed').length} have simulated processing failures. Review and verify every field before relying on it.`;
    if (q.includes('activity')) return data.activities.slice(0, 3).map(a => `${a.action}: ${a.description}`).join('\n');
    return 'This question is outside the available demo records. A connected backend and verified plant information are needed to answer it reliably.';
  },
};
export function totalsByUnit(records: { quantity: number; unit: string }[]) { return records.reduce<Record<string, number>>((acc, r) => { acc[r.unit] = (acc[r.unit] || 0) + r.quantity; return acc; }, {}); }
export function stockStatus(c: Chemical) { return c.quantity === 0 ? 'Out of stock' : c.quantity < c.minimum ? 'Low stock' : 'In stock'; }
export function trendData(batches: Batch[]) { return ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map((month, i) => { const rows = batches.filter(b => b.date.startsWith(`2026-${String(i + 5).padStart(2, '0')}`) && b.unit === 'kg' && b.outputUnit === 'kg'); return { month, input: rows.reduce((n, b) => n + b.input, 0), recovered: rows.reduce((n, b) => n + b.output, 0) }; }); }
export function exportCsv(name: string, rows: Record<string, unknown>[]) { if (!rows.length) return; const keys = Object.keys(rows[0] ?? {}); const quote = (v: unknown) => `"${String(v ?? '').replaceAll('"', '""')}"`; const blob = new Blob(['\uFEFF' + [keys.map(quote).join(','), ...rows.map(row => keys.map(k => quote(row[k])).join(','))].join('\r\n')], { type: 'text/csv;charset=utf-8;' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `${name}-demo.csv`; a.click(); URL.revokeObjectURL(url); }
