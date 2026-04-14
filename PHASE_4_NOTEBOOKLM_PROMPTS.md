# Phase 4 Video Production Prompts

Welcome to the NotebookLM Video Content generator. To create the 5 required videos (1 video per Part of the book) with a unified, professional look and feel, use the structured prompts below.

## Global Video Style Guidelines
To ensure all 5 videos feel like they belong to the same premium masterclass, we must enforce a consistent visual language, narrative structure, and tone.

**Visual Style & Aesthetic:**
- **Vibe:** Modern, minimalist corporate tech (think high-end McKinsey). 
- **Colors:** White-mode backgrounds and dark navy blue gradients and use of electric blue for data paths and highlights.
- **Graphics:** Clean isometric infographics, symmetrically flowing lines for data architectures, and bold typography for key terms. Avoid cluttered screens; stick to one concept per frame.
- **Transitions:** Smooth UI/UX-style sliding transitions, glassmorphism overlays for floating text boxes, and subtle zoom-ins on diagram elements.

**Standard Narrative Structure (Ensure every script follows this):**
1. **The Hook (0:00-0:45):** A strong opening question, paradox, or scenario establishing *why* this part matters to the viewer.
2. **Core Concepts (0:45-2:30):** Clear explanation of the primary framework, theory, or methodology covered in the chapters.
3. **Real-world Example/Analogy (2:30-3:30):** Translating the abstract concept into a tangible business, operational, or technical scenario.
4. **Diagram Walkthrough (3:30-4:30):** Point-by-point breakdown of a major chart or architecture model described in the text, directing exactly what appears on screen.
5. **Actionable Takeaways (4:30-5:00):** 3 quick bullet points summarizing the Part.

---

## Video 1: Part 1 - The Foundation
**Prompt to Paste in NotebookLM:**
> "Content Act as a professional educational video director. Based strictly on 'Part 1' of the uploaded book, generate a 5-minute video script. You MUST follow this exact structure: 1. Hook, 2. Core Concepts, 3. Real-world Example, 4. Diagram Walkthrough, 5. Actionable Takeaways. Vibe: Modern, minimalist corporate tech (think high-end McKinsey). Colors: White-mode backgrounds and dark navy blue gradients and use of electric blue for data paths and highlights. Graphics: Clean isometric infographics, symmetrically flowing lines for data architectures, and bold typography for key terms. Avoid cluttered screens; stick to one concept per frame Transitions: Smooth UI/UX-style sliding transitions, glassmorphism overlays for floating text boxes, and subtle zoom-ins on diagram elements."

## Video 2: Part 2 - Strategic Architecture
**Prompt to Paste in NotebookLM:**
> "Act as a professional educational video director. Based strictly on 'Part 2' of the uploaded book, generate a 5-minute video script following the standard 5-part structure (Hook, Core Concepts, Example, Diagram Walkthrough, Takeaways). Vibe: Modern, minimalist corporate tech (think high-end McKinsey). Colors: White-mode backgrounds and dark navy blue gradients and use of electric blue for data paths and highlights. Graphics: Clean isometric infographics, symmetrically flowing lines for data architectures, and bold typography for key terms. Avoid cluttered screens; stick to one concept per frame Transitions: Smooth UI/UX-style sliding transitions, glassmorphism overlays for floating text boxes, and subtle zoom-ins on diagram elements."

## Video 3: Part 3 - Execution and Transformation
**Prompt to Paste in NotebookLM:**
> "Act as a professional educational video director. Based strictly on 'Part 3' of the uploaded book, write a 5-minute video script. Use the standard 5-part structure. For the 'Real-world Example', focus heavily on the transformation milestones and execution case studies from these chapters. Provide on-screen visual directions for timelines and progress charts that a motion designer can easily follow to match a premium corporate tech aesthetic. Vibe: Modern, minimalist corporate tech (think high-end McKinsey). Colors: White-mode backgrounds and dark navy blue gradients and use of electric blue for data paths and highlights. Graphics: Clean isometric infographics, symmetrically flowing lines for data architectures, and bold typography for key terms. Avoid cluttered screens; stick to one concept per frame Transitions: Smooth UI/UX-style sliding transitions, glassmorphism overlays for floating text boxes, and subtle zoom-ins on diagram elements."

## Video 4: Part 4 - The Case Study (Saudi Arabia)
**Prompt to Paste in NotebookLM:**
> "Act as a professional educational video director. Based strictly on 'Part 4' (Saudi Arabia national case study), craft a 6-minute video script. Adapt the 5-part structure slightly to emphasize 'Before & After' states during the 'Core Concepts' phase. The visual style should incorporate modern minimalist maps, data-driven timeline graphics, and metric dashboards. Distill the transformation journey into a single gripping narrative arc, ensuring the UI/UX-style visual descriptions are highly detailed. Vibe: Modern, minimalist corporate tech (think high-end McKinsey). Colors: White-mode backgrounds and dark navy blue gradients and use of electric blue for data paths and highlights. Graphics: Clean isometric infographics, symmetrically flowing lines for data architectures, and bold typography for key terms. Avoid cluttered screens; stick to one concept per frame Transitions: Smooth UI/UX-style sliding transitions, glassmorphism overlays for floating text boxes, and subtle zoom-ins on diagram elements."

## Video 5: Part 5 - The Roadmap and Future Governance
**Prompt to Paste in NotebookLM:**
> "Act as a professional educational video director. Based strictly on 'Part 5', generate a 4-minute video script. Follow the standard 5-part structure, focusing 'Core Concepts' on risk management, governance, and tactical roadmaps. For the 'Diagram Walkthrough', describe a visual step-by-step pipeline or glassmorphic checklist. Emphasize actionable takeaways to strongly close out the book's video series. Vibe: Modern, minimalist corporate tech (think high-end McKinsey). Colors: White-mode backgrounds and dark navy blue gradients and use of electric blue for data paths and highlights. Graphics: Clean isometric infographics, symmetrically flowing lines for data architectures, and bold typography for key terms. Avoid cluttered screens; stick to one concept per frame Transitions: Smooth UI/UX-style sliding transitions, glassmorphism overlays for floating text boxes, and subtle zoom-ins on diagram elements."

---

### Video Implementation Instructions
1. Feed the prompts sequentially to NotebookLM.
2. Review the resulting scripts to ensure they adhere to the **Global Video Style Guidelines** (especially the 5-part narrative flow and dark-mode/minimalist visual cues).
3. Use the outputs to produce the videos (via animation tools, standard editing, or AI video generators).
4. Embed the final 5 URLs directly into `/src/app/data/videoContent.ts`.

---

---

# Phase 4 — PPTX Deck Prompts

Each prompt goes into **NotebookLM** (with the book uploaded). For each slide, the concept is identified from the video narration — NotebookLM builds the slide from the **book's own content** on that concept. The style is locked. All layout and visual decisions belong to NotebookLM.

## Global PPTX Style (locked — every slide, every deck)

**Palette:** white `#FFFFFF` backgrounds · dark navy `#27375a` headings · electric blue `#2563EB` accents · near-black `#111827` body text  
**Typography:** bold modern sans-serif for headlines · generous whitespace · hierarchy does the work  
**Principle:** one concept per slide — no clutter; one dark navy full-bleed inversion per deck for maximum impact

---

## PPTX 1: The Coherent State
> ⚑ Transcript-grounded — built from the actual narration of The Coherent State video

**Video structure (source of truth):**
| Timestamp | What the narrator covers |
|-----------|--------------------------|
| 0:00–0:45 | Hook: governments can own their own data centers and still run on logic they don't control. Cognitive sovereignty introduced as the real challenge |
| 0:45–1:35 | AI OS defined: like a computer OS — creates a stable governed space where all applications work together, share context, speak the same language |
| 1:35–2:05 | What the AI OS IS (lean coordination layer) and IS NOT (monster app / data warehouse) — core jobs: common language, reveal hidden connections, policy enforcement, evidence quality, institutional memory |
| 2:05–3:40 | The single-word crisis: "project" means three things to Finance (budget line), PMO (milestone chain), Policy team (national initiative) — feed AI in and you get 3 confident disconnected silos |
| 3:40–4:05 | The fix: Common Reference Model — "a semantic constitution for the state" — the official definitions governing what every key concept means across all ministries |
| 4:05–5:40 | The 6-layer architecture: Integration → Common Reference Model → Governance → Intelligence Services → User Layer → Developer/Ecosystem. Each layer makes the whole stronger |
| 5:40–6:05 | Strategic summary: the goal isn't better tech — it's a wiser, more capable state |
| 6:05–end | Four takeaways + closing question: is AI building coherent governable intelligence — or just more chaos with clever scattered tools? |

**Paste in NotebookLM:**
> "You are a professional presentation designer. The book is uploaded. Generate a 14-slide deck titled 'The Coherent State.' For each slide below, build strictly from the book's own content and language on that concept. Do not invent content. Style locked for every slide: white backgrounds, dark navy (#27375a) headings, electric blue (#2563EB) accents, near-black (#111827) body text. One concept per slide. You choose the visual form.
>
> **Slide 1 — Title slide.** 'The Coherent State.' Subtitle from the book's framing of this part.
>
> **Slide 2 — The infrastructure-ownership gap.** Based on the book's opening argument that owning physical infrastructure does not mean owning the logic that runs on it, create a hook slide.
>
> **Slide 3 — Cognitive sovereignty.** Based on the book's definition of cognitive sovereignty — a state's ability to own and govern the logic it uses to understand and act on the world — create a slide.
>
> **Slide 4 — The Government AI Operating System.** Based on the book's explanation of what a Government AI OS is and why a governing coordination layer is needed, create a slide.
>
> **Slide 5 — What the AI OS is and isn't.** Based on the book's distinction between the AI OS as a lean coordination layer versus what it is not (a monolithic application or data warehouse), including its core jobs, create a slide.
>
> **Slide 6 — Semantic fragmentation.** Based on the book's content on how the same word meaning different things across departments creates fragmented, disconnected AI outputs, create a slide.
>
> **Slide 7 — The Common Reference Model.** Based on the book's explanation of the Common Reference Model as the shared semantic foundation governing definitions across all ministries, create a slide.
>
> **Slide 8 — Architecture: Integration layer.** Based on the book's description of the integration layer — connecting to existing systems without replacing them — create a slide.
>
> **Slide 9 — Architecture: Common Reference Model and Governance layers.** Based on the book's description of the semantic core and governance layers baked into the foundation, create a slide.
>
> **Slide 10 — Architecture: Intelligence Services and User layers.** Based on the book's description of where AI reasoning happens and how different roles access the same coherent shared reality, create a slide.
>
> **Slide 11 — Architecture: Ecosystem layer.** Based on the book's description of the ecosystem layer where new specialized tools inherit shared context and governance, create a slide.
>
> **Slide 12 — The real goal: a wiser state.** Based on the book's argument that the goal is not better technology but a wiser and more capable state, create a slide.
>
> **Slide 13 — Takeaways.** Based on the book's concluding principles for this part, create a slide.
>
> **Slide 14 — Closing question (dark navy background).** Based on the book's closing provocation about whether AI builds coherent governable intelligence or just more chaos, create a closing slide with a dark navy background."

---

## PPTX 2: The Illusion of AI Progress
> ⚑ Transcript-grounded — built from the actual narration of The_Illusion_of_AI_Progress.mp4

**Video structure (source of truth):**
| Timestamp | What the narrator covers |
|-----------|--------------------------|
| 0:00–0:52 | Hook: "A critical risk quietly emerging... it doesn't look like failure — it hides behind the mask of success." Is the progress you're celebrating real — or an illusion? |
| 0:52–1:30 | Early AI wins ARE real (document summarization, classification at scale) — but there's a hidden danger harder to spot than a project failure |
| 1:30–2:44 | Fragmented intelligence risk: every dept in its own bubble = "a much more sophisticated, much more persuasive version of fragmentation." New threat named: The Intelligent Silo |
| 2:44–3:11 | Why more dangerous: traditional silos showed their limits; intelligent silos CREATE disconnected realities — "confidently wrong," articulate, data-backed, nearly impossible to challenge |
| 3:11–4:10 | Real example: Labor / Municipality / Transport / Health — each AI individually correct, each built on different population/timing assumptions |
| 4:10–4:44 | Punchline: "4 parallel, totally incompatible realities" — government deciding from 4 disconnected islands |
| 4:44–5:35 | Solution: architect the ENVIRONMENT — AI OS = foundational layer, shared map and common language |
| 5:35–6:10 | The 4-layer model: most govts have layers 1–3; layer 4 (AI OS) is the missing piece |
| 6:10–end | Strategic shift + 5 Leadership Principles + closing |

**Paste in NotebookLM:**
> "You are a professional presentation designer. The book is uploaded. Generate a 14-slide deck titled 'The Illusion of AI Progress.' For each slide below, build strictly from the book's own content and language on that concept. Do not invent content. Style locked for every slide: white backgrounds, dark navy (#27375a) headings, electric blue (#2563EB) accents, near-black (#111827) body text. One concept per slide. You choose the visual form.
>
> **Slide 1 — Title slide.** 'The Illusion of AI Progress.' Subtitle from the book's framing of this part.
>
> **Slide 2 — Progress that hides failure.** Based on the book's opening argument that the most critical AI risk doesn't look like failure — it hides behind the mask of success — create a hook slide.
>
> **Slide 3 — Early AI wins are real.** Based on the book's acknowledgment that early automation and classification wins are genuine, and the warning about what follows, create a slide.
>
> **Slide 4 — Fragmented intelligence.** Based on the book's concept that deploying AI department-by-department produces a more sophisticated, more persuasive form of fragmentation — not less — create a slide.
>
> **Slide 5 — The Intelligent Silo.** Based on the book's definition of the Intelligent Silo — an AI system that is locally correct, authoritative-sounding, and completely disconnected from its peers — create a slide.
>
> **Slide 6 — Why Intelligent Silos are more dangerous than traditional ones.** Based on the book's comparison showing that Intelligent Silos create whole competing realities that are nearly impossible for leaders to challenge, create a slide.
>
> **Slide 7 — The four-ministry scenario.** Based on the book's illustration of multiple ministries each running individually correct AI built on different assumptions — producing incompatible realities — create a slide.
>
> **Slide 8 — Four realities, one government (dark navy background).** Based on the book's articulation of the core problem: multiple correct models, incompatible realities, one government deciding from disconnected islands, create a dark-navy inversion slide.
>
> **Slide 9 — Architect the environment.** Based on the book's argument for reframing the challenge — stop deploying tools, start architecting the environment they operate in — create a slide.
>
> **Slide 10 — The AI Operating System.** Based on the book's explanation of an AI OS as a foundational layer providing a shared map and common language so all tools reason from the same reality, create a slide.
>
> **Slide 11 — The missing fourth layer.** Based on the book's layered model identifying the AI OS as the missing layer that makes applications, pipelines, and governance coherent, create a slide.
>
> **Slide 12 — The strategic shift.** Based on the book's framing of the shift from 'Where can we use AI?' to 'How do we build shared intelligence architecture so all tools work coherently?', create a slide.
>
> **Slide 13 — Leadership principles.** Based on the book's leadership principles for navigating this shift, create a slide.
>
> **Slide 14 — Closing.** Based on the book's closing call for discipline to ensure AI progress is real and not an illusion, create a closing slide."

---

## PPTX 3: Execution and Transformation

**Paste in NotebookLM:**
> "You are a professional presentation designer. The book is uploaded. Generate a 14-slide deck covering Part 3 of the book — execution and transformation. For each slide below, I name the concept to cover — build the slide strictly from the book's own content and language on that concept. Do not invent content. Style locked for every slide: white backgrounds, dark navy (#27375a) headings, electric blue (#2563EB) accents, near-black (#111827) body text. One concept per slide. You choose the visual form.
>
> **Slide 1 — Title slide.** Title and subtitle from the book's framing of Part 3.
>
> **Slide 2 — Hook.** Based on the book's opening provocation or central tension in Part 3 — what is the gap between strategy and execution that this part is addressing? Create a hook slide.
>
> **Slide 3 — The execution trap.** Based on the book's argument about why big-bang transformation approaches fail, create a slide.
>
> **Slide 4 — Thin-slice pilots.** Based on the book's concept of starting with small, cross-department pilots to prove shared intelligence works before scaling, create a slide.
>
> **Slide 5 — Building in-house capability.** Based on the book's argument about growing internal talent rather than outsourcing AI judgement, create a slide.
>
> **Slide 6 — Procurement as architecture.** Based on the book's argument that every AI procurement decision either builds or breaks coherence, create a slide.
>
> **Slide 7 — Governance as enabler, not obstacle.** Based on the book's case that governance baked in from the start accelerates rather than slows transformation, create a slide.
>
> **Slide 8 — Measuring what matters.** Based on the book's guidance on meaningful transformation metrics — as opposed to vanity metrics — create a slide.
>
> **Slide 9 — The three-phase transformation arc.** Based on the book's description of the phases of government AI transformation, create a slide.
>
> **Slide 10 — Ending institutional amnesia.** Based on the book's concept of how coherent systems preserve institutional memory — the WHY behind decisions, not just the WHAT — create a slide.
>
> **Slide 11 — Proactive government.** Based on the book's vision of government that anticipates citizen needs rather than waiting for applications, create a slide.
>
> **Slide 12 — The compounding flywheel.** Based on the book's flywheel model — where coherent operation drives learning drives memory drives better decisions — create a slide.
>
> **Slide 13 — Execution principles.** Based on the book's core execution principles for this part, create a slide.
>
> **Slide 14 — Closing (dark navy background).** Based on the book's closing challenge or call to action for Part 3, create a closing slide with a dark navy background."

---

## PPTX 4: A Nation's AI Engine
> ⚑ Transcript-grounded — built from the actual narration of A_Nation_s_AI_Engine.mp4

**Video structure (source of truth):**
| Timestamp | What the narrator covers |
|-----------|--------------------------|
| 0:00–0:43 | Hook: "How do you architect an entire nation's intelligence?" Vision 2030 as lens — not just another government program but a top-to-bottom national reinvention |
| 0:43–1:14 | Ambition and risk: speed of Vision 2030 creates fragmented intelligence — "a brilliant move in transportation could accidentally cause a massive crisis in housing or healthcare" |
| 1:14–2:36 | Intelligent Silo at national scale: Health (population model A) vs Transport (model B) — parallel conflicting realities; "the better each part looks, the easier it is to fool yourself" |
| 2:36–3:35 | Solution: National AI OS = "rules of the road, shared dictionary for the entire government." 6-layer blueprint like a skyscraper |
| 3:35–4:21 | Pillar 1: Disciplined phased roadmap — not a Big Bang. 5 phases: clear mandate → thin-slice pilot → expand → grow ecosystem → new normal |
| 4:21–4:46 | Pillar 2: Institutional will from the very top — resist "the easy win of another shiny fragmented app" |
| 4:46–5:23 | Pillar 3: Procurement as strategic weapon — "Does the buyer retain governance over the semantic model?" + "Can the vendor be replaced?" |
| 5:23–end | Before/after: fragmented (whole < sum of parts) → compounding intelligence. "The state doesn't just get faster — it starts to get collectively wiser." |

**Paste in NotebookLM:**
> "You are a professional presentation designer. The book is uploaded. Generate a 16-slide deck covering Part 4 of the book — the Saudi Arabia national case study. For each slide below, build strictly from the book's own content and language on that concept. Do not invent content. Style locked for every slide: white backgrounds, dark navy (#27375a) headings, electric blue (#2563EB) accents, near-black (#111827) body text. One concept per slide. You choose the visual form.
>
> **Slide 1 — Title slide.** Title and subtitle from the book's framing of Part 4.
>
> **Slide 2 — Architecting national intelligence.** Based on the book's opening argument about what it means to architect an entire nation's intelligence capacity, create a hook slide.
>
> **Slide 3 — Vision 2030 as a national reinvention.** Based on the book's description of Vision 2030's ambition — a top-to-bottom national transformation — and the specific AI risks that scale creates, create a slide.
>
> **Slide 4 — Cross-sector fragmentation risk.** Based on the book's argument that rapid transformation across sectors creates conditions where an AI-driven gain in one sector can trigger an undetected crisis in another, create a slide.
>
> **Slide 5 — Intelligent silos at national scale.** Based on the book's treatment of how ministries running AI on incompatible assumptions produce individually correct but collectively incompatible realities, create a slide.
>
> **Slide 6 — When sophistication masks collective failure (dark navy background).** Based on the book's articulation of the paradox that the better each part looks, the easier it is to mistake local success for national coherence, create a dark-navy inversion slide.
>
> **Slide 7 — The National AI Operating System.** Based on the book's explanation of a National AI OS as a shared dictionary and rules of the road for the entire government, create a slide.
>
> **Slide 8 — The 6-layer architecture.** Based on the book's description of the six foundational layers of the AI OS blueprint and how they build on each other, create a slide.
>
> **Slide 9 — Three pillars of implementation.** Based on the book's overview of the three pillars that make the architecture real, create a slide.
>
> **Slide 10 — Pillar 1: Phased roadmap.** Based on the book's description of a disciplined phased roadmap — not a Big Bang — and its stages, create a slide.
>
> **Slide 11 — Pillar 2: Institutional will.** Based on the book's argument that the transformation must be driven from the top and must resist the temptation of easy fragmented wins, create a slide.
>
> **Slide 12 — Pillar 3: Procurement as architecture.** Based on the book's procurement principles — every contract either strengthens or weakens the national architecture — and the key questions that follow, create a slide.
>
> **Slide 13 — Before: fragmented intelligence.** Based on the book's description of the fragmented before-state — where the whole is less than the sum of its parts — create a slide.
>
> **Slide 14 — After: compounding intelligence.** Based on the book's description of the after-state where every decision makes the whole system smarter, create a slide.
>
> **Slide 15 — Takeaways.** Based on the book's key takeaways for Part 4, create a slide.
>
> **Slide 16 — Closing (dark navy background).** Based on the book's closing statement for Part 4 — about what it means for a state to get collectively wiser — create a closing slide with a dark navy background."

---

## PPTX 5: The Playbook
> ⚑ Transcript-grounded — built from the actual narration of AI_in_Government_Part_5.mp4

**Video structure (source of truth):**
| Timestamp | What the narrator covers |
|-----------|--------------------------|
| 0:00–0:54 | Hook: "The real win isn't being first — it's being the most coherent." Agenda: challenge → 10-point plan → payoffs → decade vision |
| 0:54–2:03 | Biggest risk: fragmented AI looks like progress but breaks national coordination. Strategic pivot: old Q "Where can we use AI?" → new Q "What OS so all AI acts coherently?" |
| 2:00–2:57 | 10-point agenda across 3 pillars: shared data language as national infrastructure · governance as foundation · thin-slice pilots, grow in-house talent, procurement-as-architecture. Measure: eliminate blind spots + grow public trust — NOT chatbot counts |
| 2:57–3:45 | Flywheel: coherent operation → learns from itself → accumulates context → institutional memory becomes living asset → compounding national advantage |
| 3:45–5:07 | Vision in a decade — 3 phases: better internal decisions · transformed service delivery · strategic self-awareness. End of institutional amnesia. Proactive services. Cognitive sovereignty. |
| 5:07–end | The Final Test: goal was never speed — always wisdom. "The true and most profound promise of AI in government." |

**Paste in NotebookLM:**
> "You are a professional presentation designer. The book is uploaded. Generate a 14-slide deck covering Part 5 of the book — the strategic playbook. This is the series finale: synthesis and call to action. For each slide below, build strictly from the book's own content and language on that concept. Do not invent content. Style locked for every slide: white backgrounds, dark navy (#27375a) headings, electric blue (#2563EB) accents, near-black (#111827) body text. One concept per slide. You choose the visual form.
>
> **Slide 1 — Title slide.** Title and subtitle from the book's framing of Part 5.
>
> **Slide 2 — Coherence over speed.** Based on the book's opening argument that the real competitive advantage is not being first but being the most coherent, create a hook slide.
>
> **Slide 3 — Fragmented AI looks like progress.** Based on the book's articulation of why fragmented AI adoption is mistaken for success until each ministry is producing its own confident, incompatible version of reality, create a slide.
>
> **Slide 4 — The strategic shift.** Based on the book's framing of the pivot from 'Where can we use AI?' to 'What operating system do we need so all AI acts coherently across government?', create a slide.
>
> **Slide 5 — Mindset pillar: shared language as infrastructure.** Based on the book's argument for treating shared data language as critical national infrastructure and governance as foundation, create a slide.
>
> **Slide 6 — Execution pillar: thin-slice pilots, talent, procurement.** Based on the book's execution principles — thin-slice pilots, building in-house talent, and procurement as architecture — create a slide.
>
> **Slide 7 — Measurement pillar: blind spots and public trust.** Based on the book's argument for measuring elimination of inter-agency blind spots and growth in public trust rather than vanity metrics, create a slide.
>
> **Slide 8 — The compounding flywheel.** Based on the book's flywheel model — coherent operation drives learning, learning drives institutional memory, memory drives compounding national advantage — create a slide.
>
> **Slide 9 — Phase 1: Smarter internal decisions.** Based on the book's description of the first transformation phase — improved internal decision-making — create a slide.
>
> **Slide 10 — Phase 2: Transformed service delivery.** Based on the book's description of the second transformation phase — how government service delivery transforms — create a slide.
>
> **Slide 11 — Phase 3: Strategic self-awareness.** Based on the book's description of the third transformation phase — the state knowing what it knows and retaining institutional WHY — create a slide.
>
> **Slide 12 — Cognitive sovereignty.** Based on the book's concept of cognitive sovereignty — a state that owns its own intelligence logic, where external vendors are tools not the core — create a slide.
>
> **Slide 13 — The final test (dark navy background).** Based on the book's final test: is our AI making government wiser, or just faster? Create a dark-navy inversion slide.
>
> **Slide 14 — Closing.** Based on the book's closing statement for Part 5 — the most profound promise of AI in government — create a closing slide."

---

### PPTX Implementation Instructions
1. Upload the book to NotebookLM, then paste each prompt.
2. NotebookLM generates the slide content from the book — the style is locked, the layout is NotebookLM's choice.
3. Take the output into Gamma Pro or PowerPoint Designer for visual rendering.
4. Export final decks as `.pptx` and render as image sequences for the video pipeline (cells 15–19 in the notebook).
