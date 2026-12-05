// Where each tool opens: on a finished run (or a telling moment of it), never
// on an empty "nothing has happened yet" screen. A share link keeps its own
// moment, so the lessons' links still open at the start.
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"

import { lastAtOrBefore, openingClock } from "../src/net-visual/components/timeline.ts"
import { createNetsim } from "../src/net-visual/core/netsim.ts"
import * as link from "../src/net-visual/core/link.ts"
import * as queue from "../src/net-visual/core/queue.ts"
import * as tcp from "../src/net-visual/core/tcp.ts"

const sim = await createNetsim(await readFile(new URL("../src/net-visual/core/netsim.wasm", import.meta.url)))

test("with no share link the clock opens at the end, or at the moment the tool picks", () => {
  assert.equal(openingClock(null), Infinity)
  assert.equal(openingClock(undefined, undefined, 4520), 4520)
  // Infinity is the end of whatever run is on screen: the last event is the current one.
  const times = [0, 5, 10]
  assert.equal(lastAtOrBefore(times, Math.min(Infinity, 10)), times.length - 1)
})

test("a share link keeps its moment, and the start when it names none", () => {
  assert.equal(openingClock({ p: {} }, 1234), 1234)
  assert.equal(openingClock({ p: {} }, undefined, 4520), 0)
  assert.equal(openingClock({ p: {} }), 0)
})

test("queue opens where the line is longest, with packets waiting", () => {
  const pr = queue.PRESETS[0]
  const run = queue.runQueue(sim, pr.params)
  const at = queue.openingMoment(run)
  assert.ok(Number.isFinite(at))
  const i = lastAtOrBefore(
    run.events.map((e) => e.t),
    at,
  )
  assert.equal(run.events[i].waiting, Math.max(...run.events.map((e) => e.waiting)))
  assert.ok(run.events[i].waiting > 0)
})

test("ALOHA opens just after its last collision, so lost frames are in view", () => {
  const pr = link.PRESETS[0]
  assert.equal(pr.params.mode, "aloha")
  const run = link.runLink(sim, pr.params)
  assert.equal(run.mode, "aloha")
  if (run.mode !== "aloha") return
  const at = link.openingMoment(run)
  assert.ok(at <= link.linkDuration(pr.params, run))
  assert.ok(run.run.frames.some((f) => !f.ok && f.end_us === at))
})

test("every queue and link example opens after its first event", () => {
  for (const pr of queue.PRESETS) {
    const run = queue.runQueue(sim, pr.params)
    const at = Math.min(queue.openingMoment(run), queue.runDuration(run))
    assert.ok(at > 0, pr.id)
    assert.ok(
      lastAtOrBefore(
        run.events.map((e) => e.t),
        at,
      ) >= 0,
      pr.id,
    )
  }
  for (const pr of link.PRESETS) {
    const run = link.runLink(sim, pr.params)
    const at = Math.min(link.openingMoment(run), link.linkDuration(pr.params, run))
    assert.ok(lastAtOrBefore(link.eventTimes(run), at) >= 0, pr.id)
  }
})

test("every TCP example opens on an event inside the window of trace it loads", () => {
  for (const pr of tcp.PRESETS) {
    const { t, w } = tcp.openingMoment(sim, pr.params)
    const d = tcp.runWindow(sim, pr.params, w)
    assert.ok(t >= w.from && t <= d.trace_end, pr.id)
    assert.ok(
      lastAtOrBefore(
        d.events.map((e) => e.t),
        t,
      ) >= 0,
      pr.id,
    )
  }
})
