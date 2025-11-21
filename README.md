# Forge IA Make – Générateur de scénarios agentiques

Application Next.js qui transforme un simple prompt en plans Make détaillés intégrant des agents IA orchestrés. L’interface fournit un formulaire ergonomique, des suggestions de prompts et une visualisation complète des workflows, agents, modules Make et artefacts livrables.

## 🚀 Démarrage

```bash
npm install
npm run dev
# http://localhost:3000
```

### Tests manuels recommandés

1. Lancer `npm run build` pour vérifier la compilation.
2. Tester plusieurs prompts (marketing, support, CRM…) et observer l’adaptation des agents.
3. Explorer les artefacts générés et copier le Markdown si besoin.

## 🧠 Fonctionnalités clés

- Génération déterministe de plans Make multi-workflows basée sur le prompt.
- Agents IA dotés de rôles, outils, protocoles et plans de fallback.
- Modules Make assortis de descriptions opérationnelles.
- Artefacts livrables prêts à être capitalisés (brief, spécification, prompt versionné).
- Interface sombre/clair avec suggestions intelligentes et état de chargement fluide.

## 🛠️ Stack

- Next.js 14 (App Router, Server Actions)
- React 18 + TypeScript
- Tailwind CSS
- Zod pour la validation du prompt

## 📁 Structure

```
app/
  actions.ts        # Server action pour générer le scénario
  layout.tsx        # Shell applicatif (header, footer, thème)
  page.tsx          # Page principale
components/
  ScenarioBuilder.tsx
lib/
  scenarioGenerator.ts
```

## 📄 Licence

MIT – libre de l’adapter à vos propres cas d’usage agentiques.
