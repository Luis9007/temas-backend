-- ============================================================
-- Migración: agregar columna `tips` a la tabla public.tema
-- Ejecutar una sola vez contra la base de datos de producción.
-- ============================================================

ALTER TABLE public.tema
  ADD COLUMN IF NOT EXISTS tips JSONB DEFAULT NULL;

-- Índice GIN opcional para búsquedas sobre el JSON
-- CREATE INDEX IF NOT EXISTS idx_tema_tips ON public.tema USING GIN (tips);

COMMENT ON COLUMN public.tema.tips IS
  'Array JSON de tips generados por Gemini para el tema. '
  'Estructura: [{"tips": 1, "detalle": "..."}, ...]';
