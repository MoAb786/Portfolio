---
title: "Skin Cancer Classification & Detection"
tags: ["Python", "TensorFlow/Keras", "U-Net", "EfficientNetB0", "ViT-B16"]
domains: ["vision-ai"]
date: "2026"
context: "SPIE Interdisciplinary Project"
featured: true
result: "91.19% test accuracy"
resultNote: "Ensemble Softmax"
short: "Ensemble deep-learning pipeline for skin lesion classification — U-Net segmentation + EfficientNetB0 + ViT-B16."
image: "/projects/skin-cancer-classification.png"
imageAlt: "Skin Cancer Classification and Segmentation results: CNN + ViT Ensemble and U-Net ROI"
---

An interdisciplinary deep-learning system for skin lesion classification across ~32,180 images. The pipeline uses U-Net for lesion segmentation, EfficientNetB0 for CNN-based transfer learning, and ViT-B16 for transformer-based classification, combined via ensemble learning (average softmax voting). Data was cleaned, preprocessed, segmented, and split 80/10/10 for train/validation/test. The final CNN + ViT ensemble reached 91.19% test accuracy, ahead of either model alone (88–90% CNN, 87–89% ViT).