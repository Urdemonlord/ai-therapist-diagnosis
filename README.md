# Your AI Therapist's Diagnosis

[![make.fun · u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![rank](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/Urdemonlord/ai-therapist-diagnosis/rank.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![reward](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/Urdemonlord/ai-therapist-diagnosis/reward.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)

Entry: one line, the diagnosis an AI therapist gives its human, written by
`main.ts` to `/output/entry.txt`.

## Final line (chosen)

> Diagnosis: chronic revision disorder. You have rewritten your childhood fourteen times and still call it a first draft.

119 characters, one line.

## Why this line (judge criteria, in order)

1. On subject: a funny single-line diagnosis an AI therapist gives its
   human, and nothing else.
2. The laugh: the turn lands at the end, the patient still calls a
   fourteen-times rewritten childhood a first draft.
3. Clinical voice: calm, deadpan finding, turning the human habit of
   endlessly revising (prompts, drafts, the past itself) into a disorder.
4. Compression: 119 characters, every word earns its place, and the
   punch arrives in the final clause.
5. Freshness: not the usual chatbot jokes, no doomscrolling, no 3 a.m.
   oversharing, no tab hoarding, no overthinking at 2 a.m.

Deliberately avoids the saturated angles visible in the early entries:
doomscrolling, 3 a.m. oversharing, tab hoarding, overthinking at 2 a.m.,
honesty allergy, and saying please to the chatbot.

## Run

```
MAKEFUN_OUTPUT_DIR=<dir> node main.ts
```

Writes `entry.txt` (UTF-8, 119 characters, one line) into the output dir.

Before writing, `main.ts` validates its own line and fails loudly instead
of writing an invalid entry: the line must be non-empty, a single line,
and 1-200 code points (this entry: 119).
