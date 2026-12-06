---
title: "MEGATRON: Interactive Guider Bot"
tags: ["ROS 2", "Nav2", "SLAM", "Python", "Raspberry Pi", "Gazebo"]
domains: ["robotics", "vision-ai"]
date: "Jun 2026 – Aug 2026"
context: "ELITE Summer Research Fellowship, ANDC"
featured: true
short: "Autonomous indoor guide robot integrating ROS 2, LiDAR-based SLAM, Nav2 navigation, embedded hardware, and voice-based conversational guidance."
architecture:
  - label: "Autonomy Stack"
    value: "ROS 2 Humble · SLAM Toolbox · Navigation2 (Nav2)"
  - label: "Compute & Sensing"
    value: "Raspberry Pi 4 · Pico 2W · YDLIDAR X2 · Pi Camera · MPU6050 IMU"
  - label: "Actuation & Drive"
    value: "Mecanum-wheel chassis · L298N driver · PWM & UART control"
  - label: "Voice & RAG Loop"
    value: "Speech Recognition → RAG conversational response → TTS via MQTT"
links:
  github: null
  demo: null
awards:
  - "Excellence in Scientific Communication Award — Shodh Udaan 2.0 (Nov 2026)"
image: "/projects/megatron.jpeg"
imageAlt: "MEGATRON autonomous indoor guide robot physical prototype on lab workbench with RViz2"
---

MEGATRON is an autonomous indoor guide robot built to assist visitors in museums, exhibitions, and educational institutions. It uses ROS 2 Humble, SLAM Toolbox, and Navigation2 for mapping, localization, path planning, and obstacle avoidance — first validated in Gazebo/RViz2 simulation, then deployed to physical hardware.

The physical platform integrates a Raspberry Pi 4, Raspberry Pi Pico 2W, YDLIDAR X2, Pi Camera, MPU6050 IMU, L298N motor driver, and mecanum-wheel drive, connected via UART and PWM motor control. A voice-interaction module (speech recognition → RAG-based conversational response → text-to-speech) is bridged to ROS 2 via MQTT, so users can ask MEGATRON for directions in natural language.
