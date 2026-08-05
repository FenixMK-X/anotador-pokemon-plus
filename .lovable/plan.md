# Plan de mejoras — Pokédex Buddy Offline

## Estado actual resumido

Aplicación offline PWA para acompañar partidas Nuzlocke/Randomlocke con:

- Modos Megalocker (multi-región, vidas globales) y Unilocker (una región, 25 vidas, Solo/Dual).
- Pokédex rediseñada por familias evolutivas y acordeones de generación.
- Tabla de naturalezas 5x5 estilo Pokémon Champion.
- Base de 267 habilidades oficiales Gen 1-8 en español.
- Sistema de tickets, comodines, objetos activos y cementerio.
- Sin backend: IndexedDB + export/import JSON.

---

## Propuestas organizadas por área

### 1. Flujo de inicio y selección de modo

**Problema detectado**
La pantalla `/select-mode` presenta opciones pero no guía al jugador sobre qué modo elegir ni qué consecuencias tiene cada uno. Los nuevos usuarios no entienden la diferencia entre Megalocker/Unilocker ni la dificultad Marco.

**Mejora propuesta**
- Wizard de inicio de 3 pasos: (1) elegir modo con tarjetas explicativas, (2) elegir dificultad con descripción de +50% niveles, (3) resumen antes de confirmar.
- Mostrar en el resumen: vidas iniciales, región(es), variantes de reglas y botón "Comenzar aventura".
- Guardar en IndexedDB el último modo usado y ofrecer "Continuar" en Home.

**Impacto:** alta claridad para nuevos jugadores.  
**Esfuerzo:** medio.

---

### 2. Dashboard como centro de control

**Problema detectado**
El Dashboard actual es una lista de regiones sin un resumen ejecutivo del estado de la partida.

**Mejora propuesta**
- Header con modo activo, vidas globales (o regionales), comodines y tickets disponibles.
- Tarjeta de "Región actual" con progreso de combates completados y próximo objetivo.
- Accesos directos: "Ver Pokédex", "Ir a región activa", "Usar objeto", "Cementerio".
- Alertas contextuales: poca vida, región completada, comodín disponible.

**Impacto:** reduce fricción para retomar la partida.  
**Esfuerzo:** medio.

---

### 3. UX de región y combates

**Problema detectado**
Marcar muchos combates uno por uno es lento. No hay deshacer ni feedback claro de recompensas.

**Mejora propuesta**
- Acciones rápidas en cada tarjeta de combate: completar, perder vida, deshacer última acción.
- Modo "selección múltiple" para completar varios combates seguidos (útiles tras un streaming o sesión larga).
- Feedback inmediato: toasts con ticket obtenido, vida recuperada o comodín ganado.
- Filtros por estado: pendientes, completados, gyms, elite, champion.
- Indicador visual de dificultad estimada por combate según la dificultad Marco.

**Impacto:** acelera el uso diario.  
**Esfuerzo:** medio-alto.

---

### 4. Pokédex: utilidad durante la partida

**Problema detectada**
La Pokédex ya es rápida, pero aún no ayuda a tomar decisiones de captura o evolución durante la partida.

**Mejora propuesta**
- Filtro por tipo (uno o dos) dentro del acordeón de generación.
- Filtro por habilidad: buscar qué Pokémon la tienen.
- Indicador de "ya capturado / muerto / en equipo" vinculado al estado de la partida.
- Vista de detalle al expandir: debilidades y resistencias calculadas a partir de tipos.
- Modo "solo familias disponibles en esta región" para Unilocker.

**Impacto:** convierte la Pokédex en herramienta táctica.  
**Esfuerzo:** medio.

---

### 5. Inventario y objetos

**Problema detectado**
Los tickets, comodines y objetos activos están dispersos. El usuario no siempre sabe cuándo usarlos.

**Mejora propuesta**
- Pantalla de inventario unificada con secciones: Tickets, Comodines, Objetos activos, Historial.
- Descripción clara de cada ticket y cuándo canjearlo.
- Botón "Usar" con confirmación y feedback visual.
- Historial de uso con fecha/hora local.

**Impacto:** reduce errores y olvidos.  
**Esfuerzo:** bajo-medio.

---

### 6. Cementerio y registro de caídos

**Problema detectado**
El cementerio es funcional pero no conecta emocionalmente con la partida ni resume causas.

**Mejora propuesta**
- Tarjetas de Pokémon caído con sprite, nombre, causa de muerte, región y combate donde cayó.
- Estadísticas: total de caídos, promedio por región, "mayor perdedor".
- Opción de añadir nota personal (epitafio) de hasta 120 caracteres.
- Vista de línea temporal del cementerio.

**Impacto:** mejora la narrativa de la partida.  
**Esfuerzo:** medio.

---

### 7. PWA, rendimiento e instalación

**Problema detectado**
La app es offline pero puede mejorar el cacheo de assets y la experiencia de instalación.

**Mejora propuesta**
- Service worker con precache de rutas principales y caché de imágenes de Pokémon (si se usan sprites externos).
- Página `/install` con instrucciones por navegador (Chrome, Safari, Samsung).
- Splash screen y tema de status bar acorde a la estética navy/dorado.
- Lazy loading de componentes pesados: Pokédex, Natures, Abilities.
- Medir y mostrar tamaño de datos exportados.

**Impacto:** percepción de app nativa y tiempos de carga.  
**Esfuerzo:** medio.

---

### 8. Accesibilidad y pulido visual

**Problema detectado**
Algunos elementos pueden no cumplir contrastes óptimos y no hay feedback táctil claro.

**Mejora propuesta**
- Revisar contrastes de texto sobre fondos glassmorphism.
- Aumentar áreas táctiles a 44x44 dp en botones pequeños.
- Estados focus visibles para navegación con teclado.
- Sonidos opcionales para acciones clave (marcar combate, obtener ticket, game over).
- Haptic feedback en dispositivos móviles al completar combate.

**Impacto:** inclusión y sensación de calidad.  
**Esfuerzo:** bajo-medio.

---

### 9. Datos y calidad

**Problema detectado**
Aunque las habilidades están completas hasta Gen 8, pueden quedar inconsistencias en evoluciones o nombres.

**Mejora propuesta**
- Auditar `pokemonEvolutions.ts` contra evoluciones oficiales Gen 1-8.
- Validar que cada habilidad tenga descripción en español y no queden textos vacíos.
- Añadir notas de evolución especiales (intercambio, piedras, amistad, día/noche, objetos).
- Revisar orden de regiones según memoria fija: Kanto → Hoenn → Johto, etc.

**Impacto:** confianza en la información.  
**Esfuerzo:** bajo.

---

### 10. Social y Dual Mode

**Problema detectado**
El modo Dual y amigos está documentado en memoria pero puede no tener flujo claro en UI.

**Mejora propuesta**
- Pantalla de amigos con código propio, agregar amigo y lista.
- Flujo de sesión Dual: crear unirse, ver estado compartido, finalizar.
- Compartir progreso vía export JSON o (si se permite) imagen de resumen.

**Impacto:** diferenciador social del modo Unilocker.  
**Esfuerzo:** alto.

---

## Orden de implementación recomendado

```text
1. Dashboard como centro de control  (impacto alto, esfuerzo medio)
2. UX de región y combates           (impacto alto, uso diario)
3. Inventario unificado              (impacto medio, esfuerzo bajo)
4. Pokédex: filtros y utilidad       (impacto medio, esfuerzo medio)
5. PWA: install + precache           (impacto medio, esfuerzo medio)
6. Cementerio mejorado               (impacto medio, esfuerzo medio)
7. Flujo de inicio wizard            (impacto alto para nuevos usuarios)
8. Accesibilidad y pulido            (impacto bajo-medio, esfuerzo bajo)
9. Auditoría de datos                (impacto medio, esfuerzo bajo)
10. Social y Dual Mode              (impacto alto, esfuerzo alto)
```

---

## Próximo paso

Elegí una o varias propuestas y las implemento. Si querés, podemos empezar por el Dashboard (punto 1) porque conecta todas las demás pantallas y da el mayor beneficio visual inmediato.
