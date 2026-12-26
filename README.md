# AR Bible

App gratis para Android. Apunta tu celular a tu Biblia impresa: reconoce la página, la lee en voz alta, subraya cada palabra sobre la hoja y levanta la escena de cada versículo.

![David frente a Goliat sobre una Biblia abierta](docs/img/portada.jpg)

**[Ver la página y probar un versículo](https://gaelcmora.github.io/ARBible/)** · **[Descargar la app](https://github.com/GaelCMora/ARBible/releases/latest)**

## Qué hace

- Encuentra la página por su texto, sin marcar esquinas ni escanear nada.
- Sigue la lectura palabra por palabra sobre tu hoja y muestra la letra en pantalla, como en una canción.
- Tiene escena para los 31,084 versículos. [383 historias](HISTORIAS.md) están armadas a mano; las demás se arman leyendo el texto.
- Funciona en vertical y horizontal. Leer no necesita internet; solo se usa para avisar de versiones nuevas.

## Descargas

| Versión | Tamaño | Para quién |
| --- | --- | --- |
| `ar-bible.apk` | 167 MB | Celulares recientes (Android 8+, 64 bits, 4 GB de memoria). Trae diez voces. |
| `ar-bible-ligera.apk` | 14 MB | También celulares más viejos. Lee con la voz del teléfono. |

## Privacidad

Tus datos son tuyos: no hay cuentas, anuncios, estadísticas ni base de datos. La cámara se usa solo dentro del teléfono y no se guarda nada.

La app se conecta únicamente a GitHub, para buscar versiones nuevas y descargarlas si la persona acepta. `app/android/res/xml/red.xml` impide conexiones seguras con cualquier otro sitio. [Detalles](https://gaelcmora.github.io/ARBible/privacidad.html).

## Cómo está hecha

- `app/web/`: la app. `lector.js` y `biblia.js` reconocen la página, `seguidor.js` sigue la hoja, `teatro.js` actúa las escenas, `director.js` arma la escena de cualquier versículo, `muneco.js` y `gente.js` dibujan.
- `app/web/historias/`: las historias escritas a mano, en guiones cortos.
- `app/android/`: la parte de Android (cámara, lector de texto y voz).
- `docs/`: la página.

### Construir

Hace falta Python 3, Java y el SDK de Android (`ANDROID_HOME`).

```
python app/android/dependencias.py bajar
python app/construir.py apk --ligera
```

Para publicar una versión: sube `VERSION` y `NUMERO` en `construir.py`, construye los dos APK, corre `python app/construir.py ficha` y crea la publicación `v<VERSION>` con los dos APK y `version.json`. La app avisa sola a quien ya la tiene.

La versión completa necesita además [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) para Android en `app/android/libs/` y el modelo Supertonic 3 en `app/voces/modelos/`.

## Créditos

- La voz lee las palabras impresas en tu Biblia cuando el versículo se ve completo. Eso pasa en el teléfono y no se guarda. Si no se ve bien, usa la Reina-Valera 1909.
- Texto incluido: Reina-Valera 1909, dominio público, con la ortografía al día.
- Voz: [Supertonic](https://github.com/supertone-inc/supertonic) con [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx).
- Lector de texto: [ML Kit](https://developers.google.com/ml-kit) de Google.
- 3D: [three.js](https://threejs.org). Letra: Alegreya, licencia OFL.
