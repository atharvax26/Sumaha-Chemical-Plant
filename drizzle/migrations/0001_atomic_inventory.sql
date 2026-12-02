-- Atomic stock movements. Apply after 0000_create_owner_scoped_plant_records.sql.
-- Prevent browser clients from modifying quantities outside the audited transaction.
REVOKE UPDATE ON public.plant_chemicals FROM authenticated;
GRANT UPDATE (name, category, unit, minimum, location, description) ON public.plant_chemicals TO authenticated;

ALTER TABLE public.plant_chemicals
  ADD CONSTRAINT plant_chemicals_nonnegative CHECK (quantity >= 0 AND minimum >= 0);
ALTER TABLE public.plant_stock_movements
  ADD CONSTRAINT plant_stock_movements_positive CHECK (quantity >= 0),
  ADD CONSTRAINT plant_stock_movements_type CHECK (movement_type IN ('Stock in','Stock out','Stock adjustment'));

CREATE OR REPLACE FUNCTION public.record_plant_movement(
  p_chemical_code text, p_movement_type text, p_quantity numeric,
  p_movement_date date, p_reference text, p_remarks text DEFAULT ''
) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  v_owner uuid := auth.uid();
  v_chemical public.plant_chemicals%ROWTYPE;
  v_new numeric;
BEGIN
  IF v_owner IS NULL THEN RAISE EXCEPTION 'Authentication required'; END IF;
  IF p_chemical_code IS NULL OR p_movement_type NOT IN ('Stock in','Stock out','Stock adjustment')
     OR p_quantity IS NULL OR p_quantity < 0 OR p_quantity > 99999999999
     OR p_movement_date IS NULL OR NULLIF(btrim(p_reference),'') IS NULL THEN
    RAISE EXCEPTION 'Invalid stock movement';
  END IF;
  SELECT * INTO v_chemical FROM public.plant_chemicals
   WHERE owner_id = v_owner AND record_code = p_chemical_code FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Chemical not found'; END IF;
  v_new := CASE p_movement_type
    WHEN 'Stock in' THEN v_chemical.quantity + p_quantity
    WHEN 'Stock out' THEN v_chemical.quantity - p_quantity
    ELSE p_quantity END;
  IF v_new < 0 THEN RAISE EXCEPTION 'Insufficient stock'; END IF;
  UPDATE public.plant_chemicals SET quantity = v_new, updated = p_movement_date WHERE id = v_chemical.id;
  INSERT INTO public.plant_stock_movements
    (owner_id, record_code, chemical_code, movement_type, quantity, movement_date, reference, remarks)
  VALUES (v_owner, 'MOV-' || replace(gen_random_uuid()::text, '-', ''), p_chemical_code,
    p_movement_type, p_quantity, p_movement_date, p_reference, coalesce(p_remarks, ''));
  INSERT INTO public.plant_activity (owner_id, module, action, description, reference)
  VALUES (v_owner, 'Inventory', p_movement_type,
    v_chemical.name || ': ' || p_quantity || ' ' || v_chemical.unit, p_reference);
END; $$;

REVOKE ALL ON FUNCTION public.record_plant_movement(text,text,numeric,date,text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_plant_movement(text,text,numeric,date,text,text) TO authenticated;

-- Clients cannot insert fake audit movements; only the secured RPC can.
REVOKE INSERT, UPDATE, DELETE ON public.plant_stock_movements FROM authenticated;
