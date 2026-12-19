# OrionStore Perú (`orionstack-store`)

Frontend estático de e-commerce contraentrega para Perú (la moneda está en Soles `S/`), se ha diseñado con una arquitectura desacoplada para integrarse vía webhook con un backend propio.

## Estructura del Proyecto

```text
orionstack-store/
├── frontend/
│   ├── assets/images/   # Imágenes del catálogo(se puede añadir imágenes propias y urls)
│   ├── index.html       # Estructura semántica de la tienda y formulario de pedido
│   ├── styles.css       # Mantiene un diseño responsivo (mobile-first)
│   ├── app.js           # Catálogo dinámico, carrito, validaciones y fetch() al webhook
│   └── 404.html         # Página de error para rutas no encontradas
├── .github/workflows/   # Despliegue automático en firebase hosting (solo la rama main)    
├── .firebaserc          # Vinculación del proyecto con Firebase
├── firebase.json        # Configuración de Firebase Hosting (carpeta pública: frontend)
├── .gitignore           # Exclusión de archivos locales, temporales y borradores
└── README.md            # Documentación del proyecto
```

## Arquitectura y Flujo

1. **Frontend Estático (Firebase Hosting):** Sirve `HTML`, `CSS` y `JS` puro desde CDN global sin dependencias de frameworks ni servidores de compilación.
2. **Catálogo y Carrito (`frontend/app.js`):** Renderiza productos dinámicamente, aplica descuentos por paquete (modificable) y valida los datos de envío en el cliente.
3. **Integración Desacoplada (`fetch()`):** Al confirmar un pedido, el formulario envía un payload JSON por HTTPS hacia `WEBHOOK_URL` (pensado para recibirse en n8n o FastAPI en un VPS).

## Cómo probarlo localmente

1. Abre `frontend/index.html` usando una extensión como *Live Server* (recomendado en modo prueba para que carguen correctamente las rutas relativas de `assets/`).
2. Configura `WEBHOOK_URL` en `frontend/app.js` cuando tengas tu endpoint receptor listo.
3. Agrega productos al carrito y prueba el formulario de pedido.

## Seguridad

1. **Sin secretos en el cliente:** El frontend no almacena contraseñas, tokens ni credenciales.
2. **Prevención de XSS:** El renderizado dinámico usa `createElement` y `textContent` en lugar de `innerHTML` con datos interpolados, además de validar URLs de imagen (`./`, `/` o `https://`).
3. **Cabeceras HTTP (`firebase.json`):** Incluye `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` y `Permissions-Policy`.
4. **Fetch protegido:** Validación de protocolo `https://` y límite de tiempo (`AbortController`, 12 s) al enviar pedidos.

## Despliegue (CI/CD)

1. Los cambios se desarrollan y prueban en la rama `dev`.
2. Al hacer merge/push a `main`, **GitHub Actions** despliega automáticamente la carpeta `frontend/` en Firebase Hosting.
