# Reglas de Oro del Proyecto

Estas reglas son obligatorias y prevalecen durante cualquier mantenimiento, corrección o ampliación del proyecto.

## 1. Intocabilidad de los lectores base

Los lectores base son absolutamente intocables. No se deben modificar, refactorizar ni reemplazar. Esto incluye los parsers de guardado de las generaciones 3 a 8, incluidos los lectores `gen8.ts` y `gen8a.ts`.

La única excepción permitida es el byte `form`, siempre que el cambio esté documentado de forma explícita junto con su motivo y alcance.

## 2. SDD obligatorio para cambios no triviales

Antes de ejecutar cualquier cambio no trivial se debe aplicar SDD (*Plan antes de Ejecutar*):

1. Definir el objetivo, alcance y archivos implicados.
2. Identificar riesgos, dependencias y forma de verificación.
3. Presentar o registrar el plan antes de realizar la modificación.
4. Ejecutar únicamente las acciones incluidas en ese plan, ajustándolo de forma explícita si cambia el alcance.

Se considera no trivial cualquier modificación que afecte lógica, datos persistidos, lectores/parsers, múltiples pantallas, arquitectura, comportamiento existente o que pueda introducir regresiones.

## 3. Versionado obligatorio en cada entrega

Cada actualización entregada al usuario debe incrementar `APP_VERSION` en `src/lib/version.ts`.

La versión debe mantenerse centralizada en ese archivo e importarse desde allí; nunca se debe escribir de forma fija en otros archivos. Para cambios menores se incrementa el decimal; para cambios grandes puede incrementarse el número entero.

## 4. Formato y Registro de Commits

Todos los commits deben seguir las directrices estipuladas en [`REGLAS_DE_COMMITS.md`](REGLAS_DE_COMMITS.md):
1. **Mensajes concisos:** Identificar el módulo o cambio (ej: "Cambio en módulo de Ajustes"), sin listas enormes de detalles técnicos.
2. **Autoría:** Detallar quién hizo el cambio en el mensaje.
3. **Registro en el chat:** El agente siempre debe informar en el chat el mensaje del commit utilizado y la autoría del mismo.

## 5. Modo Autoavance (Ejecución Autónoma)

Por defecto, el agente presentará un Plan de Implementación y esperará la confirmación del usuario para realizar los cambios. Para agilizar el trabajo cuando el usuario no pueda estar pendiente, se puede usar el **Modo Autoavance**:

- **Activación:** Cuando el usuario diga `"activa el modo de autoavance"` o similar, el agente deberá omitir las solicitudes de confirmación o de revisión de planes. Procederá a ejecutar el código, hacer pruebas, verificar si hay errores y realizar los commits/pushes automáticamente y de corrido.
- **Desactivación:** Cuando el usuario diga `"desactivar modo autoavance"`, el agente retornará al comportamiento normal donde consulta los cambios, formula un plan de implementación y espera autorización para proceder.
