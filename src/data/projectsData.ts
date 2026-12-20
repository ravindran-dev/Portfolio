export const projectsData = {
  "AirMouse3D": {
    title: "AirMouse3D",
    description: "3D Air Mouse Using Smartphone Motion Sensors",
    tech: ["Rust", "Python", "Firebase", "Mobile Sensors"],
    github: "https://github.com/ravindran-dev/AirMouse3D",
    content: `
# 3D Air Mouse Using Smartphone Motion Sensors

## Project Overview
The **3D Air Mouse** project enables a smartphone to act as a wireless mouse for a PC using built-in motion sensors. Instead of traditional mouse hardware, the system captures hand movements via the phone’s gyroscope and accelerometer and translates them into real-time cursor movements and mouse actions on a computer with 90% precision.

The project uses a **session-based pairing mechanism** and **Firebase Realtime Database** for communication between the mobile device and the PC. A Rust-based PC receiver listens to motion updates and controls the cursor using operating system–level APIs.

## Objectives
* Replace traditional mouse input with motion-based control
* Enable touch-free and portable PC interaction
* Implement real-time motion data synchronization
* Design a session-based pairing system without Bluetooth
* Demonstrate cross-platform system-level programming

## System Architecture
### High-Level Flow
\`\`\`
Smartphone Sensors
        ↓
Firebase Realtime Database (Session ID)
        ↓
PC Receiver (Rust)
        ↓
OS-Level Mouse Control
\`\`\`

## Technology Stack
### Mobile Application
* Platform: Android
* Language: Kotlin
* APIs: Android Sensor API

### Cloud / Backend
* Firebase Realtime Database
* JSON-based data exchange

### PC Receiver
* Language: Rust
* Networking: reqwest (Firebase REST API)
* Async Runtime: tokio
* OS Control: enigo
    `
  },
  "GenuineGate": {
    title: "GenuineGate",
    description: "Real-time anti-scalping bot protection MVP",
    tech: ["Go", "Redis", "Nginx", "JavaScript"],
    github: "https://github.com/ravindran-dev/GenuineGate",
    content: `
# GenuineGate
> **Real-time anti-scalping bot protection MVP**  
> Detect automated bots during high-traffic product drops using behavioral analysis and session scoring, achieving ~93% detection accuracy.

**Architecture:** Browser Tracker → Nginx → Go API → Redis → Admin Dashboard

## What It Does
GenuineGate protects checkout flows by analyzing user behavior in real-time:
- Captures mouse movements, clicks, scrolls, and visibility
- Assigns risk scores (0-100) based on bot-like patterns
- Blocks high-risk sessions (>80), delays suspicious ones (50-80)
- Provides real-time admin dashboard for monitoring

## Risk Model
- Heuristics: low interaction volume, low click-interval entropy, unrealistic timing bursts, rapid request frequency, fingerprint instability.
- Decision engine: score > 80 → block; 50–80 → delay; < 50 → allow. Scores stored in Redis with TTL.

## Tech Stack
- **Backend**: Go (Gin framework)
- **Store**: Redis
- **Proxy**: Nginx (Rate limiting & Load balancing)
- **Frontend**: Plain JS Tracker + HTML Admin Dashboard
    `
  },
  "MachineGuard": {
    title: "MachineGuard",
    description: "Edge IoT Anomaly Monitoring",
    tech: ["ESP32", "MQTT", "Flask", "TFLite", "PostgreSQL", "Firebase", "React", "Kotlin"],
    content: `
# Machine Guard - Edge IoT Anomaly Monitoring
An event-driven industrial intelligence pipeline combining ESP32 sensors, MQTT, Flask REST, quantized TensorFlow Lite inference, Firebase/React dashboards, and a Kotlin app.

## Project Overview
Machine Guard delivers real-time anomaly monitoring handling **1000+ msgs/sec at <50 ms latency**, with a quantized TensorFlow Lite model deployed at the edge achieving **94% accuracy** with low inference overhead.

The platform integrates:
- **IoT Hardware**: ESP32 sensors streaming telemetry over MQTT
- **Backend Services**: Flask REST API with PostgreSQL storage and ML inference
- **Edge ML**: Quantized TensorFlow Lite model achieving 94% accuracy
- **Live Dashboards & Mobile**: React dashboard with live alerts and a Kotlin app
    `
  },
  "MicroDet": {
    title: "MicroDet",
    description: "Edge Object Detection for Drones",
    tech: ["Python", "PyTorch", "OpenCV", "CUDA", "TensorRT"],
    content: `
# MicroDet – Edge Object Detection for Drones
An anchor-free person detector for drone imagery with a NanoDet-style backbone and YOLO-style heads. Presented at NIDAR 2025.

## Executive Summary
Optimized with DFL, QFL, GIoU losses, multi-scale strides, AMP, EMA, and NMS, achieving **96% mAP@0.5 and 30+ FPS at sub-1 GFLOP**. Outperformed a MobileNetV2-SSD baseline (~89% mAP) via TensorRT INT8 quantized edge deployment.

## Model Overview
MicroDet is a one-stage, anchor-free detector designed for speed and efficiency (<1 GFLOP) using a NanoDet-style backbone with YOLO-style heads.

### Architecture
- **Backbone**: Lightweight CNN for feature extraction (NanoDet-style)
- **Neck**: Multi-scale feature aggregation
- **Head**: Classification branch (QFL) & Regression branch (DFL / GIoU losses)

## Tech Stack
- **Language**: Python
- **Framework**: PyTorch
- **Vision**: OpenCV
- **Acceleration**: CUDA, TensorRT INT8
    `
  },
  "MiningLCA": {
    title: "Mining LCA Tool",
    description: "AI-Driven Life Cycle Assessment for Mining",
    tech: ["React", "Flask", "MongoDB", "Scikit-learn", "XGBoost", "PyTorch", "LangChain (RAG)"],
    content: `
# AI-Driven Life Cycle Assessment (LCA) Tool for Mining & Metallurgy
First Place Winner at the AI for Sustainability Hackathon.

## Problem Statement
Mining and metallurgy industries are resource-intensive and generate significant environmental impacts. Traditional methods are manual and complex.

Our solution leverages **AI and data-driven models** to:
- Automate LCA calculations
- Predict environmental impact (carbon, water, energy)
- Support circularity and sustainability

## Key Features
- **AI-Powered Predictions**: Estimate carbon footprint, energy demand, and water usage.
- **Clustering & Benchmarking**: Group mines into sustainability clusters.
- **Scenario Simulation**: Run *what-if* analysis for renewable energy adoption.
- **Knowledge Integration**: Retrieve scientific insights via **RAG AI**.

## Tech Stack
- **Frontend**: React.js, TailwindCSS, Chart.js
- **Backend**: Flask
- **Database**: MongoDB
- **AI/ML**: Scikit-learn, XGBoost, PyTorch, LangChain (RAG)
    `
  },
  "Archon": {
    title: "Archon",
    description: "Security-Hardened Cross-Distro Package Manager",
    tech: ["Rust", "Bubblewrap", "Aya/eBPF", "Linux"],
    github: "https://github.com/ravindran-dev/archon",
    content: `
# Archon

> **Security-Hardened Cross-Distro Package Manager**
> Rust package manager resolving official repo and AUR dependencies via a unified dependency graph, sandboxing untrusted builds with Bubblewrap and Aya/eBPF syscall monitoring — validated by **171 tests catching 3 malicious attacks at <5% overhead**.

## Project Overview
Archon is a Rust package manager that resolves official repository and AUR dependencies via a unified dependency graph with version constraints, conflict and cycle detection, topological build ordering, and dry-run planning.

## Objectives
* Resolve official repo and AUR dependencies via a unified dependency graph
* Implement version constraints, conflict and cycle detection, topological build ordering, and dry-run planning
* Sandbox untrusted builds with Bubblewrap and Aya/eBPF syscall monitoring
* Validate security guarantees with 171 automated tests at <5% overhead

## System Architecture
### High-Level Flow
\`\`\`
PKGBUILD (AUR)
      ↓
Unified Dependency Resolver (version constraints, cycle detection, topological order)
      ↓
Bubblewrap Sandbox (isolated build environment)
      ↓
Aya/eBPF Syscall Monitor (execve, openat, connect)
      ↓
Verdict → Build Artifact / Blocked
\`\`\`

## Core Capabilities
### Unified Dependency Resolution
- Resolves official repo and AUR dependencies via a unified dependency graph
- Implements version constraints, conflict and cycle detection, topological build ordering, and dry-run planning

### Sandboxed Builds & eBPF Monitoring
- Sandboxes untrusted builds with Bubblewrap and Aya/eBPF syscall monitoring
- Validated by **171 tests** catching **3 malicious attacks** at **<5% overhead**

## Tech Stack
- **Language**: Rust
- **Sandboxing**: Bubblewrap
- **Observability**: Aya/eBPF
- **Platform**: Linux
    `
  },
  "AISoftSkill": {
    title: "AI Soft Skill Coach",
    description: "AI-powered interview preparation tool",
    tech: ["Python", "Agentic AI", "React", "Firebase"],
    content: `
# AI Soft Skill Coach
An AI-powered interview preparation tool that parses candidate resumes and generates personalised, role-specific mock-interview questions using large language models (LLMs). Developed for TGF 2.0 2026.

## Features
- **Resume Parsing**: Automatically extracts skills and experience from uploaded PDFs.
- **Role-Specific Questions**: Generates targeted interview questions tailored to the candidate's profile.
- **Agentic AI**: Uses sophisticated AI agents to simulate a real interviewer.
- **Mock Interviews**: Interactive session with real-time feedback.

## Achievements
- **TGF 2.0 2026 Finalist**: Ranked in the Top 10 out of 300 teams.

## Tech Stack
- **AI**: LLMs, Agentic AI
- **Frontend**: React
- **Backend**: Python
- **Storage**: Firebase
    `
  }
};
