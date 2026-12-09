---
description: Regla de negocio para impedir el registro de eventos en fechas anteriores o fuera de calendario.
---

# Regla de fechas en eventos

Al crear, editar o validar eventos en el proyecto FENAL, se debe cumplir estrictamente lo siguiente:

1. **No permitir fechas anteriores (pasadas):**
   - No se debe permitir agregar ni reprogramar un evento en un día que ya pasó (fechas anteriores al día actual).
   - En los selectores de calendario del frontend (`Calendar`), los días anteriores a hoy deben estar deshabilitados (`disabled={{ before: getStartOfToday() }}`).

2. **No permitir fechas fuera de calendario:**
   - Toda fecha de inicio (`fecha_hora_inicio`) y fecha de fin (`fecha_hora_fin`) debe corresponder a una fecha real y válida del calendario (por ejemplo, rechazar fechas inexistentes como `2026-02-30` o `2026-02-31` sin permitir rollover automático de `Date`).

3. **Coherencia entre inicio y fin:**
   - Si se especifica `fecha_hora_fin`, también debe ser una fecha válida de calendario, no anterior a hoy y estrictamente posterior a `fecha_hora_inicio`.

4. **Validación en ambas capas:**
   - Esta restricción debe aplicarse siempre tanto en el **frontend** (formularios de creación/edición y calendario) como en el **backend** (rutas de API `/api/evento` y `/api/evento/[id]`), centralizando la lógica en `lib/evento-dates.ts`.
