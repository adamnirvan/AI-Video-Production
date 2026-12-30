# Reusable animation library

Each preset documents an animation technique and a practical parameter schema. These are design and implementation specifications, not `.ffx` presets. Choose a technique independently of the selected visual style, then adapt its parameters and visual treatment using the [style compatibility guidance](../knowledge/after-effects/animation-implementation.md#style-compatibility).

| Category | Preset | Description and recommended use | Specification | Parameters |
| --- | --- | --- | --- | --- |
| Typography | Text Reveal | Reveal a title or phrase as a readable unit; titles, claims, lower thirds. | [PRESET.md](typography/text-reveal/PRESET.md) | [parameters.json](typography/text-reveal/parameters.json) |
| Typography | Kinetic Type | Emphasize selected words in authored beats; slogans, narration emphasis, title sequences. | [PRESET.md](typography/kinetic-type/PRESET.md) | [parameters.json](typography/kinetic-type/parameters.json) |
| Typography | Character Stagger | Resolve characters in sequence; short headings and labels. | [PRESET.md](typography/character-stagger/PRESET.md) | [parameters.json](typography/character-stagger/parameters.json) |
| Transitions | Fade | Dissolve or fade through a deliberate color; calm scene changes and overlays. | [PRESET.md](transitions/fade/PRESET.md) | [parameters.json](transitions/fade/parameters.json) |
| Transitions | Slide | Replace one scene with another through directional travel; modular explainers and chapters. | [PRESET.md](transitions/slide/PRESET.md) | [parameters.json](transitions/slide/parameters.json) |
| Transitions | Zoom | Connect scenes through controlled scale change; detail emphasis and related layouts. | [PRESET.md](transitions/zoom/PRESET.md) | [parameters.json](transitions/zoom/parameters.json) |
| Transitions | Shape Wipe | Reveal a scene through a designed matte; branded or editorial scene changes. | [PRESET.md](transitions/shape-wipe/PRESET.md) | [parameters.json](transitions/shape-wipe/parameters.json) |
| UI | Card Entrance | Bring in a card or small related group; feature callouts and product layouts. | [PRESET.md](ui/card-entrance/PRESET.md) | [parameters.json](ui/card-entrance/parameters.json) |
| UI | Carousel | Move through a finite panel sequence; comparisons and related product examples. | [PRESET.md](ui/carousel/PRESET.md) | [parameters.json](ui/carousel/parameters.json) |
| UI | Dashboard Reveal | Reveal selected regions in a dense interface; guided product demos. | [PRESET.md](ui/dashboard-reveal/PRESET.md) | [parameters.json](ui/dashboard-reveal/parameters.json) |
| Shapes | Line Draw | Progressively build a path; underline, diagram, or pointer accent. | [PRESET.md](shapes/line-draw/PRESET.md) | [parameters.json](shapes/line-draw/parameters.json) |
| Shapes | Geometric Motion | Move simple shapes as a coordinated system; graphic interludes and information design. | [PRESET.md](shapes/geometric-motion/PRESET.md) | [parameters.json](shapes/geometric-motion/parameters.json) |
| Camera | Push-In | Tighten framing to emphasize a subject; reveal or focus change. | [PRESET.md](camera/push-in/PRESET.md) | [parameters.json](camera/push-in/parameters.json) |
| Camera | Pull-Out | Widen framing to reveal context; scene-setting and endings. | [PRESET.md](camera/pull-out/PRESET.md) | [parameters.json](camera/pull-out/parameters.json) |
| Camera | Parallax | Create restrained depth between separated planes; layered stills and illustrations. | [PRESET.md](camera/parallax/PRESET.md) | [parameters.json](camera/parallax/parameters.json) |

## Implementation guidance

Read the [After Effects animation implementation guide](../knowledge/after-effects/animation-implementation.md) for implementation method selection, layer organization, timing, style adaptation, performance, and validation. Inspect actual tool capabilities before any future application operation; these documents do not define MCP APIs.
