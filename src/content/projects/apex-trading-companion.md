---
title: Apex Trading Companion
summary: A high-speed, native iOS cryptocurrency tracking app. Real-time WebSockets integration, secure local storage, and responsive charts.
tags: ['SwiftUI', 'Combine', 'CoreData']
theme: apex
order: 3
role: Principal iOS Engineer
metrics:
  - '60 FPS Live Orderbook'
  - 'Sub-100ms Feed Sync'
  - 'Keychain + CoreData Encryption'
---

## Overview

Apex Trading Companion is a native iOS application built for active traders who need deterministic orderbook updates, low battery overhead, and offline-resilient portfolio tracking.

## The Challenge

Cross-platform wrappers struggled with frame drops during high-frequency market volatility and introduced noticeable input lag when scrubbing multi-month candlestick charts.

## Architecture

- **Reactive Combine Pipeline**: Multiplexed WebSocket streams back-pressured and batched into SwiftUI state diffs so price ticks never flood the main run loop.
- **Native CoreData Persistence**: Local watchlists, alerts, and historical snapshots are persisted in CoreData with sensitive API credentials isolated in the iOS Keychain.
- **Hardware-Accelerated Charting**: Custom SwiftUI `Canvas` paths render responsive indicators, crosshairs, and haptic price scrubbers smoothly at 60 FPS.

## Results

Delivered a native, sub-100ms market feed experience with significantly lower memory footprint and battery draw compared to web-wrapped alternatives.
