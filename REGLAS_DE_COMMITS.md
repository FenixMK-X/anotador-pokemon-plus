# Reglas de Commits y Pushes

Para mantener un historial limpio y comprensible (por ejemplo, al verlo en GitHub), todos los commits que se realicen deben seguir estrictamente este estándar:

## 1. Mensajes Concisos y Específicos
El mensaje del commit debe ser corto, directo e indicar de forma general qué parte del sistema o módulo se vio afectada, evitando listas gigantescas ("chorizos") de cosas técnicas.

* **✅ Correcto:** `Cambio en el módulo de Ajustes` o `Modificación de interfaz en la vista principal`
* **❌ Incorrecto:** `Update src/pages/Settings.tsx, src/components/ui/button.tsx, fix padding, move div...`

## 2. Identificación de Autoría
Se debe dejar constancia de quién originó o realizó el cambio, agregándolo al final del mensaje del commit.

* **Ejemplo de commit completo:**
  ```
  Mejora en la interfaz del módulo de Pokédex
  
  Autor: Antigravity (IA)
  ```

## 3. Notificación en el Chat
Siempre que el agente realice un commit y push de forma automática, **deberá dejar registro en el chat**, informando al usuario el mensaje exacto que se subió y explicitando quién hizo el commit, para que cualquiera que lea el registro sepa qué sucedió y quién lo ejecutó.
