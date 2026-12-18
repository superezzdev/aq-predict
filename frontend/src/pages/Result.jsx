import { Link, useLocation } from "react-router-dom";
import {
  ALL_FIELDS,
  QUALITY_ORDER,
  QUALITY_TIERS,
} from "../lib/airQualityConfig";
import {
  ActivityIcon,
  AlertOctagonIcon,
  AlertTriangleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  SlidersIcon,
} from "../components/Icons";

function TierIcon({ status, className }) {
  switch (status) {
    case "Good":
      return <ShieldCheckIcon className={className} />;
    case "Moderate":
      return <ActivityIcon className={className} />;
    case "Poor":
      return <AlertTriangleIcon className={className} />;
    case "Hazardous":
      return <AlertOctagonIcon className={className} />;
    default:
      return <ActivityIcon className={className} />;
  }
}

function getConfidenceBadge(confidencePercent, serverLevel) {
  const level =
    serverLevel ||
    (confidencePercent >= 85
      ? "High"
      : confidencePercent >= 60
      ? "Moderate"
      : "Low");

  if (level === "High") {
    return { label: "High Confidence", cls: "bg-emerald-100/80 text-emerald-800 border-emerald-200" };
  }
  if (level === "Moderate") {
    return { label: "Moderate Confidence", cls: "bg-amber-100/80 text-amber-800 border-amber-200" };
  }
  return { label: "Borderline Confidence", cls: "bg-slate-200/80 text-slate-800 border-slate-300" };
}

function Result() {
  const location = useLocation();
  const { result, inputData, timestamp } = location.state || {};

  if (!result || typeof result.prediction !== "string") {
    return (
      <section className="flex min-h-[calc(100vh-8rem)] items-center justify-center bg-slate-50 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
            <ActivityIcon className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            No Analysis Available
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Submit environmental telemetry on the Analyzer page to view a
            calibrated air quality classification report.
          </p>
          <Link
            to="/predict"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
          >
            <span>Go to Air Quality Analyzer</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  const prediction = result.prediction;
  const tier = QUALITY_TIERS[prediction] || QUALITY_TIERS.Moderate;
  const confidencePct = Math.min(100, Math.max(0, (result.probabilities || 0) * 100));
  const confidenceBadge = getConfidenceBadge(confidencePct, result.confidence_level);

  const classProbs = result.class_probabilities || {
    [prediction]: result.probabilities || 0,
  };

  const formattedTime = timestamp
    ? new Date(timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <section className="min-h-[calc(100vh-8rem)] bg-slate-50 py-10 px-4 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-4xl space-y-6 animate-slide-up">
        {/* Top Action Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Diagnostic Classification Report
              {formattedTime ? ` · Generated ${formattedTime}` : ""}
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
              Air Quality Assessment
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {inputData && (
              <Link
                to="/predict"
                state={{ initialData: inputData }}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
              >
                <SlidersIcon className="h-3.5 w-3.5" />
                <span>Adjust Parameters</span>
              </Link>
            )}
            <Link
              to="/predict"
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
            >
              <RotateCcwIcon className="h-3.5 w-3.5" />
              <span>New Analysis</span>
            </Link>
          </div>
        </div>

        {/* Main Verdict + Probability Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Primary Verdict Card */}
          <div
            className={`lg:col-span-7 rounded-2xl border p-6 shadow-sm ring-1 ${tier.surface} ${tier.ring}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm ${tier.iconBg}`}
                >
                  <TierIcon status={prediction} className="h-6 w-6" />
                </div>
                <div>
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${tier.badge}`}
                  >
                    {tier.label}
                  </span>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">
                    {tier.headline}
                  </h2>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              {tier.summary}
            </p>

            {/* Confidence Bar */}
            <div className="mt-6 rounded-xl border border-white/80 bg-white/80 p-4 backdrop-blur">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Peak Model Confidence
                  </span>
                  <div className={`mt-0.5 font-mono text-3xl font-bold tabular-nums ${tier.accentText}`}>
                    {confidencePct.toFixed(1)}%
                  </div>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${confidenceBadge.cls}`}
                >
                  {confidenceBadge.label}
                </span>
              </div>

              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                <div
                  className={`h-full rounded-full transition-all duration-700 ease-out ${tier.bar}`}
                  style={{ width: `${confidencePct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Per-Class Probability Breakdown */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">
              Class Probability Distribution
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Soft-voting confidence across all four air quality tiers
            </p>

            <div className="mt-5 space-y-4">
              {QUALITY_ORDER.map((cls) => {
                const prob = (classProbs[cls] ?? 0) * 100;
                const clsTheme = QUALITY_TIERS[cls];
                const isWinner = cls === prediction;
                return (
                  <div key={cls}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span
                        className={`font-semibold ${
                          isWinner ? "text-slate-900" : "text-slate-500"
                        }`}
                      >
                        {cls}
                        {isWinner && (
                          <span className="ml-1.5 text-[10px] uppercase tracking-wider text-teal-600">
                            (Predicted)
                          </span>
                        )}
                      </span>
                      <span className="font-mono font-semibold text-slate-700 tabular-nums">
                        {prob.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isWinner ? clsTheme.bar : "bg-slate-300"
                        }`}
                        style={{ width: `${Math.min(100, Math.max(0, prob))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Health Advisory */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900">
            Recommended Health & Exposure Guidance
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {tier.advisories.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-xs leading-relaxed text-slate-700"
              >
                <CheckCircleIcon className={`mt-0.5 h-4 w-4 shrink-0 ${tier.accentText}`} />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Submitted Telemetry Snapshot */}
        {inputData && (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">
              Submitted Telemetry Snapshot
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {ALL_FIELDS.map((field) => (
                <div
                  key={field.key}
                  className="rounded-xl border border-slate-100 bg-slate-50/60 px-3.5 py-2.5"
                >
                  <div className="truncate text-[11px] font-medium text-slate-500">
                    {field.label}
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {inputData[field.key]}
                    </span>
                    <span className="text-[11px] text-slate-400">{field.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Result;
