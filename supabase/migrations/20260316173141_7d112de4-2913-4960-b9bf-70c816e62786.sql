
-- Add validation trigger for agendamentos (using trigger instead of CHECK for time-based validation)
CREATE OR REPLACE FUNCTION public.validate_agendamento()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  -- Validate profissional
  IF NEW.profissional NOT IN ('João', 'Pedro', 'Marcos') THEN
    RAISE EXCEPTION 'Profissional inválido';
  END IF;

  -- Validate servico
  IF NEW.servico NOT IN ('Corte', 'Corte Degradê', 'Barba', 'Sobrancelha', 'Combo', 'Combo Sobrancelha + Corte') THEN
    RAISE EXCEPTION 'Serviço inválido';
  END IF;

  -- Validate data_hora is not in the past (with 1 hour grace)
  IF NEW.data_hora < now() - interval '1 hour' THEN
    RAISE EXCEPTION 'Data/hora inválida';
  END IF;

  -- Validate whatsapp is digits only and reasonable length
  IF NEW.whatsapp !~ '^\d{10,11}$' THEN
    RAISE EXCEPTION 'WhatsApp inválido';
  END IF;

  -- Validate nome_cliente length
  IF length(NEW.nome_cliente) < 2 OR length(NEW.nome_cliente) > 100 THEN
    RAISE EXCEPTION 'Nome inválido';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER validate_agendamento_trigger
  BEFORE INSERT ON public.agendamentos
  FOR EACH ROW
  EXECUTE FUNCTION public.validate_agendamento();
