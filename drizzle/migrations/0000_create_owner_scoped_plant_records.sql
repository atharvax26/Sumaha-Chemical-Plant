CREATE TABLE public.plant_chemicals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  record_code text NOT NULL,
  name text NOT NULL,
  category text NOT NULL,
  quantity numeric(14,3) NOT NULL DEFAULT 0,
  unit text NOT NULL,
  minimum numeric(14,3) NOT NULL DEFAULT 0,
  location text NOT NULL,
  updated date NOT NULL DEFAULT CURRENT_DATE,
  description text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (owner_id, record_code),
  UNIQUE (owner_id, id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.plant_chemicals TO authenticated;
GRANT ALL ON public.plant_chemicals TO service_role;
ALTER TABLE public.plant_chemicals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners manage their chemicals" ON public.plant_chemicals FOR ALL TO authenticated USING (auth.uid() = owner_id) WITH CHECK (auth.uid() = owner_id);

CREATE TABLE public.plant_batches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  record_code text NOT NULL,
  batch_date date NOT NULL,
  chemical_code text NOT NULL,
  input_quantity numeric(14,3) NOT NULL,
  output_quantity numeric(14,3) NOT NULL,
  input_unit text NOT NULL,
  output_unit text NOT NULL,
  status text NOT NULL,
  operator_name text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (owner_id, record_code),
  FOREIGN KEY (owner_id, chemical_code) REFERENCES public.plant_chemicals (owner_id, record_code) ON DELETE RESTRICT
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.plant_batches TO authenticated;
GRANT ALL ON public.plant_batches TO service_role;
ALTER TABLE public.plant_batches ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners manage their batches" ON public.plant_batches FOR ALL TO authenticated USING (auth.uid() = owner_id) WITH CHECK (auth.uid() = owner_id);

CREATE TABLE public.plant_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  record_code text NOT NULL,
  name text NOT NULL,
  category text NOT NULL,
  document_date date NOT NULL,
  status text NOT NULL,
  reference text,
  chemical text,
  quantity text,
  unit text,
  remarks text,
  mime_type text,
  storage_path text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (owner_id, record_code)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.plant_documents TO authenticated;
GRANT ALL ON public.plant_documents TO service_role;
ALTER TABLE public.plant_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners manage their document records" ON public.plant_documents FOR ALL TO authenticated USING (auth.uid() = owner_id) WITH CHECK (auth.uid() = owner_id);

CREATE TABLE public.plant_stock_movements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  record_code text NOT NULL,
  chemical_code text NOT NULL,
  movement_type text NOT NULL,
  quantity numeric(14,3) NOT NULL,
  movement_date date NOT NULL,
  reference text NOT NULL DEFAULT '',
  remarks text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (owner_id, record_code),
  FOREIGN KEY (owner_id, chemical_code) REFERENCES public.plant_chemicals (owner_id, record_code) ON DELETE RESTRICT
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.plant_stock_movements TO authenticated;
GRANT ALL ON public.plant_stock_movements TO service_role;
ALTER TABLE public.plant_stock_movements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners manage their stock movements" ON public.plant_stock_movements FOR ALL TO authenticated USING (auth.uid() = owner_id) WITH CHECK (auth.uid() = owner_id);

CREATE TABLE public.plant_activity (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  activity_date timestamptz NOT NULL DEFAULT now(),
  module text NOT NULL,
  action text NOT NULL,
  description text NOT NULL,
  reference text NOT NULL DEFAULT ''
);
GRANT SELECT, INSERT ON public.plant_activity TO authenticated;
GRANT ALL ON public.plant_activity TO service_role;
ALTER TABLE public.plant_activity ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners read their activity" ON public.plant_activity FOR SELECT TO authenticated USING (auth.uid() = owner_id);
CREATE POLICY "Owners append their activity" ON public.plant_activity FOR INSERT TO authenticated WITH CHECK (auth.uid() = owner_id);

CREATE INDEX plant_chemicals_owner_name_idx ON public.plant_chemicals (owner_id, name);
CREATE INDEX plant_batches_owner_date_idx ON public.plant_batches (owner_id, batch_date DESC);
CREATE INDEX plant_documents_owner_date_idx ON public.plant_documents (owner_id, document_date DESC);
CREATE INDEX plant_movements_owner_date_idx ON public.plant_stock_movements (owner_id, movement_date DESC);
CREATE INDEX plant_activity_owner_date_idx ON public.plant_activity (owner_id, activity_date DESC);