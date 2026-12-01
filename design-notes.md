# Design notes

## Colours
-Primary
primary-600
#0F766E
-Primary dark
primary-700
#115E59
-Primary tint
primary-100
#CCFBF1
-Primary wash
primary-50
#F0FDFA
-Ink
ink-900
#0F172A
-Ink muted
ink-600
#475569
-Border
border
#E2E8F0
-Surface
surface
#F8FAFC
-Accent
accent-600
#EA580C
-Success
success-700
#15803D
-Error
error-700
#B91C1C
-Warning tint
warning-100
#FFEDD5

## Fonts and sizes
 headings:Display 48 Jakarta 800 · 48/56
          Heading 32 Jakarta 700 · 32/40
          Heading 24 Jakarta 700 · 24/32
 
 body:Body 16 regular Inter 400 · 16/24
      Body 14 medium Inter 500 · 14/20

title:Jakarta 700 · 18/26
caption:CAPTION 12 Inter 600 · 12/16 · +8%

## Spacing
space-1 4 px
space-2 8 px
space-3 12 px
space-4 16 px
space-6 24 px
space-8 32 px
space12 48 px
space16 64 px

## Radius, shadows and motion
-sm · 8 px
inputs, buttons
-md · 12 px
cards, panels
-full
badges, pills

Elevation & motion:
Flat · border only Hover · shadow-md
Transitions 150–250 ms, ease-out. Card hover lifts 2
px. Respect prefers-reduced-motion: no movement,
colour change only.

## Reusable components
(button: height 44 px · radius 8 px,
input: height 44 px,
 badge:, 
 event card:Shown in hover state (shadow-md, lifted 2 px).
Favourite button filled = saved. Whole card
links to the detail page, 
 filter bar,
nav bar)
