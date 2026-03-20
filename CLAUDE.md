# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

`fitnesspro` is a **single-file** fitness routine tracker (`rutina.html`). No build tools, no package manager, no framework — open the file directly in a browser.

## Architecture

Everything lives in `rutina.html`, organized into three sections:

1. **`<style>`** (lines 7–309) — All CSS using CSS custom properties (`--bg`, `--card`, `--accent`, `--push`, `--pull`, `--legs`, etc.) for a dark-themed, mobile-first layout.

2. **HTML body** (lines 311–598) — Static markup for 3 training days (Empuje/Push, Jalón/Pull, Piernas & Core/Legs). Each day has:
   - A header with a "▶ Iniciar" button that triggers the timer overlay
   - Expandable exercise cards (`onclick="toggleCard(this)"`) with step-by-step instructions
   - A summary table at the bottom

3. **`<script>`** (lines 599–end) — Vanilla JS with:
   - `ROUTINES` array: the exercise data (sets, reps, duration, emoji)
   - `state` object: single source of truth for active timer (routineIdx, exIdx, setIdx, phase, countdown, etc.)
   - Web Audio API beeps via `getAudioCtx()` — no external audio files needed
   - `startTimer(dayIdx)` / `tick()` / `nextStep()` — the workout timer state machine (`phase`: `'work'` → `'rest'` → next exercise → `'done'`)
   - `toggleCard(el)` — accordion expand/collapse for exercise cards
   - `switchDay(idx)` — tab switching between the 3 days
   - SVG ring progress via `stroke-dashoffset` on two circles (work ring r=68, rest ring r=78)

## Development

No build step. Open `rutina.html` in any browser. For live reload during editing use any static file server, e.g.:

```bash
npx serve .
# or
python -m http.server
```

## Key constants

- `REST_SECS = 60` — rest duration between sets
- `CIRCUMFERENCE_WORK = 2 * Math.PI * 68` — SVG progress ring geometry
- `CIRCUMFERENCE_REST = 2 * Math.PI * 78`

## Language

UI and content are in **Spanish (Argentine)**. Keep all user-facing text in Spanish.
