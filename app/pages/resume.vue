<script setup lang="ts">
const copyToClipboard = (text: string) => {
  const textArea = document.createElement('textarea')
  textArea.value = text
  textArea.style.position = 'fixed'
  textArea.style.left = '-999999px'
  textArea.style.top = '-999999px'
  document.body.appendChild(textArea)
  textArea.focus()
  textArea.select()
  return new Promise((resolve, reject) => {
    document.execCommand('copy') ? resolve() : reject()
    textArea.remove()
  })
}

const rawMarkdown = `# Ravani Roshan
AI Engineer • Full-Stack Developer • OSS Builder
Ahmedabad, Gujarat, India • +91 91060 95375 • ravaniroshansingh@gmail.com
GitHub: https://github.com/RavaniRoshan

## SUMMARY
Computer Science Engineering undergraduate specialising in agentic AI, LLM systems, and production-grade full-stack infrastructure.

## EDUCATION
**B.Tech, Computer Science Engineering** | Aug 2023 - Present
Silver Oak University, Ahmedabad, Gujarat | CGPA: 8.0

## EXPERIENCE
**Core Developer** | Oct 2023 - Dec 2025
*Google Developers Group, Ahmedabad*
- Led engineering sessions on AI tooling for 200+ developers.

## PROJECTS

**OpenJCK Cloud** [https://github.com/RavaniRoshan/openjck-cloud]
- Full-stack observability platform with circuit-breaker for AI agents.

**WinScript AI** [https://github.com/RavaniRoshan/winscript-lang]
- Natural-language scripting language for Windows automation.

**AgentTrace** [https://github.com/RavaniRoshan/agentrace]
- pip install agentrace — visual debugger for AI agent loops.

**AXIOM-ONE** - Research-grade reasoning system.

**ZERO-COMP** - Enterprise solar weather API with NASA-IBM Surya-1.0 model.

## SKILLS
- Programming: Python, JS/TS, Rust, C++
- AI/ML: LLMs, Agents, RAG, Vision
- Cloud: React/Next.js, FastAPI, PostgreSQL, Docker`

const activeTag = ref<string | null>(null)
const lockedTag = ref<string | null>(null)
const copiedItem = ref<string | null>(null)
const copiedRaw = ref(false)
const focusedSection = ref<string | null>(null)
const isDarkMode = ref(false)

// Theme computed properties
const themeBg = computed(() => isDarkMode.value ? 'bg-[#111111] print:bg-white' : 'bg-[#f5f5f5] print:bg-white')
const themePaper = computed(() => isDarkMode.value 
  ? 'bg-[#1a1a1a] border-neutral-800 shadow-neutral-900/50 print:border-none print:shadow-none print:bg-white' 
  : 'bg-white border-gray-200 shadow-sm print:border-none print:shadow-none')
const themeText = computed(() => isDarkMode.value ? 'text-gray-300 print:text-black' : 'text-gray-900 print:text-black')
const themeHeading = computed(() => isDarkMode.value ? 'text-white print:text-black' : 'text-black print:text-black')
const themeBorder = computed(() => isDarkMode.value ? 'border-neutral-600 print:border-black' : 'border-gray-300 print:border-black')
const themeLink = computed(() => isDarkMode.value ? 'text-neutral-400 hover:text-white print:text-black' : 'text-gray-600 hover:text-black print:text-black')
const themeTagActive = computed(() => isDarkMode.value ? 'bg-neutral-800 text-white print:bg-transparent print:text-black' : 'bg-gray-200 text-black print:bg-transparent print:text-black')
const themeSkillHover = computed(() => isDarkMode.value ? 'hover:bg-white hover:text-black border-neutral-600 print:border-black' : 'hover:bg-black hover:text-white border-gray-300 print:border-black')
const themeMuted = computed(() => isDarkMode.value ? 'text-neutral-500 print:text-gray-600' : 'text-gray-500 print:text-gray-600')
const themeSelection = computed(() => isDarkMode.value ? 'selection:bg-neutral-700 selection:text-white' : 'selection:bg-gray-300')

const AskAI = (query: string) => {
  const gptUrl = `https://chatgpt.com/?q=${encodeURIComponent(query)}`
  const geminiUrl = `https://gemini.google.com/app?q=${encodeURIComponent(query)}`
  return { gptUrl, geminiUrl }
}

const handleCopy = (text: string, itemLabel: string) => {
  copyToClipboard(text).then(() => {
    copiedItem.value = itemLabel
    setTimeout(() => copiedItem.value = null, 2000)
  })
}

const handleRawExport = () => {
  copyToClipboard(rawMarkdown).then(() => {
    copiedRaw.value = true
    setTimeout(() => copiedRaw.value = false, 2000)
  })
}

const handleTagClick = (tag: string) => {
  if (lockedTag.value === tag) {
    lockedTag.value = null
    activeTag.value = null
  } else {
    lockedTag.value = tag
    activeTag.value = null
  }
}

const getOpacity = (sectionId: string) => {
  if (!focusedSection.value) return 'opacity-100 print:!opacity-100'
  return focusedSection.value === sectionId 
    ? 'opacity-100 transition-opacity duration-300 print:!opacity-100' 
    : 'opacity-30 transition-opacity duration-300 grayscale print:!opacity-100 print:!grayscale-0'
}

const checkTagHighlight = (tags: string[]) => {
  const currentTag = lockedTag.value || activeTag.value
  if (!currentTag) return ''
  return tags.includes(currentTag) 
    ? themeTagActive.value + ' font-semibold transition-all duration-200 print:!bg-transparent print:!text-black print:!font-normal' 
    : 'transition-all duration-200 print:!opacity-100 print:!text-black'
}

const skills = [
  { category: 'Programming & Systems', items: [
    { name: 'Python', desc: 'ML pipelines, agent orchestration, FastAPI' },
    { name: 'JS/TS', desc: 'React, Next.js, Node.js; AI backend coupling' },
    { name: 'Rust', desc: 'Correctness-driven systems, safety' },
    { name: 'C++', desc: 'Algorithmic intuition, memory reasoning' }
  ]},
  { category: 'AI/ML Systems', items: [
    { name: 'LLMs', desc: 'Designing & evaluating LLM systems' },
    { name: 'Agents', desc: 'LangGraph, custom orchestration, control flow' },
    { name: 'RAG', desc: 'Chunking, reranking, hybrid retrieval' },
    { name: 'Vision', desc: 'Prompt engineering, CV perception' }
  ]},
  { category: 'Cloud & Infrastructure', items: [
    { name: 'Infrastructure', desc: 'FastAPI, PostgreSQL, Docker, AWS, GCP, Vercel' },
    { name: 'React / Next.js', desc: 'Dashboards, real-time WebSockets' }
  ]}
]

const projects = [
  {
    id: 'proj-openjck',
    name: 'OpenJCK Cloud',
    url: 'https://github.com/RavaniRoshan/openjck-cloud',
    dates: 'Feb 2026 - Present',
    desc: 'Observability & Reliability Runtime for AI Agents',
    points: [
      'Architected "The Cloudflare for AI agents"—full-stack observability platform with circuit-breaker',
      'Engineered zero-config Python SDK (pip install openjck) with Next.js/Supabase dashboard',
      'Implemented "AI Fix" feature using Claude Sonnet for root cause analysis'
    ],
    tags: ['Python', 'JS/TS', 'React / Next.js', 'Agents', 'LLMs', 'Infrastructure']
  },
  {
    id: 'proj-winscript',
    name: 'WinScript AI',
    url: 'https://github.com/RavaniRoshan/winscript-lang',
    dates: 'Mar 2026',
    desc: 'Open Scripting Language for Windows Automation',
    points: [
      'Designed natural-language scripting language for Windows automation via DevTools Protocol and COM',
      'Built CLI, interactive REPL, and MCP server for Claude Desktop integration',
      'Core compiler and runtime in Python with async operations'
    ],
    tags: ['Python', 'Agents', 'Infrastructure']
  },
  {
    id: 'proj-agenttrace',
    name: 'AgentTrace',
    url: 'https://github.com/RavaniRoshan/agentrace',
    dates: 'Jan 2025 - Present',
    desc: 'Open-Source Agent Observability & Debugging Tool',
    points: [
      'Published pip install agentrace & npx @ravaniroshan/agentrace',
      'Implemented @trace, @trace_llm, @trace_tool decorators',
      'Built patch_langchain() API for LangChain, CrewAI, LlamaIndex, AutoGen, Smolagents'
    ],
    tags: ['Python', 'JS/TS', 'Agents', 'Infrastructure', 'React / Next.js']
  },
  {
    id: 'proj-axiom',
    name: 'AXIOM-ONE',
    url: 'https://github.com/RavaniRoshan',
    dates: 'Dec 2025 - Present',
    desc: 'Research-Grade Reasoning System',
    points: [
      'Reasoning-first research agent with structured problem decomposition',
      'Self-verification with explicit intermediate artifact exposure',
      'Targets high-stakes research where auditability is critical'
    ],
    tags: ['Python', 'LLMs', 'Agents']
  },
  {
    id: 'proj-zero',
    name: 'ZERO-COMP',
    url: 'https://github.com/RavaniRoshan',
    dates: 'Early 2025',
    desc: 'Enterprise-Grade Solar Weather API',
    points: [
      'Real-time solar flare prediction powered by NASA-IBM Surya-1.0 model',
      'RESTful APIs, WebSocket alerts, and Next.js dashboard',
      'FastAPI, Supabase, Hugging Face Transformers deployed on Vercel'
    ],
    tags: ['Infrastructure', 'React / Next.js', 'Python']
  }
]

useSeoMeta({
  title: 'Resume - Roshan Ravani',
  description: 'Interactive resume of Roshan Ravani, AI Engineer and Full-Stack Developer'
})
</script>

<template>
  <div :class="['min-h-screen py-8 md:py-12 px-4 font-serif', themeBg, themeText, themeSelection]">
    <div :class="['max-w-[850px] mx-auto', themePaper, 'border p-8 md:p-16 text-[15px] leading-relaxed relative transition-colors duration-300 overflow-hidden print:max-w-none print:m-0 print:border-0 print:p-0']">
      
      <!-- Top Right Controls -->
      <div :class="['absolute top-6 right-6 md:right-12 flex gap-4 text-xs font-mono tracking-wider opacity-40 hover:opacity-100 transition-opacity z-10 print:hidden', themeText]">
        <button @click="handleRawExport" class="hover:underline">
          {{ copiedRaw ? '[Copied!]' : '[raw]' }}
        </button>
        <button @click="isDarkMode = !isDarkMode" class="hover:underline">
          {{ isDarkMode ? '[☀ Light]' : '[☾ Dark]' }}
        </button>
      </div>

      <!-- Header -->
      <header class="text-center mb-8 group">
        <h1 :class="['text-3xl font-bold uppercase tracking-wide mb-1', themeHeading]">
          Ravani Roshan
        </h1>
        
        <!-- Ask AI Links -->
        <div class="h-5 flex justify-center mb-2">
          <span :class="['inline-flex items-center gap-1.5 text-[11px] font-mono tracking-tight', themeMuted, 'opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 print:hidden']">
            <span class="opacity-60">↳ Ask AI:</span>
            <a :href="AskAI('Search the web for Ravani Roshan GitHub profile').gptUrl" target="_blank" rel="noreferrer" :class="['hover:underline', themeText]" title="Ask ChatGPT">ChatGPT</a>
            <span class="opacity-40">|</span>
            <a :href="AskAI('Search the web for Ravani Roshan GitHub profile').geminiUrl" target="_blank" rel="noreferrer" :class="['hover:underline', themeText]" title="Ask Gemini">Gemini</a>
          </span>
        </div>
        
        <p class="text-sm italic mb-3">AI Engineer &bull; Full-Stack Developer &bull; OSS Builder</p>
        <div class="text-sm flex flex-wrap justify-center gap-2 items-center">
          <span>Ahmedabad, Gujarat, India</span>
          <span>&bull;</span>
          <span 
            class="cursor-pointer border-b border-transparent hover:border-current transition-colors print:border-none"
            @click="handleCopy('+91 91060 95375', 'phone')"
          >
            {{ copiedItem === 'phone' ? '[Copied!]' : '+91 91060 95375' }}
          </span>
          <span>&bull;</span>
          <span 
            class="cursor-pointer border-b border-transparent hover:border-current transition-colors print:border-none"
            @click="handleCopy('ravaniroshansingh@gmail.com', 'email')"
          >
            {{ copiedItem === 'email' ? '[Copied!]' : 'ravaniroshansingh@gmail.com' }}
          </span>
          <span>&bull;</span>
          <a href="https://github.com/RavaniRoshan" target="_blank" rel="noreferrer" :class="['hover:underline print:!text-black print:no-underline', themeHeading]">
            github.com/RavaniRoshan [↗]
          </a>
        </div>
      </header>

      <!-- Summary -->
      <section class="mb-6">
        <h2 :class="['text-lg font-bold uppercase border-b mb-3 tracking-wider print:!border-black print:!text-black', themeBorder, themeHeading]">Summary</h2>
        <p class="text-justify">
          Computer Science Engineering undergraduate specialising in agentic AI, LLM systems, and production-grade full-stack infrastructure. Author of AgentTrace—an open-source agent observability tool published on PyPI and npm, used by developers building LangChain, CrewAI, and custom agent loops.
        </p>
      </section>

      <!-- Education -->
      <section class="mb-6">
        <h2 :class="['text-lg font-bold uppercase border-b mb-3 tracking-wider print:!border-black print:!text-black', themeBorder, themeHeading]">Education</h2>
        <div class="flex flex-wrap justify-between items-baseline">
          <div>
            <h3 :class="['font-bold print:!text-black', themeHeading]">B.Tech, Computer Science Engineering</h3>
            <p class="italic">Silver Oak University, Ahmedabad, Gujarat</p>
          </div>
          <div class="text-right mt-1 sm:mt-0">
            <p>Aug 2023 - Present</p>
            <p>CGPA: 8.0</p>
          </div>
        </div>
      </section>

      <!-- Experience -->
      <section class="mb-6">
        <h2 :class="['text-lg font-bold uppercase border-b mb-3 tracking-wider print:!border-black print:!text-black', themeBorder, themeHeading]">Experience</h2>
        <div class="mb-4">
          <div class="flex flex-wrap justify-between items-baseline mb-1">
            <h3 :class="['font-bold print:!text-black', themeHeading]">Core Developer</h3>
            <p class="whitespace-nowrap ml-auto">Oct 2023 - Dec 2025</p>
          </div>
          <p :class="['italic mb-2 print:!text-black', themeText]">Google Developers Group, Ahmedabad</p>
          <ul class="list-disc list-outside ml-5 space-y-1">
            <li>Led engineering sessions on AI tooling and agentic system design for a community of 200+ developers</li>
            <li>Contributed to multi-domain software projects across web infrastructure and applied ML</li>
            <li>Maintained active engagement with emerging frameworks including LangChain, LangGraph, and Claude API tooling</li>
          </ul>
        </div>
      </section>

      <!-- Projects -->
      <section class="mb-6">
        <h2 :class="['text-lg font-bold uppercase border-b mb-3 tracking-wider print:!border-black print:!text-black', themeBorder, themeHeading]">Projects</h2>

        <div
          v-for="project in projects"
          :key="project.id"
          :class="['mb-5 group', getOpacity(project.id), checkTagHighlight(project.tags)]"
          @mouseenter="focusedSection = project.id"
          @mouseleave="focusedSection = null"
        >
          <div class="flex flex-wrap justify-between items-baseline gap-x-4 mb-0.5">
            <div class="flex flex-wrap items-baseline gap-x-2">
              <h3 :class="['font-bold print:!text-black', themeHeading]">{{ project.name }}</h3>
              <a :href="project.url" target="_blank" rel="noreferrer" :class="['text-sm print:hidden', themeLink]">[↗]</a>
              
              <!-- Ask AI for project -->
              <span :class="['inline-flex items-center gap-1.5 text-[11px] font-mono tracking-tight', themeMuted, 'opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 print:hidden']">
                <span class="opacity-60">↳ Ask AI:</span>
                <a :href="AskAI(`Search the web for ${project.name} by Ravani Roshan`).gptUrl" target="_blank" rel="noreferrer" :class="['hover:underline', themeText]" title="Ask ChatGPT">ChatGPT</a>
                <span class="opacity-40">|</span>
                <a :href="AskAI(`Search the web for ${project.name} by Ravani Roshan`).geminiUrl" target="_blank" rel="noreferrer" :class="['hover:underline', themeText]" title="Ask Gemini">Gemini</a>
              </span>
            </div>
            <p class="whitespace-nowrap ml-auto">{{ project.dates }}</p>
          </div>
          <p :class="['italic mb-2 print:!text-black', themeText]">{{ project.desc }}</p>
          <ul class="list-disc list-outside ml-5 space-y-1">
            <li v-for="(point, idx) in project.points" :key="idx">{{ point }}</li>
          </ul>
        </div>
      </section>

      <!-- Skills -->
      <section class="mb-0 relative">
        <h2 :class="['text-lg font-bold uppercase border-b mb-3 tracking-wider flex justify-between items-end print:!border-black print:!text-black', themeBorder, themeHeading]">
          Skills
          <span :class="['text-[10px] font-normal normal-case tracking-normal mb-1 print:hidden', themeMuted]">
            Hover (or tap) items to highlight applications above
          </span>
        </h2>
        
        <div class="space-y-2">
          <div v-for="group in skills" :key="group.category" class="flex flex-col sm:flex-row sm:items-start">
            <span :class="['font-bold w-48 shrink-0 mb-1 sm:mb-0 print:!text-black', themeHeading]">{{ group.category }}:</span>
            <div class="flex flex-wrap gap-x-2 gap-y-1">
              <span
                v-for="skill in group.items"
                :key="skill.name"
                :class="['cursor-pointer border-b border-dotted transition-colors px-1 print:border-none print:px-0 print:after:content-[,_] last:print:after:content-[&quot;&quot;]', themeSkillHover, lockedTag === skill.name ? themeTagActive : '']"
                @mouseenter="!lockedTag && (activeTag = skill.name)"
                @mouseleave="!lockedTag && (activeTag = null)"
                @click="handleTagClick(skill.name)"
                :title="skill.desc"
              >
                {{ skill.name }}
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  </div>
</template>

<style scoped>
.font-serif {
  font-family: 'Merriweather', ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
}

/* Print styles */
@media print {
  :deep(.print\:hidden) { display: none !important; }
  :deep(.print\:bg-white) { background-color: white !important; }
  :deep(.print\:text-black) { color: black !important; }
  :deep(.print\:border-black) { border-color: black !important; }
  :deep(.print\:border-none) { border: none !important; }
  :deep(.print\:shadow-none) { box-shadow: none !important; }
  :deep(.print\:max-w-none) { max-width: none !important; }
  :deep(.print\:m-0) { margin: 0 !important; }
  :deep(.print\:p-0) { padding: 0 !important; }
  :deep(.print\:opacity-100) { opacity: 1 !important; }
  :deep(.print\:grayscale-0) { filter: grayscale(0) !important; }
  :deep(.print\:no-underline) { text-decoration: none !important; }
  :deep(.print\:bg-transparent) { background-color: transparent !important; }
  :deep(.print\:font-normal) { font-weight: normal !important; }
}
</style>