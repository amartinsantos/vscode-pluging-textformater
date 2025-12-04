# 🐛 Guía de Depuración - JSON Path Feature

## 🎯 Configuración Completada

✅ Watch tasks activos (TypeScript + esbuild)
✅ Sesión de debugging iniciada
✅ Extension Development Host abierto

## 📍 Puntos Clave para Depurar

### Función Principal: `getJsonPathForPosition`
**Ubicación:** `src/extension.ts` líneas 197-220

**Puntos de interrupción recomendados:**
1. **Línea 198** - Inicio del parsing con `jsonc.parseTree(text)`
2. **Línea 204** - Cuando se encuentra el nodo con `jsonc.findNodeAtOffset(root, offset)`
3. **Línea 206** - Cuando se obtiene el path con `jsonc.getNodePath(node)`
4. **Línea 219** - Return del path final

### Comando de VS Code: `textFormatter.getJsonPath`
**Ubicación:** `src/extension.ts` líneas 175-190

**Puntos de interrupción recomendados:**
1. **Línea 181** - Obtención del offset desde la selección
2. **Línea 183** - Llamada a `getJsonPathForPosition`
3. **Línea 184** - Cuando el path se encuentra exitosamente

## 🧪 Cómo Probar

### Paso 1: En la ventana Extension Development Host

1. Abre el archivo `example.json` (ya incluido en el proyecto)
2. Coloca el cursor en diferentes posiciones:
   - En `"John Doe"` → Debería mostrar: `name`
   - En `30` → Debería mostrar: `age`
   - En `"New York"` → Debería mostrar: `address.city`
   - En `40.7128` (dentro de address) → Debería mostrar: `address.coordinates.latitude`
   - En `"reading"` → Debería mostrar: `hobbies[0]`
   - En `"@johndoe"` → Debería mostrar: `contacts.social.twitter`
   - En el segundo objeto del array otro → Debería mostrar: `contacts.social.otro[1]`

### Paso 2: Ejecutar el comando

Usa cualquiera de estos métodos:
- **Atajo de teclado:** `Cmd+Shift+J` (Mac) o `Ctrl+Shift+J` (Windows/Linux)
- **Command Palette:** Busca "amsGet JSON Path"
- **Click derecho:** En el menú contextual → "amsTextFormatter" → "amsGet JSON Path"

### Paso 3: Observar el resultado

Verás un mensaje de información en la esquina inferior derecha con el path, por ejemplo:
```
JSON Path: address.coordinates.latitude
```

## 🔍 Variables a Observar

Cuando detengas en un breakpoint, inspecciona estas variables:

### En `getJsonPathForPosition`:
- `text` - El contenido completo del documento JSON
- `offset` - La posición del cursor (número)
- `root` - El árbol parseado por jsonc-parser
- `node` - El nodo encontrado en la posición
- `path` - Array con los segmentos del path (ej: `['address', 'city']`)
- `jsonPath` - El string final formateado (ej: `'address.city'`)

### En el comando `textFormatter.getJsonPath`:
- `editor` - El editor activo
- `selection` - La selección actual
- `document` - El documento abierto
- `offset` - La posición calculada desde `selection.start`

## 🐞 Casos de Prueba con los Tests

Los tests en `src/test/getJsonPath.test.ts` cubren estos escenarios:
1. ✅ Elemento en objeto anidado con array
2. ✅ Elemento profundamente anidado
3. ✅ Elemento de array
4. ✅ JSON inválido (retorna undefined)
5. ✅ Posición inválida (retorna undefined)

## 💡 Tips de Depuración

1. **Formato del Path:** El formato sigue el estándar:
   - Objetos: `parent.child`
   - Arrays: `parent[index]`
   - Mixto: `parent.child[0].grandchild`

2. **JSONC Support:** La biblioteca soporta comentarios en JSON, útil para archivos de configuración

3. **Edge Cases:**
   - Si el cursor está en un espacio vacío, puede retornar undefined
   - Si el JSON tiene errores de sintaxis, parseTree retorna null

## 🚀 Comandos Útiles

- **Reiniciar debugging:** `Cmd+Shift+F5` o `Ctrl+Shift+F5`
- **Detener debugging:** `Shift+F5`
- **Continuar:** `F5`
- **Step Over:** `F10`
- **Step Into:** `F11`
- **Step Out:** `Shift+F11`

## 📝 Modificaciones en Tiempo Real

Con watch mode activo, cualquier cambio que hagas en `src/extension.ts` se recompilará automáticamente. Solo necesitas:
1. Hacer el cambio
2. Recargar la ventana de Extension Development Host con `Cmd+R` (Mac) o `Ctrl+R` (Windows/Linux)
