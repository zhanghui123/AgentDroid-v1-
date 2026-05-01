# AgentDroid

AI-assisted Android Native Runtime Analysis Framework.

## Features

- ELF parse
- dump loaded so
- JNI trace
- Native hook
- anti-debug detect
- Frida script generate
- AI reverse planner

## Architecture

Python Agent
↓
Task Planner
↓
Frida Runtime
↓
Android Native Layer

## Example

```bash
python agent/planner.py trace.log
```
