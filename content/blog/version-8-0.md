---
title: Version 8.0.0
date: '2026-12-28'
author: David Ralph
description: >-
  A ground-up rebuild with an on-page layout editor, new widgets, custom
  themes, shareable setups, and cross-device sync.
image: /blog/version-8-0.webp
tags:
  - release
  - update
imagePlaceholder: >-
  data:image/webp;base64,UklGRh4CAABXRUJQVlA4WAoAAAAgAAAABwAABAAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggMAAAANABAJ0BKggABQACwEwllALDsQP7IxiAAP72/PcKx3Qqh5NbM9dFguyzmJtEvAAAAA==
---

Version 8.0.0 is a full rebuild of Mue. Alongside a redesigned interface that matches the website, this update brings an on-page layout editor, new built-in and marketplace widgets, custom themes, shareable setups, cross-device sync, and much faster new tab loading. Existing 7.x settings are migrated automatically on upgrade.

### Changelog

### Added

- On-page layout editor to drag, resize, and arrange widgets directly on the page
- Multiple copies of widgets, widget groups, and ready-made layouts
- Pomodoro timer, Countdown, World clock, News feed, Embed, and Photo arrows widgets
- Custom no-code widgets from the marketplace
- Custom themes, a Themes gallery in Discover, accent colours, and per-widget styling
- Shareable setups via links and the marketplace, with a live preview and option to go back
- Import support for Tabliss, TablissNG, and Bonjourr
- Cross-device settings sync using browser storage
- Background textures, moving gradients, photo history, and time-of-day or theme matching
- Bookmark sync, link groups, and dock-style hover for Quick Links
- Font source selection (Google Fonts, Bunny Fonts, or device fonts) and custom tab icons
- Customisable keyboard shortcuts and Korean language support

### Changed

- Rebuilt on React 19, WXT (Vite 8), TypeScript, Tailwind CSS, and Manifest V3
- Replaced the fixed navbar with movable Settings, Refresh, and Maximise button widgets
- Notes and To-dos are now full widgets of their own and can be placed on the page or behind a button
- Quote author moved to its own linked widget
- Redesigned Settings and Discover around a single sidebar matching muetab.com
- New tabs now load straight into the photo blur or colour before fading in the full image
- Custom quotes replaced with a table supporting multi-line paste and author lookup
- Quick link icons now load from the site or DuckDuckGo instead of Google
- Search engine selection restored outside of Chrome
- Mapbox static maps replaced with MapLibre and OpenFreeMap
- Settings storage migrated from `localStorage` to extension storage

### Fixed

- Blank flashes and late-loading fonts, widgets, and quotes on new tabs
- Widgets overlapping on smaller screens and mobile devices
- Imgur images failing to load in restricted regions
- Keyboard navigation, screen reader, and contrast issues across settings and dialogs
- Various layout, theme, and state management bugs
