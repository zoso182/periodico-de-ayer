# Periódico de Ayer

App de journaling (bullet journal) para trackear el día a día por colores.

## Cómo usarla

1. Publica la app en Firebase Hosting (`firebase deploy --only hosting` desde la raíz del repo).
2. Abre https://periodico-de-ayer-18c8.web.app en el celular.
3. En el navegador: Compartir → Agregar a pantalla de inicio.
4. Ábrela desde el ícono como una app normal.

Al abrir, eliges entrar con Google o continuar solo en este dispositivo. Si marcas «Recordar mi decisión», la app no vuelve a preguntar. Los datos se guardan en el dispositivo aunque no inicies sesión. En Trackers puedes entrar, cambiar de cuenta, cerrar sesión u olvidar esa decisión.

En la dirección nueva, Google funciona también en la app de la pantalla de inicio del iPhone. El correo y la contraseña siguen disponibles. Si ya tienes una cuenta de Google, puedes agregarle una contraseña para entrar de las dos formas.

Exportar / Importar sigue disponible. Al cerrar sesión, los datos se quedan en el dispositivo.

La dirección anterior de GitHub Pages (`https://zoso182.github.io/periodico-de-ayer/`) sigue abriendo la app y muestra un aviso para mudarte. Cada origen guarda su propio `localStorage`, así que si tienes días solo en GitHub Pages, expórtalos allá e impórtalos en la dirección nueva. Si ya iniciaste sesión, esos datos ya están en la nube.

## Firebase

La configuración web pública está en `web-config.json` y embebida en `index.html`. El SDK se carga desde gstatic (versión fijada). En `*.web.app` y `*.firebaseapp.com`, `authDomain` pasa a ser el hostname actual para que el helper de Auth quede en el mismo origen (`/__/auth/*`).

Las reglas más estrictas del esquema de sincronización están en `firebase/firestore.rules`. Las reglas ya desplegadas aíslan a cada usuario; si quieres aplicar la validación nueva, hay que desplegar ese archivo. El deploy de Hosting no cambia las reglas en vivo.

```
firebase deploy --only hosting
```

Ejecuta ese comando en la raíz del repositorio, donde están `firebase.json` y `.firebaserc`.
