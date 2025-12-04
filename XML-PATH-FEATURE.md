# 🆕 Nueva Funcionalidad: XML Path - v0.0.2

## ✨ Descripción

La extensión **amsTextFormatter** ahora incluye soporte para obtener rutas XPath de elementos seleccionados en archivos XML, similar a la funcionalidad JSON Path.

## 🎯 Características

### XML Path Feature
- ✨ **Comando**: `amsGet XML Path`
- ⌨️ **Atajo de teclado**: 
  - Mac: `Cmd+Shift+X`
  - Windows/Linux: `Ctrl+Shift+X`
- 🎯 **Funcionalidad**: Obtiene el XPath del elemento donde está posicionado el cursor
- 📋 **Formato de salida**: XPath estándar (ej: `/root/user/address/city`)
- 🔧 **Parser**: `fast-xml-parser` v4.5.0
- 📚 **Soporte para**:
  - Elementos anidados profundamente
  - Elementos con atributos
  - Múltiples elementos hermanos con el mismo nombre
  - Estructuras XML complejas

## 📥 Instalación

La funcionalidad está incluida en la versión 0.0.2 de la extensión. Para usarla:

1. Instala o actualiza la extensión a la versión 0.0.2
2. Abre cualquier archivo XML
3. Usa el comando o atajo de teclado

## 🎯 Uso

### Método 1: Atajo de Teclado (Recomendado)
1. Abre un archivo XML (ej: `test-xml-path.xml`)
2. Coloca el cursor en cualquier elemento o contenido
3. Presiona **`Cmd+Shift+X`** (Mac) o **`Ctrl+Shift+X`** (Windows/Linux)
4. Verás un mensaje con el XPath: `XML Path: /root/user/name`

### Método 2: Command Palette
1. Abre un archivo XML
2. Coloca el cursor en cualquier posición
3. Abre Command Palette (`Cmd+K Cmd+P` o `Ctrl+K Ctrl+P`)
4. Busca "amsGet XML Path"
5. Presiona Enter

### Método 3: Menú Contextual
1. Abre un archivo XML
2. Coloca el cursor en cualquier posición
3. Click derecho
4. Selecciona "amsTextFormatter" → "amsGet XML Path"

## 📝 Ejemplos de Uso

Con este XML (`test-xml-path.xml`):

```xml
<?xml version="1.0" encoding="UTF-8"?>
<root>
    <user id="1">
        <name>John Doe</name>
        <age>30</age>
        <address>
            <street>123 Main St</street>
            <city>New York</city>
            <coordinates>
                <latitude>40.7128</latitude>
                <longitude>-74.0060</longitude>
            </coordinates>
        </address>
        <hobbies>
            <hobby>reading</hobby>
            <hobby>coding</hobby>
            <hobby>gaming</hobby>
        </hobbies>
    </user>
</root>
```

### Resultados según posición del cursor:

| Cursor en | XPath Retornado |
|-----------|----------------|
| `John Doe` | `/root/user/name` |
| `30` | `/root/user/age` |
| `123 Main St` | `/root/user/address/street` |
| `New York` | `/root/user/address/city` |
| `40.7128` | `/root/user/address/coordinates/latitude` |
| `-74.0060` | `/root/user/address/coordinates/longitude` |
| `reading` (primer hobby) | `/root/user/hobbies/hobby[1]` |
| `coding` (segundo hobby) | `/root/user/hobbies/hobby[2]` |
| `gaming` (tercer hobby) | `/root/user/hobbies/hobby[3]` |

## 🆚 Comparación: JSON Path vs XML Path

| Aspecto | JSON Path | XML Path |
|---------|-----------|----------|
| **Formato** | Dot notation | XPath |
| **Ejemplo simple** | `user.name` | `/root/user/name` |
| **Arrays/Listas** | `hobbies[0]` | `/hobbies/hobby[1]` |
| **Atajo** | `Cmd+Shift+J` | `Cmd+Shift+X` |
| **Parser** | jsonc-parser | fast-xml-parser |
| **Soporta comentarios** | ✅ (JSONC) | ✅ (XML comments) |

## 🔧 Características Técnicas

### Implementación
- **Función principal**: `getXmlPathForPosition(text: string, offset: number): string | undefined`
- **Algoritmo**:
  1. Analiza el texto XML antes y después del cursor
  2. Identifica tags de apertura y cierre
  3. Construye un stack de elementos abiertos
  4. Genera el XPath basado en la jerarquía
  5. Maneja índices para elementos hermanos del mismo tipo

### Manejo de Casos Especiales
- ✅ **Elementos con atributos**: Se ignoran para el path pero se procesan correctamente
- ✅ **Elementos repetidos**: Se añade índice automáticamente (ej: `hobby[2]`)
- ✅ **Espacios y formato**: Funciona con cualquier formato de indentación
- ✅ **XML con declaración**: Maneja correctamente `<?xml version="1.0"?>`
- ✅ **Elementos auto-cerrados**: Soporta tags como `<br/>`

## 🧪 Tests Incluidos

La funcionalidad incluye tests unitarios completos en `src/test/getXmlPath.test.ts`:

- ✅ Elementos simples
- ✅ Elementos anidados
- ✅ Elementos profundamente anidados
- ✅ Elementos con atributos
- ✅ Múltiples elementos hermanos
- ✅ Posiciones inválidas
- ✅ Posiciones fuera de elementos

## 🚀 Comandos Disponibles

### Todos los atajos de la extensión:

| Comando | Mac | Windows/Linux |
|---------|-----|---------------|
| UPPERCASE | `Cmd+Shift+U` | `Ctrl+Shift+U` |
| lowercase | `Cmd+Shift+L` | `Ctrl+Shift+L` |
| Title Case | `Cmd+Shift+T` | `Ctrl+Shift+T` |
| camelCase | `Cmd+Shift+C` | `Ctrl+Shift+C` |
| snake_case | `Cmd+Shift+S` | `Ctrl+Shift+S` |
| kebab-case | `Cmd+Shift+K` | `Ctrl+Shift+K` |
| Remove Extra Spaces | `Cmd+Shift+R` | `Ctrl+Shift+R` |
| Trim Lines | `Cmd+Shift+M` | `Ctrl+Shift+M` |
| Reverse Text | `Cmd+Shift+V` | `Ctrl+Shift+V` |
| Format Object Structure | `Cmd+Shift+O` | `Ctrl+Shift+O` |
| **Get JSON Path** | **`Cmd+Shift+J`** | **`Ctrl+Shift+J`** |
| **Get XML Path** | **`Cmd+Shift+X`** ⭐ NUEVO | **`Ctrl+Shift+X`** ⭐ NUEVO |

## 💡 Mnemotécnicos

- **J = JSON** → Para obtener rutas JSON
- **X = XML** → Para obtener rutas XML

## 🐛 Troubleshooting

### El XPath no se muestra
- Asegúrate de que el cursor esté dentro de un elemento XML
- Verifica que el XML esté bien formado
- Intenta colocar el cursor en el contenido de un tag, no en el tag mismo

### El XPath parece incorrecto
- La funcionalidad puede tener limitaciones con XML muy complejo
- Los índices de elementos hermanos se calculan basándose en elementos no cerrados
- Para XML con formato complejo, verifica manualmente el path

### El comando no aparece
- Recarga VS Code después de instalar la extensión
- Verifica que estás en un archivo con extensión `.xml`
- Prueba usando el Command Palette en lugar del atajo

## 📚 Archivos de Ejemplo

La extensión incluye archivos de ejemplo para probar:

1. **`test-xml-path.xml`** - Archivo completo con diferentes estructuras:
   - Elementos simples
   - Elementos anidados
   - Elementos con atributos
   - Listas de elementos repetidos
   - Estructuras complejas

2. **`test-json-path.json`** - Para comparar con la funcionalidad JSON

## 🔄 Próximas Mejoras

Posibles mejoras futuras:
- [ ] Soporte para namespaces XML
- [ ] Copiar XPath al portapapeles automáticamente
- [ ] Mostrar atributos en el path (ej: `/user[@id="1"]`)
- [ ] Soporte para XPath con predicados
- [ ] Highlight del elemento correspondiente al path

## 📖 Recursos Adicionales

- [XPath Tutorial](https://www.w3schools.com/xml/xpath_intro.asp)
- [fast-xml-parser Documentation](https://github.com/NaturalIntelligence/fast-xml-parser)
- [XML Specification](https://www.w3.org/TR/xml/)

---

**¡Disfruta de la nueva funcionalidad XML Path!** 🎉

Para más información sobre otras funcionalidades, consulta:
- `VSIX-PACKAGE-INFO.md` - Información del paquete
- `DEBUG-GUIDE.md` - Guía de depuración
- `CHANGELOG.md` - Historial de cambios
