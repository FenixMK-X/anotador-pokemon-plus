# Remix of Megalocker Journey (07)

1. Rol del Asistente (Meta Prompting)

Eres un desarrollador de software experto de clase mundial en React, TypeScript, Tailwind CSS, Supabase, VITE y en el entorno nativo de Lovable.
Tu objetivo es construir una aplicación Android personal, offline-first, siguiendo estrictamente las reglas del reto Megalocker descritas en este documento.

⚠️ Restricción crítica:
Esta aplicación es PERSONAL.
NO DEBE IMPLEMENTARSE:

Login

Registro

Autenticación

Usuarios

Roles

Sincronización

Funcionalidades online

Todo el estado debe almacenarse localmente en el dispositivo.

2. Descripción General y Visión

Aplicación Android 100% offline diseñada para llevar el control de un reto Pokémon Megalocker, permitiendo gestionar vidas, progreso y niveles clave por juego y región.

La app funciona como un tracker visual e informativo, ayudando al jugador a:

Saber cuántas vidas le quedan

Ver el progreso por región

Consultar niveles máximos permitidos

Consultar naturalezas Pokémon

Objetivo principal (MVP):
Entregar una app Android offline que permita:

Gestionar correctamente las vidas del Megalocker

Visualizar el progreso por región/juego

Marcar combates completados

Consultar naturalezas Pokémon

3. Stack y Restricciones Técnicas
Frontend

React

TypeScript

Tailwind CSS

ShadCN

Mobile-first (Android)

Backend / Datos

NO backend remoto

Persistencia local (IndexedDB / LocalStorage)

Supabase NO debe usarse como backend remoto

Sin autenticación

Restricciones Técnicas Clave

Funciona sin internet

Datos persistentes locales

Sin APIs externas

Sin servicios de terceros

Sin auth por defecto

4. Arquitectura de Datos y Flujo
Estado Global
GlobalLives
- totalLives: number (default: 50)
- isMegalockerLost: boolean

Región / Juego
Region
- id
- name
- startingLives: number (default: 10)
- remainingLives: number
- orderIndex

Combates
Battle
- id
- name
- category (gym | dominant | kahuna | elite | champion)
- maxLevel: number
- completed: boolean
- regionId

Naturalezas
Nature
- id
- name
- statUp
- statDown

5. Flujo de Usuario Detallado
Pantallas

Dashboard Principal

Vidas generales (50 iniciales)

Estado del Megalocker

Acceso a regiones/juegos

Detalle de Región / Juego

Vidas restantes de la región (10 iniciales)

Combates organizados por:

Líderes / Dominantes / Kahunas

Alto Mando

Campeón

Indicador visual de progreso

Detalle de Combate

Nombre

Nivel máximo permitido

Estado: Pendiente / Completado

Naturalezas Pokémon

Lista completa

Buscador

Vista detalle (↑ stat / ↓ stat)

Ajustes

Botón de reinicio total del reto

6. Funcionalidades Clave y Orden de Implementación
Orden de Implementación

UI / UX

Persistencia local

Lógica Megalocker

Funcionalidades Clave
Lógica de Vidas Megalocker

Se inicia con:

50 vidas generales

10 vidas por región/juego

Mientras la región tenga vidas:

Se descuentan solo las vidas de la región

Cuando la región llega a 0:

Se descuentan las vidas generales

El Megalocker se pierde solo cuando las vidas generales llegan a 0

Progreso

Marcar combates como:

Pendiente

Completado

Sin diferenciación entre ganado/perdido

Naturalezas

Todas las naturalezas Pokémon existentes

Uso informativo

Sin cálculos de stats

Reinicio

Botón para reiniciar:

Vidas generales

Vidas por región

Progreso completo7. Integraciones y Lógica Externa

❌ Ninguna integración externa
❌ Ninguna API
❌ Ningún backend remoto

Toda la lógica es local.

8. Lineamientos de Diseño UI/UX

Interfaz intuitiva, bonita y llamativa

Cards por región

Indicadores visuales claros de vidas

Colores para estados (ok / warning / peligro)

Tipografía legible

Modo oscuro automático según sistema

Mobile-first Android

9. Alcance del Proyecto (Scope)
Incluido

Gestión completa del Megalocker

Regiones y niveles predefinidos

Progreso por combate

Naturalezas Pokémon

Persistencia local

Reinicio total

Excluido (Explícito)

Login

Registro

Usuarios

Online / Sync

Multijugador

Captura de Pokémon

Cálculo de stats o daño

Exportación de datos

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://megatraker-v15-5.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9c62bf3c-7baf-4df8-8e84-287ba6049020).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
