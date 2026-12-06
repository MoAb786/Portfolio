# Portfolio Content — Mohd Abdullah

> This file is the single source of truth for site copy. Each `##` section below
> maps to one component/page section in the Astro build. Keep this file updated
> and re-run `npm run deploy` — do not hand-edit copy inside components.

---

## Meta

```yaml
name: Mohd Abdullah
role: Electronics Undergraduate — Robotics · Applied AI/ML · Full-Stack Development
location: New Delhi, India
email: ma2745984@gmail.com
linkedin: https://www.linkedin.com/in/moab786/
github: https://github.com/MoAb786
resume_pdf: /resume/Mohd_Abdullah_Resume.pdf
site_title: "Mohd Abdullah — Robotics & AI/ML Engineer"
site_description: "Electronics undergraduate building autonomous robots, computer vision systems, and full-stack applications."
```

---

## Hero

```text
Hi, I'm Mohd Abdullah.
I build things that see, move, and think — autonomous robots, computer
vision pipelines, and the software that ties them together.

Electronics undergrad @ ANDC, University of Delhi (2024–2028)
```

CTA buttons: `View Projects` → #projects · `Resume` → resume_pdf · `Contact` → #contact

---

## About

```text
I'm an Electronics undergraduate at Acharya Narendra Dev College, University
of Delhi, working across robotics, computer vision, and full-stack
development. My work spans building an autonomous indoor guide robot on
ROS 2, training deep learning models for medical image classification, and
shipping Django/FastAPI backends that real people use.

I like projects that force me to move between layers — from CAD and wiring
to model training to the web dashboard someone actually clicks on. Currently
serving as Website Head for the SPIE Student Chapter at ANDC, where I lead
technical development for the chapter's web systems.
```

### Quick facts (stat strip)
```yaml
- value: "91.19%"
  label: "test accuracy — skin cancer classification ensemble"
- value: "82–87%"
  label: "detection accuracy — YOLOv11s lab equipment model"
- value: "Top 10–30"
  label: "national ranking — e-Yantra Robotics Competition"
- value: "3"
  label: "national-level research & expo awards"
```

---

## Skills

```yaml
Robotics & Embedded:
  - ROS 2 (Humble)
  - Navigation2 (Nav2)
  - SLAM Toolbox
  - Gazebo / RViz2
  - Raspberry Pi 4 / Pico 2W
  - LiDAR, IMU
  - PID Control

Machine Learning / AI:
  - CNNs, EfficientNetB0
  - Vision Transformers (ViT-B16)
  - U-Net (segmentation)
  - YOLOv11s
  - Transfer Learning, Ensemble Learning
  - RAG
  - TensorFlow / Keras

Web & Backend:
  - Django, FastAPI
  - PostgreSQL, MySQL
  - REST APIs, Notion API
  - Google Apps Script
  - Astro, Tailwind CSS

Programming:
  - Python, C++, JavaScript, PHP, SQL

Tools:
  - Git/GitHub, Linux/Ubuntu
  - OpenCV, Label Studio, VS Code
```

---

## Projects

> Order = Featured priority. Each project is a card on the grid; clicking opens
> the detail view (or expands inline — your call in the design.md).

### 1. MEGATRON: Interactive Guider Bot
```yaml
tags: [ROS 2, Nav2, SLAM, Python, Raspberry Pi, Gazebo]
date: "Jun 2026 – Aug 2026"
context: ELITE Summer Research Fellowship, ANDC
featured: true
links:
  github: null   # add if/when repo is public
  demo: null
awards:
  - "Excellence in Scientific Communication Award — Shodh Udaan 2.0 (Nov 2026)"
```
**Short:** Autonomous indoor guide robot integrating ROS 2, LiDAR-based SLAM, Nav2 navigation, embedded hardware, and voice-based conversational guidance.

**Detail:**
MEGATRON is an autonomous indoor guide robot built to assist visitors in museums, exhibitions, and educational institutions. It uses ROS 2 Humble, SLAM Toolbox, and Navigation2 for mapping, localization, path planning, and obstacle avoidance — first validated in Gazebo/RViz2 simulation, then deployed to physical hardware.

The physical platform integrates a Raspberry Pi 4, Raspberry Pi Pico 2W, YDLIDAR X2, Pi Camera, MPU6050 IMU, L298N motor driver, and mecanum-wheel drive, connected via UART and PWM motor control. A voice-interaction module (speech recognition → RAG-based conversational response → text-to-speech) is bridged to ROS 2 via MQTT, so users can ask MEGATRON for directions in natural language.

**Media placeholders:** physical robot photo, Gazebo simulation screenshot, RViz2 mapping view, system architecture diagram, voice-interaction demo clip.

---

### 2. Lab Management System
```yaml
tags: [Django, PostgreSQL, YOLOv11s, Computer Vision]
date: "Jun 2025 – Jul 2025"
context: ELITE Summer Fellowship, Device Modeling & Simulation Lab, ANDC
featured: true
links:
  github: null
  demo: null
awards:
  - "Outstanding Scientific Presentation Award — Shodh Udaan 2025"
  - "2nd Place — Science Expo 2026"
```
**Short:** Django-based lab inventory system with YOLOv11s computer vision for automated equipment detection.

**Detail:**
Built to digitize laboratory inventory, issue/return workflows, and equipment availability tracking. The Django + PostgreSQL portal supports both manual form-based workflows and automated camera-based detection using a custom-trained YOLOv11s model — the dataset was self-collected and annotated in Label Studio. Staff manage inventory through the portal; students check equipment availability via a public dashboard. The detection model reached 82–87% average accuracy.

**Media placeholders:** dashboard screenshot, object-detection screenshot, award certificate, Science Expo certificate.

---

### 3. Skin Cancer Classification & Detection
```yaml
tags: [Python, TensorFlow/Keras, U-Net, EfficientNetB0, ViT-B16]
date: "2026"
context: SPIE Interdisciplinary Project
featured: true
result: "91.19% test accuracy"
```
**Short:** Ensemble deep-learning pipeline for skin lesion classification — U-Net segmentation + EfficientNetB0 + ViT-B16.

**Detail:**
An interdisciplinary deep-learning system for skin lesion classification across ~32,180 images. The pipeline uses U-Net for lesion segmentation, EfficientNetB0 for CNN-based transfer learning, and ViT-B16 for transformer-based classification, combined via ensemble learning (average softmax voting). Data was cleaned, preprocessed, segmented, and split 80/10/10 for train/validation/test. The final CNN + ViT ensemble reached 91.19% test accuracy, ahead of either model alone (88–90% CNN, 87–89% ViT).

**Media placeholders:** lesion image + U-Net mask overlay, pipeline architecture diagram, accuracy comparison chart.

---

### 4. e-Yantra Robotics Competition — Holo Battalion
```yaml
tags: [ROS 2, Python, PID Control, Multi-Robot Systems]
date: "Sep 2025 – Feb 2026"
context: e-Yantra Robotics Competition (eYRC 2025–26), IIT Bombay
featured: true
achievement: "Level 2 Certificate of Completion — Top 10–30 nationally"
```
**Short:** Team project building three holonomic-drive robots for autonomous crate sorting in a simulated cold-storage warehouse.

**Detail:**
A four-member team project under the Holo Battalion theme. Developed three holonomic-drive robots with manipulators for pick-and-place crate sorting in a simulated agricultural cold-storage environment, covering omnidirectional navigation, collision avoidance, multi-robot path planning, task allocation, and PID-based closed-loop motion control. Roughly three months of software work followed by three months of hardware integration. The team completed the assigned implementation and earned a Level 2 Certificate, corresponding to a top 10–30 national ranking.

**Media placeholders:** robot photos, competition simulation screenshot, team photo, certificate.

---

### 5. FlowOps
```yaml
tags: [Python, FastAPI, Astro, Notion API, Groq/Gemini]
date: "2026"
context: Hackathon Project
featured: true
links:
  github: https://github.com/MoAb786/FlowOps
```
**Short:** AI-driven automation platform that turns natural-language resource requests into risk-classified, human-approved actions.

**Detail:**
FlowOps automates lab/resource request handling: a user submits a natural-language request, an AI layer (Groq + Gemini, dual-engine fallback) classifies it by risk level (normal/medium/high), higher-risk requests route through a human-approval workflow, and approved actions trigger automated inventory updates and Telegram notifications. Backend built with Python + FastAPI; Notion serves as the operations board and execution log; frontend built with Astro + Tailwind CSS.

**Media placeholders:** UI screenshots, Notion board view, Telegram notification screenshot, architecture diagram.

---

### 6. SPIE Web Development & Technical Leadership
```yaml
tags: [Django, PHP, MySQL, Google Apps Script, Leadership]
date: "2024 – 2026"
context: SPIE Student Chapter, ANDC
featured: false
```
**Short:** Progressed from Website Member to Website Head, building and maintaining the chapter's web systems.
**Detail:**
Joined as Website Member (2024–25), promoted to Website Head (2025–26). Built: the SPIE School Club registration system (Django), membership/renewal workflows (Google Apps Script), SPIE Forms — a custom Google-Forms-style platform (PHP + MySQL) now live for internal data collection — and the SPIE Events page. Also served as Technical Coordinator for the "Think in 3-D" 3D printing workshop (21 Aug 2025).

*Note: shown as an Experience/Leadership entry, not a project card — see below.*

---

## Experience / Leadership

```yaml
- role: Website Head
  org: SPIE Student Chapter, ANDC
  date: "2025–26"
  bullets:
    - "Promoted from Website Member (2024–25); own the chapter's web systems and technical development."
    - "Built and deployed SPIE Forms (PHP + MySQL), now live for internal data collection."
    - "Built membership/renewal workflows (Google Apps Script) and the SPIE Events page."
- role: Website Member
  org: SPIE Student Chapter, ANDC
  date: "2024–25"
  bullets:
    - "Built the SPIE School Club registration system using Django."
- role: Technical Coordinator
  org: "Think in 3-D: 3-D Printing and Modeling Workshop, SPIE"
  date: "Aug 2025"
  bullets:
    - "Coordinated technical execution and setup for the workshop."
```

---

## Achievements

```yaml
- title: "Excellence in Scientific Communication Award — Shodh Udaan 2.0 (2026)"
  detail: "National UG research conference (Nov 2026); awarded for MEGATRON: An Interactive Guide Robot."
- title: "Level 2 — e-Yantra Robotics Competition (eYRC 2025–26)"
  detail: "Holo Battalion theme; top 10–30 teams nationally."
- title: "Outstanding Scientific Presentation Award — Shodh Udaan 2025"
  detail: "National UG research exhibition; awarded for the Lab Management System."
- title: "2nd Place — Science Expo 2026"
  detail: "Recognized for the Lab Management System."
- title: "ELITE Summer Research Fellowship (2025 & 2026)"
  detail: "Lab Management System (2025) and MEGATRON (2026), DMSL, ANDC."
```

---

## Education

```yaml
- degree: "B.Sc. (Hons.) Electronics"
  institution: "Acharya Narendra Dev College, University of Delhi"
  date: "2024–2028"
  detail: "CGPA: 8.14 (I Year, 2025) · 7.96 (II Year, 2026)"
```

---

## Contact

```text
Open to internships in Robotics, Embedded Systems, Software Engineering,
and Applied AI/ML.

Email: ma2745984@gmail.com
```

Links: GitHub · LinkedIn · Resume PDF (download button)

---

## Site map / sections (for design.md reference)

```
1. Hero
2. About + stat strip
3. Skills
4. Projects (featured grid, 5 cards, filter by tag optional)
5. Experience / Leadership (timeline style)
6. Achievements
7. Education
8. Contact / Footer
```
