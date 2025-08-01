# Instrucciones para subir a GitHub

## Pasos para subir el proyecto a tu repositorio

### 1. Abre una terminal o Git Bash en la carpeta del proyecto

```bash
cd /mnt/c/Users/Alexis/Downloads/Automatizar-His/automatizar-hisminsa
```

### 2. Configura el repositorio remoto

```bash
git remote add origin https://github.com/alexissgc90/automatizar-hisminsa.git
```

### 3. Verifica el estado de los archivos

```bash
git status
```

### 4. Agrega todos los archivos al staging

```bash
git add .
```

### 5. Crea el primer commit

```bash
git commit -m "Initial commit: Scripts para automatizar ingreso de diagnósticos en HIS-MINSA"
```

### 6. Cambia a la rama main (si es necesario)

```bash
git branch -M main
```

### 7. Sube los archivos a GitHub

```bash
git push -u origin main
```

### 8. Si te pide credenciales

- **Usuario**: Tu nombre de usuario de GitHub (alexissgc90)
- **Contraseña**: Tu token de acceso personal (no tu contraseña de GitHub)

### Para crear un token de acceso personal (si no tienes uno):

1. Ve a GitHub.com → Settings → Developer settings → Personal access tokens
2. Click en "Generate new token (classic)"
3. Dale un nombre descriptivo
4. Selecciona los permisos necesarios (al menos "repo")
5. Genera el token y cópialo

## Estructura del proyecto subido:

```
automatizar-hisminsa/
├── README.md                    # Documentación principal
├── LICENSE                      # Licencia MIT
├── .gitignore                   # Archivos ignorados
├── scripts/                     # Scripts principales
│   ├── ingreso_simple.js       # Script básico
│   ├── ingreso_json.js         # Script con soporte JSON
│   └── ingreso_personalizable.js # Script completo
├── ejemplos/                    # Archivos JSON de ejemplo
│   ├── paciente_ejemplo.json
│   ├── laboratorio_ejemplo.json
│   └── multiples_dias.json
└── docs/                        # Documentación adicional
    └── guia_rapida.md          # Guía de uso rápido
```

## Comandos útiles después de subir:

### Para hacer cambios futuros:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

### Para actualizar tu copia local:

```bash
git pull origin main
```

### Para ver el historial:

```bash
git log --oneline
```

## URL de tu repositorio:

Una vez subido, tu proyecto estará disponible en:
https://github.com/alexissgc90/automatizar-hisminsa

¡Listo! Tu proyecto está preparado para ser compartido con la comunidad.