# DRBOT – Portal web de pacientes

Guía del proyecto para ejecutar y comprender el portal de pacientes y el servicio de predicción basado en síntomas. El repositorio contiene una interfaz web estática y una API independiente que carga un modelo SVM local.

> **Estado del proyecto:** prototipo académico. El acceso es de demostración, las pantallas de datos son maquetas y las predicciones son orientativas. No introduzcas credenciales reales ni utilices los resultados para tomar decisiones médicas.

## Contenido

- [Descripción del proyecto](#descripción-del-proyecto)
- [Qué incluye el portal](#qué-incluye-el-portal)
- [Cómo funciona la predicción](#cómo-funciona-la-predicción)
- [Esquema extraído del modelo](#esquema-extraído-del-modelo)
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

DRBOT reúne una portada para pacientes, varias páginas informativas y una herramienta que estima posibles enfermedades a partir de los síntomas seleccionados por el usuario.

El portal está desarrollado con HTML, CSS y JavaScript, sin necesidad de un proceso de compilación. El servicio de predicción se encuentra en `drbot_server`, una API desarrollada con FastAPI que utiliza el archivo `drbot_modelo_SVM.joblib`.

La comunicación entre el portal y la herramienta de predicción sigue este proceso:

1. El navegador solicita a la API la lista de síntomas disponibles mediante `GET /schema`.
2. La página muestra la lista de síntomas y permite buscarlos y seleccionarlos.
3. Cuando el usuario solicita una predicción, el navegador envía los identificadores internos de los síntomas seleccionados mediante `POST /predict`.
4. La API construye una fila con todas las variables de entrada del modelo: asigna un valor de `1` a los síntomas seleccionados y un valor de `0` al resto.
5. El modelo realiza la predicción y devuelve las tres clases principales junto con sus puntuaciones de confianza.

## Qué incluye el portal

El proyecto contiene las siguientes páginas y funcionalidades:

- `index.html`: portada principal y accesos a las diferentes secciones del portal.
- `static/preliminaryDiagnosis.html`: formulario de predicción, búsqueda de síntomas, visualización del resultado y confianza estimada.
- `static/help.html`: preguntas frecuentes y contacto con el servicio de soporte.
- `static/login.html`: formulario visual de acceso conectado a `js/login-mock.js`. Únicamente muestra un mensaje de demostración y no realiza ninguna autenticación.
- `static/administrative.html` y `static/clinicData.html`: pantallas de presentación de información administrativa y clínica. En esta versión no consultan ni almacenan datos personales.
- `js/theme.js`: controla el cambio entre los temas visuales claro y oscuro.
- `js/preliminaryDiagnosis.js`: carga el esquema de síntomas y envía la selección realizada por el usuario a la API.

Los accesos **Datos de mi salud** y **Mis citas**, disponibles desde la portada, todavía no conducen a funcionalidades implementadas.

Actualmente no existe una integración activa con Firebase en este portal. La interfaz no establece sesiones reales ni obtiene información de pacientes desde Firestore.

## Cómo funciona la predicción

La API carga el modelo almacenado en el archivo `drbot_server/drbot_modelo_SVM.joblib`.

Este archivo debe ser compatible con el formato esperado por `api.py` y contener un modelo que implemente el método `predict_proba`, además de las columnas de síntomas utilizadas durante el entrenamiento.

La API devuelve:

- La enfermedad o clase principal estimada.
- La puntuación de confianza correspondiente.
- Hasta dos predicciones alternativas.
- El nombre del modelo utilizado (`SVM`).

La confianza es una puntuación calculada por el modelo para cada una de sus clases. No demuestra que una persona tenga una enfermedad ni debe interpretarse como una probabilidad clínica.

El modelo y los datos utilizados son de carácter académico y pueden ser incompletos o imprecisos. Por tanto, los resultados no constituyen un diagnóstico médico.

## Esquema extraído del modelo

El artefacto `drbot_server/drbot_modelo_SVM.joblib` contiene:

- **377 variables de entrada**, correspondientes a los síntomas.
- **484 enfermedades o clases** que el modelo puede predecir.

## Traducción de síntomas y predicciones

El portal carga los mapas de traducción desde el archivo `js/preliminaryDiagnosis.js`.

Los archivos utilizados son:

- [`docs/traducciones_sintomas_es.json`](docs/traducciones_sintomas_es.json): relaciona cada identificador interno de síntoma en inglés con la etiqueta en español que se muestra en el formulario.
- [`docs/traducciones_enfermedades_es.json`](docs/traducciones_enfermedades_es.json): relaciona los nombres de las enfermedades devueltos por la API con sus correspondientes etiquetas en español. Se utiliza para mostrar la predicción principal y las alternativas.

Las traducciones únicamente modifican el texto visible en la interfaz. Los síntomas seleccionados y las enfermedades devueltas por la API mantienen sus identificadores originales en inglés.

Si no existe una traducción para algún elemento, el portal muestra su nombre original.

## Compatibilidad del modelo

Durante la inspección del artefacto, scikit-learn indicó que el modelo había sido serializado con la versión `1.6.1`, mientras que el archivo `requirements.txt` especifica la versión `1.9.1`.

El modelo pudo leerse y sus datos pudieron extraerse con el entorno actual. Sin embargo, esta diferencia de versiones puede afectar a su compatibilidad o a los resultados obtenidos durante las inferencias.

Para garantizar la reproducibilidad, se recomienda validar el modelo con la misma versión de scikit-learn utilizada durante su entrenamiento o volver a serializarlo utilizando las versiones de dependencias que se decida fijar para el proyecto.

## Requisitos

### Requisitos generales

- Un sistema operativo de escritorio (Windows, macOS o Linux).
- Un navegador actualizado (Chrome, Firefox, Edge o Safari).
- Acceso a Internet para instalar las dependencias de Python.
- Para utilizar la predicción, el portal y la API deben estar ejecutándose simultáneamente y el navegador debe poder acceder a ambos puertos:
  - `5500`: portal web.
  - `8000`: API de predicción.

El portal estático no necesita conexión a Internet para funcionar, salvo que se incorporen recursos externos.

### Portal web (`drbot_user_portalWeb`)

- Está desarrollado con HTML, CSS y JavaScript estáticos.
- No requiere Node.js, npm ni ningún proceso de compilación.
- Necesita un servidor web estático para servir los archivos.

En esta guía se utiliza el servidor HTTP incluido en Python, disponible en `http://localhost:5500`.

La página de predicción está configurada para comunicarse con la API mediante `http://localhost:8000`. Si se modifica esta dirección, será necesario actualizar la constante `API_BASE` en `js/preliminaryDiagnosis.js`.

El origen del portal debe coincidir con uno de los orígenes permitidos por la configuración CORS de la API:

- `http://localhost:5500`
- `http://127.0.0.1:5500`

### API (`drbot_server`)

Para ejecutar la API se necesita:

- Python y `pip`, con versiones compatibles con las dependencias especificadas en `drbot_server/requirements.txt`.
- El artefacto `drbot_server/drbot_modelo_SVM.joblib`.

La API no entrena el modelo al iniciarse. En su lugar, carga este archivo para obtener el esquema de entrada y realizar las predicciones.

Las dependencias principales, con las versiones especificadas en el archivo de requisitos, son:

| Paquete | Versión | Uso |
| --- | --- | --- |
| `fastapi` | `0.163.1` | Define los endpoints HTTP de la API. |
| `uvicorn` | `0.54.0` | Ejecuta el servidor ASGI. |
| `joblib` | `1.6.0` | Permite cargar el artefacto del modelo. |
| `pandas` | `3.1.1` | Construye la entrada tabular para el modelo. |
| `scikit-learn` | `1.9.1` | Proporciona las herramientas necesarias para el modelo y las predicciones SVM. |
| `numpy` | `2.5.5` | Realiza operaciones numéricas utilizadas por el modelo y sus librerías. |
| `scipy` | `1.18.1` | Proporciona dependencias científicas utilizadas por scikit-learn. |
| `threadpoolctl` | `3.8.0` | Controla las bibliotecas de cálculo en paralelo. |

Las dependencias deben instalarse utilizando el archivo de requisitos.

La API está configurada para escuchar localmente en el puerto `8000`. Además, CORS permite solicitudes `GET` y `POST` desde los dos orígenes de desarrollo indicados anteriormente.

## Puesta en marcha local

Abre una terminal en la raíz del repositorio, es decir, en la carpeta que contiene los directorios `drbot_server` y `drbot_user_portalWeb`.

### 1. Crear el entorno virtual e instalar las dependencias

Ejecuta los siguientes comandos en PowerShell:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r drbot_server/requirements.txt
```

### 2. Iniciar la API

Abre una primera terminal y ejecuta:

```powershell
py -m uvicorn api:app --app-dir drbot_server --reload --host 127.0.0.1 --port 8000
```

### 3. Iniciar el portal web

Abre una segunda terminal desde la raíz del repositorio y ejecuta:

```powershell
py -m http.server 5500 --directory drbot_user_portalWeb
```

### 4. Acceder al portal

Abre el siguiente enlace en el navegador:

`http://localhost:5500/`

La pantalla de predicción utiliza `http://localhost:8000` como dirección de la API.

Es necesario mantener ambas terminales abiertas mientras se utiliza la herramienta. Para detener cada proceso, pulsa `Ctrl+C` en su terminal correspondiente.

### 5. Comprobar el funcionamiento de la API

La API proporciona documentación interactiva en:

`http://127.0.0.1:8000/docs`

También dispone de un endpoint de comprobación del estado del servicio:

`http://127.0.0.1:8000/health`

Este último permite comprobar si el proceso está activo y si encuentra el archivo del modelo.

## API de predicción

La API dispone de tres endpoints principales:

### `GET /health`

Comprueba el estado del servicio y la existencia del artefacto del modelo.

Una respuesta HTTP `200` incluye los siguientes campos:

- `api: "ok"`
- `modelo_disponible`: indica si el archivo del modelo está disponible.

### `GET /schema`

Devuelve el esquema de síntomas disponibles, incluyendo:

- `name`: identificador interno del síntoma.
- `label`: etiqueta del síntoma.
- La variable objetivo.
- El modelo configurado.

La interfaz utiliza esta respuesta para generar dinámicamente la lista de síntomas.

Si no puede cargar el esquema, el botón de predicción permanece desactivado.

### `POST /predict`

Recibe un objeto JSON con una lista no vacía de nombres internos de síntomas.

Ejemplo de petición:

```json
{
  "symptoms": ["anxiety", "headache"]
}
```

Los nombres incluidos en el ejemplo son únicamente ilustrativos. Para realizar una predicción deben utilizarse los valores `name` que devuelve realmente el endpoint `/schema`.

La respuesta contiene los siguientes campos:

- `disease`: enfermedad o clase principal estimada.
- `confidence`: puntuación de confianza.
- `top_predictions`: lista de las principales predicciones.
- `model`: nombre del modelo utilizado.

Los síntomas desconocidos y las listas vacías se rechazan con un error HTTP `422`.

### Configuración CORS

La API está configurada para aceptar solicitudes `GET` y `POST` desde los siguientes orígenes:

- `http://localhost:5500`
- `http://127.0.0.1:5500`

Si se modifica el origen del portal o se publica la aplicación, será necesario actualizar `allow_origins` en `drbot_server/api.py` para incluir los dominios autorizados.

No se recomienda utilizar `*` como sustituto de una lista de orígenes controlada en un entorno de publicación.

## Uso del portal

Para utilizar la herramienta de predicción:

1. Abre la portada desde `http://localhost:5500/`.
2. Accede a **DRBOT (Diagnóstico preliminar)**.
3. Espera a que aparezca el mensaje de conexión y se cargue la lista de síntomas.
4. Utiliza el buscador para localizar los síntomas que deseas seleccionar.
5. Marca uno o varios síntomas.
6. Pulsa **Predecir enfermedad**.
7. Consulta el resultado orientativo, la confianza estimada y las posibles alternativas.
8. Accede a **Ayuda** si necesitas consultar las preguntas frecuentes.

El botón de inicio de sesión únicamente presenta una respuesta de demostración.

Asimismo, las pantallas administrativas y clínicas son maquetas visuales y no contienen datos reales ni funcionalidades para editarlos.

## Solución de problemas

| Problema | Qué revisar |
| --- | --- |
| No se abre el portal. | Comprueba que el servidor está activo en el puerto `5500` y que accedes mediante `http://localhost:5500/`, en lugar de abrir el archivo directamente con `file://`. |
| No se carga la lista de síntomas. | Comprueba que la API está activa en el puerto `8000`. Abre `/health` y `/docs` y verifica que el archivo `.joblib` existe y que `/schema` responde correctamente. |
| Error de conexión o CORS. | Sirve la web desde `localhost:5500` o `127.0.0.1:5500`. El origen debe coincidir con uno de los valores permitidos en `api.py`. No abras la web mediante `file://`. |
| Error al cargar el modelo. | Instala las dependencias indicadas en `drbot_server/requirements.txt` y verifica que el artefacto SVM pertenece a este proyecto y es compatible con las versiones instaladas. |
| Error HTTP `422` al predecir. | Selecciona al menos un síntoma y comprueba que los identificadores enviados pertenecen al esquema devuelto por la API. |
| La predicción tarda demasiado o falla. | Revisa la salida de la terminal de Uvicorn y vuelve a intentarlo cuando la API esté disponible. No envíes síntomas ni datos identificables al equipo responsable mediante canales públicos. |

## Estructura del proyecto

La estructura principal del repositorio es la siguiente:

```shell
.
├── drbot_server/                  # Servidor de la API de predicción
│   ├── api.py                     # Código principal de la API FastAPI
│   ├── drbot_modelo_SVM.joblib    # Modelo SVM entrenado y serializado
│   └── requirements.txt           # Dependencias necesarias para ejecutar la API
│
└── drbot_user_portalWeb/          # Portal web de pacientes
    ├── index.html                 # Página principal del portal
    ├── static/                    # Páginas HTML secundarias
    ├── css/                       # Hojas de estilo y diseño visual
    ├── js/                        # Scripts JavaScript y lógica del portal
    ├── assets/                    # Recursos gráficos e imágenes
    └── docs/                      # Documentación y archivos de traducciones
```
## Manual de desarrollador

El proyecto se encuentra actualmente en fase de prototipado. Está compuesto por una interfaz web estática y una API de predicción desarrollada en Python.

La interfaz permite seleccionar síntomas y realizar peticiones HTTP a la API para obtener predicciones mediante el modelo SVM desarrollado.

Actualmente, la API dispone de tres endpoints principales:

- `/health`: permite consultar el estado del servicio.
- `/schema`: devuelve los síntomas disponibles y la información del modelo.
- `/predict`: permite realizar predicciones a partir de los síntomas seleccionados.

### Ejecución local

Para iniciar el servidor es necesario instalar las dependencias indicadas en el archivo `requirements.txt`, situado en la carpeta `drbot_server`.

Desde dicha carpeta, se pueden ejecutar los siguientes comandos:

```bash
py -m pip install -r requirements.txt
py -m uvicorn api:app --reload --port 8000
```

Dado que el proyecto se desarrolla actualmente en un entorno local, la aplicación web debe servirse mediante un servidor web local.

Una alternativa es utilizar la extensión **Live Server** de Visual Studio Code, que permite exponer el portal mediante el puerto `5500`.

Los dos orígenes locales utilizados para realizar las peticiones a la API son:

- `http://localhost:5500`
- `http://127.0.0.1:5500`

Es importante que estos orígenes estén incluidos en la configuración CORS de la API.

### Despliegue de la API y de la interfaz

Está previsto desplegar la API mediante Render, utilizando su plan gratuito.

La configuración prevista es la siguiente:

- **Carpeta raíz:** `drbot_server`
- **Comando de instalación:** `pip install -r requirements.txt`
- **Comando de inicio:** `uvicorn api:app --host 0.0.0.0 --port $PORT`
- **Archivos necesarios:** `api.py`, `requirements.txt` y `drbot_modelo_SVM.joblib`.

Por su parte, está previsto desplegar la interfaz como un sitio web estático mediante Firebase Hosting, utilizando su plan gratuito.

Para completar la conexión entre ambos servicios será necesario realizar dos modificaciones:

1. En `preliminaryDiagnosis.js`, dentro de `drbot_user_portalWeb/js`, se deberá configurar `API_BASE` con la dirección pública proporcionada por Render.
2. En la API, se deberá añadir el dominio HTTPS de Firebase Hosting a la configuración `allow_origins` de CORS.

De esta manera, la interfaz podrá realizar peticiones al servicio de predicción desplegado de forma independiente.

---

# Manual de usuario

## 1. Propósito

Este manual explica cómo navegar por el portal web de pacientes DRBOT y cómo utilizar la herramienta de predicción orientativa basada en síntomas.

El portal es un prototipo académico. Algunas de sus pantallas muestran la estructura y el diseño previstos para futuras funcionalidades, pero todavía no consultan ni almacenan información personal o clínica real.

## 2. Requisitos

Para utilizar el portal se necesita:

- Un navegador web actualizado, como Chrome, Firefox, Edge o Safari.
- Conexión a Internet, cuando se acceda a recursos externos o a una versión desplegada del servicio.
- Disponibilidad del servicio de predicción para utilizar la herramienta de diagnóstico preliminar.

Si el portal se ejecuta en un entorno local, la API también debe estar iniciada y ser accesible desde el equipo en el que se abre la página.

## 3. Abrir el portal

El equipo responsable debe proporcionar la dirección web desde la que se puede acceder al portal.

En una instalación local, la aplicación debe servirse mediante un servidor web. No se recomienda abrir directamente los archivos HTML desde el explorador de archivos.

Al acceder al portal, se muestra la página **Mi carpeta de salud**, desde la que se puede navegar por las distintas secciones disponibles.

<p align="center">
  <img src="docs/img-manual-usuario/portada.png" alt="Captura de la portada del portal DRBOT" width="560">
</p>

## 4. Navegación

La portada presenta accesos a diferentes áreas del portal:

- **Mis datos administrativos:** pantalla de ejemplo que muestra los apartados previstos para consultar datos personales, información de contacto y cobertura.

<p align="center">
  <img src="docs/img-manual-usuario/datosAdministrativos.png" alt="Pantalla de datos administrativos del portal DRBOT" width="560">
</p>

- **Datos de mi salud:** acceso todavía no implementado.
- **Mi información clínica:** pantalla de ejemplo con apartados destinados a mostrar recetas, informes y enfermedades.

<p align="center">
  <img src="docs/img-manual-usuario/datosSalud.png" alt="Pantalla de información clínica del portal DRBOT" width="560">
</p>

- **Mis citas:** acceso todavía no implementado.
- **Navegación principal:** el logotipo y el enlace de retorno permiten volver a la portada desde las páginas interiores.

<p align="center">
  <img src="docs/img-manual-usuario/navBar.png" alt="Barra de navegación del portal DRBOT" width="560">
</p>

- **Ayuda:** muestra respuestas a preguntas frecuentes y un enlace de contacto con el servicio de soporte.

<p align="center">
  <img src="docs/img-manual-usuario/ayuda.png" alt="Sección de ayuda del portal DRBOT" width="560">
</p>

<p align="center">
  <img src="docs/img-manual-usuario/footer.png" alt="Pie de página del portal DRBOT" width="560">
</p>

- **Cambiar el tema:** el botón **Modo oscuro**, situado en la parte superior de las páginas, permite alternar entre el tema claro y el oscuro.

<p align="center">
  <img src="docs/img-manual-usuario/modoOscuro.png" alt="Portal DRBOT con el tema oscuro activado" width="560">
</p>

<p align="center">
  <img src="docs/img-manual-usuario/modoClaro.png" alt="Portal DRBOT con el tema claro activado" width="560">
</p>

- **DRBOT (Diagnóstico preliminar):** herramienta orientativa que permite seleccionar síntomas y solicitar una predicción mediante el modelo SVM.

<p align="center">
  <img src="docs/img-manual-usuario/pantallaPredicciones.png" alt="Pantalla de predicción de síntomas de DRBOT" width="560">
</p>

## 5. Iniciar sesión

La página de inicio de sesión es actualmente una demostración.

Aunque muestra campos para introducir un correo electrónico y una contraseña, no autentica al usuario ni permite acceder a una cuenta real.

Al enviar el formulario aparece un aviso indicando que el inicio de sesión todavía no está conectado.

**No introduzcas contraseñas reales en esta pantalla.**

## 6. Consultar datos administrativos o clínicos

Las secciones **Mis datos administrativos** y **Mi información clínica** muestran la presentación visual prevista para consultar este tipo de información.

En la versión actual:

- No se carga información de ningún paciente.
- No se permite editar ni guardar datos.
- Los textos y elementos visibles son marcadores o contenido de ejemplo.

Por tanto, la información mostrada no debe interpretarse como datos personales o clínicos reales.

## 7. Utilizar la predicción orientativa basada en síntomas

Para utilizar la herramienta de predicción, sigue estos pasos:

1. Accede a la portada y abre **DRBOT (Diagnóstico preliminar)**.
2. Espera a que se cargue la lista de síntomas.
3. Comprueba el mensaje informativo, que indica cuántos síntomas están disponibles y si el modelo SVM se encuentra activo.
4. Utiliza el campo de búsqueda para filtrar los síntomas.
5. Selecciona uno o varios síntomas marcando las casillas correspondientes.
6. Pulsa el botón **Predecir enfermedad**.
7. Consulta la predicción principal, su puntuación de confianza y las posibles alternativas.
8. Interpreta el resultado teniendo en cuenta que se trata de una estimación generada por un modelo académico.

**Aviso:** esta herramienta proporciona predicciones orientativas y no realiza diagnósticos médicos. No sustituye la valoración de un profesional sanitario ni debe utilizarse para decidir o modificar un tratamiento.

## 8. Problemas frecuentes en la sección de diagnóstico preliminar

### No se carga la lista de síntomas

Puede deberse a que el servicio de predicción no está iniciado, no es accesible o no dispone de un modelo disponible.

Espera unos instantes y vuelve a cargar la página. Si el problema continúa, contacta con el equipo responsable del portal.

<p align="center">
  <img src="docs/img-manual-usuario/errorInicioServer.png" alt="Mensaje de error al iniciar el servidor de predicción" width="560">
</p>

### El botón de predicción no se activa

Para poder utilizar el botón, la lista de síntomas debe haberse cargado correctamente.

Comprueba el mensaje informativo que aparece sobre el formulario. Si los síntomas no se han cargado, será necesario que el equipo responsable revise el servicio de predicción.

<p align="center">
  <img src="docs/img-manual-usuario/errorModeloNoCargado.png" alt="Mensaje de error al cargar el modelo de predicción" width="560">
</p>

### No se obtiene ningún resultado

Comprueba que has seleccionado al menos un síntoma y vuelve a intentarlo.

Si aparece un error de conexión, informa al equipo responsable e incluye el texto del mensaje de error, pero no envíes información médica personal.

<p align="center">
  <img src="docs/img-manual-usuario/errorSeleccionSintomas.png" alt="Mensaje de error relacionado con la selección de síntomas" width="560">
</p>

## 9. Realizar una predicción

Para solicitar una predicción sobre qué enfermedad podría estar asociada a determinados síntomas, basta con seleccionar los síntomas presentes en el formulario.

Por ejemplo, en una prueba de funcionamiento se seleccionaron los siguientes siete síntomas:

- Ansiedad y nerviosismo.
- Insomnio.
- Palpitaciones.
- Dolor de pierna.
- Diarrea.
- Problemas de movimiento.
- Dificultad para comer.

A partir de esta selección, el sistema envía los síntomas a la API y utiliza el modelo SVM para calcular las clases que mejor se ajustan a los datos introducidos.

Es importante recordar que el resultado es una estimación generada por el modelo y no una confirmación de que la persona padezca una enfermedad.

<p align="center">
  <img src="docs/img-manual-usuario/prediccion.png" alt="Ejemplo de resultado de una predicción realizada con DRBOT" width="560">
</p>

En el ejemplo mostrado, el sistema devuelve como predicción principal un trastorno alimentario, con una puntuación de confianza del **60,6 %**.

Además, presenta otras dos predicciones alternativas que el modelo considera compatibles con los síntomas seleccionados.

Esta puntuación representa la confianza estimada por el modelo y no debe interpretarse como una probabilidad clínica de padecer la enfermedad.

## 10. Privacidad y uso responsable

Esta versión del portal es un prototipo académico. Por este motivo:

- No introduzcas datos personales identificables.
- No utilices credenciales reales.
- No introduzcas información clínica que permita identificar a una persona.
- Ten en cuenta que las predicciones se generan mediante un modelo académico y datos de entrenamiento que pueden ser sintéticos, incompletos o imprecisos.
- No utilices los resultados para tomar decisiones médicas ni para iniciar, modificar o interrumpir tratamientos.

Si experimentas síntomas o tienes dudas sobre tu estado de salud, consulta con un profesional sanitario.

**DRBOT es una herramienta experimental de apoyo académico y no sustituye la evaluación, el diagnóstico ni el tratamiento realizados por profesionales sanitarios.**