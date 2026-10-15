import { createContext, useContext, useState, type ReactNode } from 'react';
import { initialPlantData, type PlantData, type Chemical, type Batch, type PlantDocument, type Movement, apiConfig } from '@/services/plant-service';
import { toast } from 'sonner';
type Store = { data: PlantData; addChemical: (c: Chemical) => void; saveBatch: (b: Batch) => void; saveDocument: (d: PlantDocument) => void; deleteDocument: (id: string) => void; recordMovement: (m: Movement) => boolean; log: (module: string, action: string, description: string, reference?: string) => void };
const PlantContext = createContext<Store | null>(null);
export function PlantProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(initialPlantData);
  function log(module: string, action: string, description: string, reference = '') { setData(d => ({ ...d, activities: [{ id: `ACT-${Date.now()}`, date: new Date().toISOString(), module, action, description, reference }, ...d.activities] })); }
  function writable() { if (!apiConfig.useMock) { toast.error('Connected mode is not implemented yet. Enable demo mode to edit sample records.'); return false; } return true; }
  function addChemical(c: Chemical) { if (!writable()) return; setData(d => ({ ...d, chemicals: d.chemicals.some(v => v.id === c.id) ? d.chemicals.map(v => v.id === c.id ? c : v) : [...d.chemicals, c] })); log('Inventory', 'Chemical saved', c.name, c.id); toast.success('Chemical saved in this demo session'); }
  function saveBatch(b: Batch) { if (!writable()) return; setData(d => ({ ...d, batches: d.batches.some(v => v.id === b.id) ? d.batches.map(v => v.id === b.id ? b : v) : [...d.batches, b] })); log('Production', 'Batch saved', b.id, b.id); toast.success('Batch saved in this demo session'); }
  function saveDocument(doc: PlantDocument) { if (!writable()) return; setData(d => ({ ...d, documents: d.documents.some(v => v.id === doc.id) ? d.documents.map(v => v.id === doc.id ? doc : v) : [doc, ...d.documents] })); log('Documents', doc.status === 'Verified' ? 'Extraction reviewed' : 'Document updated', doc.name, doc.id); }
  function deleteDocument(id: string) { if (!writable()) return; setData(d => ({ ...d, documents: d.documents.filter(v => v.id !== id) })); log('Documents', 'Document deleted', id, id); }
  function recordMovement(m: Movement) { if (!writable()) return false; const chemical = data.chemicals.find(c => c.id === m.chemicalId); if (!chemical) return false; const quantity = m.type === 'Stock adjustment' ? m.quantity : chemical.quantity + (m.type === 'Stock out' ? -m.quantity : m.quantity); if (quantity < 0) { toast.error('Stock out cannot exceed available stock'); return false; } setData(d => ({ ...d, chemicals: d.chemicals.map(c => c.id === m.chemicalId ? { ...c, quantity, updated: m.date } : c), movements: [m, ...d.movements] })); log('Inventory', m.type, `${chemical.name}: ${m.quantity} ${chemical.unit}`, m.reference); toast.success('Stock movement recorded'); return true; }
  return <PlantContext.Provider value={{ data, addChemical, saveBatch, saveDocument, deleteDocument, recordMovement, log }}>{children}</PlantContext.Provider>;
}
export function usePlant() { const context = useContext(PlantContext); if (!context) throw new Error('PlantProvider is required'); return context; }
