# DRBOT · Portal web de pacientes

Guía del proyecto para ejecutar y comprender el portal de pacientes y el servicio de predicción por síntomas. El repositorio contiene una interfaz web estática y una API independiente que carga un modelo SVM local.

> **Estado del proyecto:** prototipo académico. El acceso es de demostración, las pantallas de datos son maquetas y la predicción es orientativa. No introduzcas credenciales reales ni uses el resultado para tomar decisiones médicas.

## Contenido

- [Descripción del proyecto](#descripción-del-proyecto)
- [Qué incluye el portal](#qué-incluye-el-portal)
- [Cómo funciona la predicción](#cómo-funciona-la-predicción)
- [Traducción de síntomas y predicciones](#traducción-de-síntomas-y-predicciones)
- [Compatibilidad del modelo](#compatibilidad-del-modelo)
- [Requisitos](#requisitos)
- [Puesta en marcha local](#puesta-en-marcha-local)
- [API de predicción](#api-de-predicción)
- [Uso del portal](#uso-del-portal)
- [Solución de problemas](#solución-de-problemas)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Manual de desarrollador](#manual-de-desarrollador)
- [Manual de usuario](#manual-de-usuario)

## Descripción del proyecto

DRBOT reúne una portada para pacientes, páginas informativas y una herramienta que estima una enfermedad a partir de síntomas seleccionados. El portal está hecho con HTML, CSS y JavaScript sin un proceso de compilación. La predicción se calcula en `drbot_server`, una API FastAPI que utiliza el archivo `drbot_modelo_SVM.joblib`.

La comunicación de la herramienta sigue este recorrido:

1. El navegador pide a la API la lista de síntomas con `GET /schema`.
2. La página muestra la lista y permite buscar y seleccionar síntomas.
3. Al solicitar la predicción, el navegador envía los nombres internos seleccionados a `POST /predict`.
4. La API construye una fila con todos los síntomas del modelo (1 para los elegidos y 0 para el resto), calcula las tres clases principales y devuelve el resultado.

## Qué incluye el portal

- `index.html`: portada y accesos a las secciones.
- `static/preliminaryDiagnosis.html`: formulario de predicción, búsqueda de síntomas, resultado y confianza estimada.
- `static/help.html`: preguntas frecuentes y contacto de soporte.
- `static/login.html`: formulario visual de acceso conectado a `js/login-mock.js`; solo muestra un mensaje de demostración y no autentica.
- `static/administrative.html` y `static/clinicData.html`: pantallas de presentación para datos administrativos y clínicos. En esta versión no consultan ni guardan datos personales.
- `js/theme.js`: cambio de tema visual.
- `js/preliminaryDiagnosis.js`: carga el esquema de síntomas y envía la selección a la API.

Los accesos “Datos de mi salud” y “Mis citas” de la portada todavía no llevan a funciones implementadas. No hay integración activa con Firebase en este portal: la interfaz no establece sesiones reales ni obtiene datos de pacientes desde Firestore.

## Cómo funciona la predicción

La API carga el artefacto `drbot_server/drbot_modelo_SVM.joblib`. Este archivo debe corresponder al formato que espera `api.py`: un modelo con `predict_proba` y las columnas de síntomas de entrenamiento. La API devuelve la clase principal, su confianza, hasta dos alternativas y el nombre del modelo (`SVM`).

La confianza es una puntuación calculada por el modelo para sus clases. No demuestra que una persona tenga una enfermedad ni debe interpretarse como una probabilidad clínica. El modelo y los datos son de uso académico y pueden ser incompletos o imprecisos.

## Esquema extraído del modelo

El artefacto `drbot_server/drbot_modelo_SVM.joblib` contiene **377 variables de entrada** y **484 enfermedades/clases**.

## Traducción de síntomas y predicciones

El portal carga los mapas de traducción desde `js/preliminaryDiagnosis.js`:

- [`docs/traducciones_sintomas_es.json`](docs/traducciones_sintomas_es.json) relaciona cada identificador inglés de síntoma con la etiqueta española que se muestra en el formulario.
- [`docs/traducciones_enfermedades_es.json`](docs/traducciones_enfermedades_es.json) relaciona cada nombre de enfermedad devuelto por la API con su etiqueta española. Se usa para mostrar la predicción principal y las alternativas.

Las traducciones solo cambian el texto visible. Los síntomas seleccionados y las enfermedades que devuelve la API conservan sus identificadores originales en inglés. Si falta una traducción, el portal muestra el nombre original.

## Compatibilidad del modelo

Al inspeccionar el artefacto, scikit-learn indicó que fue serializado con la versión `1.6.1`, mientras que `requirements.txt` fija `1.9.1`. El modelo se pudo leer y extraer con el entorno actual, pero esa diferencia puede afectar su compatibilidad o los resultados al ejecutar inferencias. Para reproducibilidad, conviene validar el modelo con su versión de entrenamiento o volver a serializarlo con las versiones que el proyecto decida fijar.
## Requisitos

### Requisitos generales

- Un sistema operativo de escritorio (Windows, macOS o Linux).
- Un navegador actualizado (Chrome, Firefox, Edge o Safari).
- Acceso a Internet para instalar las dependencias de Python. El portal estático no necesita Internet para funcionar, salvo que se añadan recursos externos.
- Para usar la predicción, el portal y la API deben estar ejecutándose al mismo tiempo y el navegador debe poder acceder a ambos puertos: `5500` (portal) y `8000` (API).

### Portal web (`drbot_user_portalWeb`)

- HTML, CSS y JavaScript estáticos; no requiere Node.js, npm ni un paso de compilación.
- Un servidor web estático para servir los archivos. En el arranque local de esta guía se usa el servidor incluido con Python en `http://localhost:5500`.
- La página de predicción está configurada para llamar a `http://localhost:8000`. Si se modifica esa dirección, hay que cambiar `API_BASE` en `js/preliminaryDiagnosis.js`.
- El origen del portal debe coincidir con uno de los orígenes permitidos por CORS en la API: `http://localhost:5500` o `http://127.0.0.1:5500`.

### API (`drbot_server`)

- Python y `pip`, con versiones compatibles con las dependencias fijadas en `drbot_server/requirements.txt`.
- El artefacto `drbot_server/drbot_modelo_SVM.joblib`. La API no entrena el modelo al arrancar: carga este archivo para obtener el esquema y hacer predicciones.
- Las siguientes dependencias (las versiones están fijadas en `requirements.txt`):

| Paquete | Versión | Uso |
| --- | --- | --- |
| `fastapi` | `0.163.1` | Define los endpoints HTTP de la API. |
| `uvicorn` | `0.54.0` | Ejecuta el servidor ASGI. |
| `joblib` | `1.6.0` | Carga el artefacto del modelo. |
| `pandas` | `3.1.1` | Construye la entrada tabular para el modelo. |
| `scikit-learn` | `1.9.1` | Pipeline y predicción SVM. |
| `numpy` | `2.5.5` | Operaciones numéricas usadas por el modelo y sus librerías. |
| `scipy` | `1.18.1` | Dependencia científica de scikit-learn. |
| `threadpoolctl` | `3.8.0` | Control de bibliotecas de cálculo en paralelo. |

Instala las dependencias desde el archivo de requisitos. La API se configura para escuchar localmente en el puerto `8000`; CORS permite solicitudes `GET` y `POST` desde los dos orígenes de desarrollo indicados arriba.
## Puesta en marcha local

Abre una terminal en la raíz del repositorio (la carpeta que contiene `drbot_server` y `drbot_user_portalWeb`). Crea el entorno e instala las dependencias una sola vez:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r drbot_server/requirements.txt
```

En una primera terminal, inicia la API:

```powershell
py -m uvicorn api:app --app-dir drbot_server --reload --host 127.0.0.1 --port 8000
```

En una segunda terminal, desde la raíz del repositorio, sirve el portal:

```powershell
py -m http.server 5500 --directory drbot_user_portalWeb
```

Abre `http://localhost:5500/`. La pantalla de predicción usa `http://localhost:8000` como dirección de la API. Mantén ambas terminales abiertas mientras uses la herramienta. Para detener cada proceso, pulsa `Ctrl+C` en su terminal.

La API ofrece documentación interactiva en `http://127.0.0.1:8000/docs`. La ruta `http://127.0.0.1:8000/health` permite comprobar si el proceso está activo y si encuentra el archivo del modelo.

## API de predicción

### `GET /health`

Comprueba el estado del servicio y la existencia del artefacto. Una respuesta `200` incluye `api: "ok"` y `modelo_disponible`.

### `GET /schema`

Devuelve los síntomas disponibles (`name` y `label`), la variable objetivo y el modelo configurado. La interfaz usa esta respuesta para generar la lista; si no puede cargarla, el botón de predicción permanece desactivado.

### `POST /predict`

Recibe JSON con una lista no vacía de nombres internos de síntomas:

```json
{
  "symptoms": ["anxiety", "headache"]
}
```

Los nombres del ejemplo son ilustrativos: usa los valores `name` que realmente devuelve `/schema`. La respuesta contiene `disease`, `confidence`, `top_predictions` y `model`. Los síntomas desconocidos y la lista vacía se rechazan con HTTP `422`.

La API está configurada para aceptar solicitudes `GET` y `POST` desde los dos orígenes de desarrollo del puerto `5500`. Si cambias el origen del portal o publicas la aplicación, actualiza `allow_origins` en `drbot_server/api.py` con los dominios permitidos. No uses `*` como sustituto de una lista de orígenes controlada en una publicación.

## Uso del portal

1. Abre la portada en `http://localhost:5500/`.
2. Entra en **DRBOT (Diagnóstico preliminar)**.
3. Espera el mensaje de conexión y la lista de síntomas.
4. Busca y selecciona uno o varios síntomas.
5. Pulsa **Predecir enfermedad** y revisa el resultado orientativo y las alternativas.
6. Usa **Ayuda** para consultar las preguntas frecuentes.

El botón de inicio de sesión solo presenta una respuesta de demostración. Las pantallas administrativas y clínicas tampoco contienen datos reales ni funciones para editarlos.

## Solución de problemas

| Síntoma | Qué revisar |
| --- | --- |
| No abre el portal | Comprueba que el servidor está activo en el puerto `5500` y que visitas `http://localhost:5500/`, no el archivo con `file://`. |
| No carga la lista de síntomas | Comprueba que la API está activa en el puerto `8000`; abre `/health` y `/docs`. Revisa que el archivo `.joblib` existe y que `/schema` responde. |
| Error de conexión o CORS | Sirve la web desde `localhost:5500` o `127.0.0.1:5500`. El origen debe coincidir con uno de los valores permitidos en `api.py`. No abras la web como `file://`. |
| Error al cargar el modelo | Instala las dependencias del archivo `drbot_server/requirements.txt` y verifica que el artefacto SVM pertenece a este proyecto y es compatible con las versiones instaladas. |
| HTTP `422` al predecir | Selecciona al menos un síntoma y comprueba que los nombres enviados pertenecen al esquema que devuelve la API. |
| El resultado tarda o falla | Revisa la salida de la terminal de Uvicorn y vuelve a intentar con la API disponible. No envíes síntomas o datos identificables al equipo por canales públicos. |

## Estructura del proyecto

```text
.
├── drbot_server/
│   ├── api.py
│   ├── drbot_modelo_SVM.joblib
│   └── requirements.txt
└── drbot_user_portalWeb/
    ├── index.html
    ├── static/
    ├── css/
    ├── js/
    ├── assets/
    └── docs/img-manual-usuario/
```

## Manual de desarrollador

El proyecto actual se encuentra en fase de prototipado, donde cuenta con una interfaz web estática y una API de predicciones desarrollada en Python. La interfaz permite seleccionar síntomas con el mejor modelo que hemos desarrollado y realizar peticiones a la API con cabeceras HTTP.

La API actualmente permite ver su estado en el endpoint `/health`; devolver los síntomas y modelo que hemos entrenado en el endpoint `/schema`; y, por último, permite hacer predicciones con el endpoint `/predict`.

### Ejecución local

Para poder desplegar el servidor podemos emplear el archivo `requirements.txt` de la carpeta `drbot_server`, en la que se podrán instalar las dependencias del servidor e iniciar la API, mediante los comandos:

```bash
py -m pip install -r requirements.txt
py -m uvicorn api:app --reload --port 8000
```

Dado el desarrollo actual en local del proyecto, se deberá servir la aplicación web desde un servidor web local, tal como expone la extensión Go Live de Visual Studio Code, en la que emplea el puerto `5500` para exponer las dos direcciones en local para hacer peticiones a la API:

- `http://localhost:5500`
- `http://127.0.0.1:5500`

### Despliegue de la API e interfaz

La API se tiene prevista lanzar con Render en su plan gratuito, donde se empleará la siguiente configuración:

- Carpeta raíz: `drbot_server`
- Instalación: `pip install -r requirements.txt`
- Inicio: `uvicorn api:app --host 0.0.0.0 --port $PORT`
- Archivos necesarios: `api.py`, `requirements.txt` y `drbot_modelo_SVM.joblib`

Por su parte, la interfaz se tiene planeado desplegar como sitio estático en Firebase Hosting en su plan gratuito.

Cabe destacar que en el archivo `preliminaryDiagnosis.js` dentro de la carpeta `drbot_user_portalWeb/js` se configurará la ruta que expondrá Render para poder hacer peticiones a la API, y por su parte en la API se añadirá a CORS el dominio HTTPS de la interfaz.

# Manual de usuario
## 1. Propósito
Este manual explica cómo navegar por el portal web de pacientes DRBOT y cómo utilizar la herramienta de predicción orientativa por síntomas.
El portal es un prototipo académico. Algunas pantallas muestran la estructura prevista, pero todavía no consultan ni guardan información personal o clínica real.

## 2. Requisitos
- Un navegador web actualizado, como Chrome, Firefox, Edge o Safari.
- Conexión a Internet.
- Para utilizar la predicción, el servicio de predicción debe estar disponible. Si se está ejecutando en un entorno local, también debe estar iniciado en el equipo donde se abre el portal.

## 3. Abrir el portal
El equipo responsable debe proporcionar la dirección del portal. En una instalación local, se sirve desde un servidor web; no se recomienda abrir los archivos HTML directamente desde el explorador de archivos. 

Al entrar, aparece la página Mi carpeta de salud, desde donde se puede abrir cada sección disponible.

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20171623.png" alt="Captura del portal DRBOT, 17:16:23" width="560">
</p>
 
## 4. Navegación

La portada presenta accesos a distintas áreas:
- Mis datos administrativos: pantalla de ejemplo con apartados de datos personales, contacto y cobertura.

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20173658.png" alt="Captura del portal DRBOT, 17:36:58" width="560">
</p>

- Datos de mi salud: acceso todavía no implementado.

- Mi información clínica: pantalla de ejemplo con apartados de recetas, informes y enfermedades.

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20173823.png" alt="Captura del portal DRBOT, 17:38:23" width="560">
</p>

- Mis citas: acceso todavía no implementado.
- El logotipo y el enlace de retorno permiten volver a la portada desde las páginas interiores.

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20173934.png" alt="Captura del portal DRBOT, 17:39:34" width="560">
</p>

- Ayuda: muestra respuestas a preguntas frecuentes y un enlace de contacto con soporte.

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174158.png" alt="Captura del portal DRBOT, 17:41:58" width="560">
</p>

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174137.png" alt="Captura del portal DRBOT, 17:41:37" width="560">
</p>

- Cambiar el tema: El botón Modo oscuro, en la parte superior de las páginas, alterna entre el tema claro y el oscuro.

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174332.png" alt="Captura del portal DRBOT, 17:43:32" width="560">
</p>

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174404.png" alt="Captura del portal DRBOT, 17:44:04" width="560">
</p>

- DRBOT (Diagnóstico preliminar): herramienta orientativa para seleccionar síntomas y solicitar una predicción.
<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20171712.png" alt="Captura del portal DRBOT, 17:17:12" width="560">
</p>

## 5. Iniciar sesión
La página de inicio de sesión es actualmente una demostración. Aunque muestra campos de correo y contraseña, no autentica al usuario ni da acceso a una cuenta real. Al enviar el formulario aparece un aviso indicando que el inicio de sesión no está conectado.
No introduzcas contraseñas reales en esta pantalla.

## 6. Consultar datos administrativos o clínicos
Las secciones Mis datos administrativos y Mi información clínica muestran la presentación visual prevista para esos datos. En esta versión no cargan información de un paciente ni permiten editarla. Los textos visibles son marcadores o contenido de ejemplo; no deben interpretarse como datos reales.
 
## 7. Usar la predicción orientativa por síntomas
1.	En la portada, abre DRBOT (Diagnóstico preliminar).
2.	Espera a que se cargue la lista de síntomas. La página indicará cuántos síntomas están disponibles y si el modelo SVM está activo.
3.	Usa el campo de búsqueda para filtrar la lista.
4.	Marca uno o varios síntomas que quieras incluir.
5.	Pulsa Predecir enfermedad.
6.	Lee el resultado estimado, la confianza indicada y las predicciones alternativas, si aparecen.
7.	La confianza es una estimación del modelo; no representa la probabilidad de que una persona tenga realmente una enfermedad.
Aviso: esta herramienta ofrece una predicción orientativa y no proporciona un diagnóstico médico. No sustituye la valoración de un profesional sanitario ni debe utilizarse para decidir o cambiar un tratamiento.

## 8. Problemas frecuentes sobre la sección de diagnóstico preliminar
No se carga la lista de síntomas: Puede que el servicio de predicción no esté iniciado, no sea accesible o no tenga un modelo disponible. Espera un momento y vuelve a cargar la página. Si el problema continúa, contacta con el equipo responsable del portal.

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174726.png" alt="Captura del portal DRBOT, 17:47:26" width="560">
</p>

El botón de predicción no se activa: La lista debe haberse cargado correctamente. Comprueba el mensaje que aparece sobre el formulario. Si no se cargaron los síntomas, el servicio necesita atención del equipo responsable.

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174828.png" alt="Captura del portal DRBOT, 17:48:28" width="560">
</p>

No se obtiene un resultado: Comprueba que has seleccionado al menos un síntoma y vuelve a intentarlo. Si aparece un error de conexión, informa al equipo responsable e incluye el texto del mensaje, pero no envíes información médica personal.

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20175058.png" alt="Captura del portal DRBOT, 17:50:58" width="560">
</p>

## 9. Realizar una predicción
Para poder realizar una “predicción de que enfermedad tienes” solamente tendrás que marcar los síntomas que tengas presentes. Por ejemplo, en mi caso tengo 7:
- Ansiedad y nerviosismo
- Insomnio
- Palpitaciones
- Dolor de pierna
- Diarrea
- Problemas de movimientos
- Dificultad para comer
Con estos datos el sistema coge esos síntomas y calcula en base al modelo final (SVM) cual sería la enfermedad que tendría. Cabe destacar, que como se ha reiterado, esta predicción no es real, sino una posibilidad.

<p align="center">
  <img src="docs/img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20175738.png" alt="Captura del portal DRBOT, 17:57:38" width="560">
</p>

Según el sistema tengo un desorden alimenticio con un 60,6% de posibilidad, luego el propio sistema también me dice que otros dos problemas me pueden estar ocurriendo según el entrenamiento que ha recibido el sistema.

## 10. Privacidad y uso responsable
Esta versión del portal es un prototipo académico. No introduzcas datos personales, credenciales reales ni información clínica identificable. Las predicciones se generan con un modelo y datos sintéticos, y pueden ser incorrectas o incompletas.
Si tienes síntomas o dudas sobre tu salud, consulta con un profesional sanitario.










