import { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  ALL_FIELDS,
  EMPTY_FORM_DATA,
  PARAMETER_GROUPS,
  SAMPLE_SCENARIOS,
} from "../lib/airQualityConfig";
import { predictAirQuality } from "../lib/api";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  RotateCcwIcon,
  SlidersIcon,
  SparklesIcon,
} from "../components/Icons";

function validateField(field, rawValue) {
  if (rawValue === "" || rawValue === null || rawValue === undefined) {
    return "Required";
  }
  const num = Number(rawValue);
  if (!Number.isFinite(num)) {
    return "Enter a valid number";
  }
  if (field.integer && !Number.isInteger(num)) {
    return "Must be a whole number";
  }
  if (num < field.min || num > field.max) {
    return `Must be between ${field.min} and ${field.max}`;
  }
  return null;
}

function Predict() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState(() => {
    if (location.state?.initialData) {
      return location.state.initialData;
    }
    const presetId = searchParams.get("preset");
    const matched = SAMPLE_SCENARIOS.find((s) => s.id === presetId);
    return matched ? { ...matched.values } : { ...EMPTY_FORM_DATA };
  });

  const [touched, setTouched] = useState({});
  const [activePreset, setActivePreset] = useState(() => searchParams.get("preset") || null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    if (location.state?.initialData) {
      setFormData(location.state.initialData);
      setActivePreset(null);
    }
  }, [location.state]);

  const fieldErrors = {};
  let validCount = 0;
  for (const field of ALL_FIELDS) {
    const err = validateField(field, formData[field.key]);
    if (err) {
      fieldErrors[field.key] = err;
    } else {
      validCount += 1;
    }
  }
  const isFormValid = validCount === ALL_FIELDS.length;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setActivePreset(null);
    if (apiError) setApiError(null);
  };

  const handleBlur = (key) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
  };

  const applyScenario = (scenario) => {
    setFormData({ ...scenario.values });
    setTouched({});
    setActivePreset(scenario.id);
    setApiError(null);
  };

  const handleReset = () => {
    setFormData({ ...EMPTY_FORM_DATA });
    setTouched({});
    setActivePreset(null);
    setApiError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = Object.fromEntries(ALL_FIELDS.map((f) => [f.key, true]));
    setTouched(allTouched);

    if (!isFormValid) return;

    setLoading(true);
    setApiError(null);

    try {
      const result = await predictAirQuality(formData);
      navigate("/result", {
        state: {
          result,
          inputData: formData,
          timestamp: new Date().toISOString(),
        },
      });
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Prediction request failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-8rem)] bg-slate-50 py-10 px-4 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-4xl animate-slide-up">
        {/* Page Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-200/80">
              <SlidersIcon className="h-3.5 w-3.5" />
              <span>Environmental Telemetry Input</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Air Quality Analyzer
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Enter sensor readings below or load a reference scenario to classify
              air quality risk.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-700 shadow-sm tabular-nums">
              <CheckCircleIcon
                className={`h-3.5 w-3.5 ${
                  isFormValid ? "text-emerald-600" : "text-slate-400"
                }`}
              />
              {validCount}/{ALL_FIELDS.length} Ready
            </span>
          </div>
        </div>

        {/* Quick-Fill Scenario Bar */}
        <div className="mb-6 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <SparklesIcon className="h-4 w-4 text-teal-600" />
              <span>Quick-Fill Reference Scenarios</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {SAMPLE_SCENARIOS.map((scenario) => {
                const isSelected = activePreset === scenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => applyScenario(scenario)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-150 ${
                      scenario.badgeClass
                    } ${isSelected ? "ring-2 ring-slate-900/15 shadow-sm" : ""}`}
                  >
                    <span>{scenario.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <RotateCcwIcon className="h-3 w-3" />
                <span>Clear</span>
              </button>
            </div>
          </div>
        </div>

        {/* API Error Alert */}
        {apiError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 shadow-sm"
          >
            <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div className="flex-1">
              <p className="font-semibold text-rose-900">Prediction Failed</p>
              <p className="mt-0.5 text-rose-700">{apiError}</p>
            </div>
            <button
              type="button"
              onClick={() => setApiError(null)}
              className="text-xs font-semibold text-rose-700 hover:text-rose-900"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Grouped Parameter Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {PARAMETER_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm"
            >
              <div className="mb-5 border-b border-slate-100 pb-3.5">
                <h2 className="text-base font-bold text-slate-900">{group.title}</h2>
                <p className="mt-0.5 text-xs text-slate-500">{group.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.fields.map((field) => {
                  const showError = touched[field.key] && fieldErrors[field.key];
                  return (
                    <div key={field.key}>
                      <label
                        htmlFor={`field-${field.key}`}
                        className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-700"
                      >
                        <span>{field.label}</span>
                        <span className="font-mono text-[11px] font-medium text-slate-400">
                          {field.min}–{field.max}
                        </span>
                      </label>

                      <div className="relative">
                        <input
                          id={`field-${field.key}`}
                          type="number"
                          inputMode="decimal"
                          name={field.key}
                          min={field.min}
                          max={field.max}
                          step={field.step}
                          value={formData[field.key]}
                          onChange={handleChange}
                          onBlur={() => handleBlur(field.key)}
                          placeholder={field.placeholder}
                          aria-invalid={Boolean(showError)}
                          className={`w-full rounded-xl border bg-slate-50/50 py-2.5 pl-3.5 pr-16 font-mono text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
                            showError
                              ? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/20"
                              : "border-slate-200 focus:border-teal-500 focus:ring-teal-500/20"
                          }`}
                        />
                        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-slate-400">
                          {field.unit}
                        </span>
                      </div>

                      {showError ? (
                        <p className="mt-1.5 text-xs font-medium text-rose-600">
                          {fieldErrors[field.key]}
                        </p>
                      ) : (
                        <p className="mt-1.5 text-[11px] text-slate-400">
                          {field.hint}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Submit Action Bar */}
          <div className="flex flex-col-reverse items-stretch justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
            <p className="text-xs text-slate-500">
              Predictions are normalized with the fitted{" "}
              <span className="font-mono font-medium text-slate-700">RobustScaler</span>{" "}
              before ensemble scoring.
            </p>

            <button
              type="submit"
              disabled={loading || !isFormValid}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                loading
                  ? "cursor-wait bg-slate-500"
                  : !isFormValid
                  ? "cursor-not-allowed bg-slate-300 text-slate-500"
                  : "bg-teal-600 shadow-lg shadow-teal-600/20 hover:-translate-y-0.5 hover:bg-teal-700"
              }`}
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  <span>Running Ensemble...</span>
                </>
              ) : (
                <>
                  <span>Predict Air Quality</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Predict;
