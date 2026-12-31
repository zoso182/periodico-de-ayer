# Periódico de Ayer

App de journaling (bullet journal) para trackear el día a día por colores.

## Cómo usarla

1. Activa GitHub Pages en este repositorio (Settings → Pages → Deploy from branch → main → / (root)).
2. Abre la URL que te da GitHub Pages en el celular.
3. En el navegador: Compartir → Agregar a pantalla de inicio.
4. Ábrela desde el ícono como una app normal.

Los datos se guardan en el dispositivo aunque no inicies sesión. En Trackers puedes entrar con Google o con correo y contraseña para ver los mismos días en el celular y en la computadora.

En la app de la pantalla de inicio del iPhone, Google no puede completar el ingreso. Entra primero con Google en la computadora, agrega una contraseña en Trackers y usa ese mismo correo en el iPhone.

Exportar / Importar sigue disponible. Al cerrar sesión, los datos se quedan en el dispositivo.

## Firebase

La configuración web pública está en `web-config.json` y embebida en `index.html`. El SDK se carga desde gstatic (versión fijada).

Las reglas más estrictas del esquema de sincronización están en `firebase/firestore.rules`. Las reglas ya desplegadas aíslan a cada usuario; si quieres aplicar la validación nueva, hay que desplegar ese archivo. Esta app no despliega Firebase por sí sola.
