# Automatizar HIS-MINSA

Scripts para automatizar el ingreso de diagnósticos en el sistema HIS-MINSA usando JavaScript en la consola del navegador.

## 🚀 Características

- Ingreso automático de códigos CIE-10
- Soporte para tipos de diagnóstico (D, P, R)
- Ingreso de valores LAB
- Compatible con el formato JSON exportado del sistema
- Ejecución directa desde la consola del navegador

## 📋 Requisitos

- Navegador web moderno (Chrome, Firefox, Edge)
- Acceso al sistema HIS-MINSA
- Datos del paciente en formato JSON o manual

## 🛠️ Instalación

1. Clona este repositorio:
```bash
git clone https://github.com/alexissgc90/automatizar-hisminsa.git
cd automatizar-hisminsa
```

2. No requiere instalación adicional - los scripts se ejecutan directamente en la consola del navegador.

## 📖 Uso

### Método 1: Script Simple (Ingreso Directo)

1. Ingresa al sistema HIS-MINSA
2. Navega hasta el formulario de registro
3. Ingresa manualmente el **DÍA** y **DNI** del paciente
4. Presiona **TAB** para cargar los datos del paciente
5. Abre la consola del navegador (F12)
6. Copia y pega el contenido de `scripts/ingreso_simple.js`
7. Modifica los diagnósticos según necesites
8. Presiona Enter para ejecutar

### Método 2: Script con JSON (Carga desde Archivo)

1. Sigue los pasos 1-5 del método anterior
2. Copia y pega el contenido de `scripts/ingreso_json.js`
3. Ejecuta:
```javascript
cargarDesdeArchivo()  // Te permitirá seleccionar un archivo JSON
```

### Método 3: Script Personalizado

Para casos específicos, puedes usar el script personalizable:

```javascript
// Ejemplo de uso
const diagnosticos = [
    { codigo: "84152", tipo: "D", lab: null },
    { codigo: "84152", tipo: "D", lab: "N" },
    { codigo: "99402.08", tipo: "D", lab: "1" }
];

// Ejecuta el ingreso
ingresarDiagnosticosEspecificos();
```

## 📝 Formato JSON

El sistema acepta archivos JSON con la siguiente estructura:

```json
{
  "fecha_exportacion": "2025-06-06T02:03:59.742Z",
  "dia_his": "23",
  "fecha_atencion": "2025-05-24",
  "total_pacientes": 1,
  "pacientes": [
    {
      "dni": "12345678",
      "nombre": "NOMBRE DEL PACIENTE",
      "edad": "45",
      "diagnosticos": [
        {
          "codigo": "I10X",
          "descripcion": "Hipertension Esencial",
          "tipo": "D",
          "lab": "1"
        }
      ]
    }
  ]
}
```

## 🔧 Funciones Disponibles

### Funciones Principales

- `ingresarDiagnosticosEspecificos()` - Ingresa los diagnósticos definidos en el array
- `cargarDesdeArchivo()` - Permite cargar un archivo JSON
- `ingresarPacienteJSON(datos)` - Ingresa diagnósticos de un paciente específico
- `guardarRegistro()` - Guarda el registro actual (Shift+A)

### Funciones de Verificación

- `verificarElementos()` - Verifica que los elementos necesarios estén presentes

## ⌨️ Atajos de Teclado HIS-MINSA

- `Shift + 1` - Agregar nueva fila de diagnóstico
- `Shift + Z` - Ir al campo LAB
- `Shift + A` - Guardar registro
- `Enter` - Confirmar selección
- `Tab` - Navegar entre campos

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea tu rama de características (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## ⚠️ Aviso Legal

Este proyecto es una herramienta de automatización para uso personal. Asegúrate de:
- Verificar todos los datos antes de guardar
- Cumplir con las políticas de tu institución
- Usar responsablemente la herramienta

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 👤 Autor

**Alexis SGC**
- GitHub: [@alexissgc90](https://github.com/alexissgc90)

## 🙏 Agradecimientos

- Sistema HIS-MINSA
- Comunidad de desarrolladores

---

**Nota:** Este proyecto no está afiliado oficialmente con MINSA. Es una herramienta independiente desarrollada para facilitar el trabajo del personal de salud.