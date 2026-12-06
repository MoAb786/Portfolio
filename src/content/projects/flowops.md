---
title: "FlowOps"
tags: ["Python", "FastAPI", "Astro", "Notion API", "Groq/Gemini"]
domains: ["fullstack", "vision-ai"]
date: "2026"
context: "Hackathon Project"
featured: true
short: "AI-driven automation platform that turns natural-language resource requests into risk-classified, human-approved actions."
links:
  github: "https://github.com/MoAb786/FlowOps"
image: "/projects/flowops.png"
imageAlt: "FlowOps intelligent request routing interface and engine architecture"
---

FlowOps automates lab/resource request handling: a user submits a natural-language request, an AI layer (Groq + Gemini, dual-engine fallback) classifies it by risk level (normal/medium/high), higher-risk requests route through a human-approval workflow, and approved actions trigger automated inventory updates and Telegram notifications. Backend built with Python + FastAPI; Notion serves as the operations board and execution log; frontend built with Astro + Tailwind CSS.