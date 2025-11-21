"use server";

import { generateScenario, type ScenarioBlueprint } from "@/lib/scenarioGenerator";
import { z } from "zod";

const promptSchema = z
  .string()
  .min(1, { message: "Décrivez votre besoin pour générer un scénario." })
  .max(600);

export async function buildScenario(formData: FormData): Promise<ScenarioBlueprint> {
  const prompt = formData.get("prompt");
  const parsed = promptSchema.safeParse(typeof prompt === "string" ? prompt : "");
  if (!parsed.success) {
    throw new Error(parsed.error.errors[0]?.message ?? "Prompt invalide.");
  }
  return generateScenario(parsed.data);
}
