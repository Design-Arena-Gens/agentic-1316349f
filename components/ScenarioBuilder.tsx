"use client";

import { FormEvent, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { buildScenario } from "@/app/actions";
import type { ScenarioBlueprint, ScenarioStep, ScenarioWorkflow } from "@/lib/scenarioGenerator";
import { clsx } from "clsx";

type ScenarioState =
  | {
      scenario: ScenarioBlueprint;
      error: null;
    }
  | {
      scenario: ScenarioBlueprint | null;
      error: string;
    };

const suggestions = [
  "Déployer un onboarding client automatisé sur HubSpot avec suivi Slack",
  "Coordonner le support client et l’analyse sentimentale des tickets",
  "Générer un calendrier éditorial multicanal depuis un brief marketing",
  "Synchroniser les comptes CRM et lancer une campagne de nurturing IA"
];

function StepCard({ step }: { step: ScenarioStep }) {
  return (
    <li className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 shadow-lg shadow-slate-950/40">
      <div className="flex items-center justify-between text-sm uppercase tracking-wide text-brand-400">
        <span>Étape {step.order}</span>
        <span>{step.makeModule.title}</span>
      </div>
      <h4 className="mt-2 text-lg font-semibold text-slate-100">{step.name}</h4>
      <p className="mt-1 text-sm text-slate-300">{step.makeModule.description}</p>
      <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
        <div>
          <p className="font-semibold text-slate-200">Agent</p>
          <p className="text-slate-300">{step.agent.name}</p>
          <p className="text-slate-500">{step.agent.role}</p>
        </div>
        <div>
          <p className="font-semibold text-slate-200">Inputs</p>
          <ul className="mt-1 space-y-1">
            {step.inputs.map((input) => (
              <li key={input} className="text-slate-300">
                ▹ {input}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-slate-200">Outputs</p>
          <ul className="mt-1 space-y-1">
            {step.outputs.map((output) => (
              <li key={output} className="text-slate-300">
                ▹ {output}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-3 rounded-md border border-slate-800/80 bg-slate-900/80 p-3 text-xs text-slate-400">
        <p>
          <span className="font-semibold text-slate-200">Protocole:</span> {step.agent.decisionProtocol}
        </p>
        <p className="mt-2">
          <span className="font-semibold text-slate-200">Fallback:</span> {step.fallbackPlan}
        </p>
      </div>
    </li>
  );
}

function WorkflowCard({ workflow }: { workflow: ScenarioWorkflow }) {
  return (
    <section className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-6 backdrop-blur">
      <header className="flex flex-col gap-2 border-b border-slate-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-100">{workflow.name}</h3>
          <p className="text-sm text-slate-400">Déclencheur : {workflow.trigger}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {workflow.contextSignals.map((signal) => (
            <span
              key={signal}
              className="rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 font-medium text-brand-200"
            >
              {signal}
            </span>
          ))}
        </div>
      </header>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {workflow.steps.map((step) => (
          <StepCard key={`${workflow.name}-${step.order}`} step={step} />
        ))}
      </ul>
      <footer className="mt-6 rounded-lg border border-slate-800 bg-slate-900/80 p-4 text-sm text-slate-300">
        <span className="font-semibold text-slate-100">Metric clé:</span> {workflow.evaluationMetric}
      </footer>
    </section>
  );
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
      {message}
    </div>
  );
}

export function ScenarioBuilder({ initialScenario }: { initialScenario: ScenarioBlueprint }) {
  const [hoveredSuggestion, setHoveredSuggestion] = useState<string | null>(null);
  const [optimistic, setOptimistic] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const initialState: ScenarioState = useMemo(
    () => ({
      scenario: initialScenario,
      error: null
    }),
    [initialScenario]
  );

  const [state, setState] = useState<ScenarioState>(initialState);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (isPending) {
      setHoveredSuggestion(null);
    }
  }, [isPending]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const rawPrompt = formData.get("prompt");
    const promptValue = typeof rawPrompt === "string" ? rawPrompt : "";

    startTransition(async () => {
      try {
        const scenario = await buildScenario(formData);
        setState({ scenario, error: null });
        setOptimistic(promptValue);
      } catch (error) {
        const message = error instanceof Error ? error.message : "Une erreur est survenue.";
        setState((previous) => ({
          scenario: previous.scenario,
          error: message
        }));
      }
    });
  };

  const scenario = state.scenario ?? initialScenario;
  const activePrompt = optimistic || scenario.promptEcho;

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-sm text-slate-300">
            <span className="text-base font-semibold text-slate-100">
              Décrivez votre scénario Make idéal
            </span>
            <textarea
              name="prompt"
              placeholder="Exemple : Créer une orchestration automatisée pour synchroniser les leads entrants et déclencher un nurture personnalisé."
              className={clsx(
                "min-h-[160px] w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-base text-slate-100 shadow-inner transition",
                isPending
                  ? "border-brand-500/60 ring-2 ring-brand-500/40"
                  : "focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
              )}
              value={optimistic}
              onChange={(event) => setOptimistic(event.target.value)}
              disabled={isPending}
              ref={textareaRef}
            />
          </label>
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-wide text-slate-500">
              Suggestions intelligentes
            </span>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onMouseEnter={() => setHoveredSuggestion(suggestion)}
                  onMouseLeave={() => setHoveredSuggestion(null)}
                  onClick={() => {
                    setOptimistic(suggestion);
                    textareaRef.current?.focus();
                  }}
                  className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-sm text-slate-200 transition hover:border-brand-500 hover:text-brand-200"
                >
                  {suggestion}
                </button>
              ))}
            </div>
            {hoveredSuggestion && (
              <p className="text-sm text-slate-400">
                Aperçu: {hoveredSuggestion.slice(0, 120)}
                {hoveredSuggestion.length > 120 ? "…" : ""}
              </p>
            )}
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Notre moteur génère des workflows détaillés, des agents orchestrés et des artefacts livrables.
            </p>
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center justify-center rounded-full border border-brand-500/60 bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-brand-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-500/40 disabled:cursor-progress disabled:opacity-80"
            >
              {isPending ? "Génération en cours…" : "Générer le scénario"}
            </button>
          </div>
        </form>
        {state.error && <ErrorBanner message={state.error} />}
      </section>

      <section className="space-y-4">
        <header className="flex flex-col gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-400">Mission</p>
            <h2 className="text-3xl font-bold text-slate-100">{scenario.title}</h2>
            <p className="mt-2 text-sm text-slate-300">{scenario.mission}</p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="rounded-xl border border-brand-500/40 bg-brand-500/10 p-4 text-sm text-brand-100">
              <p className="font-semibold text-brand-200">Synthèse IA</p>
              <p className="mt-1 leading-relaxed">{scenario.summary}</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-300">
              <p className="font-semibold text-slate-200">Prompt actif</p>
              <p className="mt-1 leading-relaxed text-slate-400">{activePrompt}</p>
            </div>
          </div>
        </header>
        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur">
          <h3 className="text-lg font-semibold text-slate-100">Automations recommandées</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {scenario.recommendedAutomation.map((tip) => (
              <li
                key={tip}
                className="rounded-lg border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-300"
              >
                {tip}
              </li>
            ))}
          </ul>
        </div>
        {scenario.workflows.map((workflow) => (
          <WorkflowCard key={workflow.name} workflow={workflow} />
        ))}
      </section>

      <section className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur">
        <h3 className="text-lg font-semibold text-slate-100">Artefacts livrables</h3>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {scenario.artifacts.map((artifact) => (
            <article
              key={artifact.title}
              className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300"
            >
              <h4 className="text-lg font-semibold text-slate-100">{artifact.title}</h4>
              <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-lg border border-slate-800/80 bg-slate-900/70 p-3 text-xs text-slate-400">
                {artifact.content}
              </pre>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
