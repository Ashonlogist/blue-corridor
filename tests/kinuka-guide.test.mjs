import assert from "node:assert/strict";
import test from "node:test";
import { answerOffline, KINUKA_KNOWLEDGE } from "../src/lib/kinuka.ts";

test("Kinuka's starter questions lead to the corresponding project topics offline", () => {
  for (const [question, topic] of [
    ["What is the Blue Corridor?", "overview"],
    ["What does Phase 0 cover?", "research"],
    ["What is the jobs target?", "jobs"],
    ["What should I do if I see illegal mining?", "safety"],
  ]) {
    assert.equal(answerOffline(question)?.answer, KINUKA_KNOWLEDGE.find(({ id }) => id === topic).answer, question);
  }
});

test("the guide distinguishes questions about estimated costs, project status and unrelated topics", () => {
  assert.match(answerOffline("Tell me about the costs")?.source, /\/economics/);
  assert.match(answerOffline("Has the project started?")?.source, /\/research/);
  assert.equal(answerOffline("What is a good pasta recipe?"), null);
});
