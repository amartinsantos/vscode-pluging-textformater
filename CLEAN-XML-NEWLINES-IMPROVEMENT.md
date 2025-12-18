# 🔄 Mejora de cleanXML - Soporte para Newlines

## 📋 Resumen de la Mejora

### ✨ Nueva Funcionalidad Añadida
Además de convertir códigos Unicode (`\u####`), ahora **cleanXML** también convierte secuencias de escape de nueva línea:
- `\n` → LF (Line Feed - Unix/Linux/Mac)
- `\r\n` → CRLF (Carriage Return + Line Feed - Windows)
- `\r` → CR (Carriage Return - old Mac)

---

## 🔧 Cambios en el Código

### Función Actualizada

**Antes:**
```typescript
cleanXML: (text: string) => {
    // Convert Unicode escape sequences (\u####) to their corresponding characters
    return text.replace(/\\u([0-9a-fA-F]{4})/g, (match, hex) => {
        return String.fromCharCode(parseInt(hex, 16));
    });
}
```

**Después:**
```typescript
cleanXML: (text: string) => {
    // Convert Unicode escape sequences (\u####) to their corresponding characters
    let result = text.replace(/\\u([0-9a-fA-F]{4})/g, (match, hex) => {
        return String.fromCharCode(parseInt(hex, 16));
    });
    
    // Convert escape sequences for newlines and carriage returns
    result = result.replace(/\\r\\n/g, '\r\n'); // CRLF (Windows)
    result = result.replace(/\\n/g, '\n');       // LF (Unix/Mac)
    result = result.replace(/\\r/g, '\r');       // CR (old Mac)
    
    return result;
}
```

---

## 🎯 Funcionamiento

### Proceso de Conversión en 2 Pasos

#### Paso 1: Conversión de Unicode Escapes
```typescript
text.replace(/\\u([0-9a-fA-F]{4})/g, (match, hex) => {
    return String.fromCharCode(parseInt(hex, 16));
});
```
- Convierte `\u003c` → `<`
- Convierte `\u003e` → `>`
- Convierte todos los `\u####` a caracteres

#### Paso 2: Conversión de Newline Escapes (En orden específico)
```typescript
result = result.replace(/\\r\\n/g, '\r\n'); // 1. CRLF primero
result = result.replace(/\\n/g, '\n');       // 2. LF después
result = result.replace(/\\r/g, '\r');       // 3. CR al final
```

### ⚠️ Orden Crítico de Procesamiento

**¿Por qué `\r\n` debe procesarse primero?**

Si procesáramos `\n` antes que `\r\n`:
```
Texto original: "Line1\r\nLine2"

❌ Orden incorrecto:
1. \n → \n: "Line1\r\nLine2" (convierte el \n dentro de \r\n)
2. \r\n → \r\n: Ahora tenemos "Line1\r\n\nLine2" (¡línea extra!)

✅ Orden correcto:
1. \r\n → \r\n: "Line1\r\nLine2" (convierte la secuencia completa)
2. \n → \n: No hay más \n individuales
3. \r → \r: No hay más \r individuales
```

---

## 📊 Ejemplos de Conversión

### Ejemplo 1: XML con Newlines Escapados
**Entrada:**
```
\u003c?xml version\u003d\u00271.0\u0027?\u003e\n\u003croot\u003e\n  \u003cchild\u003eValue\u003c/child\u003e\n\u003c/root\u003e
```

**Salida:**
```xml
<?xml version='1.0'?>
<root>
  <child>Value</child>
</root>
```

### Ejemplo 2: Texto con CRLF (Windows)
**Entrada:**
```
Line 1\r\nLine 2\r\nLine 3
```

**Salida:**
```
Line 1
Line 2
Line 3
```
(Con terminaciones de línea Windows CRLF)

### Ejemplo 3: Mezcla de Todo
**Entrada:**
```
\u003cdata\u003e\r\nWindows line\r\nUnix line\n\u003c/data\u003e
```

**Salida:**
```xml
<data>
Windows line
Unix line
</data>
```

---

## 🧪 Nuevos Tests Añadidos

### 6 Tests Adicionales para Newlines

```typescript
test('Should convert \\n escape sequence to newline character', () => {
    const input = 'Line 1\\nLine 2\\nLine 3';
    const expected = 'Line 1\nLine 2\nLine 3';
    const result = cleanXML(input);
    assert.strictEqual(result, expected);
});

test('Should convert \\r\\n escape sequence to CRLF', () => {
    const input = 'Line 1\\r\\nLine 2\\r\\nLine 3';
    const expected = 'Line 1\r\nLine 2\r\nLine 3';
    const result = cleanXML(input);
    assert.strictEqual(result, expected);
});

test('Should convert \\r escape sequence to carriage return', () => {
    const input = 'Line 1\\rLine 2\\rLine 3';
    const expected = 'Line 1\rLine 2\rLine 3';
    const result = cleanXML(input);
    assert.strictEqual(result, expected);
});

test('Should handle mixed Unicode escapes and newline escapes', () => {
    const input = '\\u003croot\\u003e\\n  \\u003cchild\\u003eValue\\u003c/child\\u003e\\n\\u003c/root\\u003e';
    const expected = '<root>\n  <child>Value</child>\n</root>';
    const result = cleanXML(input);
    assert.strictEqual(result, expected);
});

test('Should handle \\r\\n before converting individual \\n', () => {
    const input = 'Windows\\r\\nUnix\\nMixed\\r\\nAgain';
    const expected = 'Windows\r\nUnix\nMixed\r\nAgain';
    const result = cleanXML(input);
    assert.strictEqual(result, expected);
});
```

### Total de Tests: 18
- Tests de Unicode: 12 ✅
- Tests de Newlines: 6 ✅ (NUEVO)

---

## 📝 Documentación Actualizada

### README.md
```markdown
**Common Conversions:**
- `\u003c` → `<` (less than)
- `\u003e` → `>` (greater than)
- `\n` → newline (LF)
- `\r\n` → CRLF (Windows)
- `\r` → carriage return (CR)

**Features:**
- ✅ Converts all standard Unicode escapes (`\u####`)
- ✅ Converts escape sequences for newlines (`\n`, `\r\n`, `\r`)
- ✅ Supports both uppercase and lowercase hex
- ✅ Works with selected text or entire document
```

### CHANGELOG.md
```markdown
## [0.0.4] - 2025-12-18

### Added
- **Clean XML Feature**: Convert Unicode escapes and newline characters
  - Converts Unicode escapes like `\u003c` to `<`
  - Converts escape sequences: `\n` → LF, `\r\n` → CRLF, `\r` → CR
  - Includes 18 comprehensive unit tests
```

---

## 🎯 Casos de Uso Mejorados

### 1. Logs de Aplicaciones
**Antes:** 
```
[ERROR] XML parse failed\nLine 1: \u003ctag\u003e\nLine 2: invalid
```

**Después (con Cmd+Shift+W):**
```
[ERROR] XML parse failed
Line 1: <tag>
Line 2: invalid
```

### 2. Respuestas de APIs
Muchas APIs devuelven JSON/XML con caracteres escapados y newlines codificados:

**Antes:**
```json
{
  "xml": "\u003c?xml version\u003d\u00271.0\u0027?\u003e\n\u003cdata\u003etest\u003c/data\u003e"
}
```

**Después:**
```json
{
  "xml": "<?xml version='1.0'?>
<data>test</data>"
}
```

### 3. Archivos de Configuración
Archivos YAML/JSON con contenido XML escapado:

**Antes:**
```yaml
template: "<html>\n  <body>\n    <p>Test</p>\n  </body>\n</html>"
```

**Después:**
```yaml
template: "<html>
  <body>
    <p>Test</p>
  </body>
</html>"
```

---

## 🔍 Comparación: Antes vs Después

### Capacidades de Conversión

| Tipo de Escape | Antes v0.0.4 inicial | Después (mejorado) |
|----------------|---------------------|-------------------|
| `\u003c` → `<` | ✅ | ✅ |
| `\u003e` → `>` | ✅ | ✅ |
| `\u####` (cualquiera) | ✅ | ✅ |
| `\n` → LF | ❌ | ✅ |
| `\r\n` → CRLF | ❌ | ✅ |
| `\r` → CR | ❌ | ✅ |
| Orden correcto | N/A | ✅ |

### Tests

| Categoría | Antes | Después |
|-----------|-------|---------|
| Tests Unicode | 12 | 12 |
| Tests Newlines | 0 | 6 |
| **Total** | **12** | **18** |

---

## 🚀 Beneficios de la Mejora

### 1. Mayor Utilidad
- Ahora limpia más tipos de escapes en un solo comando
- No necesitas herramientas adicionales para newlines

### 2. Mejor Experiencia
- Un solo shortcut (`Cmd+Shift+W`) para todo
- Más rápido y eficiente

### 3. Más Casos de Uso
- Logs con newlines escapados
- Respuestas de APIs con contenido multi-línea
- Archivos de configuración con templates

### 4. Compatibilidad Multi-plataforma
- Soporta line endings de Windows (CRLF)
- Soporta line endings de Unix/Mac (LF)
- Soporta old Mac (CR)

---

## 📋 Checklist de Cambios

- [x] Actualizada función `cleanXML` en `extension.ts`
- [x] Añadidas conversiones de `\r\n`, `\n`, `\r`
- [x] Orden correcto de procesamiento (CRLF primero)
- [x] Actualizada función helper en tests
- [x] Añadidos 6 nuevos tests para newlines
- [x] Actualizado README.md con nuevas conversiones
- [x] Actualizado CHANGELOG.md
- [x] Actualizado CLEAN-XML-FEATURE.md
- [x] Compilación exitosa sin errores
- [x] Total de 18 tests

---

## 🎯 Ejemplo en example_html.xml

**Archivo Original:**
```
\u003c?xml version\u003d\u00271.0\u0027 encoding\u003d\u0027utf-8\u0027?\u003e\n\u003cSaa:DataPDU...
```

**Después de aplicar Cmd+Shift+W:**
```xml
<?xml version='1.0' encoding='utf-8'?>
<Saa:DataPDU xmlns:Saa="urn:swift:saa:xsd:saa.2.0"...
```

¡Todo el archivo se limpia con caracteres legibles Y con saltos de línea correctos!

---

## ✅ Resultado Final

### Funcionalidad Completa de cleanXML

1. **Conversión de Unicode Escapes**
   - `\u####` → Caracteres ASCII/Unicode
   - Soporta 4 dígitos hexadecimales
   - Mayúsculas y minúsculas

2. **Conversión de Newline Escapes** (NUEVO)
   - `\r\n` → CRLF (Windows)
   - `\n` → LF (Unix/Mac)
   - `\r` → CR (old Mac)
   - Orden correcto de procesamiento

3. **Características Generales**
   - Un solo comando: `Cmd+Shift+W`
   - Texto seleccionado o documento completo
   - Menú contextual integrado
   - 18 tests unitarios

---

## 🎉 ¡Mejora Completada!

La funcionalidad **cleanXML** ahora es mucho más potente y versátil.

**Para probar:**
1. Abre `example_html.xml`
2. Presiona `Cmd+Shift+W`
3. ¡Disfruta del XML completamente limpio con newlines correctos!

**Estado:** ✅ Completado y Mejorado
**Versión:** 0.0.4
**Fecha:** 18 de diciembre de 2025
