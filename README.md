# Marauder's Map card for Home Assistant

![Swiping the wax seal: the map unfolds and inks itself in](docs/swear.gif)

A Home Assistant dashboard card that shows your house as an old, folded parchment map. Swipe the wax seal to "solemnly swear", and the map unfolds and inks itself in. After that it shows, live:

- **Who's home and where.** Footprints wander through rooms with motion or occupancy, and family members who are out are listed "beyond the grounds".
- **Lights** as candles that flicker when on. Tap a candle to toggle it.
- **Doors, windows and locks**, which open and close on the plan. The garage door rolls.
- **TVs and speakers**, which play little notes when something is on.
- **Cars as brooms** resting in the garage, or "out flying".
- **The robot vacuum** moving through the room it's cleaning.
- **Temperature and weather** in the header ("9 candles lit · 39°, fair skies").
- **Spells**: buttons that run your scripts and scenes.

![The opened map: rooms, candles, footprints, brooms in the garage, spells and the key](docs/map.png)

<table><tr>
<td width="50%"><img src="docs/cover.png" alt="The folded cover with the oath and wax seal"><br><sub>The folded cover. Swipe the seal to open it.</sub></td>
<td width="50%"><img src="docs/phone.png" alt="Phone layout: the map stacked above the spells"><br><sub>On a phone the map stacks above the spells, with pinch to zoom.</sub></td>
</tr></table>

The plan, furniture and wall shading are hand-inked in SVG. Three images rendered in Blender add paper texture and 3D depth.

> This is a personal project shared as a starting point. The floor plan, rooms and entity IDs are an example house: the names are placeholders, and nothing here points to a real address.

## Try it without Home Assistant

Serve the folder and open the demo page, which feeds the card fake states:

```bash
python3 -m http.server 8000
```

Then go to http://localhost:8000/demo.html. Swipe the seal to open the map.

## Install

1. Copy everything in `dist/` to `/config/www/marauders/` on your Home Assistant.
2. Add the card as a dashboard resource: **Settings → Dashboards → ⋮ → Resources → Add**, URL `/local/marauders/marauders-map-card.js?v=1`, type **JavaScript module**.
3. Add a card to a dashboard (a **Panel** view works best):

   ```yaml
   type: custom:marauders-map-card
   ```

Bump the `?v=` number on the resource whenever you update the file, so browsers and the companion app fetch the new copy.

Optional card options point to the artwork somewhere else (set one to `""` to use the drawn-only look):

```yaml
paper: /local/marauders/parchment.jpg
walls: /local/marauders/walls.png
house: /local/marauders/house.webp
```

## Make it your house

The house is defined near the top of `dist/marauders-map-card.js`:

| Constant | What it holds |
|---|---|
| `ROOMS` | Each room's outline (`poly`, in map units on an ~900 × 850 sheet), label, floor type, and the motion/occupancy `sensors`, `temp` sensor and `music` players that light it up |
| `CANDLES`, `TVS` | Lights and media players, with their position on the plan |
| `DOORS`, `DOOR_SENSORS`, `WINDOWS` | Where doors and windows sit on the walls, and the contact sensors that open them |
| `EYES` | Cameras, shown as watching eyes |
| `EXTRAS` | Front lock, garage door, back door, vacuum, thermostat, cars (`brooms`) and `people` |
| `SPELLS` | The spell buttons and the scripts/scenes they run |

Replace the entity IDs with yours and redraw the room outlines. An entity that doesn't exist is simply skipped.

If you change the plan, the Blender artwork (`house.webp`, `walls.png`) won't match it any more. Either set `house:` and `walls:` to `""`, or re-render them (below).

## Re-rendering the artwork (optional)

`blender/` has the scripts that make the images in `dist/`. They were made with [Blender](https://www.blender.org/) 5.x and run headless:

- `blender/plan.json` is the room layout the renders use. Keep it in step with `ROOMS` if you change the plan.
- `blender/render_all.sh` renders the inked 3D house (`house3d.py`, `furnish.py`, `textures.py`, `house_post.py`) into `house.webp`.
- `blender/walls.py` renders the wall shading (`walls.png`), and `blender/parchment.py` the paper (`parchment.jpg`).

## Notes

- Works in the Home Assistant web UI and the iOS/Android companion apps. Phones get a stacked, single-column layout.
- Add `?mmperf` to the dashboard URL to show a frame-time readout, which is handy on older wall tablets.
- The fonts are loaded from Google Fonts.
