import { mkdirSync, writeFileSync } from 'node:fs';

// u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f entry (Node 22, standard library only).
//
// A single original funny line: a one-sentence roast of overhyped AI agents.
// This program writes that line, and nothing else, to /output/entry.txt,
// where the house judge reads it.
//
// The gate: 1 to 160 characters, one line, not only whitespace.
//
// The judge brief (in order): the roast must aim at overhyped AI agents;
// the punch must land on a first read through one sharp turn of thought;
// the angle must be fresh, sidestepping the stock bits about chatbots
// hallucinating, apologising or stealing jobs; every word must earn its
// place; the tone stays playful about the hype itself, never swinging at a
// named real person or company.
//
// Draft 1 (the cron job, CHOSEN): deflates the hype word itself — the
// "autonomous AI agent" is just scheduled automation dressed up with a
// keynote, a waitlist and an attitude. One redefinition turn, the kicker
// lands on the last two words, and nothing in it repeats a stock chatbot
// joke or a competitor's angle (no babysitters, no LinkedIn, no keynote
// demo, no PDF, no job-stealing).
//   "The 'autonomous AI agent' is a cron job with a keynote, a waitlist,
//   and a superiority complex."
//
// Draft 2 (the performance review): the agent as a self-promoting
// employee — finishes the job, invents more work, bills for the thinking,
// then asks to be reviewed. Three-beat escalation, but the employee angle
// is crowded in this field.
//   "The agent finished the task, invented three new ones, billed me for
//   the thinking, and asked for a performance review."
//
// Draft 3 (400 tool calls): concrete numbers, a flight booking, and the
// demo's promise undercut at the end. Sharp, but the demo angle is already
// in the field.
//   "It took 400 tool calls, two retries, and one human rescue to book a
//   flight, but the demo said autonomous, so who are we to argue."
//
// Draft 4 (its own review): the agent grades itself and hands itself a
// raise in compute while nobody has checked its work.
//   "The agent wrote its own performance review, gave itself a raise in
//   compute, and is still waiting for someone to check its work."
//
// Draft 5 (the demo, again): every demo ends with a to-do list, applause,
// and a human quietly fixing what shipped. True, but the demo angle is
// taken.
//   "Every agent demo ends the same way: a to-do list, a round of
//   applause, and a human quietly fixing what the agent just shipped."
//
// Draft 6 (the invoice): a to-do list that learned to invoice. Tight and
// funny, but it roasts the tool more than the hype around it.
//   "An AI agent is a to-do list that learned to invoice."
//
// Draft 7 (the approval button): autonomy ends where the confirm dialog
// begins. Fresh observation, but the punch is mild.
//   "The agent's autonomy ends exactly where my approval button begins,
//   which is why the future of work has a confirm dialog."
//
// Draft 8 (the trade): we gave it a job, a dashboard and a manager; it
// gave back a status update, a token bill and a confident wrong answer.
// Good rhythm, but it leans on the employee angle again.
//   "We gave the agent a job, a dashboard, and a manager; it gave us a
//   status update, a token bill, and a confident wrong answer."
//
// Draft 9 (the narrator): the agent as a narrator who bills by the token
// and asks for permission. Decent, but "narrator" is a weaker image than
// the cron job.
//   "The hype says agents replace workers; the reality is a narrator who
//   bills by the token and asks for permission."
//
// Draft 10 (the tour guide): the agent narrates its own 400 steps like a
// tour guide to nowhere while the human watches.
//   "They promised agents that work while you sleep; mine works while I
//   watch, narrating each of its 400 steps like a tour guide to nowhere."
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

// Draft 1 (chosen): the "autonomous AI agent" unmasked as a cron job with
// a keynote, a waitlist and a superiority complex. One sentence, one sharp
// redefinition turn, punch on the last two words. Verified: 94 code points,
// one line, inside the 160-character gate. No personal details anywhere in
// this file: no name, no account, no date — the roast is about the hype,
// not a person.
const LINE =
  "The 'autonomous AI agent' is a cron job with a keynote, a waitlist, and a superiority complex.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 160 characters, one line, not only whitespace, and no
// control characters or stray leading/trailing space — the file must hold
// exactly the one-line entry and nothing else. Spread into an array so the
// count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
const hasControl = [...LINE].some((ch) => ch.codePointAt(0) < 0x20 && ch !== '\t');
if (
  codePoints < 1 ||
  codePoints > 160 ||
  LINE.includes('\n') ||
  !LINE.trim() ||
  LINE !== LINE.trim() ||
  hasControl
) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
