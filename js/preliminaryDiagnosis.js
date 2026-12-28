// URL de la API a la que vamos a hacer conexión para hacer predicciones
const API_BASE = "http://localhost:8000";
const TRANSLATIONS_URL = "../docs/traducciones/traducciones_sintomas_es.json";
const DISEASE_TRANSLATIONS_URL = "../docs/traducciones/traducciones_enfermedades_es.json";
let symptomTranslations = {};
let diseaseTranslations = {};

// Variables con los elementos que vamos a actualizar
const schemaStatus = document.querySelector("#schema-status");
const form = document.querySelector("#diagnosis-form");
const symptomSearch = document.querySelector("#symptom-search");
const symptomOptions = document.querySelector("#symptom-options");
const selectedCount = document.querySelector("#selected-count");
const submitButton = document.querySelector("#diagnosis-submit");
const status = document.querySelector("#diagnosis-status");
const result = document.querySelector("#diagnosis-result");
const predictedDisease = document.querySelector("#predicted-disease");
const predictionConfidence = document.querySelector("#prediction-confidence");
const usedModel = document.querySelector("#used-model");
const alternativePredictions = document.querySelector("#alternative-predictions");

// Actualiza el número de síntomas marcados en el formulario.
function updateSelectedCount() {
  const count = symptomOptions.querySelectorAll('input[type="checkbox"]:checked').length;
  selectedCount.textContent = `${count} ${count === 1 ? "síntoma seleccionado" : "síntomas seleccionados"}`;
}

// Crea una opción de síntoma y la añade a la lista de selección.
function addSymptom(symptom) {
  const translatedLabel = symptomTranslations[symptom.name]?.trim() || symptom.label;
  const label = document.createElement("label");
  label.className = "symptom-option";
  label.dataset.search = `${translatedLabel} ${symptom.label} ${symptom.name}`.toLocaleLowerCase();

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.name = "symptoms";
  checkbox.value = symptom.name;
  checkbox.addEventListener("change", updateSelectedCount);

  const text = document.createElement("span");
  text.textContent = translatedLabel;

  label.append(checkbox, text);
  symptomOptions.append(label);
}

// Carga las traducciones de síntomas y enfermedades; si faltan, se muestran las etiquetas originales.
async function loadTranslations() {
  // Lee un mapa JSON; si falla la petición o el contenido no es un objeto, devuelve un mapa vacío.
  const loadMap = async (url) => {
    try {
      const response = await fetch(url);
      if (!response.ok) return {};
      const translations = await response.json();
      return translations && typeof translations === "object" && !Array.isArray(translations)
        ? translations
        : {};
    } catch {
      return {};
    }
  };

  [symptomTranslations, diseaseTranslations] = await Promise.all([
    loadMap(TRANSLATIONS_URL),
    loadMap(DISEASE_TRANSLATIONS_URL),
  ]);
}

// Traduce el nombre de enfermedad de la API y conserva el original si no hay equivalencia.
function translateDisease(name) {
  const translation = diseaseTranslations[name];
  return typeof translation === "string" && translation.trim() ? translation.trim() : name;
}

// Carga desde la API los síntomas y comprueba que el modelo esté disponible.
async function loadSchema() {
  try {
    await loadTranslations();
    const response = await fetch(`${API_BASE}/schema`);
    const schema = await response.json();
    // Comprobar que la API responde
    if (!response.ok) {
      throw new Error(schema.detail || `Error HTTP ${response.status}`);
    }

    // Comprobar que la API devuelve los síntomas.
    if (!Array.isArray(schema.symptoms) || schema.symptoms.length === 0) {
      throw new Error("La API no ha devuelto la lista de síntomas.");
    }
    // Comprobar que la API devuelve el modelo.
    if (!Array.isArray(schema.models) || !schema.models.includes("SVM")) {
      throw new Error("El SVM todavía no está entrenado.");
    }

    // Asigna los síntomas a la sección donde se mostrarán y los asigna por defecto como deseleccionados
    symptomOptions.replaceChildren();
    schema.symptoms.forEach(addSymptom);
    submitButton.disabled = false;
    schemaStatus.textContent = `Lista cargada: ${schema.symptoms.length} síntomas. El modelo activo es SVM.`;
  }
  // En caso de excepción, indica que no se ha podido ejecutar la carga de datos
  catch (error) {
    schemaStatus.textContent = `No se pudieron cargar los síntomas: ${error.message}.`;
  }
}

// Asigna a la filtrador de síntomas la función de búsqueda y filtrado
symptomSearch?.addEventListener("input", () => {
  const query = symptomSearch.value.trim().toLocaleLowerCase();
  for (const option of symptomOptions.querySelectorAll(".symptom-option")) {
    option.hidden = !option.dataset.search.includes(query);
  }
});

// Asigna al botón de envio del formulario la acción para poder hacer predicciones 
// a partir de los síntomas selecciondos por el usuario
form?.addEventListener("submit", async (event) => {
  // Evita que por defecto se envie el formulario
  event.preventDefault();
  result.hidden = true;
  submitButton.disabled = true;
  status.textContent = "Calculando la predicción…";

  // Mapea todos los síntomas seleccionados para haer la petición posterior solo con los marcados
  const symptoms = [...symptomOptions.querySelectorAll('input[type="checkbox"]:checked')]
    .map((checkbox) => checkbox.value);

  try {
    // Método post para enviar los síntomas marcados junto al modelo,
    // para hacer desde la API la predicción.
    const response = await fetch(`${API_BASE}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptoms, model: "SVM" }),
    });

    const data = await response.json();

    // En caso de que la API no responda, muestra el error, y marca porque se ha producido el problema
    if (!response.ok) {
      const detail = Array.isArray(data.detail) ? data.detail.map((item) => item.msg).join("; ") : data.detail;
      throw new Error(detail || `Error HTTP ${response.status}`);
    }

    // Muestra la enfermedad estimada y la confianza que devuelve la API.
    predictedDisease.textContent = translateDisease(data.disease);
    const confidence = Number(data.confidence);
    predictionConfidence.textContent = Number.isFinite(confidence)
      ? `Confianza estimada por el modelo: ${(confidence * 100).toFixed(1)}%`
      : "";
    usedModel.textContent = `Modelo utilizado: ${data.model}`;

    // Limpia la lista anterior y muestra las otras enfermedades más probables.
    alternativePredictions.replaceChildren();
    for (const prediction of data.top_predictions ?? []) {
      if (prediction.disease === data.disease) continue;
      const item = document.createElement("li");
      item.textContent =
        `${translateDisease(prediction.disease)} · ${(Number(prediction.confidence) * 100).toFixed(1)}%`;
      alternativePredictions.append(item);
    }

    // Muestra el resultado y aclara que la predicción es solo orientativa.
    result.hidden = false;
    status.textContent =
      "Predicción calculada. Es orientativa y no sustituye una evaluación profesional.";
  } 
  // En caso de que no se pudiera hacer la predicción muestra el error.
  catch (error) {
    status.textContent = `No se pudo obtener la predicción: ${error.message}`;
  } 
  // Siempre deshabilita por defecto el botón de envio de datos para que no se hagan predicciones con los mismos datos anteriores
  finally {
    submitButton.disabled = false;
  }
});

// Carga la lista de síntomas al iniciar la página.
loadSchema();



