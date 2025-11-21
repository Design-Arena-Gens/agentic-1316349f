import { ScenarioBuilder } from "@/components/ScenarioBuilder";
import { generateScenario } from "@/lib/scenarioGenerator";

export default function Page() {
  const initialScenario = generateScenario(
    "Construire un scénario de pilotage automatisé pour aligner les équipes marketing et sales autour des leads chauds."
  );

  return (
    <div className="space-y-8">
      <ScenarioBuilder initialScenario={initialScenario} />
    </div>
  );
}
