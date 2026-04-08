# DOMAIN: campus-atlas

## DOMAIN PURPOSE

Interactive pavilion map at `/atlas` — the visual centerpiece. SVG-based spatial view of pavilions and rooms with status overlays, glowing connection paths, and zoom-to-room navigation.

## COMPONENTS

| File | Purpose |
|---|---|
| `src/app/(shell)/atlas/page.tsx` | Atlas route — renders the campus map |
| `src/components/atlas/campus-map.tsx` | Main SVG map with pavilions, rooms, and connection paths |
| `src/components/atlas/pavilion-node.tsx` | Interactive pavilion bubble with status indicators |
| `src/components/atlas/room-inspector.tsx` | Side panel showing room details when selected |
