# Parallel · design system

**Edition** 1.0 · 2026-12-24 · **Scope** work module, sign-in, reading published text and product emails.

**Sources and notation** SRC-01: "Flows by feature", nested markup, notation of surfaces and values, SEEN. SRC-02: "Parallel description for development", geometry, families, texts and variants, STATED. SRC-03: project additions DESIGNED, including mobile rearrangements and contrast corrections. Reconciliation date 2026-12-24. The numbers set the target interface, their origin is stated separately. For standalone reading, H denotes a shell, S a scene, C a component, U an action, VP a check profile, TXT a string, FX data, T a check. The meaning of an action is explained in words. The scenes used for checks are described in this section. In the joint document, U and S addresses also lead to sections 08, 09 and 11.

## 10.1. Visual intent and environment

**Parallel · work queue · Style Reference**

On a gray field, compact navigation on the left, on the right an almost white plane with dense rows without separators. The most noticeable thing in a row is the issue title. Color is taken by small marks and one leading action.

**Purpose.** During the day a member finds a row by its title, checks the state by the mark on the left and changes the assignee right in the row. The number and date stay on constant axes. Menus, the palette and dialogs appear only above the work plane.

**Area of effect.** H-01 is the workplace, H-02 is settings with its own navigation, H-03 is sign-in, H-04 is reading a published document, H-05 is a dialog over the work. The default is System, then explicit Light or Dark. There is one density, compact. The UI text is English, LTR, another direction is allowed in user data. Emails are single-layer and light. The external provider and the Admin shell after exit keep their own style.

| Distinctive feature | Specific decision | Where it shows | What a violation looks like | Basis |
| --- | --- | --- | --- | --- |
| Queue readability | In 44 px a single main text, next to it metadata of the same font size or 1 px smaller | C-23 to the right of C-14 | Separators on every record, separate cards in the list | SRC-02 STATED |
| Work window | 244 on the left, margin 8 at the top and right, 36 at the bottom | C-15 | A second vertical Admin panel or a solid white screen | SRC-01 SEEN, SRC-02 STATED |
| Action and selection | Button and tab are round at the ends, row radius 8, selection is indigo with low alpha | C-09, C-17, C-23 | The same saturated fill for a command and a selected row | SRC-02 STATED |

| VP-ID | Viewport and container, CSS px | Browser, OS, scale, DPR | Font loading | Locale, direction, theme and density | Input, scrolling, safe areas |
| --- | --- | --- | --- | --- | --- |
| VP-01 | 1720×936, work plane 1468×892 | Chromium, macOS, 100 %, DPR 1 | Inter 400, 500, 600 loaded | en-US, LTR, Light, compact | Mouse and keyboard, overlay scrollbar, safe 0 |
| VP-02 | 1720×936, 1468×892 | Chromium, macOS, 100 %, DPR 2 | As VP-01 | en-US, LTR, Dark, compact | The same input and area, safe 0 |
| VP-03 | 1280×720, 1028×676 | Firefox, Windows, 100 %, DPR 1 | Inter, second pass with Arial | en-US, LTR, Light and Dark | Keyboard, scrollbar 16 inside the scroller, safe 0 |
| VP-04 | 390×844, 390×764 available after safe, 390×708 below the panel | Safari, iOS, 100 %, DPR 3 | Inter | en-US, LTR, both themes | Touch, safe 47 at the top and 33 at the bottom, the keyboard reduces the visible height by 300 |
| VP-05 | 320×568, working part 320×512 | Chromium, Android, 100 %, DPR 2 | Inter, repeat with text size 200% | en-US, LTR, Dark | Touch, safe 0, reduced motion |
| VP-06 | Variable width 320–1920, height 480 and 936 | Chromium, macOS, 100% and 200%, DPR 1 | Inter or the system substitute | en-US, LTR, both themes | Keyboard, safe 0, overlay scrollbar. The numbers are already visible CSS px |

**General token contract.** The base is VP-01. Values are in CSS px at base size 16. All sizes are outer, the border is inside. The stated theme changes color roles, not geometry. An instance setting takes precedence over the C variant, then comes the general role sys, then ref. A key in curly braces is a reference to one definition. In text cards the short form background denotes sys.background, likewise for the other roles of the same name. The prefixes bg, text, border describe the area of application. The fraction /10 means 10% opacity of the stated layer only. Color names like sky-600 expand to ref.data.sky-600. The geometry error margin is 1 px, for the color of a solid surface one step per channel in sRGB, for the source declaration there is no deviation.

## 10.2. Color and material

**Palette.** A neutral light scale with barely cool text. In the dark theme the work surface is lighter than the surrounding frame, then come the card and the menu. The color of a project, avatar and status is limited to the mark. Individual captions reuse the roles of their theme.

| Name and group | Value key | Source value and color space | Alpha, background and resulting sample | Source and precision |
| --- | --- | --- | --- | --- |
| Panel | ref.color.cf9f9f9 | #F9F9F9 sRGB | Opaque | SRC-02 |
| Panel | ref.color.c0f1011 | #0F1011 sRGB | Opaque | SRC-02 |
| Ink | ref.color.c1b1b1c | #1B1B1C sRGB | Opaque | SRC-02 |
| Ink | ref.color.cf7f8f8 | #F7F8F8 sRGB | Opaque | SRC-02 |
| White | ref.color.cffffff | #FFFFFF sRGB | Opaque | SRC-02 |
| Sheet | ref.color.c17181a | #17181A sRGB | Opaque | SRC-02 |
| Frame Line | ref.color.c1b1c1e | #1B1C1E sRGB | Opaque | SRC-02 |
| Indigo | ref.color.c5e6ad2 | #5E6AD2 sRGB | Opaque | SRC-02 |
| Pressed Grey | ref.color.ce7e7e7 | #E7E7E7 sRGB | Opaque | SRC-02 |
| Pressed Grey | ref.color.c28292c | #28292C sRGB | Opaque | SRC-02 |
| Frame Grey | ref.color.cefefef | #EFEFEF sRGB | Opaque | SRC-02 |
| Frame Grey | ref.color.c18191b | #18191B sRGB | Opaque | SRC-02 |
| Graphite | ref.color.c5f6063 | #5F6063 sRGB | Opaque | SRC-02 |
| Graphite | ref.color.c979ba4 | #979BA4 sRGB | Opaque | SRC-02 |
| Highlight | ref.color.cf0f0f0 | #F0F0F0 sRGB | Opaque | SRC-02 |
| Highlight | ref.color.c2a2b2e | #2A2B2E sRGB | Opaque | SRC-02 |
| Hairline | ref.color.ce6e6e6 | #E6E6E6 sRGB | Opaque | SRC-02 |
| Hairline | ref.color.white-08 | rgb(255 255 255 / 0.08) sRGB | White on #0F1011 → #222324 | SRC-02 |
| Field Line | ref.color.cdadada | #DADADA sRGB | Opaque | SRC-02 |
| Field Line | ref.color.white-14 | rgb(255 255 255 / 0.14) sRGB | White on #0F1011 → #313132 | SRC-02 |
| Indigo Glow | ref.color.c7580db | #7580DB sRGB | Opaque | SRC-02 |
| Red | ref.color.cd43d3d | #D43D3D sRGB | Opaque | SRC-02 |
| Green | ref.color.c1f7a47 | #1F7A47 sRGB | Opaque | SRC-02 |
| Green | ref.color.c4cb782 | #4CB782 sRGB | Opaque | SRC-02 |
| Yellow | ref.color.ceab308 | #EAB308 sRGB | Opaque | SRC-02 |
| Yellow | ref.color.cf2c94c | #F2C94C sRGB | Opaque | SRC-02 |
| Frame Grey | ref.color.c090a0b | #090A0B sRGB | Opaque | SRC-02 |
| Current Grey | ref.color.ce1e1e1 | #E1E1E1 sRGB | Opaque | SRC-02 |
| Current Grey | ref.color.c1c1d1f | #1C1D1F sRGB | Opaque | SRC-02 |
| Frame Ink | ref.color.c59595d | #59595D sRGB | Opaque | SRC-02 |
| Frame Ink | ref.color.c8f949d | #8F949D sRGB | Opaque | SRC-02 |
| Frame Line | ref.color.ce2e2e2 | #E2E2E2 sRGB | Opaque | SRC-02 |
| action.hover | ref.color.c515dbf | #515DBF sRGB | Opaque | SRC-03 |
| action.pressed | ref.color.c4551af | #4551AF sRGB | Opaque | SRC-03 |
| link | ref.color.c4652b5 | #4652B5 sRGB | Opaque | SRC-03 |
| link | ref.color.cafb8ff | #AFB8FF sRGB | Opaque | SRC-03 |
| danger.ink | ref.color.cae2828 | #AE2828 sRGB | Opaque | SRC-03 |
| danger.ink | ref.color.cff9696 | #FF9696 sRGB | Opaque | SRC-03 |
| danger.fill | ref.color.cb32a2a | #B32A2A sRGB | Opaque | SRC-03 |
| success.ink | ref.color.c17683d | #17683D sRGB | Opaque | SRC-03 |
| success.ink | ref.color.c71d69e | #71D69E sRGB | Opaque | SRC-03 |
| warning.ink | ref.color.c805400 | #805400 sRGB | Opaque | SRC-03 |
| focus | ref.color.c99a4ff | #99A4FF sRGB | Opaque | SRC-03 |
| disabled | ref.color.ca6aab2 | #A6AAB2 sRGB | Opaque | SRC-03 |
| Scrim | ref.color.c000000 | #000000 sRGB | Opaque | SRC-03 |
| Data · amber | ref.data.amber-300 | #FCD34D | 100%, sRGB for HEX, otherwise OKLCH | SRC-03 |
| Data · amber | ref.data.amber-950 | #451A03 | 100%, sRGB for HEX, otherwise OKLCH | SRC-03 |
| Data · blue | ref.data.blue-600 | oklch(54.6% .245 262.881) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · cyan | ref.data.cyan-400 | oklch(78.9% .154 211.53) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · cyan | ref.data.cyan-600 | oklch(60.9% .126 221.723) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · fuchsia | ref.data.fuchsia-300 | oklch(83.3% .145 321.434) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · fuchsia | ref.data.fuchsia-950 | oklch(29.3% .136 325.661) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · green | ref.data.green-500 | oklch(72.3% .219 149.579) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · green | ref.data.green-600 | oklch(62.7% .194 149.214) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · green | ref.data.green-700 | oklch(52.7% .154 150.069) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · indigo | ref.data.indigo-500 | oklch(58.5% .233 277.117) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · indigo | ref.data.indigo-700 | oklch(45.7% .24 277.023) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · orange | ref.data.orange-500 | oklch(70.5% .213 47.604) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · pink | ref.data.pink-400 | oklch(71.8% .202 349.761) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · red | ref.data.red-500 | oklch(63.7% .237 25.331) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · red | ref.data.red-700 | oklch(50.5% .213 27.518) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · sky | ref.data.sky-200 | oklch(90.1% .058 230.902) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · sky | ref.data.sky-300 | #7DD3FC | 100%, sRGB for HEX, otherwise OKLCH | SRC-03 |
| Data · sky | ref.data.sky-400 | oklch(74.6% .16 232.661) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · sky | ref.data.sky-600 | oklch(58.8% .158 241.966) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · sky | ref.data.sky-700 | oklch(50% .134 242.749) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · sky | ref.data.sky-950 | oklch(29.3% .066 243.157) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · teal | ref.data.teal-300 | #5EEAD4 | 100%, sRGB for HEX, otherwise OKLCH | SRC-03 |
| Data · teal | ref.data.teal-950 | #042F2E | 100%, sRGB for HEX, otherwise OKLCH | SRC-03 |
| Data · violet | ref.data.violet-300 | oklch(81.1% .111 293.571) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · violet | ref.data.violet-400 | oklch(70.2% .183 293.541) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · violet | ref.data.violet-950 | oklch(28.3% .141 291.089) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · yellow | ref.data.yellow-400 | oklch(85.2% .199 91.936) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · yellow | ref.data.yellow-500 | oklch(79.5% .184 86.047) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · yellow | ref.data.yellow-600 | oklch(68.1% .162 75.834) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · zinc | ref.data.zinc-100 | oklch(96.7% .001 286.375) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · zinc | ref.data.zinc-200 | oklch(92% .004 286.32) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · zinc | ref.data.zinc-300 | oklch(87.1% .006 286.286) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · zinc | ref.data.zinc-400 | oklch(70.5% .015 286.067) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · zinc | ref.data.zinc-500 | oklch(55.2% .016 285.938) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · zinc | ref.data.zinc-600 | oklch(44.2% .017 285.786) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · zinc | ref.data.zinc-700 | oklch(37% .013 285.805) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · zinc | ref.data.zinc-800 | oklch(27.4% .006 286.033) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · zinc | ref.data.zinc-900 | oklch(21% .006 285.885) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |
| Data · zinc | ref.data.zinc-950 | oklch(14.1% .005 285.823) | 100%, sRGB for HEX, otherwise OKLCH | SRC-01 |

**Semantic roles.** The order is component → role → physical value. The text color on card, popover, secondary and accent equals foreground unless a narrower context is stated. All roles act in both modes. The stated pair sets the backdrop or the text.

| Role key | Base theme | Other themes and areas | Where to apply | Text or background pair | Where forbidden |
| --- | --- | --- | --- | --- | --- |
| sys.background | {ref.color.cf9f9f9} | {ref.color.c0f1011} | Plane C-15 | foreground | Backdrop of all navigation |
| sys.foreground | {ref.color.c1b1b1c} | {ref.color.cf7f8f8} | Main text and headings | background, card, popover | Fill of a large work area |
| sys.card | {ref.color.cffffff} | {ref.color.c17181a} | Card, field, outline button | foreground | Issue row at rest |
| sys.popover | {ref.color.cffffff} | {ref.color.c1b1c1e} | Menu, dialog, toast | foreground | Permanent Shell background |
| sys.primary | {ref.color.c5e6ad2} | {ref.color.c5e6ad2} | Primary command and the Done icon | primary-foreground | Decoration and a small link in the dark theme |
| sys.primary-foreground | {ref.color.cffffff} | {ref.color.cffffff} | Text and icon of the primary command | primary | Small text without a fill |
| sys.secondary | {ref.color.ce7e7e7} | {ref.color.c28292c} | Current tab, quiet button | foreground | Indication of danger |
| sys.muted | {ref.color.cefefef} | {ref.color.c18191b} | Group, hover, tags | foreground | Small text |
| sys.muted-foreground | {ref.color.c5f6063} | {ref.color.c979ba4} | Number, date, secondary words and icons | background, card | Text on indigo |
| sys.accent | {ref.color.cf0f0f0} | {ref.color.c2a2b2e} | Highlight of the item under the pointer | foreground | Selected issue row |
| sys.border | {ref.color.ce6e6e6} | {ref.color.white-08} | Hairline 1 px, panel boundary | background | The only sign of a control |
| sys.input | {ref.color.cdadada} | {ref.color.white-14} | Field border | card | The only error indicator |
| sys.ring | {ref.color.c7580db} | {ref.color.c7580db} | Outer focus line | background, sidebar | CTA fill |
| sys.destructive | {ref.color.cd43d3d} | {ref.color.cd43d3d} | Small mark of deletion and overdue | card | Large solid area |
| sys.success | {ref.color.c1f7a47} | {ref.color.c4cb782} | Small On track signal | card | Standalone explanation |
| sys.warning | {ref.color.ceab308} | {ref.color.cf2c94c} | In Progress and At risk mark | card | Small text |
| sys.sidebar | {ref.color.cefefef} | {ref.color.c090a0b} | Application frame and navigation | sidebar-foreground | Input field |
| sys.sidebar-accent | {ref.color.ce1e1e1} | {ref.color.c1c1d1f} | Selected row on the left | sidebar-accent-foreground | Primary button |
| sys.sidebar-foreground | {ref.color.c59595d} | {ref.color.c8f949d} | Left panel text | sidebar | Text on the primary action |
| sys.sidebar-accent-foreground | {ref.color.c1b1b1c} | {ref.color.cf7f8f8} | Active text on the left | sidebar-accent | Caption of an inactive row |
| sys.sidebar-border | {ref.color.ce2e2e2} | {ref.color.c1b1c1e} | Panel lines | sidebar | Separator of every issue |
| sys.action.fill | {ref.color.c5e6ad2} | {ref.color.c5e6ad2} | C-09 primary | action.ink | Brand |
| sys.action.ink | {ref.color.cffffff} | {ref.color.cffffff} | Caption on primary | action.fill | Work background |
| sys.action.hover | {ref.color.c515dbf} | {ref.color.c515dbf} | Primary button under the pointer | action.ink | Selection |
| sys.action.pressed | {ref.color.c4551af} | {ref.color.c4551af} | Action being held down | action.ink | Rest state |
| sys.link | {ref.color.c4652b5} | {ref.color.cafb8ff} | Text links, View issue | background, popover | All headings |
| sys.danger.ink | {ref.color.cae2828} | {ref.color.cff9696} | Error text, dangerous item | popover, card | Regular text |
| sys.danger.fill | {ref.color.cb32a2a} | {ref.color.cb32a2a} | Irreversible command | action.ink | List row |
| sys.success.ink | {ref.color.c17683d} | {ref.color.c71d69e} | Confirmation text | popover, card | Heading |
| sys.warning.ink | {ref.color.c805400} | {ref.color.cf2c94c} | Warning next to a mark | popover, card | Row fill |
| sys.brand | {ref.color.c1b1b1c} | {ref.color.cf7f8f8} | Only the Parallel mark | background | Success state |
| sys.focus | {ref.color.c5e6ad2} | {ref.color.c99a4ff} | Focus outline of buttons, rows | background, sidebar | Regular border |
| sys.disabled | {ref.color.c5f6063} | {ref.color.ca6aab2} | Explanation of a blocked action | background, card | Leading command |
| sys.site.fill | {ref.color.c1b1b1c} | {ref.color.cf7f8f8} | Public CTA | site.ink | CTA on a work screen |
| sys.site.ink | {ref.color.cffffff} | {ref.color.c0f1011} | Caption of the public CTA | site.fill | Link on a work screen |
| sys.row.selected | {ref.color.c5e6ad2} × 10% → #EAEBF5 | {ref.color.c5e6ad2} × 10% → #171924 | C-23 or C-24 on background | foreground | Solid indigo |
| sys.row.selected-focus | {ref.color.c5e6ad2} × 20% → #DADCF1 | {ref.color.c5e6ad2} × 20% → #1F2238 | C-23 or C-24 on background | foreground | Solid indigo |
| sys.row.flash | {ref.color.c5e6ad2} × 5% → #F1F2F7 | {ref.color.c5e6ad2} × 5% → #13151B | C-23 or C-24 on background | foreground | Solid indigo |
| sys.row.group-target | {ref.color.c5e6ad2} × 8% → #EDEEF6 | {ref.color.c5e6ad2} × 8% → #151720 | C-23 or C-24 on background | foreground | Solid indigo |
| sys.scrim | {ref.color.c000000} × 24% | {ref.color.c000000} × 50% | Under C-20 | on background | Under a regular menu |

| Purpose | Roles needed for this surface |
| --- | --- |
| Base | sidebar → background → card → popover, dimming scrim |
| Information | foreground, muted-foreground, link, action.ink |
| Structure | border, input, sidebar-border, focus, ring for marking today's date |
| Interaction | action.fill → action.hover → action.pressed. Selection row.selected, keyboard selection row.selected-focus, unavailability disabled. Waiting keeps the pair of the action |
| Meaning | Information link, success success.ink, warning warning.ink, error danger.ink on card or popover. Irreversible command danger.fill with action.ink |
| Data and brand | Chart: Scope is muted-foreground solid, Started is warning with a dot, Completed is primary with a square. ref.data set local labels and avatars. brand is only the mark |

**Materials.** Work surfaces have no texture, gradient or blur. The composite for each sRGB channel equals the upper value × opacity plus the lower value × the remainder, rounded to the nearest integer. The color under a layer is determined by its actual parent. The stated row.* result is calculated on background. Translucency does not carry over to descendants. A text link marked primary uses link. Text signals use the corresponding *.ink. Local decorative colors of illustrations do not carry over to accessible captions. White on indigo and on the dangerous button is checked separately.

## 10.3. Typography and text

| Family key and role | Typeface, variant and allowed substitute | Available weights and axes | OpenType, digits, languages | How it is confirmed and what changes on substitution |
| --- | --- | --- | --- | --- |
| ref.font.sans · all captions | Inter, then the system sans-serif, Arial | 400, 500, 600, upright style | Regular kerning, tabular for the number and date, Latin and Cyrillic | SRC-01 declares Inter. The fact of loading is checked in the profile. Until it is ready the line height is kept, the width is recalculated |
| ref.font.mono · code fragments | System monospace, Menlo, Consolas | 400 | Equal advance, no ligatures | SRC-03, substitution changes the length of a code line, not the font size |

| Text style key and application | Family and weight | Size / line height | Tracking, case, decoration | Baseline, limit and wrapping | Variant when the width changes |
| --- | --- | --- | --- | --- | --- |
| sys.type.badge · number, initials | {ref.font.sans} 500 | 11/14 px | regular, original case, no line | 1, digits of equal width, center of the line | Grows by lines when text is enlarged |
| sys.type.caption · metadata | {ref.font.sans} 500 | 12/16 px | regular, original case, no line | 1, date on the right, center of the line | Grows by lines when text is enlarged |
| sys.type.ui · caption, row | {ref.font.sans} 500 | 13/20 px | regular, original case, no line | 1, ellipsis, center of the line | Grows by lines when text is enlarged |
| sys.type.body · comment, field | {ref.font.sans} 400 | 13/20 px | regular, original case, no line | Wrapping by words, first line by the baseline | Grows by lines when text is enlarged |
| sys.type.reading · document | {ref.font.sans} 400 | 15/24 px | regular, original case, no line | Wrapping, a long URL by characters, first line by the baseline | Grows by lines when text is enlarged |
| sys.type.section · section | {ref.font.sans} 600 | 15/24 px | regular, original case, no line | Up to two lines, then growth, first line by the baseline | Grows by lines when text is enlarged |
| sys.type.empty · empty state | {ref.font.sans} 600 | 19/24 px | regular, original case, no line | By words, the height grows, first line by the baseline | Grows by lines when text is enlarged |
| sys.type.page · page heading | {ref.font.sans} 600 | 24/32 px | −0.025em, original case, no line | The object title in full, first line by the baseline | Grows by lines when text is enlarged |
| sys.type.poster · sample text | {ref.font.sans} 400 | 20/28 px | regular, original case, no line | Inside decorative media, first line by the baseline | Grows by lines when text is enlarged |
| sys.type.hero · public heading | {ref.font.sans} 500 | 48/56 px | −0.025em, original case, no line | Left edge on the CTA axis, first line by the baseline | 32/38 at width <768 |
| sys.type.code · identifier in text | {ref.font.mono} 400 | 13/20 px | regular, original case, no line | Inside a block with its own scrolling, first line by the baseline | Grows by lines when text is enlarged |

**Scale check.** Font size and height are one pair. The title "Show carrier delays on the shipment timeline" uses {sys.type.ui} in the queue and {sys.type.page} in the card. Metadata uses {sys.type.caption}, the main text of a document {sys.type.reading}. The number and date are aligned to the middle of the height of their rows. The text rectangle inside a row of 44 with line-height 20 starts 12 below the top. The glyph boundary does not replace the line boundary. The note "regular" changes only the weight to 400, "semibold" to 600. On the site, the 48/56 heading is placed at the center of a block 88 high. The mobile width allows wrapping, the font size of the logo stays the same.

| TXT-ID or key | Kind and context | Exact text by locale | Parameters, 0 / 1 / many | Longest example, wrapping, accessible name |
| --- | --- | --- | --- | --- |
| TXT-01 | Leading command | Create issue | No parameters | In one line, the accessible name matches |
| TXT-02 | Confirmation | Issue created · View issue | Below, {number} – {title} | Number in full, title up to two lines |
| TXT-03 | Count | No issues / 1 issue / {count} issues | 0, 1, from 2. In a group only the integer | 100,000 issues, the name includes the group |
| TXT-04 | Bulk selection | {count} selected | At 0 the panel is hidden | 200 selected, one line |
| TXT-05 | Error | Could not create the issue. Try again. | Without the server error code | Wraps to the full string, announced once |
| TXT-06 | Empty filter | No issues match your filters | {count} issues are hidden, for 1 "1 issue is hidden" | In full, button "Clear filters" |
| TXT-07 | Date pair | Dec 24, 2026 | MMM d without the year for the current year | Full date in the tooltip |
| TXT-08 | Selection icon | Select {number} | By the issue key | Select COR-214, when selected the name is the same, the state is checked |
| TXT-09 | Code and title | {number} – {title} | A long ID does not change the data | The full value is shown on focus, aria-label is full |
| TXT-10 | Progress | {percent}% of {count} | 0% of 0, 100% of 1, 17% of 6 | Digits of equal width, no truncation |

**Product voice.** Short English, a sentence with one capital letter, the verb before the object. "Create issue" → "Issue created". An empty state tells the reason and the available step. An error names the object and the way to continue. No exclamation marks and no internal codes.

## 10.4. Geometry and depth

**Density.** The unit is 4 px, a step of 1 px and actual fractional coordinates are allowed. In the reference list 15 real issue rows and one pale context row are fully visible. Another 34 px of the next row are visible at the lower boundary. With one group, 17 full rows and 18 px of the next one fit.

| Key | Value and units | Where used | Variant of density, device or width | Exception and reason |
| --- | --- | --- | --- | --- |
| ref.space.unit | 4 px | Horizontal spacing of chips | No change | Adjacent navigation rows 1 apart |
| sys.gap.icon | 8 px | Icon and caption | On touch the target grows | In primary 6 |
| sys.gap.row | 10 px | Padding and gaps of C-23 | No change | Nesting +30 |
| sys.gap.section | 18 px | Panel sections | After an empty section is hidden, 0 | Settings 40 |
| sys.width.nav | 244 px | C-14 | At W less than 768 it is moved out | Absent in H-03, H-04 |
| sys.height.head | 44 px | Header and tabs | The row can grow with the text | Settings can go without tabs |
| cmp.issue.height | 44 px | C-23 | Minimum for touch | When the text grows, height max(44, line+24) |
| cmp.group.height | 36 px | C-24 | On touch 44 | A table has a separate header 36 |
| cmp.dialog.max | 85% of the available height | C-20 | In a narrow window 100% | The content gets scrolling |
| sys.radius.panel | 12 px | Work panel, menu, card | In a mobile full-screen layer 0 | C-20 radius 16 |

| Geometry type | Decision and role |
| --- | --- |
| Shell | Two columns, {sys.width.nav} and the remainder, a work block W−252 wide, available list body H−134. At 1280×720 the outer panel is 1028×676, after the borders and two strips 1026×586 remains. In settings the central column is at most 634 |
| Rhythm | Gap {sys.gap.icon}, in C-23 {sys.gap.row}, between panel sections {sys.gap.section}. In a form from 16 to 20 as stated in the card. A field is 32 high by default |
| Shape | Buttons, tabs, chips with a radius of half the height. Checkbox 4, select 6, row and field 8, panel {sys.radius.panel}, dialog 16, border 1 inside. A circle of diameter d has radius d/2 |
| Action target | Mouse at least 24×24 centered on the mark, with adjacent compact icons up to the boundary at half the distance between them. Touch at least 44×44, the row grows and wraps when needed. The established order does not change |

| Shadow or effect key | Layer order from front to back | X, Y, blur, spread, color, inset | Background, border, backdrop | Where allowed |
| --- | --- | --- | --- | --- |
| ref.shadow.xs | One | 0 1 2 0 px #0000000D, outward | card, border | Card, outline, primary, thumb |
| ref.shadow.lg | Two | 0 10 15 −3 px #0000001A and 0 4 6 −4 px #0000001A, outward | popover, border | C-22 |
| ref.shadow.xl | Two | 0 20 25 −5 px #0000001A and 0 8 10 −6 px #0000001A, outward | popover, border | C-19, raised card |
| ref.shadow.2xl | One | 0 25 50 −12 px #00000040, outward | popover, border | C-20, C-21 |

## 10.5. Icons, illustrations and images

| Key and meaning | Origin | Frame and drawing | Fill, thickness, stroke ends | Optical offset and anchoring | States, alternative and replacement |
| --- | --- | --- | --- | --- | --- |
| C-01 · actions | Lucide, the name is on the instance | Canvas 24, display 14, small 12, large 16 | No fill, line of 2 canvas units, round ends | At the center of the target, no shift | At rest muted-foreground, on focus foreground. An equivalent drawing is allowed in the same canvas |
| C-02 · state | Own | Ring or circle 16, radii as stated in the card | Line 1.6. Done has a check mark, Canceled a cross, Duplicate two parallel dashes | Center 8,8 | Next to it the name or an accessible name of the state |
| C-03 · priority | Own | Three bars from a common base | Thickness 3, inactive ones 35% | Center the group of width 13 in canvas 16 | Accessible name of the priority |
| C-05 · Parallel | Own | A circle of radius 38 in canvas 86, cut by two vertical gaps into three segments. The left segment is shifted down by 8, the right one up by 8. The outline of the large mark is in `brand/mark.svg`, of the small one in `brand/favicon.svg` | Solid brand fill, no backdrop and no stroke. Gap 4 from 25 px, 7 up to 24 px inclusive | Fit proportionally, no rotation | In the dark theme inversion through roles, text Parallel |
| C-01 · navigation | Own caret | Triangle in a square of 8, in groups 6 | Solid in the caption color | Rotation by 90° on expanding | The expanded state is exposed through expanded |

| Category | Role and content | Format, proportions, focal point, cropping | Framing and background | Reduction, loading error and absence |
| --- | --- | --- | --- | --- |
| Avatar | Name, if no photo is set | Circle 1:1, center of the face or initials | Color 300 with letters 950 of the same family | On error the first letters of the first and last word, up to two. For one word, one |
| Object mark | Team, project, label | As in C-05, dot 8 | Color of the object's family | Without a picture anchor, box or a dot |
| Tray | Inbox without a selection | 96×100, tray top at y12 from x20 to x76, the sides spread to (4,66) and (92,66), vertical below that, base y94, corners 8 at the top and 10 at the bottom. A notch from (28,66) down to y78 between x34 and x62 and up to (68,66). Inside, three sheet lines at y24, y36 and y48 with widths 48, 52 and 56 | Stroke 1.4 foreground at 70%, the sheets at 35% of it, no fill | Decoration, hide at small height |
| Search | Magnifier of an empty result | 120×92, rings of radius 28 and 22 centered at (52,38), handle from (72,58) to (98,82). Inside, text lines at y32 and y42 with widths 24 and 16, below, lines at y74 and y84 with widths 30 and 40 | Stroke 1.4 foreground at 70%. Of it, the inner ring and the lower lines at 35%, the lines inside at 60%, no fill | At small height only text |
| Chart | Progress history | 358×156 with three data series | Lines 1.5 and marks 4 | Captions and an accessible table summary |

**Media composition.** Photographs and background materials are not required. The public example is placed under the actions with its own rectangle 1312×414. On the left a strip of 48 and navigation of 240, on the right the work text, bookmarks and the agent block. Product illustrations are built from captions, panels, symbols and sample rows. A missing provider mark is replaced by a neutral service symbol with the same accessible name. The explanation, buttons and counts do not depend on image loading.

## 10.6. Component library

| C-ID | Family and purpose | Variants, sizes and densities | Where applied | What it inherits from |
| --- | --- | --- | --- | --- |
| C-01 | [Icon](#part-01) · Interface icons of one drawing style. | Sizes that occur: `size-2.5`, `size-3`, `size-3.5`, `size-4`, `size-5`, `size-6`. | S-01, S-02, S-03, S-04, S-05, S-06, S-07, S-08, S-09, S-10, S-11, S-12, S-13, S-14, S-15, S-16, S-17, S-19, S-21, S-22 | Standalone |
| C-02 | [StatusIcon](#part-02) · Shows the status of an issue or project by shape and color. | In a row `size-3.5`, in a chip `size-3`, "No updates" `size-4`. | S-01, S-02, S-03, S-04, S-06, S-07, S-08, S-09, S-11, S-13, S-21, S-22 | Standalone |
| C-03 | [PriorityIcon](#part-03) · Shows the priority. | One size `size-3.5`. | S-01, S-02, S-03, S-04, S-06, S-07, S-08, S-11, S-22 | Standalone |
| C-04 | [Avatar](#part-04) · Shows a person, an agent, an empty place or a workspace. | `size-4.5` in rows, `size-6` in tables, `size-3.5` in small captions. | S-01, S-02, S-03, S-04, S-05, S-06, S-07, S-08, S-09, S-10, S-11, S-12, S-13, S-14, S-15, S-16, S-17, S-21, S-22 | Standalone |
| C-05 | [Marks](#part-05) · Marks of the product, team, project and colored dots. | `size-3.5` in text, `size-6` for the logo at sign-in. | S-01, S-02, S-03, S-04, S-05, S-06, S-07, S-08, S-09, S-10, S-11, S-12, S-13, S-14, S-15, S-16, S-17, S-19, S-21, S-22 | Standalone |
| C-06 | [Chip](#part-06) · A short property in a row: label, project, sub-issues, state. | `Pill` is shorter and smaller: `h-5 text-2xs`, for captions like "Team". | S-01, S-02, S-03, S-04, S-06, S-08, S-11, S-21 | Standalone |
| C-07 | [Keys](#part-07) · Shows a key combination. | Two kinds: without a border and with a border. | S-01, S-02, S-04, S-05, S-06, S-07, S-08, S-10, S-11, S-12, S-17 | Standalone |
| C-08 | [Switch](#part-08) · Turns on one setting. Next to it a checkbox for selecting several. | `default` and `sm`. | S-01, S-02, S-03, S-04, S-05, S-06, S-07, S-08, S-10, S-11, S-12, S-17, S-21, S-22 | Standalone |
| C-09 | [Button](#part-09) · An action with a word. | `outline` regular, `primary` primary, one per screen, `ghost` borderless, `destructive` deletion, `secondary` quiet. | S-01, S-02, S-04, S-05, S-06, S-07, S-08, S-09, S-10, S-11, S-12, S-13, S-15, S-16, S-17, S-19, S-21, S-22 | Standalone |
| C-10 | [IconButton](#part-10) · An action with one icon. | `ghost` in headers and rows, `outline` in the display panel. | S-01, S-02, S-03, S-04, S-05, S-06, S-07, S-08, S-09, S-10, S-11, S-12, S-13, S-14, S-15, S-16, S-17, S-21, S-22 | C-09 |
| C-11 | [FlatButton](#part-11) · A text button inside a header and a form. | One. | S-01, S-05, S-06, S-10, S-11, S-16, S-21 | C-09 |
| C-12 | [SelectBox](#part-12) · Choice of one value from a list. | Width by the content or set in the scene. | S-01, S-05, S-06, S-21, S-22 | Standalone |
| C-13 | [Field](#part-13) · Caption and input field. | `text`, `email`, `url`. | S-01, S-02, S-07, S-15, S-19, S-21, S-22 | Standalone |
| C-14 | [Sidebar](#part-14) · Main navigation. | No bookmarks: the Favorites section is not shown. The Members and Teams sections are in More by default. | S-01, S-02, S-03, S-04, S-05, S-06, S-07, S-08, S-09, S-10, S-11, S-12, S-13, S-14, S-15, S-16, S-17, S-21 | Standalone |
| C-15 | [Shell](#part-15) · The app shell around all work screens. | Sign-in and the public document go without the app shell. Workspace settings have their own panel on the left of the same width. | S-01, S-02, S-03, S-04, S-05, S-06, S-07, S-08, S-09, S-10, S-11, S-12, S-13, S-14, S-15, S-16, S-17, S-21 | Standalone |
| C-16 | [PageHeader](#part-16) · Says where the person is and holds the actions of the screen. | With a line at the bottom `border-b` on screens without tabs. | S-01, S-02, S-03, S-04, S-05, S-06, S-07, S-08, S-09, S-10, S-11, S-12, S-15, S-16, S-17, S-21 | Standalone |
| C-17 | [TabBar](#part-17) · Ready slices of one list. | A workspace's own tab is a saved view. | S-01, S-02, S-03, S-06, S-07, S-08, S-09, S-11, S-12, S-13, S-15, S-17 | Standalone |
| C-18 | [ViewButtons](#part-18) · Filter, display and side panel of the list. | Without the Side panel button where there is no panel. | S-01, S-02, S-03, S-06, S-07, S-09, S-13, S-15, S-17 | Standalone |
| C-19 | [Menu](#part-19) · A list of actions or values. | Action menu, choice of one, choice of several with checkboxes, context, nested. | S-01, S-02, S-04, S-05, S-06, S-07, S-08, S-10, S-11, S-12, S-17 | Standalone |
| C-20 | [Dialog](#part-20) · A dialog that requires a decision. | Form, confirmation, date choice. No dimming for the command menu. | S-01, S-02, S-04, S-05, S-06, S-07, S-08, S-10, S-11, S-12, S-15, S-17, S-21 | Standalone |
| C-21 | [CommandPalette](#part-21) · Any action from the keyboard. | For one issue, for the selected ones, general, choice of a value as the second step. | S-01, S-04 | C-20 |
| C-22 | [Toast](#part-22) · Says what happened and lets the person undo. | Success, error, with the Undo action, with a link. | S-01, S-02, S-04, S-11 | Standalone |
| C-23 | [IssueRow](#part-23) · One issue in a list. | Regular, nested, selected. On the board it is replaced by a card as described in 10.7. | S-01, S-02, S-03, S-08, S-11 | Standalone |
| C-24 | [IssueGroup](#part-24) · A group of rows with a heading. | By status, priority, assignee, project, label, no grouping. | S-01, S-02, S-03, S-08, S-09, S-11 | Standalone |
| C-25 | [DataTable](#part-25) · A table of objects: projects, documents, people, teams. | The screen sets the heights of the header and row. | S-06, S-09, S-15, S-22 | Standalone |
| C-26 | [SettingsBlocks](#part-26) · Settings rows. | With a switch, list, button, link, value, field. | S-08, S-11, S-21, S-22 | Standalone |
| C-27 | [DisplayOptions](#part-27) · How to show the list. | For issues and for projects. On the board Grouping is called Columns, Sub-grouping is called Rows. | S-01, S-05, S-06 | C-19 |
| C-28 | [EmptyState](#part-28) · A screen without data. | Top left in lists, centered for search and "not found". | S-05, S-06, S-09, S-11, S-13, S-14, S-22 | Standalone |
| C-29 | [Calendar](#part-29) · Date choice. | An issue due date is one date. A project has a date or a period. | S-01, S-07 | C-19 |

**General sizes and notation.** Inside C a size without a unit means CSS px. In compact notation w, h, size mean width, height and side. The number after the hyphen in such keys is multiplied by {ref.space.unit}, for example h-7 = 28, size-3.5 = 14. Likewise p is inner padding, m is outer margin, gap is the gap, x and y are both sides of an axis at once, l, r, t, b are a single side. px at the end of a key is 1 px, full is the whole remainder. The suffixes sm, md, lg, xl, 2xl, full of rounded mean 4, 6, 8, 12, 16 and a capsule. The text heights 2xs, xs, sm, base, lg, 2xl are defined by badge, caption, ui, reading, empty, page. If exact geometry is set, it has priority over the short notation. The sizes of individual marks are stated before text scaling. In a horizontal row an absent optional slot removes the adjacent gap. The last stretchable slot gets the remainder. A long single caption ends with an ellipsis and is available in full on focus, long form values wrap or scroll inside the field.

**Shared matrix of compound states.** First the permission, then the presence of data and availability, waiting, error or selection, press, hover, visible focus. An action closed by permission is absent. An unavailable command has no call and no hover, the explanation is on the outer target in disabled. During a request the sizes and text are kept, the fill is regular, a repeat is blocked. In a form a rotating mark replaces the left icon or takes a reserved slot. For an editable property waiting does not add an icon. On refusal the previous value is restored, the field text stays. An error keeps danger.ink and the border even with focus. A selected row keeps the check mark on hover. Selection with focus uses row.selected-focus. When primary is held, action.pressed is applied, for a quiet button secondary. Focus is always on top without a size change. An invisible element does not get focus. Pending and a new call at the same time are impossible. A nested command does not activate the parent.

<a id="part-01"></a>

**C-01 · Icon**

- Role: Interface icons of one drawing style.
- Appearance: One `svg` 24×24, stroke 2. Base size 14×14. The color is taken from the text around it. `Caret` and `CaretRight` are filled triangles 8×8 for collapsing groups and for submenus. The icon drawing is as in the lucide set, canvas 24×24, line 2, ends and corners rounded, no fill. On screen usually 14 px, small 12 px, large 16 px. The triangles are filled and fitted into a square of 8 px: in a group heading 6 px, down means open, right means a submenu.
- Data: The icon name from the lucide set. Visible to everyone.
- Link to the product: Static content, no U. The icon is hidden from the screen reader: `aria-hidden`. The meaning is carried by the text next to it or the button caption.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Drawing | #glyph | Canvas 24, display 14×14, stroke 2 in the source coordinate system | Caption color, rounded ends | Decoration loses the icon and the gap, a command keeps the name |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Default | Color of the adjacent text | In the same frame | No focus | T-204 |
| A single icon in a button | The button carries the caption `aria-label` | In the same frame | No focus | T-204 |

**Combinations.** The parent sets the visual states. Decoration has no command and no separate focus.

**Short description for a new scene.** 14×14, symbol in the center. Decoration, the name is on the parent command.

<a id="part-02"></a>

**C-02 · StatusIcon**

- Role: Shows the status of an issue or project by shape and color.
- Appearance: Square 16×16. Dashed ring: Backlog. Empty ring: Todo. Ring with the right half filled: In progress. Filled circle with a check mark: Done. Circle with a cross: Canceled. Circle with two dashes: Duplicate. The shape depends only on the status category. A team's own status takes the shape of its category and its own color. Canvas 16×16. Ring: radius 6.6, line 1.6. Dashed line of Backlog: dash 1.9, spacing 2.25. In progress: a ring and inside it a filled right semicircle of radius 4. Filled circle of Done, Canceled and Duplicate: radius 7.4, the mark inside is white, line 1.6. Colors: Backlog and Todo gray (`muted-foreground`), In progress `warning`, Done `primary`, Canceled and Duplicate `zinc-500`, Backlog of a project `orange-500`, No updates a gray dashed circle 16 px.
- Data: `status.category` and `status.color`. Whoever cannot change the issue sees the mark without a button.
- Link to the product: U-1001 Open the status list. The screen reader caption is the status name. The mark is inside the button "Change status".

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| State | #status | Canvas 16, in C-23 size 14, in a small chip 12 | The category sets the silhouette and tone | An unfamiliar name gets the shape of its category |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Default | Category color | In the same frame | On the current target as described in 10.6 | T-201 |
| Hover in an issue row | Cursor `pointer`, background `hover:bg-accent` on the button around it | In the same frame | On the current target as described in 10.6 | T-201 |

**Combinations.** The priority of the shared matrix 10.6 applies. In the list only the current status, in the menu the full set.

**Short description for a new scene.** 14×14, circle, mark inside. In the list only the current status, in the menu the full set.

<a id="part-03"></a>

**C-03 · PriorityIcon**

- Role: Shows the priority.
- Appearance: Three bars of different height. High: three are filled. Medium: two. Low: one, the others with opacity 35%. Urgent: a filled square with an exclamation mark. No priority: three short dashes in a row. Canvas 16×16, all in gray. The bars are 3 wide, 5, 8 and 11 high, radius 1, 2 between them, and stand on one line at the bottom. Unfilled bars are the same bars with opacity 35%. No priority: three dashes 3×1.6 in the middle. Urgent: a square of 14 with radius 3 and an exclamation mark in the card color.
- Data: `priority`: 0 none, 1 urgent, 2 high, 3 medium, 4 low. Sort order: urgent, high, medium, low, none. Whoever cannot change the issue sees the mark without a button.
- Link to the product: U-1002 Open the priority list. The caption is the priority name.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Level | #priority | Canvas 16, centered in the list | Three bars, Urgent or No priority | An empty priority has three dashes with the same center |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Default | `text-muted-foreground` for all values, priority is not distinguished by color | In the same frame | On the current target as described in 10.6 | T-201 |

**Combinations.** The priority of the shared matrix 10.6 applies. The priority number does not replace the drawing.

**Short description for a new scene.** 14×14, common base at the bottom. The priority number does not replace the drawing.

<a id="part-04"></a>

**C-04 · Avatar**

- Role: Shows a person, an agent, an empty place or a workspace.
- Appearance: A circle with two letters. The letters are taken from the first and last name, the color is fixed to the person when the membership is created and does not change. `NoAssignee`: a dashed circle with a silhouette. `AgentAvatar`: a circle `bg-foreground` with an arrow. `WorkspaceAvatar`: a square `rounded-md` with two letters of the workspace. If a photo is uploaded, it covers the letters, `object-cover`. If the photo did not load, the letters stay. Circle 18 px, letters 11 px, medium weight, letter spacing tightened (`tracking-tighter`). Sizes in other places are 14, 16, 20, 24 px, they are stated in the screen description. People colors: background 300, letters 950 of one tone. Initials JL: fuchsia, MO: amber, PN: violet, TV: teal, AC: sky. NoAssignee: circle 18, dashed line 1.2, inside a filled silhouette, head and shoulders. Agent: a black circle with an arrow 10 px. Workspace: square 20 px, radius 6, background `sky-700`, white letters "HA".
- Data: `user.name`, `user.color`, `user.image`. Whoever cannot change the issue sees the circle without a button.
- Link to the product: U-1003 Open the people list. The caption is the full name. For an empty circle "No assignee".

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Member | #avatar | Circle 18, two letters in the center at 11/14 | Background 300 and letters 950 of one tone | An unreadable photo gives way to initials |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Default | Person color | In the same frame | On the current target as described in 10.6 | T-201 |
| Hover | Person card after 500 ms: name, login, role, local time | In the same frame | On the current target as described in 10.6 | T-201 |

**Combinations.** The priority of the shared matrix 10.6 applies. Without an assignee, the outline of a person.

**Short description for a new scene.** 18×18, circle, initials inside. Without an assignee, the outline of a person.

<a id="part-05"></a>

**C-05 · Marks**

- Role: Marks of the product, team, project and colored dots.
- Appearance: Parallel logo: a circle `fill-foreground` cut into three vertical segments. It is never replaced by another mark. `TeamIcon` and `ProjectIcon`: the icon and color chosen at creation. `Dot`: a circle `size-2` with the label color. The left segment of the logo is lowered, the middle one is centered, the right one is raised by the same amount. There is no backdrop, the color is that of the text. Up to 24 px inclusive the gaps between the segments are wider so that they do not merge. Mark of the Core team: icon `anchor`, `sky-600`, in the dark theme `sky-400`. Label dot 8 px.
- Data: `team.icon`, `team.color`, `project.icon`, `project.color`, `label.color`. Visible to everyone.
- Link to the product: Static content, no U. The logo has the caption "Parallel", the other marks are hidden: there is always a name next to them.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Mark | #mark | Square 14 or 24, geometric center | Parallel in brand, project and team in their own tone | An unnamed workspace has the first two letters |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Default | Object color | In the same frame | No focus | T-204 |

**Combinations.** The parent sets the visual states. Decoration has no command and no separate focus.

**Short description for a new scene.** 14×14, or 24×24 at sign-in. The scene size takes precedence over the base one.

<a id="part-06"></a>

**C-06 · Chip**

- Role: A short property in a row: label, project, sub-issues, state.
- Appearance: Mark on the left, text on the right, `h-6 rounded-full border bg-card px-2 text-xs`. The text does not wrap, long text is truncated at 160 px with an ellipsis, the full text is in the tooltip. `LabelChip`: a colored dot and a name. `ProjectChip`: the project mark and name. `SubIssueChip`: done and all sub-issues, `1/3`. `HealthChip`: the project state and the age of the last update. `MilestoneChip`: a diamond and the milestone name. Height 24, padding 8 on each side, 6 between the mark and the text, text 12 px gray, border 1, card background, ends fully rounded. 4 between chips in a row. Pill: height 20, padding 6, text 11 px, no background. On track: icon `activity` 12 px and text are green, the age is gray. Milestone: icon `diamond` 12 px, `yellow-600`, in the dark theme `yellow-400`.
- Data: Names and colors of the objects. Age: `9min`, `3h`, `2d`, then the date `Dec 24`. The chip is visible if the property is turned on in the display options and filled in.
- Link to the product: U-1004 Open the label list · U-1005 Open the project list. A chip button is reachable with Tab, the caption is "Label Bug", "Project Live tracking".

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Symbol | #symbol · C-01, C-02, C-03 or C-04 | On the left after padding 8, mark 12 or dot 8 | Property color | Without it the text starts after the padding |
| Caption | #label | After 6, on the right 8, maximum text width 160 | caption, muted-foreground | Ellipsis, the whole name on focus and hover |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Default | text-muted-foreground | In the same frame | On the current target as described in 10.6 | T-201 |
| Hover on a chip that opens something | hover:bg-accent hover:text-foreground | In the same frame | On the current target as described in 10.6 | T-201 |
| More labels than fit | The first two and a chip "+3", the full list in the tooltip | In the same frame | On the current target as described in 10.6 | T-201 |

**Combinations.** The priority of the shared matrix 10.6 applies. If the property is absent, there is no chip.

**Short description for a new scene.** From the icon to the caption, short height 24. If the property is absent, there is no chip.

<a id="part-07"></a>

**C-07 · Keys**

- Role: Shows a key combination.
- Appearance: `Keys`: letters without a border in a menu. `KeyCaps`: keys in a border `h-4.5` in commands and tooltips. The word `then` between them means pressing in turn. Without a border: 11 px, medium weight, gray, 4 between keys. With a border: height and minimum width 18, radius 6, border 1, padding 4.
- Data: A string like `⌘ ⇧ P` or `G then K`. On Windows and Linux `⌘` is shown as `Ctrl`, `⌥` as `Alt`, `⇧` as `Shift`. On a device without a keyboard it is not shown.
- Link to the product: Static content, no U. Hidden from the screen reader, the button has `aria-keyshortcuts`.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Combination | #key | Each key from 18×18 with a border or 11/14 without a border, gaps 4 | muted-foreground, the modifier first | A mobile window without a keyboard does not reserve space |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Default | text-2xs text-muted-foreground | In the same frame | No focus | T-203 |

**Combinations.** The parent sets the visual states. Decoration has no command and no separate focus.

**Short description for a new scene.** A symbol or a row of keys on the right, no wrapping. On touch without a hardware keyboard it is hidden.

<a id="part-08"></a>

**C-08 · Switch**

- Role: Turns on one setting. Next to it a checkbox for selecting several.
- Appearance: Track `h-4.5 w-7.5` and circle `size-3.5`. The small variant `h-3.5 w-6` is in the sidebar dialog and in a form. Checkbox `size-3.5 rounded-sm`, a checked one is filled `bg-primary` with a check mark. Regular: track 30×18, circle 14, circle offset 2. Small: track 24×14, circle 10. The circle is white with a shadow `shadow-xs` in both themes. Checkbox: square 14, radius 4. An empty one has a border `input` on the card background, a checked one is filled `primary`, white check mark 10 px.
- Data: A Boolean value. No permission to change: visible but unavailable.
- Link to the product: U-1006 Toggle · U-1007 Check a row. `role="switch"` or `checkbox`, space changes the value.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Basis | #track | 30×18 or 24×14, radius 9 or 7. The checkbox has 14×14 and radius 4 | Coloring by the variant. Checkbox with the input border | An action that is not allowed is hidden or accompanied by the stated reason |
| Indicator | #thumb | White circle 14 or 10, y2, x2 at the start, x14 or x12 at the end | Shadow xs. The checkbox has a white check mark 10 in the center | An indeterminate checkbox shows a dash 8×2 |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| On | `bg-primary`, circle on the right | 150 ms | On the current target as described in 10.6 | T-202 |
| Off | `bg-zinc-300 dark:bg-zinc-600`, circle on the left | 150 ms | On the current target as described in 10.6 | T-202 |
| Unavailable | `opacity-50`, the reason is in the tooltip | 150 ms | No call | T-202 |
| Saving | The look does not change. A refusal returns the previous position and shows a toast | 150 ms | No call | T-202 |

**Combinations.** The priority of the shared matrix 10.6 applies. The on state is confirmed by the position.

**Short description for a new scene.** Track and thumb, for a checkbox a square instead of them. The on state is confirmed by the position.

<a id="part-09"></a>

**C-09 · Button**

- Role: An action with a word.
- Appearance: Icon on the left, text, icon on the right. `rounded-full text-sm font-medium`, height `h-7`. The text does not wrap. The button does not shrink, the adjacent text shrinks. Height 28, padding 12 on each side, 6 between the icon and the text, text 13 px of medium weight, ends fully rounded. Outline: border, card background, shadow `shadow-xs`, on hover background `accent`. Primary: background `primary`, white text, shadow `shadow-xs`, on hover action.hover. Ghost: no background, on hover `accent`. Destructive: background danger.fill, white text, hover as stated in the table. Secondary: background `secondary`.
- Data: Verb and object: "Create issue", "Save view". A button for an action without permission is not shown.
- Link to the product: U-1008 Run. A regular button, the Tab order is as on the screen.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Icon | #icon · C-01 | 14 before the text, padding 12 from the edge | Caption color. While waiting, an indicator in the same slot | Without the icon the gap is removed too |
| Text | #label | 6 after the icon, on the right 12, center of row 28 | ui, for the primary one action.ink on action.fill | A command without a caption changes its type to C-10 |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Hover | Fill from the variant. Primary uses action.hover, the dangerous button keeps danger.fill with an inner outline 1 px of white 35% | In the same frame | On the current target as described in 10.6 | T-202 |
| Keyboard focus | focus of width 2 with a gap of 2 on the parent background | In the same frame | On the current target as described in 10.6 | T-202 |
| A required field is not filled in | Regular look, `aria-disabled`. A click puts focus in the first empty required field | In the same frame | On the current target as described in 10.6 | T-202 |
| Unavailable on the plan | `opacity-50`, the reason is in the tooltip | In the same frame | No call | T-202 |
| A request is in progress | Unavailable, on the left `loader-circle` with `animate-spin`, the width does not change. Only for forms, properties have no spinner | In the same frame | No call | T-202 |

**Combinations.** The priority of the shared matrix 10.6 applies. The caption of the leading action stays readable.

**Short description for a new scene.** 28 in height, the caption between the paddings. The caption of the leading action stays readable.

<a id="part-10"></a>

**C-10 · IconButton**

- Role: An action with one icon.
- Appearance: Circle `size-7` with an icon `size-3.5`. Circle 28, icon 14 gray. On hover the icon takes the text color, a borderless button also gets a background `accent`. With a border: card background, shadow `shadow-xs`.
- Data: None. A button for an action without permission is not shown.
- Link to the product: U-1009 Run. `aria-label` is required, it is also the tooltip text.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Action mark | #icon · C-01 | 14×14 in the center of circle 28, a local button can change both sides | muted-foreground, hover foreground | Required accessible name, full tooltip outside the button |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Default | text-muted-foreground | In the same frame | On the current target as described in 10.6 | T-202 |
| Hover | `bg-accent text-foreground`, after 500 ms a tooltip: name and key | In the same frame | On the current target as described in 10.6 | T-202 |
| Menu is open | `bg-secondary` for the filter, `ring-1 ring-ring` for the display options | In the same frame | On the current target as described in 10.6 | T-202 |

**Combinations.** The priority of the shared matrix 10.6 applies. A mark without text always has a name set.

**Short description for a new scene.** Square, drawing in the center. A mark without text always has a name set.

<a id="part-11"></a>

**C-11 · FlatButton**

- Role: A text button inside a header and a form.
- Appearance: As C-09 `ghost`, but `px-2`, to stand close to its neighbors. Height 28, padding 8 on each side, 6 between parts, 13 px of medium weight, on hover background `accent`.
- Data: The name of the selected object or an action. Visible according to the permissions of the action.
- Link to the product: U-1010 Open a list or run. As in C-09.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Symbol | #symbol · C-01 | 8 from the left edge, mark 14, center 28 | The current color of the path | Without it there is no gap 6 |
| Caption | #label | After 6, right padding 8, no wrapping | ui, on hover accent under the whole button | When space is short, the middle of the path is shortened |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Hover | bg-accent | In the same frame | On the current target as described in 10.6 | T-202 |
| Menu is open | bg-accent | In the same frame | On the current target as described in 10.6 | T-202 |

**Combinations.** The priority of the shared matrix 10.6 applies. Adjacent icons are not included in the caption.

**Short description for a new scene.** A flat button in the header, row 28. Adjacent icons are not included in the caption.

<a id="part-12"></a>

**C-12 · SelectBox**

- Role: Choice of one value from a list.
- Appearance: Icon, current value, down arrow. `h-7 rounded-md border bg-card px-2.5`. A long value is truncated. Height 28, radius 6, padding 10 on each side, 13 px of medium weight, border, card background, shadow `shadow-xs`. On the right at the edge, icon `chevron-down` 12 px gray.
- Data: The current value of the setting. No permission to change: shown as text, without a border and an arrow.
- Link to the product: U-1011 Choose a value. `aria-label` with the setting name. Esc closes without changes.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Value | #value | Padding 10, height 28, length by the text up to the end of the free space | ui, foreground on card, placeholder muted-foreground | One line with an ellipsis, opening shows it in full |
| Arrow | #chevron · C-01 | 12×12, 10 from the right edge, at least 6 after the text | chevron-down, muted-foreground | The space is kept when nothing is selected |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Open | List C-19 under the field, the current value with a check mark | In the same frame | On the current target as described in 10.6 | T-202 |
| Unavailable | opacity-50 | In the same frame | No call | T-202 |

**Combinations.** The priority of the shared matrix 10.6 applies. Without a choice the placeholder is visible.

**Short description for a new scene.** Value on the left, arrow at the end. Without a choice the placeholder is visible.

<a id="part-13"></a>

**C-13 · Field**

- Role: Caption and input field.
- Appearance: Caption above the field `mb-1.5 text-sm font-medium`, field `h-8 rounded-lg border-input bg-card`. 4 px under the field, space for an error `mt-1 text-sm`, color danger.ink. Caption 13 px of medium weight, 6 px under it, the field is 32 high at full width, radius 8, border `input`, card background, padding 10 on each side, shadow `shadow-xs`.
- Data: A string. Spaces at the edges are trimmed on saving. Access depends on the screen.
- Link to the product: U-1012 Input · U-1013 Check. The caption is linked to the field. Enter submits a form of one field.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Caption | #label | Above the field, 20 in height, common left edge | ui and foreground | An embedded field gets its name from the context |
| Input field | #input | Below after 6, height 32, padding 10 on each side, parent width | body on card, border input, radius 8 | On wrapping only the multiline variant grows |
| Error hint | #error | Under the field after 4, from 20 in height | body, danger.ink. A full phrase and a link to the field | Without an error there is no line and no padding |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Focus | border-ring ring-1 ring-ring | In the same frame | On the current target as described in 10.6 | T-202 |
| Error | `border-destructive`, text under the field, `aria-invalid` | In the same frame | On the current target as described in 10.6 | T-202 |
| Unavailable | opacity-50 | In the same frame | No call | T-202 |

**Combinations.** The priority of the shared matrix 10.6 applies. The error text increases the height and shifts the next fields.

**Short description for a new scene.** Vertically along the common left axis. The error text increases the height and shifts the next fields.

<a id="part-14"></a>

**C-14 · Sidebar**

- Role: Main navigation.
- Appearance: Width `w-61`, on background `bg-sidebar`. At the top: the workspace with a menu, search, new issue. Then personal sections, Workspace, Favorites, Your teams. At the bottom help and the logo. Item `h-7 rounded-lg px-2.5`, icon and name. A long name is truncated. Inbox has the number of unread items or a dot, this is chosen in "Customize sidebar". Width 244, side padding 10, top 16. Items are 28 high with spacing 1, padding 10 on each side, icon 14, 8 to the text, text 13 px of medium weight. 18 between sections. Items inside a team are shifted right by 20. The top row is 28 high: the workspace, search on the right, after it a round new issue button with a card background and a shadow. 16 under the row. Section heading: 12 px, padding 8 on each side, a small triangle down. Unread: a dot 6 px at the right edge.
- Data: The set of items from the personal setting, the person's bookmarks, the teams where the person is a member, by name. A guest sees only their own teams, without Members and Automations.
- Link to the product: U-1014 Navigate · U-1015 Collapse a section · U-1016 Change the set · U-1017 Reorder a bookmark or a team. `nav` with the caption "Workspace". Tab goes through the items, arrow keys move inside a section.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Workspace choice | #account · C-04, C-10 | x10 y16, 224×28, search and creation on the right | sidebar-foreground on sidebar | The name is truncated, the buttons stay |
| Personal | #personal · C-01 | From y60, step 29, 10 from the left edge of the row, mark 14, gap 8 | Row 28, ui. At the right edge an indicator of new events | Hidden items are available in More by the setting |
| Workspace sections | #workspace · C-01 | After a gap of 18, heading 28, then the same step 29 | caption for the heading, ui for links | Hidden rows leave no occupied height |
| Favorites | #favorites · C-01 | Offset 18, the row has padding 10 on the left | sidebar-foreground, one row per link | An empty section is removed together with its heading |
| Teams | #teams · C-01 | After 18, nested rows add 20 on the left | Highlight of the current row sidebar-accent | A collapsed branch disappears from keyboard navigation |
| Bottom row | #help · C-05, C-10 | Fixed at the bottom edge, height 60, x10, rows 28 at y=H−60 and y=H−32 | Help first, the Parallel mark below, both on the left, background sidebar | The height of the area above it decreases |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Current section | `bg-sidebar-accent text-sidebar-accent-foreground`, `aria-current="page"` | In the same frame | On the current target as described in 10.6 | T-204 |
| Hover | bg-sidebar-accent/60 | In the same frame | On the current target as described in 10.6 | T-204 |
| Collapsed section | The arrow is rotated 90° to the left, the items are hidden | In the same frame | On the current target as described in 10.6 | T-204 |

**Combinations.** The priority of the shared matrix 10.6 applies. With an empty section the spacing closes.

**Short description for a new scene.** From top to bottom, C-14 fixes the edges. With an empty section the spacing closes.

<a id="part-15"></a>

**C-15 · Shell**

- Role: The app shell around all work screens.
- Appearance: On the left C-14 `w-61`, on the right the work area: offset `top-2 right-2 bottom-9`, `rounded-xl border bg-background`. Under it on the right, the agent buttons of height `h-9`. Only the content of the work area scrolls. The header and tabs stay in place. Dialogs and menus are drawn over the app shell, outside the clipping of the work area. Work area: 244 on the left, 8 at the top, 8 on the right, 36 at the bottom, border 1, radius 12, background `background`, the excess is clipped. Under it at the right edge, the button "Agent" with icon `navigation` and the history button with icon `history`.
- Data: The workspace, the current address, the number of unread items. Sign-in is required.
- Link to the product: U-1018 Open the agent · U-1019 Hide the panel. The first link for Tab: "Skip to content".

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Navigation | #nav · C-14 | 0, 0, 244, H | sidebar, separate vertical scrolling | In collapsed mode the space goes to the main panel |
| Panel | #work | 244, 8, W−252, H−44, border 1 inward, radius 12 | background and border, the content is clipped by the radius | With hidden navigation x8 and width W−16 |
| Bottom actions | #agent · C-10, C-11 | On the right under the panel on the axis y=H−18, buttons of height 36 | Agent and History, marks navigation and history | When access is closed, a free edge remains |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| No network | Above the work area a strip `h-8`: "You are offline. Changes will be saved when you reconnect." only for text with a protected draft, otherwise "You are offline." | In the same frame | On the current target as described in 10.6 | T-204 |

**Combinations.** The priority of the shared matrix 10.6 applies. Data is clipped in the panel, not in the menu.

**Short description for a new scene.** Left area, panel, bottom row. Data is clipped in the panel, not in the menu.

<a id="part-16"></a>

**C-16 · PageHeader**

- Role: Says where the person is and holds the actions of the screen.
- Appearance: `h-11`. On the left an icon and a name, or a path with chevrons between its parts. On the right the buttons C-10. When space is short, the middle of the path shrinks, the last name is truncated with an ellipsis. Height 44, padding 16 on the left, 10 on the right, 6 between parts, 13 px of medium weight. Path separator: icon `chevron-right` 12 px gray. Buttons on the right with spacing 4.
- Data: Names of the team, project, issue. Action buttons by permissions.
- Link to the product: U-1020 Navigate along the path · U-1021 Favorites · U-1022 Copy the link. The page heading is `h1`, the path is in `nav` with the caption "Breadcrumb".

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Path | #path · C-01, C-11 | 16 from the edge, 6 between parts, separator 12 | ui on background, chevron-right in muted-foreground | A long path is shortened, keeping the last target |
| Operations | #actions · C-09, C-10 | On the right 10, height 28, gaps 4 | For a record, the leading command depends on the place | Rare actions in More |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Default | As in the item "Appearance" | In the same frame | On the current target as described in 10.6 | T-204 |

**Combinations.** The priority of the shared matrix 10.6 applies. When width is short, the path is shortened.

**Short description for a new scene.** Two groups on a common middle line. When width is short, the path is shortened.

<a id="part-17"></a>

**C-17 · TabBar**

- Role: Ready slices of one list.
- Appearance: `h-11`, tabs `h-7 rounded-full border px-3`, on the right the display buttons C-18. Height 44, padding 8 on each side, 6 between tabs. Tab: height 28, padding 12 on each side, ends fully rounded, 13 px of medium weight.
- Data: The tab names are constant, there are no counters. Visible to everyone who has the screen.
- Link to the product: U-1023 Switch. `role="tablist"`, arrow keys move, Enter selects.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Tabs | #tabs · C-09 | 8 from the edge, step by the width of the content and padding 12, gap 6, h28 | ui, the active one secondary | Scrolling only along the strip, focus is always visible |
| Controls | #tools · C-18 | On the right 8, separated from the tabs by at least 8 | Marks Filter, Display, Side panel depending on the surface | Unused commands free up space for the tabs |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Selected | bg-secondary text-foreground border-transparent | In the same frame | On the current target as described in 10.6 | T-204 |
| Not selected | bg-card text-muted-foreground shadow-xs | In the same frame | On the current target as described in 10.6 | T-204 |

**Combinations.** The priority of the shared matrix 10.6 applies. The tail of the tabs is hidden in a horizontal strip.

**Short description for a new scene.** A strip of tabs on the left, commands on the right. The tail of the tabs is hidden in a horizontal strip.

<a id="part-18"></a>

**C-18 · ViewButtons**

- Role: Filter, display and side panel of the list.
- Appearance: Three round buttons C-10 `outline`: Filter, Display options, Side panel. Icons in order: `list-filter`, `sliders-horizontal`, `panel-right`. 6 between buttons.
- Data: Whether there are conditions and whether the display differs from the shared one. Visible to everyone, the display changes only for the person themselves.
- Link to the product: U-1024 Filter · U-1025 Display · U-1026 Panel. All three buttons have captions.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Filtering | #filter · C-10 | 28×28, centered vertically | list-filter, the selected state when a condition is set | Free space instead of an empty group |
| Display | #display · C-10 | After 6, 28×28 | sliders-horizontal, opens C-27 | If the display is fixed, the button is absent |
| Inspector | #side · C-10 | After 6, 28×28 | panel-right, selected when the inspector is open | Hidden on screens without an inspector |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Filter is open | bg-secondary | In the same frame | On the current target as described in 10.6 | T-204 |
| Display is open | ring-1 ring-ring | In the same frame | On the current target as described in 10.6 | T-204 |
| The display differs from the shared one | A dot `size-1.5 bg-primary` in the upper right corner of the button | In the same frame | On the current target as described in 10.6 | T-204 |

**Combinations.** The priority of the shared matrix 10.6 applies. Only available operations.

**Short description for a new scene.** A group on the right, absence frees up width. Only available operations.

<a id="part-19"></a>

**C-19 · Menu**

- Role: A list of actions or values.
- Appearance: Surface `rounded-xl border bg-popover shadow-xl`, inner padding `p-1`. Row `h-8 rounded-lg px-2`: checkbox, icon, name, on the right a number, check mark, key or submenu arrow. With search: at the top a field `h-9` with a line at the bottom. Separator `h-px`. Group caption `h-7 text-xs`. When the available window height minus 16 px is exceeded, the list scrolls inside, the search stays in place. A long name is truncated. Border 1, radius 12, background `popover`, shadow `shadow-xl`, inside padding 4. Row: height 32, radius 8, padding 8 on each side, 8 between parts, 13 px of medium weight, icon 14 gray. The search field at the top: height 36, padding 12 on each side, a line at the bottom across the full width of the menu, 4 under it. Separator: a line 1 at full width, 5 above and below. Group caption: height 28, 12 px gray. On the right in order: number 12 px gray, check mark, keys, submenu triangle. The submenu stands beside its item, the top edge is 4–5 px higher than the item, the overlap with the menu is 2 px.
- Data: Items by permissions, values from the server. The number on the right is how many issues in the current list have this value. An item without permission is not shown. Empty: the menu does not open.
- Link to the product: U-1027 Open · U-1028 Open a submenu · U-1029 Choose one · U-1030 Choose several · U-1031 Close. Focus goes at once to the search or the first row. Arrow keys wrap around, Home and End work. After closing, focus is on the button that opened the menu.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Search | #search · C-13 | Strip 36 from the inner edge, padding 12, bottom line and gap 4 | body on popover, focus inside the field | When absent, the top padding of the list is 4 |
| Sections | #groups | Caption 28, separator 1 with empty space of 5 above and below | caption and border | No empty section and no two adjacent separators remain |
| Teams | #items · C-01, C-07, C-08 | Row 32, side padding and gaps 8, mark 14. A local height overrides the strip | ui, active item accent. Counter and shortcut on the right | First the name shrinks, then inner scrolling of the list appears |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| The row under the cursor or selected with arrow keys | bg-accent | 100 ms on opening | On the current target as described in 10.6 | T-203 |
| Current value | Check mark on the right | 100 ms on opening | On the current target as described in 10.6 | T-203 |
| Unavailable item | `opacity-50`, the reason is in the tooltip | 100 ms on opening | No call | T-203 |
| The search found nothing | "No results", `h-8 text-muted-foreground` | 100 ms on opening | On the current target as described in 10.6 | T-203 |

**Combinations.** The priority of the shared matrix 10.6 applies. Separators do not get focus.

**Short description for a new scene.** A field above a scrollable set of rows. Separators do not get focus.

<a id="part-20"></a>

**C-20 · Dialog**

- Role: A dialog that requires a decision.
- Appearance: `rounded-2xl border bg-popover shadow-2xl`, under it dimming `bg-black/24`, in the dark theme `bg-black/50`. Confirmation: a title with the object name, one phrase about the consequences, on the right Cancel and the action. When higher than 85% of the window, the content scrolls, the buttons stay at the bottom. Radius 16, border 1, background `popover`, shadow `shadow-2xl`. Confirmation: width 478, padding 20, title 15 px semibold, 8 under it text 13 px gray, after 20 the buttons on the right with spacing 8.
- Data: The title names the action and the object: "Delete “COR-220 Return carrier errors as typed codes”?". Available according to the permissions of the action.
- Link to the product: U-1032 Confirm · U-1033 Decline. Focus is locked in the dialog, it is in the first field, and in a confirmation on Cancel. The dialog caption is its title.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Heading | #title · C-10 | On the left after the dialog padding, close at the right edge | section or the title field of a new record | Without an explicit caption, an accessible name by the purpose |
| Contents | #body | The free height between the top and the actions, the width minus the padding | card, the background under the scrim layer | At 85% of the window height the body scrolls, focus scrolls inside |
| Actions | #footer · C-09 | 12 from the bottom edge in the compact form, 8 between buttons. Tools on the left, confirmation on the right | The leading one action.fill, in deletion danger.fill | Keep the main command and the exit, move the secondary ones to a separate row |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| A request is in progress | The action button is unavailable with a spinner, the dialog does not close | 150 ms | No call | T-202 |
| Refusal | The dialog is open, above the buttons text 13/20 danger.ink | 150 ms | On the current target as described in 10.6 | T-202 |

**Combinations.** The priority of the shared matrix 10.6 applies. At small height the body scrolls.

**Short description for a new scene.** Title, body, bottom actions. At small height the body scrolls.

<a id="part-21"></a>

**C-21 · CommandPalette**

- Role: Any action from the keyboard.
- Appearance: At the top a chip with the object, under it a field `h-11 text-base`, below rows `h-11.5` with keys in borders. Width `w-179`, the top edge is 122 px from the top of the window. The dialog is 716 wide, centered, 122 from the top, radius 12. Object chip: height 22, radius 6, background `muted`, 12 px, offset 14 from the top and 16 from the left. Field: height 44, 15 px, padding 18 on each side. Row: height 46, padding 12 on each side, 12 between parts, radius 8. Group caption: height 32, 12 px gray.
- Data: Commands for the current object, then general ones, then found issues and projects. Empty query: the last five commands at the top. Commands without permission are not shown.
- Link to the product: U-1034 Open · U-1035 Run · U-1036 Second step · U-1037 Back. Arrow keys and Enter. The counter of found items is read by the screen reader.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Object | #context · C-06 | Offsets 16 on the left and 14 at the top, height 22, radius 6 | muted, caption, visible number and name | General search starts directly with the field |
| Input | #search · C-13 | Strip 44, padding 18 | 15 px, foreground on popover | With empty input, commands of the current area |
| Results | #results · C-01, C-07 | Groups 32, rows 46, padding and gaps 12 | ui, mark on the left, key combination on the right, active row accent | A list with scrolling, the search stays at the top |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| First row | Selected at once, `bg-accent` | 150 ms | On the current target as described in 10.6 | T-203 |
| Nothing found | "No commands found" and the row "Search issues for …" | 150 ms | On the current target as described in 10.6 | T-203 |

**Combinations.** The priority of the shared matrix 10.6 applies. An absent target leaves no empty chip.

**Short description for a new scene.** Target marker, field, list. An absent target leaves no empty chip.

<a id="part-22"></a>

**C-22 · Toast**

- Role: Says what happened and lets the person undo.
- Appearance: A green circle with a check mark, a heading, a cross, below a link or a button. `rounded-xl border bg-popover p-3.5 shadow-lg`. Error: a circle `bg-destructive` with a cross, Retry below. Width 380, padding 14, radius 12, border, shadow `shadow-lg`. Circle 16 px `green-700` with a white check mark 10 px, after 8 a heading of medium weight, at the right edge a cross 12 px. The content is 6 below and shifted right by 24.
- Data: Object and action: "Issue created", "COR-227 · Mute alerts for one shipment". Only the person who did the action sees it.
- Link to the product: U-1038 Close · U-1039 Undo · U-1040 Open. `role="status"`, for an error `role="alert"`. The key `F8` puts focus in the toast.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| State | #status · C-01 | Inner padding 14, circle 16, pictogram 10 | success or danger.fill, white mark | The text name of the result is in the heading |
| Heading | #title | 8 after the circle, line height 20 | ui, foreground on popover | Wraps when space is short, grows upward |
| Close | #dismiss · C-10 | On the right, cross 12, center on the axis of the heading | muted-foreground, name Dismiss | A separate keyboard target |
| Detail | #detail | Below after 6, 24 from the left edge of the content | body, accessible name and number of the result | The short version has no row |
| Navigation | #action · C-09 | Under the detail, aligned to its left axis, 26 in the full variant | link, View issue, Undo or Retry | If the action is impossible, its space is removed |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Appearing | From the bottom up 200 ms, at the bottom right, offset 16 px from the edges of the free zone, in the workplace at VP-01 22 from the right and 48 from the bottom | 200 ms | On the current target as described in 10.6 | T-205 |
| Several | They stack upward, three are visible, the rest wait | 200 ms | On the current target as described in 10.6 | T-205 |

**Combinations.** The priority of the shared matrix 10.6 applies. The short version has no lower rows.

**Short description for a new scene.** Mark on the left, text above the action, close on the right. The short version has no lower rows.

<a id="part-23"></a>

**C-23 · IssueRow**

- Role: One issue in a list.
- Appearance: From left to right: checkbox, priority `w-4`, number `w-14.5`, status, title, chips, assignee, date `w-13`. Height `h-11`, margins and padding `mx-2 pl-2.5 pr-2.5`. Only the title shrinks, it is cut off with an ellipsis. The chips do not shrink. When the list is less than 900 px wide, the label chips collapse into "+N". Sub-issue: padding `pl-10` and a line from the parent. If the parent is in another group, a chevron and the parent's name stand after the title. Height 44, offset 8 from each edge of the list, radius 8, inner padding 10 on each side, 10 between parts. From left to right: checkbox slot 16, priority 16, number 58 (13 px gray, digits of equal width), status 14, title 13 px of medium weight, chips, assignee 18, date 52 right-aligned 12 px gray. Chip order: sub-issues, labels, project. An issue without a label and a project has no chips. Nested: the text starts 30 further right, a line goes from the parent row down and to the right with a rounded corner.
- Data: `issue`. The date is the date of creation: today and earlier this year `Dec 24`, otherwise `Dec 24, 2025`. An overdue due date is danger.ink. An issue of a team where the person is not a member does not come from the server.
- Link to the product: U-1041 Open the issue · U-1042 Select · U-1043 Menu · U-1044 Change a property in place · U-1045 Reorder. The list has the role grid. `J` and `K` or arrow keys move focus, one row in Tab. The caption is the number, title, status, priority.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Selection | #check · C-08 | 16 from x10 of the row, square 14 in the center | By the selection state | The slot is kept even with an invisible checkbox |
| Priority | #priority · C-03 | 16 from x36 | Level of the current object | Three dashes even without a priority |
| Number | #number | 58 from x62, tabular digits | 13/20, muted-foreground | Full number on focus, hiding the property frees up width |
| Status | #status · C-02 | 14 from x130 | Category and custom name | Focus on the action with the status |
| Title | #title | From x154 to the right group minus 10. A child item has an inner inset of 30, in two-line mode 12 | ui, foreground | The only stretchable cell. The full title is in the tooltip |
| Properties | #chips · C-06 | By the content, 4 between chips, 10 to the assignee | Sub-issues, labels and project in the order of the scene | When the whole group is absent, one gap of 10 is removed |
| Assignee | #avatar · C-04 | 18×18, 90 from the right edge to the left side of the avatar | Initials, or a silhouette without an assignment | When the property is hidden, free up 28 |
| Date | #date | 52, right padding 10, right-aligned | caption and muted-foreground | Creation date by default. Hiding frees up 62 |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Hover | `bg-muted`, an empty checkbox is visible | In the same frame | On the current target as described in 10.6 | T-201 |
| Selected | `bg-primary/10`, the checkbox is checked | In the same frame | On the current target as described in 10.6 | T-201 |
| Keyboard focus | `bg-muted`, for a selected one `bg-primary/20` | In the same frame | On the current target as described in 10.6 | T-201 |
| Being dragged | `opacity-50`, the insertion place is a line 2 px `bg-primary` | In the same frame | On the current target as described in 10.6 | T-201 |
| Someone else's change | The value changes in place, the background flashes `bg-primary/5` 600 ms | 600 ms | On the current target as described in 10.6 | T-201 |

**Combinations.** The priority of the shared matrix 10.6 applies. The title shrinks, rules in 10.7.

**Short description for a new scene.** One horizontal row in the order of the slots. The title shrinks, rules in 10.7.

<a id="part-24"></a>

**C-24 · IssueGroup**

- Role: A group of rows with a heading.
- Appearance: Heading `h-9`: arrow, value mark, name, number. A plus on the right. It sticks to the top on scrolling. Height 36, offset 8 from each edge, radius 8, background `muted`, 12 on the left. Triangle 6 px gray, mark 14, name 13 px of medium weight, number of regular weight gray, at the right edge an icon button `plus` 28 px. The In progress, Todo and Backlog groups have background `muted`, Done has `primary` with opacity 8%.
- Data: The server calculates the groups and counts over the whole list, including pages not loaded yet. The plus is visible to those who can create issues.
- Link to the product: U-1046 Collapse · U-1047 Create here · U-1048 Select the group. The heading is `h2` with a button, `aria-expanded`.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Expansion | #caret · C-01 | 12 from the left edge, triangle 6 on the middle axis | muted-foreground, down or to the right | An empty group has no expansion |
| Mark | #mark · C-02 | 14 in the center, gap 8 after the triangle | The kind of the grouping value | When absent, the mark and the gap are removed |
| Title | #label | 8 after the mark, text height 20 | ui, foreground | Ellipsis before the counter |
| Number | #count | After 6, by the baseline of the name | body, muted-foreground, the exact number of objects | Does not disappear on collapsing or at zero |
| Creation | #add · C-10 | On the right 4, space 28×28 | plus, a contextual name with the group | Only with permission to create in the group |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Collapsed | The arrow points sideways, there are no rows, the number is visible | In the same frame | On the current target as described in 10.6 | T-201 |
| Empty | Not shown until Show empty groups is turned on in the display options | In the same frame | On the current target as described in 10.6 | T-201 |

**Combinations.** The priority of the shared matrix 10.6 applies. On collapsing the number stays.

**Short description for a new scene.** Arrow, mark, name and number, plus on the right. On collapsing the number stays.

<a id="part-25"></a>

**C-25 · DataTable**

- Role: A table of objects: projects, documents, people, teams.
- Appearance: Header `h-9 text-xs`, row `h-12`, column widths from the screen description. The first column shrinks and is truncated, the others do not wrap. The table is at full width, cell padding 8 on each side. Header 12 px gray of medium weight, the first cell of a row is of medium weight, the others are gray. Heights and column widths are stated in the description of each screen. There are no lines between rows.
- Data: 50 rows at a time, then more loading on scrolling. The Email column is visible only in the workspace settings.
- Link to the product: U-1049 Open · U-1050 Sort · U-1051 Menu. `caption` captions the table. Arrow keys move through the rows.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Headings | #header | Strip 36, cell padding 8, in line with the body | caption, muted-foreground, sort direction on the active column | Fixed on scrolling |
| Rows | #rows | Step 48, the first column is flexible | ui in the first one, body in the others | Lack of space by the table rules. Empty result set: C-28 |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Hover | bg-muted | In the same frame | On the current target as described in 10.6 | T-206 |
| Sorting | An arrow at the column name | In the same frame | On the current target as described in 10.6 | T-206 |

**Combinations.** The priority of the shared matrix 10.6 applies. A cell with an empty value is described by its column.

**Short description for a new scene.** A row of headings, then rows of data. A cell with an empty value is described by its column.

<a id="part-26"></a>

**C-26 · SettingsBlocks**

- Role: Settings rows.
- Appearance: Card `rounded-xl border bg-card`, inside it rows divided by a line. On the left a name and an explanation, on the right one control. The name `text-sm font-medium`, the explanation `text-xs text-muted-foreground` wraps. `NextLink` is a number and a chevron: the row leads further. `PlanBadge` says on which plan the setting exists. Page heading: 24 px semibold, shifted right by 12, 8 under it an explanation 13 px in gray, 24 to the first block. Section heading: 15 px semibold, 40 above, 14 below. Small heading: 13 px of medium weight. Card: border, radius 12, card background, shadow `shadow-xs`. Row: height not less than 64, padding 16 and 12, 16 between parts, the rows are divided by a line. Name 13 px of medium weight, explanation 12 px gray, text line 20. Row icon: square 32, radius 8, border, background `muted`, icon 16. Single row: height not less than 56, padding 16 and 8. Input field: 200×32, radius 8. Forward link: height 28, 12 px in gray, chevron on the right. Plan: "Available on Business" 12 px in gray.
- Data: The setting value. Workspace settings are changed by admin, team settings by admin and the team's owner.
- Link to the product: U-1052 Change · U-1053 Text field · U-1054 Next. The control is labeled by the row name through `aria-labelledby`.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Name | #heading | Row padding 16 horizontally and 12 vertically. The icon has a box of 32 and a gap of 16 | ui, foreground, mark 16 | Without an icon the name moves to the start of the box |
| Explanation | #caption | Under the name, line 20, the left edge matches the name | 12 px, muted-foreground | The text wraps and increases the height, without it the name is centered |
| Controls | #control · C-08, C-10 or C-12 | 16 on the right, 16 to the text, on one axis with the center of the row | The control type sets the value and state | On a narrow screen it moves below the text |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Unavailable on the plan | `opacity-50`, right: `PlanBadge` | In the same frame | No call | T-206 |
| No permission | The control is unavailable, tooltip "Only admins can change this" | In the same frame | On the current target as described in 10.6 | T-206 |

**Combinations.** The priority of the shared matrix 10.6 applies. A long explanation increases the height.

**Short description for a new scene.** Caption and explanation in the left part, control on the right. A long explanation increases the height.

<a id="part-27"></a>

**C-27 · DisplayOptions**

- Role: How to show the list.
- Appearance: At the top the choice of List and Board, below it rows with a caption and a dropdown, below them the row properties as buttons, at the bottom Reset and Set default for everyone. Display switcher: padding 8 and 16, buttons of equal width with height 28, the selected one has background `secondary`. Icons: List `rows-3`, Board `columns-3`, Timeline `chart-gantt`. Setting row: height 32, padding 12 on each side, gray caption on the left, on the right a dropdown of width 124 or a small switch. Between the blocks there is a line with padding of 8 on each side. Properties: buttons of height 24, padding 8, 12 px, spacing 4, wrapping across lines. Order for issues: ID, Status, Assignee, Creator, Priority, Project, Due date, Milestone, Labels, Links, Time in status, Created, Updated. On: ID, Status, Assignee, Priority, Project, Due date, Labels, Created. At the bottom, the board has a row of height 40 with a line on top: Reset and Set default for everyone in color `primary`.
- Data: The personal display; if there is none, the shared one; if there is none, the default display. Set default is visible to admin.
- Link to the product: U-1055 Change the display · U-1056 Grouping and order · U-1057 Row property · U-1058 Restore · U-1059 For everyone. The property buttons are `aria-pressed`.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Layout | #layout · C-09 | Equal shares, buttons 28, inner padding 8 and 16 | List, Board and, for projects, Timeline. The selected one is on secondary | An unavailable layout leaves no space |
| Grouping | #grouping · C-12 | Rows 32, padding 12, 124 on the right for the choice | Grouping and Sub-grouping, caption or ui by row | The dependent parameter is hidden when the layout is incompatible |
| Order | #order · C-12 | Rows 32, the same axes | Ordering, direction, allowed refinements | With Manual, no direction switch |
| Properties | #visible · C-08, C-09 | Buttons 24, padding 8, spacing 4, wrapping | caption, selected ones on secondary | Fields of the current entity. Empty rows are removed |
| Reset | #reset · C-09 | The last row after the separator, aligned left and right | Reset and Set default for everyone | The first only when there are changes, the second with permission for the shared display |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Property on | bg-secondary text-foreground | 100 ms on opening | On the current target as described in 10.6 | T-203 |
| The display matches the shared one | Reset and Set default are hidden | 100 ms on opening | On the current target as described in 10.6 | T-203 |

**Combinations.** The priority of the shared matrix 10.6 applies. An unchanged display has no Reset.

**Short description for a new scene.** Top to bottom, the properties wrap. An unchanged display has no Reset.

<a id="part-28"></a>

**C-28 · EmptyState**

- Role: A screen without data.
- Appearance: Its own line drawing, heading `text-base`, one or two paragraphs and a button. The drawing uses lines of 1.4 in the text color with 70% opacity, distant lines 35–45%, no fill. A tray with sheets 96×100 for the Inbox, three stacked layers 84×84 for views, a sheet and two behind it 80×84 for documents, three cubes 84×84 for projects, a magnifier and lines 120×92 for search, an old computer with a sad face 100×112 for "not found". Left-aligned: 28 below the drawing the heading, 15 px semibold, paragraphs 13 px in gray after 10, buttons after 24 with spacing 8. Centered: 24 below the drawing the heading, 13 px medium weight, after 8 the text in gray.
- Data: The fixed text of the screen. Without the permission to create, the button is not shown and the text stays.
- Link to the product: U-1060 First action. The drawing is hidden from the screen reader.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Drawing | #art | Center of the block, size by scene, tray 96×100 or layers 84×84 | Decor, foreground lines of varying density | Takes no space at a small height |
| Heading | #title | 24 below the drawing, centered | section, foreground | The compact state has only one strip of text |
| Description | #text | After 8, width limited by the parent, wrapping by words | body, muted-foreground | Absence removes the spacing |
| Team | #action · C-09 | Centered after 24, locally after 12 | A call to create or to clear the filter | For reading without the permission to create there is no button |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Default | As in the item "Appearance" | In the same frame | On the current target as described in 10.6 | T-206 |

**Combinations.** The priority of the shared matrix 10.6 applies. Empty slots and their spacing are excluded.

**Short description for a new scene.** Top to bottom, the main action is last. Empty slots and their spacing are excluded.

<a id="part-29"></a>

**C-29 · Calendar**

- Role: Choosing a date.
- Appearance: Two months side by side, a grid of 7 columns, the week starts on Monday. At the top a field for the date in words, below it the choice of precision: Day, Month, Quarter, Half-year, Year. In the due date dialog the month has width 224: month name 13 px medium weight, weekdays Mo–Su 12 px in gray with height 28, numbers in circles of 28. Past days are gray, today is in a ring `ring` of thickness 1. In the project form there is one month: name and back and forward arrows, six rows, circles 32, numbers 13 px, days of adjacent months are gray, today has background `secondary` and a ring.
- Data: A date without time by the person's calendar. By the permissions on the object.
- Link to the product: U-1061 Choose a day · U-1062 Type in words · U-1063 Page through · U-1064 Clear. Arrow keys move by day, `Home` and `End` within the week.

| Part in order | Internal key, nested C | Geometry, alignment and gap | Tokens and content | When absent / with a long value |
| --- | --- | --- | --- | --- |
| Date input | #input · C-13 | At the top, across the width of the available zone | A date or an expression, preliminary parsing | The project form can show the month at once |
| Precision | #precision · C-12 | Under the field, the current value on the right | Day, Month, Quarter, Half-year, Year | Only Day for the exact due date of an issue |
| Month | #navigation · C-10 | Month 224, seven equal parts of 32, arrows at the opposite edges | ui and chevron-left, chevron-right | At a narrow width one month, the arrows stay |
| Week | #week | Seven captions at the cell centers at height 28 | caption, muted-foreground, start by the setting | With a different first date of the week, the numbers shift too |
| Days | #days | Six rows, circle 28 in the due date, 32 in the project | The current number with a ring, the selected one on action.fill | Unavailable dates are skipped. Days of adjacent months are muted and open their own month |

| Variant and state | Differences from the base by properties and parts | Transition and time | What is available and what gets focus | Check T |
| --- | --- | --- | --- | --- |
| Today | Ring `ring` of thickness 1 | 100 ms on opening | On the current target as described in 10.6 | T-203 |
| Selected | bg-primary text-primary-foreground | 100 ms on opening | On the current target as described in 10.6 | T-203 |
| Day of an adjacent month | Not shown in the due date dialog, gray in the project form | 100 ms on opening | On the current target as described in 10.6 | T-203 |

**Combinations.** The priority of the shared matrix 10.6 applies. Extra precision is hidden.

**Short description for a new scene.** Top to bottom, seven equal slots in a week. Extra precision is hidden.

## 10.7. Specialized cards

| Element | What is required beyond the base card |
| --- | --- |
| Row, list, table | C-23 in the queue. At row width D, the area for the title equals D−264−L, where L is the width of all chips with gaps of 4. Without them D−254, for a nested row another −30. When less than 120 remains or the list width is less than 900, first collapse the labels into +N, then move the project and the date to Details. When the list width is less than 600, use the two-line variant of 68 with the number and date at the top. On the second line: status, title, avatar. The rest is in More. C-24 sticks below the tabs, the next group pushes out the previous one. The counter excludes the contextual parent. C-25 fixes only the headings and the first column during horizontal scrolling, numbers are on the right, the sort direction is at the selected caption, one rule at a time. Rows that are not shown keep their height, ordinal number and selection by ID. The row with focus stays available. There is no total row |
| Form and choice | C-13, the caption 6 above the field, the hint and then the error with an offset of 4 below it. Both are linked to the field, the error is announced once. In borderless forms the caption is accessible without the placeholder. An email address has autofill email, a one-time code has one-time-code, text has no mask. In C-12 Enter opens search C-19. Clearing is by the cross, an empty optional property shows No … with the property name. After a single choice, the return is to the button; after a multiple choice, to the list filter. The keyboard does not cover the field or the bottom command. On an error, the invalid fragment is highlighted |
| Menu and submenu | C-19, top to bottom. The exact working group Priority: field "Change priority to…", No priority, Urgent, High, Medium, Low with marks C-03 and on the right 0, 1, 2, 3, 4. The checkmark of the selected item stands before the key. An unavailable value does not accept input. Separator 11 with a line in the middle. The child list #child is opened by the right arrow or a hover pause of 100 ms. It is kept for 300 ms inside the triangle from the last point to the near corners of the child. Leaving the triangle restores the usual delay. Left closes the branch |
| Panel and modal dialog | The inspector takes the right part of the content row and is toggled by the Side panel button. The modal C-20 is centered horizontally with an offset from the window of at least 8, dragging is off. The title and the bottom commands are fixed, between them there is one vertical scroller. The scrim covers the window. On closing an issue form with input, the choice is Discard, Cancel or Save. In a confirmation the first focus is on Cancel. A confirmation over a form blocks it until the choice |
| Search and palette | S-13 shows up to 10 most recent available targets or a hint. In C-21 the context is at the top, then the available actions and objects. The set is visible at once. 200 ms after the last letter, the results come from the new query. The match inside the row is highlighted with weight 600, the first result is active. Groups Issues, Projects, Documents without empty sections. A stale response changes neither the rows nor the focus. With zero results "No results", on the full page the searched phrase and "Search in all" |
| Calendar | C-29. Starts on Mo, six full weeks. Adjacent days are muted and change the month when chosen. Today is determined in the team's time zone by midnight. An invalid end before the start is disabled with the explanation "Before start date". A date without time keeps the day. Choosing an interval: the start, hover shows the row.selected band, the second click sets the end inclusive, Esc keeps the previous interval. The boundaries are filled with action.fill with action.ink, today has an outer ring |
| Board and dragging | S-01.board, columns 340 with step 348, padding 10, heading 44, card from 122, interval 6, hidden columns 224. Target map: the top and bottom of a card insert before and after, the free bottom at the end, an empty column at the start. Shadow xl, tilt 2°, source 50%, line 2 primary, column accent/50. At a distance of up to 32 from the edge, scrolling of up to 480 px/s in proportion to the proximity, vertical inside a column, horizontal across the board. Esc, loss of capture or refusal return it to its place. Alt with an arrow key changes the column or the order, More gives the same actions |
| Chart and timeline | Project summary by day in the team's time zone. Scope is all visible issues except Canceled and Duplicate, Started is the current In Progress, Completed is Done. Progress 100×Completed/Scope, rounded to the nearest integer with half up, with 0 issues 0%. The days are equally spaced, the axis runs from 0 to max(1, the largest Scope sum), captions at integers with a step of the maximum/4 rounded up, minimum 1. A gap in the data breaks the line, a known zero is at the bottom, the future is empty. The vertical line for today is dashed. Hover and arrow keys name the date and the three values. The table "View data" duplicates the points. Timeline of projects: project rows, day 32 or week 56, from the start to the end inclusive, today is a thin line. Without dates: Unscheduled |
| Editor | Document page up to 792 wide. Blocks for heading, paragraph, list, task, quote, code and attached file. An empty line has height reading, the caret is at the first character. Enter continues the block, a repeat in an empty list ends the list. Shift+Enter is a line break, / opens commands, the selection is row.selected-focus. Pasting keeps supported styles, the rest becomes plain text. An object becomes a chip with a link only with access. After a pause of 1 s, Saving… → Saved at the top edge. On a conflict, two captioned versions, the choice is explicit. There is no cursor of another person |
| Chat and streaming response | Feed 720, centered. The question is in secondary on the right with padding 16 and 8, the answer 13/24 on the left, a gap of 12 before a new paragraph, 20 where the side changes. Growing text extends the block downward. During generation Send changes to Stop, an interrupted answer is marked Stopped, a new run is by Retry. When reading more than 24 above the bottom, the position does not move, Jump to latest appears. The result card C-26 after confirmation shows the changed fields and Undo until the term expires. Undone and unapplied steps have separate captions |
| Files | When dragging onto the editor, its border becomes a dashed line 2 focus, "Drop files here". Below is the list in the order of adding. On the left the preview 32 or file, then the name, size, bar 2 and percentage. On the right Cancel, on failure Retry and Remove, Ready after the check. An error in one row does not remove the others. A deleted attachment disappears from the text, after the link is revoked the name is replaced by "Attachment unavailable" |
| Toast or email | C-22 at the bottom right. The first at the bottom, the next 4 above, three at most, the rest FIFO. Success 5 s, error 10 s, Undo 5 s. Hiding is paused on focus or hover, the Undo term runs on the service's time. A missed domain fact is available through the Inbox or the history. The email is up to 600 wide, on the left mark 24, then the subject in section, the text in reading and one link. The text variant keeps the order. After revocation the address opens a neutral message |
| Specialized surface | The public demo is a fixed field 1312×414. The origin is at the top left, navigation under the action bar, then the working list and an example answer. When narrowed, the left fragment with the start of the working column is shown, below 768 the navigation is removed. No selection, saving or panning. Accessible description "Example project with issues and an agent summary" |

## 10.8. Surfaces and layer order

| Surface role | What it lies on | Fill, text, border, radius | Shadow, dimming and blur | What is above, clipping and scrolling area |
| --- | --- | --- | --- | --- |
| 0 Canvas | Window | sidebar, sidebar-foreground, no border and no radius | None | Takes the window, the site and sign-in have a separate vertical scroll |
| 1 Workspace panel | Canvas | background, foreground, border 1, 12 | None | Clips descendants to the outline, scrolls the body |
| 2 Nested area | Panel | card, foreground, border 1, 12 | xs for C-26 | The inspector and the content scroll separately |
| 3 Fixed part | Panel | Opaque background, foreground, bottom border 1 on a detached header | None | Tabs above the group, the group above the row |
| 4 Drag | Content | card, foreground, 8 | xl | Inside the window above the list, when another layer opens the drag stops |
| 5 Menu | Panel anchor | popover, foreground, border 1, 12 | xl | Outside the panel clipping, the child on top of the parent |
| 6 Dimming | Window | scrim, radius 0 | No blur | The previous menu closes, the background is unavailable |
| 7 Dialog | Dimming | popover, foreground, border 1, 16 or C-21 12 | 2xl | Its own context of layers 2–7. A menu inside and a second confirmation are always above the dialog that called them |
| 8 Tooltip | Active target | foreground, background, 6, padding 8 and 4 | None | Up to 280, wraps, does not accept input |
| 9 Toast | Free corner of the window | popover, foreground, border 1, 12 | lg | Does not take focus. If it covers a command of an open dialog, it stays in the queue, the error is visible in the form |

**Separation rule.** Rows are separated by empty space. A line separates a fixed edge and settings sections. The background changes on grouping, selection and hover. A noticeable shadow stays with a floating layer. In the dark theme, adjacent dark surfaces are separated by a light semi-transparent border.

**Overlay behavior.** An ordinary menu is 4 below the button, aligned to the start of the row on the left or to the right edge for the right-hand set. A context menu starts at the pointer position. The limit on all edges is 8: first the opposite side, then a shift, then scrolling. A nested menu overlaps the parent by 2, its top is 5 above the row. When the target disappears, the branch closes. Esc returns to the parent item, then to the source. The tooltip appears after 500 ms, centered, 6 above, or below when there is not enough room. The opening anchor and the specific captions belong to the active row and are kept when the order changes.

## 10.9. Composition and recurring patterns

**General principle.** The start of the name forms the main vertical. The state stands before the name, secondary properties and time are on the right. The heading and the current tab are always above the data. A separate card groups settings or creates a drop target. In all other lists empty space is enough.

| Pattern | When to choose it | Sequence of zones and their weight | Shared axes and distances | Reflow point and replacement | Example H / S |
| --- | --- | --- | --- | --- | --- |
| Queue | Comparing issues | Navigation, heading, tabs, groups and rows | Shared axis x253 for the group and the row, x407 for the title in VP-01 | A window <768 moves navigation to More, a list <600 shows two lines | H-01, S-01 |
| Inspector | One object | Path, text and activity, properties on the right | Text up to 792, gap from the properties at least 24 | An area <900 shows Properties in a slide-out panel | H-01, S-04 |
| Shape | Short creation | Title as a field, description, properties, actions | Padding 18, gaps 6, 12, 16. Button on the right | At width <768 across the whole available area with the actions at the bottom | H-05, S-02 |
| Analytics | Project summary | Description with updates, then a column of properties and progress | Right column 386, spacing 24, legend along three axes | At a working width <900 the blocks stand vertically under the text | H-01, S-08 |
| Settings | Related parameters | Sections, name, explanation, cards | Main column centered 634, side margins from 16, sections 40 apart | Inside a card <460 the control is 8 below the explanation | H-02, S-22 |
| Sign-in | Identity confirmation | One vertical, one next step | Fields up to 288 wide, center | Offset from the window at least 16. With the keyboard open, scrolling to the action | H-03, S-19 |

**Link between adjacent zones.** The bottom edge of the tabs starts the first group heading without an empty strip. When an issue opens, its place in the list is remembered. A nested command does not open the row itself. When narrowed, the inspector keeps the selected object, the active field and the order of properties. The form and the confirmation share the same horizontal center. On the site, the decorative example comes after both buttons.

## 10.10. Motion and feedback

| Purpose | Time token and curve | Delay and trajectory | Interruption, repeat and reduced motion | Use of C / U |
| --- | --- | --- | --- | --- |
| Reaction | motion.now 0, linear | No pause, change of background, text, icon | A repeat replaces the state within the frame | C-09, C-23 |
| Appearing and leaving | motion.menu 100 ms, ease-out | From the anchor point 98 → 100%, alpha 0 → 1, closing in the opposite direction | From the current value in proportion to the remainder. With reduced motion, no transition | C-19, C-27, C-29 |
| Window | motion.dialog 150 ms, ease-out | No delay, from the center 98 → 100%, alpha 0 → 1. Backdrop 0 → scrim | The same reversibility, reduced motion turns it off | C-20, C-21 |
| Structure change | motion.switch 150 ms, ease-in-out | The circle from the left stop to the right one or back, the color changes together with it | The next choice from the current coordinate. With reduced motion only the color | C-08 |
| Message | motion.toast 200 ms, ease-out | From 8 below up to the position, alpha 0 → 1 | Leaves downward by 8. Without motion, in place at once | C-22 |
| Another person's edit | motion.flash 600 ms, linear | Immediately row.flash → transparent | On a repeat, from the start; reduced motion keeps the color change | C-23 |
| Waiting | motion.wait 800 ms, linear | In a form a full turn, in a loop until the response | Disappears at once on stopping. With reduced motion a static mark and text | C-09, C-20 |

Properties that change without animation include the page position, the caret, the row order and number values. The space reserved during loading matches the future rows, a button keeps its width. The ease-out curve is set by the points (0,0) and (0.58,1), ease-in-out by (0.42,0) and (0.58,1).

## 10.11. Usage rules and prohibitions

| Under what condition | What to choose | What to avoid | Why it matters | Example of correct and incorrect use | Check |
| --- | --- | --- | --- | --- | --- |
| Many objects | C-23, C-24 | A shadow on every record | The title stays the main axis | A group and an even list, the mistake is a grid of tiles in List | T-201 |
| Creation | One filled primary | Two competing main commands | The final action is visible | Create issue is bright, Create more is a switch. The mistake is two identical buttons | T-202 |
| Submenu | C-19 over the dialog | Independent scrolling of the background while choosing | The child branch is not lost | A checkmark next to High, the mistake is only a different color | T-203 |
| Secondary text | muted-foreground | Transparency on the whole row | Small text is readable | The date stays crisp, the mistake is transparency together with the icon | T-207 |
| Danger | danger.ink, then danger.fill in the confirmation | Only a red dot | The meaning of the decision is visible | Delete with the name, the mistake is a red cross without a name | T-202, T-207 |
| Tight window | Order, second line and More | Reducing the font size below the role | The command stays reachable | A long name is truncated, the mistake is a link that ran off the edge | T-208, T-210 |
| Theme change | Roles of the whole active layer | A color from the other mode in the menu | A separate theme for each surface | Dark and a dark submenu, the mistake is a white field inside it | T-211 |

**Limit of variation.** Reference axes, action captions, sequence, statuses and roles are mandatory. The length of the title and the number of rows depend on the data. With a font replacement, the heights and the order are kept, the end of a shortened name can shift. The illustration on the public page and the empty state drawings change details within the given field. The local geometry of a specific scene is stronger than the general one only in its reference profile.

## 10.12. Style in brief

- **Character of the interface.** Daily work with a queue. A muted left column, a light or graphite panel, even rows with small colored marks.
- **Palette roles.** sidebar → background → foreground → action.fill with action.ink → success.ink, warning.ink or danger.ink → focus. For a floating layer popover.
- **Hierarchy and rhythm.** ui 13/20, caption 12/16, section 15/24, page 24/32. Group 36, row 44, gaps 8 and 10, radii 8, 12 and 16. The shadow is on a raised layer.
- **Screen composition.** C-15, header C-16, bar C-17 with C-18, groups C-24 and issues C-23. When narrowed, the text column shrinks first, then the labels, the secondary fields and the navigation itself. The commands stay within reach.
- **Signs of conformity.** Titles start on one line, the date is at the right edge, a group has only one fill, an item and its submenu are not separated by a gap. A white button in a dark menu or a shadow on every issue breaks the system.

| Scene | Expected view | How to tell that the style is followed |
| --- | --- | --- |
| Work queue | Core › Issues, All issues, group In Progress with the count 4, then four issues | From the title of the first to the next 44, the chips are pushed to the right, the number stays in its column |
| Priority change | COR-214 has the Issue actions menu, five options on the right, the current one is High | After Low the new mark is on the original row without a shift, the visible focus stays |
| Narrow window | A name of 180 characters, number and date at the top, below them status, name, avatar | More brings back the hidden properties, the full name is available, the create button is visible |

## 10.13. Theme and boundaries of the zaytra interface

| Key or C | Surface and state | Common features with the shell | Local differences | Source or open question |
| --- | --- | --- | --- | --- |
| C-15, H-01 | Admin working tab | Project, permissions, return to the shell | Its own app shell, one navigation, no duplicate of the sidebar | SRC-23, styling SRC-03 |
| C-19, C-20 | Nested layer of the project | Only the current scope | popover and focus from the active theme, closing on a project change | SRC-23 and SRC-24, colors SRC-03 |
| C-28 | Unavailable record or scope refusal | A neutral missing object, retry on a temporary error, an explicit section refusal | Text "Page not found", Back and Retry by the type of outcome | SRC-22, wording SRC-03 |
| H-03, H-04 | Sign-in and reading by link | Return to the permitted scope after sign-in | No in-app switchers, issue cache or Admin navigation | SRC-24 for choosing the scope, an independent public view SRC-03 |

**Basis.** zaytra 0.1.0-beta.8, [edition 976f31d](https://github.com/zaytra-labs/zaytra/tree/976f31da0840e6a093cdbeeed4ad048b48021b59/specs/canonical/shared), checked 2026-12-24, Requirements sections. SRC-22: admin-shell-pages.md, shpg, BR-shp1 and BR-shp2, SC-shp1 and SC-shp2. SRC-23: admin-extensions-runtime.md, axrt, BR-axr3, BR-axr4, BR-axr6, SC-axr3, SC-axr4, SC-axr6, SC-axr7, SC-axr9. SRC-24: platform-integration.md, zx00, BR-zx11, BR-zx15, SC-zx11–SC-zx15. The platform chooses the context. Until the new scope is received, the old contribution is removed. Unavailable records do not reveal names. The colors and sizes are chosen for Parallel.

**The theme area** is limited to the work area and its floating layers. The first frame uses the person's saved mode when it is available, otherwise System. A change applies to the whole current layer at once, including tooltips and menus. Outside Parallel the current Admin styles stay.

**The transition between surfaces** keeps only the visual mark of Parallel and the typography of its own pages. External sign-in, system management and the payment provider use their own styling. The return restores the personal choice after the scope is confirmed.

## 10.14. Visual acceptance criteria

**Local dictionary of scenes.** S-01: Team issues, S-02: New issue, S-03: My issues, S-04: Issue, S-05: Inbox and navigation, S-06: Projects, S-07: New project, S-08: Project, S-09: Documents, S-10: Document, S-11: Views, S-12: Workspace and team home, S-13: Search, S-14: Page not found, S-15: Members and teams, S-16: Agent, S-17: Automations, S-19: Sign-in and sign-up, S-21: Personal settings, S-22: Workspace settings.

**Reference data.** In all scenes December 24, 2026, 14:57 Europe/Kyiv, en-US. FX-01: no sign-in. FX-02: Harbor, Core, Jonas Lind, 18 issues, including COR-214 with High. The list in group order 4, 7 and one pale parent row, 4, 3. FX-03: creation is open over the only issue COR-201. FX-04: Live tracking, 6 issues, 4 In Progress, 1 Todo, 1 Done. FX-05: access to creating an automation with an empty name and three sections. The index after the dot names a specific state of the scene. The descriptions below set the conditions independently of other files.

| T-ID | Rule or role | Element, VP, FX and state | Target and method of comparison | Tolerance and exception | What defect it reveals |
| --- | --- | --- | --- | --- | --- |
| T-201 | Density, C-02–C-04, C-06, C-23, C-24 | VP-01, FX-02, S-01.all, COR-221 | Group (253,97) 1450×36, first row (253,133) 1450×44. Title x407, avatar x1613, date x1641. After three groups 34 px of COR-205 are visible | ±1 px, the scrollbar is on top | Wrong margins, padding, counter or nesting |
| T-202 | C-08–C-13, C-20 | VP-01, FX-03, S-02.empty | Dialog (486,121) 748×222, title y136, description y174, properties y246, actions y302, border 1. The caret is in the first field. The error in S-02.retry takes a separate 28 | ±1 px. The fields grow on wrapping | A jump on a request, overlapping text |
| T-203 | C-07, C-19, C-21, C-27, C-29 | VP-01, FX-02, S-01.cpriority and date choice | Parent (696,293) 182×630, child (877,289) 172×206. Five rows, High has a checkmark and 2. In the calendar 7×6, in the palette the row height is 46, in Display three equal places if three layouts are available | 1 px, overlap 1–2. Choice by keyboard without a break | Clipping by a layer, submenu shift |
| T-204 | C-01, C-05, C-14–C-18 | VP-01 and VP-03, FX-02, S-01.all | Navigation width 244, panel width 1468 or 1028, heading and tabs 44 each. Navigation mark 14. During scrolling y9 and y53 are constant | 1 px. Scrollbar 16 only inside the scroller VP-03 | Double app shell |
| T-205 | C-22 | VP-01, FX-03, S-02.created | Area (1318,786) 380×102, fully visible after 200 ms, with two messages 4 between them. Disappears after 5 s without hover | 1 px, one frame, timer ±100 ms in an active window | The Agent row is covered or a message is lost |
| T-206 | C-25, C-26, C-28 | VP-01, FX-05 for S-15.members and S-22.overview, FX-02 for S-05.inbox | Table header 36, ordinary row 48, base settings row at least 64, tray 96×100. For specific tables with a stated local size, their row has priority | 1 px, drawing 2 px | A long caption that is too dense |
| T-207 | Readability | VP-01/02, FX-02, S-01.all, main CTA, date, focus | sRGB after compositing. White on action.fill 4.70, muted-foreground on muted Light at least 5.46, in Dark on secondary 5.22, focus on sidebar Light 4.09, Dark on secondary 6.31. Text ≥4.5, large text ≥3, outline and necessary marks ≥3 | The ratios are rounded to hundredths, the thresholds have no tolerance. Decor is excluded | Weak focus or link on a dark background |
| T-208 | Reflow | VP-04/05/06, FX-02, S-01.all, long name | At W from 768 the left column, at 767 the bottom navigation 56. At list width 899 the labels are +N, at 900 they return when there is room for the title, at 599 two tiers. Focus is in the window | The threshold is exact, equality belongs to the larger width | Loss of actions, horizontal scrolling of the page |
| T-209 | Animation | VP-01, then VP-05, FX-02, S-01.cpriority | The menu is visible 100 ms after the call and closes from the current frame. With reduced motion, the target size at once | One frame, the hover wait is separate | A double transition or a focus delay |
| T-210 | New scene and text | VP-04, FX-05, S-17.editor | At 390 the sections When, If, Then stand one under another, padding 16, the button "Test on an issue" is visible before "Turn on", the conditions wrap, target 44 | 1 px, wrapping is free | Loss of a command outside the width |
| T-211 | Isolation | VP-02, FX-02, S-01.all → Admin → H-03 | The menu in Dark repeats popover, after exit both the menu and the module theme disappear, the sign-in page does not contain the customer's name | No tolerance for the presence of data | Leak of visual context |
| T-212 | Data in the chart | VP-01, FX-04, S-08.first | Scope 6, Started 4, Completed 1. The lines and the table give the same last value. Progress 17%. Without data the table keeps its headings | No tolerance for values, 1 px for points | Wrong share, color instead of a caption |

**S-17.editor · C-26 and C-12.** A column of up to 634 holds the three cards When, If, Then and the action bar. At 390 the inner field of the card after the page margins and the border equals 324. The explanation stands above the choice, the actions wrap. The shared color roles of the components are used.
