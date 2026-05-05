---
title: "OpenJCK is the new flagship release on the site"
date: "Mar 19, 2026"
summary: "OpenJCK is a local-first debugger for AI agent loops that replaces blind logging with structured traces, failure intelligence, and a visual run viewer."
featured: true
hrefs:
  - label: "github repository"
    href: "https://github.com/RavaniRoshan/openjck"
    external: true
  - label: "documentation site"
    href: "https://openjck.vercel.app/"
    external: true
---

## the problem

AI agent debugging still breaks down into guesswork far too often. A run fails deep inside a loop, and you are left stitching together logs, print statements, and partial context to understand what happened.

OpenJCK is built to make that process inspectable. Instead of treating an agent run like a black box, it records the sequence of decisions, tool calls, outputs, failures, and recovery points in a format you can actually inspect.

## what openjck is

OpenJCK pairs a Python instrumentation library with an npm-powered viewer. The Python side captures traces from your agent code, and the viewer reads the same local store to render timelines, trace detail, and failure analysis.

The design principle is simple: keep debugging local, make the failure chain legible, and avoid adding heavy setup just to understand what your own system did.

- local-first trace storage with no cloud dependency
- timeline inspection for steps, tool calls, outputs, and errors
- token, cost, and latency visibility for model calls
- failure intelligence that identifies root cause and last recovery point

## quick start concept

The product is intentionally small on setup. Instrument the Python agent, run it normally, then open the viewer to inspect the trace.

```python
from openjck import trace, trace_llm, trace_tool

@trace(name="research_agent")
def run_agent(task: str):
    response = call_llm([{"role": "user", "content": task}])
    results = web_search(response.message.content)
    write_file("output.md", results)

@trace_llm
def call_llm(messages: list):
    ...

@trace_tool
def web_search(query: str) -> str:
    ...
```

## why it matters

Most tooling around LLM observability is either cloud-first, framework-bound, or too heavy for fast local iteration. OpenJCK is positioned around a different workflow: you should be able to debug raw Python agents and framework-based loops without changing how you build.

That makes it useful both as a developer tool and as a product signal. It shows the kind of systems work I care about: practical AI infrastructure that helps people ship with more confidence.

## current release highlights

The current release line adds more than a trace viewer. The recent updates introduced a live dashboard, step drill-down views, persistent storage, and the failure intelligence layer that summarizes why a run became unrecoverable.

- live dashboard with real-time updates
- trace detail view with timeline inspection
- agent drill-down page with pattern analysis
- sqlite-backed persistence for the npm viewer
- mobile-responsive UI and time filters
