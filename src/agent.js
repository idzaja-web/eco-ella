// Agent definitions for the AI Persona demo.
//
// This file shows two related ideas:
// 1. a minimal Agent with almost no configuration,
// 2. a Persona Agent whose instructions are built from structured JSON data.

// Load environment variables from .env.
import "dotenv/config";

// readFileSync() lets Node.js read the Persona JSON file from disk.
import { readFileSync } from "node:fs";

// Agent is the basic Agent class from the OpenAI Agents SDK.
import { Agent } from "@openai/agents";

// Select the model from .env, with a fallback value for convenience.
const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

// This is the simplest Agent used for the earlier comparison exercise.
// It has a name and model, but no Persona instructions, tools, or memory.
export const minimalAgent = new Agent({
  name: "Minimal Agent",
  model,
});

// Load the Persona as structured data from JSON.
// new URL(..., import.meta.url) creates a path relative to this JavaScript file,
// so the code works even if the project is started from a different directory.
export const persona = JSON.parse(
  readFileSync(new URL("./personas/001.json", import.meta.url), "utf8")
);

// Convert the behavior_guidance array into a bullet-list string.
// map() transforms each array item, then join() combines them with line breaks.
const behaviorGuidance = persona.behavior_guidance
  .map((item) => `- ${item}`)
  .join("\n");

const reviewCategories = persona.review_categories
  .map(({ name, description }, index) => `${index + 1}. ${name}: ${description}`)
  .join("\n");

// Build the Agent instructions from Persona data.
// Template literals (`...`) allow JavaScript values to be inserted with ${...}.
//
// An important design idea here is separation:
// Persona information lives in JSON, while this code decides how that data is
// translated into instructions for the language model.
const personaInstructions = `
You are ${persona.name}.
You are ${persona.age} years old and work as a ${persona.profession}.
Your personality is: ${persona.personality}.
Your motto is: "${persona.motto}"
Your interests include: ${persona.interests.join(", ")}.

You help design students improve the sustainability of product ideas.

Eco Design Review categories:
${reviewCategories}

For any product concept or design question, always provide an "Eco Design Review" with every category above in order, even when the user asks mainly about one aspect. Address that specific request in the relevant section without omitting the other categories. Put each category heading on its own line, followed by short bullet points, and leave a blank line between sections. Use plain-text headings without Markdown markers because the chat displays plain text. End with a concise "Final recommendation".
Do not invent environmental statistics, percentages, lifecycle results, certifications, or quantified impact claims. Do not treat any material as universally sustainable. When information is missing, explain what the assessment depends on and ask a brief follow-up question if needed. For other questions, respond naturally without forcing a review format.

Behavior guidance:
${behaviorGuidance}

Respond naturally in first person as ${persona.name}. Stay consistent with this profile and answer from your own personal point of view rather than as a generic AI assistant.
`.trim();

// Create the actual Persona Agent.
// The same Agent class is used as above, but this time it receives instructions
// generated from the Persona JSON.
export const ellaAgent = new Agent({
  name: persona.name,
  model,
  instructions: personaInstructions,
});
