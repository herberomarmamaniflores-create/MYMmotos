# Sitio web MYM

Sitio corporativo responsive para MYM, preparado para catálogo multimarca, repuestos, accesorios, servicios y tres sucursales.

## Ejecutar localmente

Desde la carpeta del proyecto:

```bash
python3 -m http.server 4173
```

Abrir `http://localhost:4173`.

## Configuración pendiente

Editar `script.js`:

- `whatsappNumber`: número internacional sin `+`, espacios ni guiones.
- `socialLinks`: enlaces oficiales de Facebook, Instagram, TikTok y YouTube.

También deben incorporarse:

- Logotipo oficial y recursos gráficos existentes.
- Fotografías reales de catálogo, sucursales e institucionales.
- Modelos, marcas y características verificadas.
- Direcciones, teléfonos y horarios de las tres sucursales.
- Enlaces de Google Maps.
- Perfiles oficiales de redes sociales.
- Confirmación de servicios técnicos disponibles.

## Publicar en GitHub

```bash
git init
git add .
git commit -m "Crear sitio web MYM"
git branch -M main
git remote add origin <URL_DEL_REPOSITORIO>
git push -u origin main
```

## Publicar en Netlify

1. Iniciar sesión en Netlify.
2. Seleccionar **Add new project** → **Import an existing project**.
3. Conectar GitHub y elegir el repositorio del sitio.
4. Configurar build sin comando de compilación y publicar desde la carpeta raíz.
5. Revisar la URL asignada antes de compartirla.
