---
title: "MEGATRON: Interactive Guider Bot"
tags: ["ROS 2", "Nav2", "SLAM", "Python", "Raspberry Pi", "Gazebo"]
date: "Jun 2026 – Aug 2026"
context: "ELITE Summer Research Fellowship, ANDC"
featured: true
short: "Autonomous indoor guide robot integrating ROS 2, LiDAR-based SLAM, Nav2 navigation, embedded hardware, and voice-based conversational guidance."
links:
  github: null
  demo: null
image: "/projects/megatron.jpeg"
imageAlt: "MEGATRON autonomous indoor guide robot physical hardware prototype"
---

MEGATRON is an autonomous indoor guide robot built to assist visitors in museums, exhibitions, and educational institutions. It uses ROS 2 Humble, SLAM Toolbox, and Navigation2 for mapping, localization, path planning, and obstacle avoidance — first validated in Gazebo/RViz2 simulation, then deployed to physical hardware.

The physical platform integrates a Raspberry Pi 4, Raspberry Pi Pico 2W, YDLIDAR X2, Pi Camera, MPU6050 IMU, L298N motor driver, and mecanum-wheel drive, connected via UART and PWM motor control. A voice-interaction module (speech recognition → RAG-based conversational response → text-to-speech) is bridged to ROS 2 via MQTT, so users can ask MEGATRON for directions in natural language.