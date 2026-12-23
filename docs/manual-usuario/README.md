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
 
## 4. Navegación

La portada presenta accesos a distintas áreas:
- Mis datos administrativos: pantalla de ejemplo con apartados de datos personales, contacto y cobertura. 
- Datos de mi salud: acceso todavía no implementado.
- Mi información clínica: pantalla de ejemplo con apartados de recetas, informes y enfermedades. 
- Mis citas: acceso todavía no implementado.
- El logotipo y el enlace de retorno permiten volver a la portada desde las páginas interiores.
- Ayuda: muestra respuestas a preguntas frecuentes y un enlace de contacto con soporte.
- Cambiar el tema: El botón Modo oscuro, en la parte superior de las páginas, alterna entre el tema claro y el oscuro.
- DRBOT (Diagnóstico preliminar): herramienta orientativa para seleccionar síntomas y solicitar una predicción.
 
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

El botón de predicción no se activa: La lista debe haberse cargado correctamente. Comprueba el mensaje que aparece sobre el formulario. Si no se cargaron los síntomas, el servicio necesita atención del equipo responsable.

No se obtiene un resultado: Comprueba que has seleccionado al menos un síntoma y vuelve a intentarlo. Si aparece un error de conexión, informa al equipo responsable e incluye el texto del mensaje, pero no envíes información médica personal.
 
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
 
Según el sistema tengo un desorden alimenticio con un 60,6% de posibilidad, luego el propio sistema también me dice que otros dos problemas me pueden estar ocurriendo según el entrenamiento que ha recibido el sistema.

## 10. Privacidad y uso responsable
Esta versión del portal es un prototipo académico. No introduzcas datos personales, credenciales reales ni información clínica identificable. Las predicciones se generan con un modelo y datos sintéticos, y pueden ser incorrectas o incompletas.
Si tienes síntomas o dudas sobre tu salud, consulta con un profesional sanitario.

## Capturas del portal

Las siguientes capturas muestran las pantallas del prototipo DRBOT.

![Captura del portal DRBOT, 17:16:23](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20171623.png)

![Captura del portal DRBOT, 17:17:01](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20171701.png)

![Captura del portal DRBOT, 17:17:12](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20171712.png)

![Captura del portal DRBOT, 17:18:52](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20171852.png)

![Captura del portal DRBOT, 17:35:16](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20173516.png)

![Captura del portal DRBOT, 17:36:58](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20173658.png)

![Captura del portal DRBOT, 17:38:23](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20173823.png)

![Captura del portal DRBOT, 17:39:34](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20173934.png)

![Captura del portal DRBOT, 17:41:37](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174137.png)

![Captura del portal DRBOT, 17:41:58](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174158.png)

![Captura del portal DRBOT, 17:43:32](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174332.png)

![Captura del portal DRBOT, 17:44:04](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174404.png)

![Captura del portal DRBOT, 17:44:59](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174459.png)

![Captura del portal DRBOT, 17:47:26](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174726.png)

![Captura del portal DRBOT, 17:48:28](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20174828.png)

![Captura del portal DRBOT, 17:50:22](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20175022.png)

![Captura del portal DRBOT, 17:50:58](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20175058.png)

![Captura del portal DRBOT, 17:57:38](../img-manual-usuario/Captura%20de%20pantalla%202026-12-23%20175738.png)
