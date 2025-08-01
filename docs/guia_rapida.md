# Guía Rápida - Automatizar HIS-MINSA

## 🚀 Inicio Rápido

### 1. Preparación
1. Inicia sesión en HIS-MINSA
2. Navega al formulario de registro
3. Ingresa manualmente el **DÍA** y **DNI**
4. Presiona **TAB** para cargar datos del paciente

### 2. Abrir Consola
- Windows/Linux: `F12` o `Ctrl + Shift + I`
- Mac: `Cmd + Option + I`
- Selecciona la pestaña **Console**

### 3. Usar el Script

#### Opción A: Script Simple
```javascript
// Pega el contenido de scripts/ingreso_simple.js
// El script se ejecuta automáticamente
```

#### Opción B: Script Personalizable
```javascript
// Pega el contenido de scripts/ingreso_personalizable.js
// Luego ejecuta:
cargarLaboratorio();  // O cualquier otro ejemplo
ingresarDiagnosticos();
guardarRegistro();
```

#### Opción C: Desde Archivo JSON
```javascript
// Pega el contenido de scripts/ingreso_json.js
// Luego ejecuta:
cargarDesdeArchivo();  // Selecciona tu archivo JSON
```

## 📝 Ejemplos Comunes

### Laboratorio (82270)
```javascript
diagnosticos = [
    { codigo: "82270", tipo: "D", lab: null },
    { codigo: "82270", tipo: "D", lab: "N" },
    { codigo: "99402.08", tipo: "D", lab: "1" }
];
```

### Triglicéridos (84152)
```javascript
diagnosticos = [
    { codigo: "84152", tipo: "D", lab: null },
    { codigo: "84152", tipo: "D", lab: "N" },
    { codigo: "99402.08", tipo: "D", lab: "1" }
];
```

### Hipertensión y otros
```javascript
diagnosticos = [
    { codigo: "I10X", tipo: "D", lab: "1" },
    { codigo: "M542", tipo: "D", lab: null },
    { codigo: "R51X", tipo: "D", lab: null }
];
```

## ⌨️ Atajos Útiles

- `Shift + 1` - Nueva fila de diagnóstico
- `Shift + Z` - Campo LAB
- `Shift + A` - Guardar registro
- `Tab` - Navegar campos
- `Enter` - Confirmar

## ❓ Solución de Problemas

### "GridView no encontrado"
- Verifica estar en la pantalla correcta
- Ejecuta `verificarElementos()` para diagnóstico

### "Campo LAB no funciona"
- Algunos diagnósticos no tienen campo LAB
- Verifica que el código permita LAB

### "Error al guardar"
- Verifica todos los campos obligatorios
- Intenta guardar manualmente con Shift+A

## 🔍 Verificación

Antes de ejecutar, verifica elementos:
```javascript
verificarElementos();
// Debe mostrar:
// • GridView presente: ✓
// • GridPanel presente: ✓
// • Filas en tabla: [número]
```

## 💡 Tips

1. **Velocidad**: Si hay errores, aumenta los tiempos de espera en el código
2. **Múltiples pacientes**: Guarda después de cada paciente
3. **Verificación**: Revisa los datos antes de guardar
4. **Backup**: Ten una copia de tus datos JSON

## 📞 Soporte

¿Problemas? Crea un issue en:
https://github.com/alexissgc90/automatizar-hisminsa/issues