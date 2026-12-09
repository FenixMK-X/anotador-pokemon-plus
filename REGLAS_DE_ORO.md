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

## 5. Modo Autoavance (Ejecución Autónoma sin interrupciones)

El proyecto mantiene como prioritaria la regla de "SDD obligatorio para cambios no triviales" (Regla 2). El Plan de Implementación (`implementation_plan.md`) **siempre debe presentarse y ser aprobado ("Proceed") por el usuario**. 

Sin embargo, para agilizar el trabajo cuando el usuario esté ocupado, existe el **Modo Autoavance**:

- **Activación:** Cuando el usuario diga `"activa el modo de autoavance"` o similar.
- **Comportamiento:** Una vez que el usuario presione "Proceed" en el plan, el agente ejecutará toda la tarea de principio a fin **sin realizar preguntas intermedias**. El agente automatizará respuestas de consola (como "yes" o "all"), elegirá la mejor opción de diseño/estilo por su cuenta, corregirá los errores que surjan y hará los commits y pushes pertinentes sin detenerse a pedir confirmación para cada paso menor.
- **Desactivación:** Cuando el usuario diga `"desactivar modo autoavance"`, el agente volverá al comportamiento interactivo normal donde consulta opciones de estilo, preguntas de ejecución y confirmaciones menores durante el proceso.

## 6. Compilación de APK y EXE solo bajo orden explícita

El agente **no debe** compilar, generar ni disparar builds de APK (Android) ni EXE (Tauri/PC) de forma automática ni como parte de ningún flujo de trabajo. La compilación de estos artefactos solo se realizará cuando el usuario lo solicite explícitamente (ej: "compilá la APK", "generá el EXE", etc.).

## 7. Memoria Central y Aprendizaje de Errores (Bóveda Obsidian `pokemon brain/`)

El proyecto dispone de una base de conocimiento viva en formato Obsidian en la carpeta `pokemon brain/`.

1. **Consulta Previa Obligatoria:** Antes de iniciar cualquier cambio, el agente debe verificar las notas de la bóveda (especialmente `pokemon brain/04 - Bitacora de Errores y Aprendizajes.md`) para asegurar que no se cometan errores o regresiones ya solucionados.
2. **Registro de Aprendizajes:** Tras solucionar un problema o descubrir una restricción técnica no documentada, el agente debe agregar el caso a `04 - Bitacora de Errores y Aprendizajes.md` interconectándolo con los nodos de la bóveda.

## 8. Calidad de Build y Sincronización Brain-Código

1. **Build, Lint, Tipos y Tests Limpios Obligatorios:** Antes de cualquier entrega o merge a `main`, el agente debe ejecutar `npm run lint`, `npm run typecheck`, `npm test` y `npm run build`, todos en verde. Ningún cambio se mergea a `main` con errores. El workflow `.github/workflows/quality.yml` lo verifica en cada push y PR.

2. **Sincronización Brain-Código:** Si se elimina o modifica una funcionalidad del código fuente (`src/`), el agente debe revisar `pokemon brain/` para eliminar o actualizar la documentación que haga referencia a esa funcionalidad eliminada, evitando nodos huérfanos y wikilinks rotos. El brain debe reflejar siempre el estado real del proyecto.

