import type { Flashcard, Lesson, Question } from "@/lib/types";

import { orientationLessons } from "./content/orientation";
import { orientationQuestions } from "./content/orientation-questions";
import { orientationFlashcards } from "./content/orientation-flashcards";
import { ccpRefresherLessons } from "./content/ccp-refresher";
import { ccpRefresherQuestions, ccpRefresherFlashcards } from "./content/ccp-refresher-questions";
import { ccpBridgeLessons, ccpBridgeQuestions, ccpBridgeFlashcards } from "./content/ccp-bridge";

import { iamLessons } from "./content/iam";
import { iamQuestions } from "./content/iam-questions";
import { iamFlashcards } from "./content/iam-flashcards";

import { computeLessons } from "./content/compute";
import { computeQuestions } from "./content/compute-questions";
import { computeFlashcards } from "./content/compute-flashcards";

import { storageLessons } from "./content/storage";
import { storageQuestions } from "./content/storage-questions";
import { storageFlashcards } from "./content/storage-flashcards";

import { networkingLessons } from "./content/networking";
import { networkingQuestions } from "./content/networking-questions";
import { networkingFlashcards } from "./content/networking-flashcards";

import { databaseLessons } from "./content/databases";
import { databaseQuestions } from "./content/databases-questions";
import { databaseFlashcards } from "./content/databases-flashcards";

import { integrationLessons } from "./content/integration";
import { integrationQuestions } from "./content/integration-questions";
import { integrationFlashcards } from "./content/integration-flashcards";

import { analyticsLessons } from "./content/analytics";
import { analyticsQuestions } from "./content/analytics-questions";
import { analyticsFlashcards } from "./content/analytics-flashcards";

import { securityLessons } from "./content/security";
import { securityQuestions } from "./content/security-questions";
import { securityFlashcards } from "./content/security-flashcards";

import { governanceLessons } from "./content/governance";
import { governanceQuestions } from "./content/governance-questions";
import { governanceFlashcards } from "./content/governance-flashcards";

import { miscLessons } from "./content/misc";
import { miscQuestions } from "./content/misc-questions";
import { miscFlashcards } from "./content/misc-flashcards";

import { examMasteryLessons } from "./content/exam-mastery";
import { examMasteryQuestions } from "./content/exam-mastery-questions";
import { examMasteryFlashcards } from "./content/exam-mastery-flashcards";

import { deepDivesA } from "./content/deep-dives-a";
import { deepDivesB } from "./content/deep-dives-b";
import { deepDivesC } from "./content/deep-dives-c";
import { deepDivesD } from "./content/deep-dives-d";
import { deepDivesE } from "./content/deep-dives-e";
import { withFifthOptions } from "./multi-response";
import { deepDivesF } from "./content/deep-dives-f";
import { deepDivesG } from "./content/deep-dives-g";
import { deepDivesH } from "./content/deep-dives-h";
import { deepDivesI } from "./content/deep-dives-i";
import { deepDivesJ } from "./content/deep-dives-j";
import { deepDivesK } from "./content/deep-dives-k";
import { deepDivesL } from "./content/deep-dives-l";
import { deepDivesM } from "./content/deep-dives-m";
import { deepDivesN } from "./content/deep-dives-n";
import { deepDiveMNQuestions, deepDiveMNFlashcards } from "./content/deep-dives-mn-questions";
import { deepDivesO } from "./content/deep-dives-o";
import { deepDivesP } from "./content/deep-dives-p";
import { deepDiveOPQuestions, deepDiveOPFlashcards } from "./content/deep-dives-op-questions";
import { deepDivesQ } from "./content/deep-dives-q";
import { deepDivesR } from "./content/deep-dives-r";
import { deepDiveQQuestions, deepDiveQQFlashcards } from "./content/deep-dives-q-questions";
import { deepDiveRQuestions, deepDiveRFlashcards } from "./content/deep-dives-r-questions";
import { hardScenarioQuestions } from "./content/hard-scenarios-questions";
import { studySkillsLessons, studySkillsQuestions, studySkillsFlashcards } from "./content/study-skills";
import { withTaglish } from "./question-taglish";
import { withTeacherNotes } from "./teacher-notes";
import { deepDiveKLQuestions, deepDiveKLFlashcards } from "./content/deep-dives-kl-questions";
import { deepDiveIJQuestions, deepDiveIJFlashcards } from "./content/deep-dives-ij-questions";
import { deepDiveGHQuestions, deepDiveGHFlashcards } from "./content/deep-dives-gh-questions";
import { deepDiveFQuestions, deepDiveFFlashcards } from "./content/deep-dives-f-questions";
import { deepDiveEQuestions, deepDiveEFlashcards } from "./content/deep-dives-e-questions";
import { deepDiveDQuestions, deepDiveDFlashcards } from "./content/deep-dives-d-questions";
import { deepDiveCQuestions, deepDiveCFlashcards } from "./content/deep-dives-c-questions";
import { deepDiveQuestions, deepDiveFlashcards } from "./content/deep-dives-questions";

export const allLessons: Lesson[] = withTeacherNotes([
  ...orientationLessons,
  ...ccpRefresherLessons,
  ...ccpBridgeLessons,
  ...iamLessons,
  ...computeLessons,
  ...storageLessons,
  ...networkingLessons,
  ...databaseLessons,
  ...integrationLessons,
  ...analyticsLessons,
  ...securityLessons,
  ...governanceLessons,
  ...miscLessons,
  ...deepDivesA,
  ...deepDivesB,
  ...deepDivesC,
  ...deepDivesD,
  ...deepDivesE,
  ...deepDivesF,
  ...deepDivesG,
  ...deepDivesH,
  ...deepDivesI,
  ...deepDivesJ,
  ...deepDivesK,
  ...deepDivesL,
  ...deepDivesM,
  ...deepDivesN,
  ...deepDivesO,
  ...deepDivesP,
  ...deepDivesQ,
  ...deepDivesR,
  ...studySkillsLessons,
  ...examMasteryLessons,
]);

export const allQuestions: Question[] = withTaglish(withFifthOptions([
  ...orientationQuestions,
  ...ccpRefresherQuestions,
  ...ccpBridgeQuestions,
  ...iamQuestions,
  ...computeQuestions,
  ...storageQuestions,
  ...networkingQuestions,
  ...databaseQuestions,
  ...integrationQuestions,
  ...analyticsQuestions,
  ...securityQuestions,
  ...governanceQuestions,
  ...miscQuestions,
  ...deepDiveQuestions,
  ...deepDiveCQuestions,
  ...deepDiveDQuestions,
  ...deepDiveEQuestions,
  ...deepDiveFQuestions,
  ...deepDiveGHQuestions,
  ...deepDiveIJQuestions,
  ...deepDiveKLQuestions,
  ...deepDiveMNQuestions,
  ...deepDiveOPQuestions,
  ...deepDiveQQuestions,
  ...deepDiveRQuestions,
  ...hardScenarioQuestions,
  ...studySkillsQuestions,
  ...examMasteryQuestions,
]));

export const allFlashcards: Flashcard[] = [
  ...orientationFlashcards,
  ...ccpRefresherFlashcards,
  ...ccpBridgeFlashcards,
  ...iamFlashcards,
  ...computeFlashcards,
  ...storageFlashcards,
  ...networkingFlashcards,
  ...databaseFlashcards,
  ...integrationFlashcards,
  ...analyticsFlashcards,
  ...securityFlashcards,
  ...governanceFlashcards,
  ...miscFlashcards,
  ...deepDiveFlashcards,
  ...deepDiveCFlashcards,
  ...deepDiveDFlashcards,
  ...deepDiveEFlashcards,
  ...deepDiveFFlashcards,
  ...deepDiveGHFlashcards,
  ...deepDiveIJFlashcards,
  ...deepDiveKLFlashcards,
  ...deepDiveMNFlashcards,
  ...deepDiveOPFlashcards,
  ...deepDiveQQFlashcards,
  ...deepDiveRFlashcards,
  ...studySkillsFlashcards,
  ...examMasteryFlashcards,
];

export const lessonById = new Map<string, Lesson>(allLessons.map((l) => [l.id, l]));
export const questionById = new Map<string, Question>(allQuestions.map((q) => [q.id, q]));
export const flashcardById = new Map<string, Flashcard>(allFlashcards.map((f) => [f.id, f]));

export const lessonCategories: string[] = Array.from(
  new Set(allLessons.map((l) => l.category))
).sort();

export function lessonsByCategory(category: string): Lesson[] {
  return allLessons.filter((l) => l.category === category);
}

export function questionsForLesson(lessonId: string): Question[] {
  const lesson = lessonById.get(lessonId);
  if (!lesson) return [];
  return lesson.questionIds
    .map((id) => questionById.get(id))
    .filter((q): q is Question => Boolean(q));
}

export function flashcardsForLesson(lessonId: string): Flashcard[] {
  return allFlashcards.filter((f) => f.serviceId === lessonId);
}

export function questionDomainMap(): Record<string, 1 | 2 | 3 | 4> {
  const map: Record<string, 1 | 2 | 3 | 4> = {};
  for (const q of allQuestions) map[q.id] = q.domain;
  return map;
}
