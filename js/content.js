// Curated copy for the portfolio. Numbers, dates, stars and languages come from
// js/data.js (generated from the GitHub API); this file only holds the words.
window.PORTFOLIO_CONTENT = {
  hero: {
    eyebrow: 'AI & Full-Stack Developer',
    intro:
      'Full-stack developer focused on applied AI: local generative AI studios for image, voice, video and music that share one 8 GB graphics card, agentic AI tooling for production teams, and the web apps, mobile tools and event systems around them.',
  },

  // Projects from a second GitHub account (see scripts/fetch-work.mjs and js/work.js).
  work: {
    eyebrow: 'Professional work',
    headline: 'Built at Parallaxx.',
    intro:
      'AI agent tooling first: an agent command center for Claude Code workflows, a skill builder that turns employee profiles into ready-to-use agent definitions, and an MCP server connecting Copilot Studio to live business data - alongside temporary traffic management engineering, risk engines, GIS and data platforms from the Parallaxx GitHub account. The repositories are private, so this is the summary view.',
    // Shown as cards, in this order. Everything else in js/work.js is listed compactly below them.
    featured: [
      'agentic-dashboard',
      'skill-builder',
      'project-nexus',
      'trace',
      'basemap-builder',
      'tmp-warehouse',
      'ttm-lowest-total-risk-calculator',
      'taper-calculator',
      'parallaxx-cad-block-generator',
      'parallaxx-scoro-mcp',
      'risk-interaction-detection-tool',
      'permanent-road-safety-barrier-designer',
    ],
    // Throwaway, test and cloned repositories that should not appear at all.
    exclude: [
      'agentic-remote-test-DELETE-ME-1777869877',
      'ultracode-demo',
      'pxx-infrastructure-contracts-db-clone',
    ],
    // Overrides keyed by repository name. Used for cards whose GitHub description is missing or terse.
    descriptions: {
      'agentic-dashboard':
        'Parallaxx Agent Command Center: a web dashboard for managing Claude Code agentic workflows.',
      'skill-builder':
        'A guided wizard that turns an employee\'s Azure AD profile and answers into ready-to-use AI agent and skill definitions for popular AI platforms.',
      'project-nexus': 'Parallaxx HRIS, built on Next.js 16 and Postgres.',
      trace: 'TRACE, the TTM Risk Assessment and Control Engine. An internal Parallaxx tool.',
      'basemap-builder':
        'Browser-based builder for simplified vector basemaps and infographics for NZ Traffic Management Plans.',
      'tmp-warehouse':
        'A structured TMP data platform that turns 13+ years of Traffic Management Plan records into a queryable, analytically rich data asset.',
      'ttm-lowest-total-risk-calculator': 'TTM Lowest Total Risk Calculator. An internal Parallaxx tool.',
      'taper-calculator': 'Taper calculator. An internal Parallaxx tool.',
      'parallaxx-cad-block-generator':
        'CAD block generator: automated drawing components for traffic management plans.',
      'parallaxx-scoro-mcp':
        'MCP server connecting Copilot Studio agents to the Scoro API for estimate creation and data queries.',
      'risk-interaction-detection-tool': 'Risk interaction detection tool. A Parallaxx AI project.',
      'permanent-road-safety-barrier-designer': 'Designer for permanent road safety barriers.',
    },
  },

  // Repositories shown as large tiles. The repo field must match a public repository name
  // (private repositories are not in js/data.js, so their tiles would not render).
  featured: [
    {
      repo: 'ai-studio-hub',
      title: 'AI Studio Hub.',
      tagline: 'Five local AI studios, one 8 GB card - and a Sandbox to share what you build.',
      body:
        'One home for my own studios: Image, Voice (for directed multi-speaker scenes), Video (with storyboards, an automatic quality check, off-screen voice lines and a built-in editor), Music and Forge. The hub starts each one on demand in its own Docker container and runs every heavy job through one GPU queue, so a laptop card never runs out of memory. The Sandbox lets anyone in the team upload a tool they built with an AI assistant, edit it in the browser and publish it to its own versioned link, isolated from the hub and recorded end to end. New users get a guided tour of the hub and of every studio, offered on their first visit and replayable from a Tours page.',
      stack: ['Python', 'FastAPI', 'Docker', 'ComfyUI', 'React', 'CUDA'],
      visual: 'hub',
      screenshots: ['img/shots/ai-studio-hub-home.png', 'img/shots/ai-studio-hub-studio.png', 'img/shots/ai-studio-hub-library.png'],
      wide: true,
      theme: 'dark',
    },
    {
      repo: 'music-generator',
      title: 'Music Studio.',
      tagline: 'Lyrics and a style in. A full song out.',
      body:
        'AI music generation with symbolic planning: write the lyrics and the style, edit the score it plans, then render the whole song with vocals on an 8 or 16 GB card. Part of the AI Studio Hub.',
      stack: ['Python', 'PyTorch', 'Docker'],
      visual: 'music',
      screenshots: ['img/shots/music-generator.png'],
    },
    {
      repo: 'bracket.gg',
      title: 'Tournament Bracket.',
      tagline: 'A tournament platform in one HTML file.',
      body:
        'Registration, seeding with byes, double-elimination brackets with grand-final reset, live set reporting and standings. It autosaves to the browser, exports JSON and needs no server.',
      stack: ['JavaScript', 'Single file', 'localStorage'],
      visual: 'bracket',
      screenshots: ['img/shots/bracket-gg.png'],
    },
    {
      repo: 'office-trivia-web-game',
      title: 'Online Trivia.',
      tagline: 'Live multiplayer trivia for your LAN.',
      body:
        'Players join from their phones with a six-digit PIN, answer timed questions for speed-based points and race for the podium. A built-in editor handles quizzes, images and music; a one-command Linux installer does the rest.',
      stack: ['Node.js', 'Multiplayer', 'systemd'],
      visual: 'trivia',
    },
    {
      repo: 'sd-prompt-enhancer',
      title: 'Prompt Enhancer.',
      tagline: 'Human choices in. Precise tags out.',
      body:
        'A guided prompt builder for Illustrious-XL and NoobAI on Forge. Pick pose, framing, outfit, scene and style from readable dropdowns, or upload a reference image and let a WD14 ViT-v3 tagger reverse-engineer it.',
      stack: ['Python', 'ONNX', 'Forge extension'],
      visual: 'prompt',
    },
    {
      repo: 'sd-lora-trainer',
      title: 'LoRA Trainer.',
      tagline: 'From a handful of images to a trained model.',
      body:
        'Drop 5 to 15 references, type a trigger word, pick a preset and a base SDXL checkpoint, press Start. Sandboxed kohya-ss scripts, automatic captioning and defaults tuned for 8 to 12 GB graphics cards.',
      stack: ['Python', 'PyTorch', 'SDXL'],
      visual: 'lora',
    },
    {
      repo: 'PadResolution',
      title: 'PadResolution.',
      tagline: 'Resolution and DPI changer for the POCO Pad M1.',
      body:
        'A lightweight Android app that lets you change the display resolution and DPI on the POCO Pad M1 without needing a computer. Useful for optimizing performance or getting a sharper display.',
      stack: ['Kotlin', 'Android'],
      visual: 'mobile',
    },
    {
      repo: 'Legion-Go-Media-Hub',
      title: 'Legion Go Media Hub.',
      tagline: 'Controller- and touch-driven media centre for Windows handhelds.',
      body:
        'A lightweight media centre for the Lenovo Legion Go and other Windows handhelds, driven entirely by a game controller or touchscreen. Includes Controller Media (full-screen hub for videos, music, pictures, web browser and YouTube TV), ControllerHome (background helper for the Home button), and ControllerTouch (on-screen virtual controller).',
      stack: ['C#', 'Windows', 'SDL'],
      visual: 'handheld',
    },
  ],

  // Each repository belongs to one lane. Unlisted repositories are still shown
  // in the full list, just not in a lane.
  lanes: [
    {
      title: 'Generative AI.',
      body:
        'A local studio suite for image, voice, video and music that shares one graphics card, and the Forge Neo extensions it grew out of: prompt building, reference images, IP-Adapter fixes and LoRA training.',
      icon: 'sparkle',
      repos: [
        'ai-studio-hub',
        'music-generator',
        'forge-neo-toolkit',
        'sd-prompt-enhancer',
        'sd-lora-trainer',
        'sd-reference-image',
        'sd-ipadapter-compat',
        'Tortoise-TTS-Training',
      ],
    },
    {
      title: 'Web apps.',
      body:
        'React and Next.js front ends, Node APIs and MySQL back ends, from first boilerplates to a production performance-plan system.',
      icon: 'layers',
      repos: [
        'PIPE',
        'simple-full-stack-react',
        'react-sql',
        'next-js-boilerplate',
        'memories-react-client',
        'memories-react-api',
        'myFirstReact',
        'angular_boilerplate',
        'jrlabanza.github.io',
      ],
    },
    {
      title: 'Games and events.',
      body:
        'Tools for running a room: tournament brackets, LAN trivia, a duck race, a wheel of names and a turn-based battle simulator.',
      icon: 'trophy',
      repos: [
        'bracket.gg',
        'office-trivia-web-game',
        'duck-race',
        'wheel-of-names',
        'pokemonSim',
        'floppybird-group',
      ],
    },
    {
      title: 'Mobile and handhelds.',
      body:
        'Apps for Android tablets and Windows gaming handhelds, from resolution tools to controller-driven media centres.',
      icon: 'device',
      repos: [
        'PadResolution',
        'Legion-Go-Media-Hub',
      ],
    },
  ],

  stack: [
    { group: 'Front end', items: ['React', 'Next.js', 'Vite', 'HTML', 'CSS', 'TypeScript'] },
    { group: 'Back end', items: ['Python', 'FastAPI', 'Node.js', 'MySQL', 'ASP.NET', 'C#'] },
    {
      group: 'AI and ML',
      items: ['ComfyUI', 'Stable Diffusion', 'LoRA', 'PyTorch', 'CUDA', 'MCP', 'Agentic workflows', 'Prompt engineering'],
    },
    { group: 'Ops and tooling', items: ['Docker', 'Docker Compose', 'Linux', 'systemd', 'PM2', 'Shell', 'PowerShell'] },
  ],

  // One line per year. Years without a line still render with their repositories.
  timeline: {
    2018: 'Joined GitHub.',
    2020: 'First React apps, a React, Node and MySQL template, and a turn-based battle simulator built on ASP.NET.',
    2021: 'The Memories app, split into a React client and a Node API, plus a Next.js starter.',
    2022: 'PIPE, a React-based performance improvement plan system, and an Angular starter.',
    2023: 'A group fork of Floppy Bird.',
    2024: 'A static site published on GitHub Pages.',
    2025: 'Exploring voice model training with a Tortoise TTS fork, and the first Parallaxx internal tools: a risk engine with its TTM risk database and interface.',
    2026: 'The generative AI year: Forge Neo extensions and an image studio, then the AI Studio Hub - image, voice, video and music studios sharing one 8 GB card, on Windows and in Docker on Linux, plus a Sandbox for publishing a team\'s AI-built tools. Also LAN trivia, a tournament platform and party tools. At Parallaxx: TRACE, the HRIS, the basemap builder and the agent command center.',
  },

  // Fallback descriptions for repositories that have none on GitHub.
  descriptions: {
    'ai-studio-hub':
      'One home for local AI studios - image, voice, video, music and Forge - sharing one graphics card.',
    'music-generator': 'AI-generated songs from lyrics and a style, with an editable score.',
    'forge-neo-toolkit':
      'Sixteen custom Forge Neo extensions covering describe, generate, judge, curate, fix and finalize.',
    'office-trivia-web-game':
      'Self-hosted, live multiplayer trivia for your local network.',
    'sd-prompt-enhancer':
      'Guided prompt builder and reference-image tagger for Illustrious-XL and NoobAI on Forge.',
    'sd-lora-trainer':
      'One-click SDXL LoRA training tab for Forge Neo, powered by sandboxed kohya-ss scripts.',
    'sd-reference-image':
      'NovelAI-style Vibe Transfer and Precise Reference inside the txt2img tab, via IP-Adapter.',
    'sd-ipadapter-compat':
      'Makes IP-Adapter work on Forge Neo without giving up SageAttention 2 speed.',
    'PadResolution': 'Resolution and DPI changer for the POCO Pad M1.',
    'Legion-Go-Media-Hub': 'Controller- and touch-driven media centre for Windows handhelds.',
    'jrlabanza.github.io': 'Static site hosted on GitHub Pages.',
    'memories-react-client': 'React client for the Memories app.',
    'memories-react-api': 'Node API for the Memories app.',
    'next-js-boilerplate': 'Next.js starter bootstrapped with create-next-app.',
  },
};
