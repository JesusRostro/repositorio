# PowerShell Command Center - Manual Interactivo

## 🚨 Problemas Identificados y Soluciones

### Problemas Principales:

1. **Error de CORS**: Al abrir directamente desde archivos, el navegador bloquea la carga de `commands-data.js`
2. **Función copyCommand rota**: Usaba `event.target` sin parámetro `event`
3. **Problemas de codificación**: Caracteres especiales mal codificados en `commands-data.js`
4. **Referencias no definidas**: Uso de `PowerCommand` antes de inicializar

### ✅ Soluciones Aplicadas:

1. **Servidor web incluido** (`servidor.js`) para evitar problemas de CORS
2. **Función copyCommand corregida** con parámetro event
3. **Código mejorado** con validaciones y respaldo de datos temporales
4. **Terminal mejorada** que funciona sin dependencias externas

## 🚀 Instrucciones de Uso

### Opción 1: Usar el servidor Node.js (Recomendado)

1. **Instalar Node.js** (si no lo tienes):
   ```bash
   # Descarga desde: https://nodejs.org/
   ```

2. **Iniciar el servidor**:
   ```bash
   node servidor.js
   ```

3. **Abrir el navegador**:
   ```
   http://localhost:8000
   ```

### Opción 2: Usar Python (Alternativa)

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

### Opción 3: Abrir directamente (Con limitaciones)

1. Usa **Firefox** (tiene políticas de CORS más permisivas)
2. Abre `correcciones.html` en lugar de `index.html`
3. **Limitaciones**: Algunas funciones pueden no funcionar correctamente

## 📁 Estructura de Archivos

```
repositorio/
├── index.html              # Archivo original (con errores)
├── correcciones.html       # Versión corregida
├── commands-data.js        # Base de datos de comandos
├── servidor.js            # Servidor web Node.js
├── ANALISIS_ERRORES.md    # Análisis detallado de errores
└── README.md              # Este archivo
```

## 🎯 Características

- **Buscador de comandos** PowerShell con filtros por categoría
- **Terminal simulada** interactiva con comandos básicos
- **Ejemplos y documentación** para cada comando
- **Copiar al portapapeles** con un clic
- **Estadísticas** de uso en tiempo real
- **Diseño responsive** con tema oscuro

## 🔧 Comandos Disponibles en la Terminal

| Comando | Alias | Descripción |
|---------|--------|-------------|
| Get-Help | help, man | Ayuda sobre comandos |
| Get-Command | gcm | Busca comandos disponibles |
| Get-Process | gps, ps | Muestra procesos |
| Get-Service | gsv | Muestra servicios |
| Get-ChildItem | gci, dir, ls | Lista archivos |
| Set-Location | cd, sl | Cambia directorio |
| Get-Location | pwd, gl | Muestra directorio actual |

## 🐛 Solución de Problemas

### Error: "No se puede cargar commands-data.js"
**Solución**: Usa el servidor web incluido.

### Error: "event is not defined" en copyCommand
**Solución**: Usa `correcciones.html` que tiene la función corregida.

### Caracteres extraños (�)
**Solución**: Los archivos deben estar en codificación UTF-8.

## 📝 Notas Importantes

- **El archivo original `index.html` tiene errores** - usa `correcciones.html`
- **Siempre usa un servidor web** para evitar problemas de CORS
- **La base de datos `commands-data.js` debe estar en UTF-8**
- **Prueba en Chrome/Edge/Firefox** para mejor compatibilidad

## 🚀 Próximos Pasos

1. Corregir la codificación de caracteres en `commands-data.js`
2. Agregar más comandos PowerShell a la base de datos
3. Implementar más funciones de la terminal simulada
4. Agregar pruebas unitarias
5. Optimizar el rendimiento

## 📞 Soporte

Si encuentras más errores después de aplicar estas correcciones:

1. Abre las herramientas de desarrollo (F12)
2. Mira la consola para ver errores
3. Reporta el error con el mensaje exacto
4. Incluye el navegador y versión que estás usando

---

**✅ Última actualización**: Correcciones aplicadas y servidor incluido