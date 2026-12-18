import { Link } from "react-router-dom";
import {
  ActivityIcon,
  ArrowRightIcon,
  CpuIcon,
  ShieldCheckIcon,
  SparklesIcon,
  WindIcon,
} from "../components/Icons";

const TIER_PREVIEW = [
  { name: "Good", range: "Low pollutant load", dot: "bg-emerald-500", pill: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  { name: "Moderate", range: "Mild urban traces", dot: "bg-amber-500", pill: "text-amber-700 bg-amber-50 border-amber-200" },
  { name: "Poor", range: "Elevated exposure", dot: "bg-orange-500", pill: "text-orange-700 bg-orange-50 border-orange-200" },
  { name: "Hazardous", range: "Critical alert", dot: "bg-rose-600", pill: "text-rose-700 bg-rose-50 border-rose-200" },
];

const TELEMETRY_PREVIEW = [
  { label: "PM2.5", value: "14.2", unit: "µg/m³" },
  { label: "PM10", value: "26.8", unit: "µg/m³" },
  { label: "NO₂", value: "16.2", unit: "ppb" },
  { label: "CO", value: "1.07", unit: "ppm" },
];

function Home() {
  return (
    <div className="relative overflow-hidden bg-slate-50">
      {/* Subtle atmospheric background grid + glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-slate [mask-image:linear-gradient(to_bottom,white,transparent_85%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-teal-400/15 via-emerald-300/10 to-sky-400/15 blur-3xl" />

      <section className="relative mx-auto max-w-6xl px-4 pt-14 pb-20 sm:px-6 lg:pt-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 animate-slide-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-teal-800 shadow-sm backdrop-blur">
              <SparklesIcon className="h-3.5 w-3.5 text-teal-600" />
              <span>Soft-Voting Ensemble · 92.3% Holdout Accuracy</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Real-time air quality{" "}
              <span className="bg-gradient-to-r from-teal-600 via-emerald-600 to-sky-600 bg-clip-text text-transparent">
                risk intelligence.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Evaluate particulate matter, trace gas concentrations, meteorology,
              and urban proximity in milliseconds using a calibrated CatBoost,
              SVC, and Gradient Boosting ensemble.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/predict"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
              >
                <span>Launch Air Quality Analyzer</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <Link
                to="/predict?preset=good"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
              >
                <span>Try Sample Scenario</span>
              </Link>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-200/80 pt-7">
              <div>
                <div className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                  92.16%
                </div>
                <div className="mt-1 text-xs font-medium text-slate-500">
                  Validation Accuracy
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                  9 Signals
                </div>
                <div className="mt-1 text-xs font-medium text-slate-500">
                  Sensor & Urban Inputs
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                  4 Tiers
                </div>
                <div className="mt-1 text-xs font-medium text-slate-500">
                  Calibrated Probabilities
                </div>
              </div>
            </div>
          </div>

          {/* Right Telemetry Card */}
          <div className="lg:col-span-5 animate-fade-in">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-900/[0.04]">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Inference Pipeline
                  </p>
                  <h2 className="mt-0.5 text-base font-bold text-slate-900">
                    Weighted Voting Classifier
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Ready
                </span>
              </div>

              {/* Sample Input Strip */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {TELEMETRY_PREVIEW.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
                  >
                    <div className="text-[11px] font-semibold text-slate-400">
                      {item.label}
                    </div>
                    <div className="mt-0.5 flex items-baseline gap-1">
                      <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                        {item.value}
                      </span>
                      <span className="text-xs text-slate-500">{item.unit}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Output Classification Tiers */}
              <div className="mt-5">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Classification Spectrum
                </p>
                <div className="space-y-2">
                  {TIER_PREVIEW.map((tier) => (
                    <div
                      key={tier.name}
                      className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2 text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`h-2.5 w-2.5 rounded-full ${tier.dot}`} />
                        <span className="font-semibold text-slate-800">{tier.name}</span>
                      </div>
                      <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${tier.pill}`}>
                        {tier.range}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-xs text-slate-300">
                <span>Scaling: RobustScaler</span>
                <span className="font-mono text-teal-400">CatBoost · SVC · GBDT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Trio */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <WindIcon className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Multi-Pollutant Fusion
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Combines PM2.5, PM10, NO₂, SO₂, and CO with temperature, humidity,
              industrial proximity, and population density.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <CpuIcon className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              SLSQP-Optimized Ensemble
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Blends CatBoost, RBF Support Vector Classifier, and Gradient
              Boosting with mathematically optimized voting weights.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <ShieldCheckIcon className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Transparent Confidence
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Inspect full class probability distributions across all four tiers
              alongside tailored respiratory health advisories.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
