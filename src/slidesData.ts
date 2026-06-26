import { Slide } from './types';

export const SLIDES_DATA: Slide[] = [
  {
    id: 1,
    title: "AI Fundamentals",
    subtitle: "From AI to Prompt Engineering",
    type: "title",
    bullets: [
      "Understanding AI, LLMs & Practical Business Applications",
      "Presented by Krunal Rana",
      "AI Engineer | Product Architect",
      "Worked on multiple AI products serving 1M+ users & Enterprise solutions"
    ],
    presenterNotes: "Hi everyone, my name is Krunal Rana. Today I'm not here to teach another software. I'm here to change the way you think. I want you to start thinking AI First in your career and daily life."
  },
  {
    id: 2,
    title: "About Me",
    subtitle: "Krunal Rana — AI Engineer & Product Architect",
    type: "about",
    bullets: [
      "🤖 AI Engineer with production-grade enterprise systems",
      "📦 Products serving over 1,000,000+ active users",
      "🤖 Startup Founder — Dhwani Agent (Voice AI)",
      "🎓 IIT Gandhinagar Part-Time Masters candidate",
      "🤖 AI Trainer at AhaGuru | Physics Wallah Group",
      "💼 Corporate AI Trainer — Gap2Growth"
    ],
    gridItems: [
      { title: "Dhwani Agent", desc: "Voice AI startup building low-latency conversational phone agents.", iconName: "MessageSquareText" },
      { title: "Enterprise Scaling", desc: "Built systems handling millions of users at Physics Wallah & AhaGuru.", iconName: "Cpu" },
      { title: "Deep Expertise", desc: "Conducting part-time Masters at IIT Gandhinagar focusing on neural nets.", iconName: "BrainCircuit" },
      { title: "Gap2Growth", desc: "Corporate trainer transforming legacy teams into AI-First execution powerhouses.", iconName: "Zap" }
    ],
    presenterNotes: "Today I'm not here to teach another software. I'm here to change the way you think. Think AI First."
  },
  {
    id: 3,
    title: "Why Should We Learn AI?",
    subtitle: "The Shift of Core Human Literacy",
    type: "timeline",
    timelineItems: [
      { label: "👴 Grandparents said", sublabel: "Learn English", desc: "Global communication skill to unlock international trade and corporate letters.", highlight: false },
      { label: "👨 Parents said", sublabel: "Learn Computers", desc: "Digital age literacy — spreadsheets, word processors, and emails.", highlight: false },
      { label: "🤖 Today", sublabel: "Learn AI", desc: "The future is AI-powered. Universal amplifier across every single industry, not just IT.", highlight: true }
    ],
    presenterNotes: "Look at how literacy has evolved. Our grandparents needed language to enter global commerce. Our parents needed computer skills. Today, knowing AI is no longer a luxury; it is the fundamental literacy of our generation. It touches every single sector, from legal and healthcare to coding and sales."
  },
  {
    id: 4,
    title: "Why Is Everyone Talking About AI?",
    subtitle: "AI is not magic. It is another technology revolution.",
    type: "grid",
    gridItems: [
      { title: "⚡ Fastest Adoption in History", desc: "ChatGPT reached 100M active users in just 2 months.", tags: ["Speed"] },
      { title: "🌍 Impacts Every Industry", desc: "Transforms Healthcare, Finance, Education, Manufacturing, and Sales simultaneously.", tags: ["Scope"] },
      { title: "🧠 Challenges Human Thinking", desc: "Not just raw mechanical automation — it is cognitive augmentation.", tags: ["Mind"] },
      { title: "💼 New Job Categories", desc: "Creating new roles daily like Prompt Engineers, AI Trainers, and LLM Architects.", tags: ["Careers"] }
    ],
    bullets: [
      "Every technological wave eliminated old jobs and created new ones. AI is no different.",
      "But it moves 10x faster than any previous technology revolution."
    ],
    presenterNotes: "AI is not magic. It is math, compute, and data. However, why is the hype so persistent? Because previous tools replaced physical action. This is the first technology in human history to directly augment thinking itself, moving 10x faster than any previous wave."
  },
  {
    id: 5,
    title: "Journey of Technology",
    subtitle: "We are living in the Generative AI era.",
    type: "timeline",
    timelineItems: [
      { label: "1960s & 1980s", sublabel: "Calculator & Computer", desc: "Moving from manual bookkeeping to deterministic computing machines in every office.", highlight: false },
      { label: "1990s & 2006", sublabel: "Internet & Cloud", desc: "Instant global connectivity followed by virtualized server power and databases.", highlight: false },
      { label: "2007 & 2012", sublabel: "Mobile & Machine Learning", desc: "Computers in every pocket, backed by standard predictive search and recommendation engines.", highlight: false },
      { label: "2022 Era", sublabel: "Generative AI", desc: "Active creative partners that write copy, code, synthesize voice, and sketch designs.", highlight: true },
      { label: "Future Horizon", sublabel: "Artificial General Intelligence (AGI)", desc: "Autonomous agents operating at or above human capability across all cognitive fields.", highlight: true }
    ],
    presenterNotes: "Each wave eliminated old jobs and created new ones. AI is no different — but it moves 10x faster. We went from calculators to connected networks, to mobile apps, and now we are in the Generative AI Era. The final destination is AGI."
  },
  {
    id: 6,
    title: "Why AI Is Different",
    subtitle: "Previous Tech Replaced Tasks — AI Augments Intelligence",
    type: "comparison",
    comparisons: [
      { label: "Cameras & Phones", left: "Replaced painting portraits", right: "Created modern photography and design", highlight: false },
      { label: "Typewriters & PCs", left: "Replaced manual typing and paper files", right: "Created digital workflows and word processing", highlight: false },
      { label: "Deterministic Tech", left: "Replaced manual math and Excel columns", right: "Created instantaneous ledger calculations", highlight: false },
      { label: "Generative AI", left: "Does not just replace manual physical labor", right: "Directly augments and challenges Human Thinking, Creativity, Communication, and Writing", highlight: true }
    ],
    bullets: [
      "Previous tech automated physical tasks or raw mechanical calculations.",
      "AI challenges cognitive abilities: creative writing, complex reasoning, and problem solving."
    ],
    presenterNotes: "When cameras were invented, portrait painters feared they would go extinct. Instead, the focus shifted to art direction. Generative AI is doing this on steroids. It challenges what makes us human: our writing, creativity, and communication."
  },
  {
    id: 7,
    title: "The AI Landscape",
    subtitle: "A Hierarchy of Intelligence",
    type: "landscape",
    bullets: [
      "Artificial Intelligence (AI): The broad field of machines simulating human cognitive behavior.",
      "Machine Learning (ML): Systems that learn patterns from historical datasets without explicit coding.",
      "Deep Learning: Neural networks with many layers — the core powerhouse of modern computer vision.",
      "Generative AI: Deep learning models designed to create novel text, code, audio, and video.",
      "LLMs & Agents: Language models and autonomous loops that execute real-world multi-step tasks."
    ],
    presenterNotes: "Think of this as concentric circles. AI is the broad vision. Machine Learning is the method. Deep learning uses neural nets. Generative AI creates things. LLMs represent language pattern matchers, and Agents are autonomous models with hands and tools."
  },
  {
    id: 8,
    title: "Important AI Terms",
    subtitle: "Know these to navigate the AI world",
    type: "grid",
    gridItems: [
      { title: "LLM", desc: "Large Language Model — the neural text brain behind systems like ChatGPT, Claude, and Gemini.", tags: ["Brain"] },
      { title: "Prompt Eng.", desc: "The art of communicating effectively with AI to get precise, high-value outcomes.", tags: ["Input"] },
      { title: "Context Eng.", desc: "Providing the model with the right background knowledge, reference files, and memory.", tags: ["Grounding"] },
      { title: "Diffusion", desc: "The generative technology behind pixel and vector image generators (Midjourney, DALL-E).", tags: ["Creative"] },
      { title: "AI Workflows", desc: "Automated sequences connecting multiple AI tasks and models together.", tags: ["Operations"] },
      { title: "AI Agents", desc: "AI systems capable of planning, browsing the web, and taking actions autonomously.", tags: ["Autonomy"] }
    ],
    presenterNotes: "Think of these terms as your survival guide. LLM is the brain. Prompt engineering is how you speak to it. Context engineering is what you give it to read. Diffusion handles images. Workflows automate, and Agents take actions. Know these to navigate the AI-first world."
  },
  {
    id: 9,
    title: "What is an LLM?",
    subtitle: "Large Language Models Explained Simply",
    type: "concept",
    bullets: [
      "Computers speak in binary code — raw 0s and 1s. LLMs bridge this gap by representing human language as mathematical coordinates.",
      "How Training Works: Raw Text Data → Tokenization → Pattern Learning (Books, Websites, Forums, Research Papers) → Neural Network → LLM Ready!",
      "Linguistic pattern matching: They do not 'think' in the human sense; they calculate statistical relationships in human speech."
    ],
    presenterNotes: "Underneath the hood, computers only know binary. An LLM works by translating human words into numbers—vectors in multidimensional space. By digesting massive amounts of web text, it maps out how human words connect statistically."
  },
  {
    id: 10,
    title: "Human Brain vs LLM",
    subtitle: "Predictive Pattern Matching in Action",
    type: "interactive-predict",
    bullets: [
      "📍 INTERACTIVE MOMENT — Ask your audience: 'Once upon ______'",
      "Most brains immediately predict 'Time' because our neural synapses have repeatedly heard that pattern from childhood.",
      "LLMs work on the exact same logic. They predict: Next Word → Next Word → Next Word."
    ],
    presenterNotes: "Let's do an interactive exercise with the audience. When I say: 'Once upon ______', what's the next word? Everyone says 'Time'. Why? Not because you thought about deep literature, but because your brain detected a pattern. LLMs do this exactly. They predict the statistically most probable next token based on their training."
  },
  {
    id: 11,
    title: "How LLMs Generate Responses",
    subtitle: "From your words to AI's answer",
    type: "flowchart",
    flowSteps: [
      { step: "1. Your Prompt", desc: "The text input you type containing your core question or instructions.", icon: "MessageSquareText" },
      { step: "2. Tokenization", desc: "Words are chopped up into numbers (tokens) that the mathematical model can process.", icon: "Database" },
      { step: "3. Transformer", desc: "The neural attention mechanism processes how words relate to each other in context.", icon: "Cpu" },
      { step: "4. Prediction", desc: "The model calculates probabilities and selects the next most likely token.", icon: "LineChart" },
      { step: "5. Response", desc: "The calculated tokens are decoded back into elegant, human-readable text.", icon: "Sparkles" }
    ],
    presenterNotes: "This entire process happens in milliseconds — billions of calculations per response. The prompt is tokenized, calculated by the Transformer's self-attention mechanism, predicted, and output as text."
  },
  {
    id: 12,
    title: "Prompt Engineering",
    subtitle: "The art of communicating with AI effectively.",
    type: "comparison",
    comparisons: [
      { label: "Strategy", left: "Vague instruction with zero boundaries", right: "Specific, structured command with clear parameters", highlight: false },
      { label: "📍 Weak Prompt", left: "'Write me a marketing email'", right: "Generic, unusable result. AI has no context, no audience, no brand voice — just random guesses.", highlight: false },
      { label: "📍 Strong Prompt", left: "'Write a 150-word marketing email for a SaaS tool that saves time on invoicing, targeting busy freelancers, with a CTA to start a free trial.'", right: "Specific, on-brand, high-fidelity email template ready to send immediately.", highlight: true }
    ],
    bullets: [
      "Better Questions + Better Context = Better Results.",
      "If you feed it generic prompts, you tap into its generic training. Be precise."
    ],
    presenterNotes: "Prompt engineering is simply learning how to collaborate. If you say 'write an email', you get a basic response because you gave no context. Tell it the word limit, target customer, core feature, and CTA—you get a production-ready output immediately."
  },
  {
    id: 13,
    title: "The Lawyer Analogy",
    subtitle: "Context makes all the difference.",
    type: "comparison",
    comparisons: [
      { label: "Consultation", left: "Asking India's top cyber lawyer a single-line question", right: "Giving them a full legal brief with timelines, values, and evidence", highlight: false },
      { label: "📍 Without Context", left: "'My account was hacked.'", right: "Generic Advice: 'Contact your bank, reset your password, and look for phishing emails.' (Useless in an emergency)", highlight: false },
      { label: "📍 With Full Context", left: "'My SBI account was hacked on 14th June. ₹45,000 was transferred. I have transaction screenshots. I need to file a cyber crime complaint in Gujarat.'", right: "Actionable Guidance: Specific Cyber Cell Ahmedabad contact, exact FIR draft format, and RBIMaster Circular chargeback quote.", highlight: true }
    ],
    bullets: [
      "AI is like India's top cyber crime lawyer: it knows everything, but cannot read your mind.",
      "Provide specific details, and you unlock its expert reasoning. Feed generic prompts, you get generic summaries."
    ],
    presenterNotes: "Imagine you are consulting the absolute best cyber lawyer in the country. If you walk in and say 'my account was hacked,' they will give you high-level advice you could find on Google. Give them timelines, transaction IDs, and exact legal questions, and they'll draft a solid filing. AI is identical. Tap into its expertise by giving it a deep brief."
  },
  {
    id: 14,
    title: "The CRTF Framework",
    subtitle: "One framework to rule better prompts.",
    type: "interactive-crtf",
    bullets: [
      "C - Context: What's the situation? What background does the AI need to know?",
      "R - Role: Who should the AI pretend to be? An expert advisor, copywriter, programmer?",
      "T - Task: What exactly do you need the AI to do? Be highly specific and action-oriented.",
      "F - Format: How should the AI deliver the answer? List, markdown table, JSON, or template?"
    ],
    presenterNotes: "Here is your takeaway formula. Memorize it: CRTF. Context, Role, Task, Format. If you include these four components in every major prompt, you will immediately get better results than 90% of other users. Let's see how this works in practice."
  },
  {
    id: 15,
    title: "CRTF in Action",
    subtitle: "The cyber crime complaint — CRTF applied",
    type: "interactive-crtf",
    bullets: [
      "Context [C]: My SBI account was hacked. ₹45,000 transferred without authorization on June 14th. I have screenshots and transaction IDs.",
      "Role [R]: You are India's top cyber crime lawyer specializing in banking fraud cases under IT Act 2000.",
      "Task [T]: Help me draft a formal complaint to file at the Cyber Crime Cell and send to SBI's fraud team.",
      "Format [F]: Provide: (1) Email to bank, (2) Complaint letter, (3) Evidence checklist, (4) Next steps timeline."
    ],
    presenterNotes: "Here is the exact mapping of CRTF. We feed the Context, set the Role as top cyber crime lawyer, specify the Task of drafting the complaint, and dictate the exact multi-part Format. The result is a perfect legally-informed response in seconds."
  },
  {
    id: 16,
    title: "Beyond Basic Prompting",
    subtitle: "CRTF is just the beginning.",
    type: "grid",
    gridItems: [
      { title: "Few-Shot Prompting", desc: "Show the AI 2-3 examples of high-quality output you want before asking for the result.", tags: ["Examples"] },
      { title: "Chain of Thought", desc: "Ask the AI to 'think step by step' aloud for complex, logical reasoning tasks.", tags: ["Reasoning"] },
      { title: "Role Prompting", desc: "Assign expert personas with clear educational boundaries for specialized domain answers.", tags: ["Persona"] },
      { title: "System Prompting", desc: "Set persistent, unyielding rules and safety criteria for entire sessions.", tags: ["Governance"] },
      { title: "Example-Based", desc: "Provide direct templates for input-output pairs to train AI on your exact corporate voice.", tags: ["Tone"] },
      { title: "Structured Output", desc: "Request output as strict JSON schemas, markdown tables, or XML tags for downstream automation.", tags: ["Data"] }
    ],
    presenterNotes: "CRTF is just your entry ticket. When you start building actual commercial software, you'll use advanced techniques. Few-shot prompting teaches by example. Chain of thought forces reasoning. Structured prompting with XML or JSON ensures predictable machine-readable responses."
  },
  {
    id: 17,
    title: "Context Engineering",
    subtitle: "The next evolution beyond prompting.",
    type: "hub-spoke",
    bullets: [
      "Siloed Enterprise Data: Sales deals, HR policies, Financial audits, and Developer wikis are locked in separate systems.",
      "Context Engineering = providing the LLM with structured databases, memories, and files at run-time.",
      "Instead of humans manual copying & pasting, the AI acts as a centralized corporate memory hub.",
      "This unlocks direct domain expertise without exposing private company keys to public model training."
    ],
    presenterNotes: "Prompt engineering is what you say to the model. Context engineering is what you put in the model's backpack so it has the right references. In a business, your sales team doesn't talk to dev, and HR files are locked away. Context engineering aggregates these sources, feeding the AI specific files, so it can answer with complete business context."
  },
  {
    id: 18,
    title: "AI Classifications",
    subtitle: "What can AI actually do?",
    type: "grid",
    gridItems: [
      { title: "📝 Text AI", desc: "Write & edit content, summarize logs, translate languages, draft emails. (ChatGPT, Claude, Gemini)", tags: ["Linguistic"] },
      { title: "🎤 Voice AI", desc: "Speech-to-text, text-to-speech, real-time audio phone agent calling. (Dhwani Agent, ElevenLabs)", tags: ["Aural"] },
      { title: "🖼 Vision AI", desc: "Generating icons, images, marketing videos, PDF layouts, and slide graphics. (DALL-E, Midjourney, Sora)", tags: ["Visual"] },
      { title: "🤖 AI Agents", desc: "Taking autonomous actions, web scraping, writing and running local code, calling APIs. (Claude Code, AutoGPT)", tags: ["Autonomous"] }
    ],
    presenterNotes: "AI has moved beyond simple text boxes. We now categorize AI by its input/output modalities (Text, Voice, Images, Video) and its operational capability—whether it is a chatbot or an Agent that can take real-world action like booking flights or placing calls."
  },
  {
    id: 19,
    title: "Business Use Cases",
    subtitle: "AI at work — across every industry.",
    type: "grid",
    gridItems: [
      { title: "HR Screening", desc: "Screening resumes, ranking candidates against specs. (80% time saved)", tags: ["Talent"] },
      { title: "Customer Support", desc: "Deploying 24/7 localized voice and chat bots. (60% cost reduction)", tags: ["Support"] },
      { title: "Sales & Marketing", desc: "Instant lead qualification and targeted campaign drafts. (3x more leads)", tags: ["Growth"] },
      { title: "Finance & Audits", desc: "Automating document extractions and report generation. (90% automated)", tags: ["Admin"] },
      { title: "Software Dev", desc: "Standardized code autocomplete and debugging tools. (55% faster coding)", tags: ["Code"] },
      { title: "Education & Tutor", desc: "Building responsive personal tutoring agents that adapt. (Personalized L&D)", tags: ["Training"] }
    ],
    presenterNotes: "These aren't hypothetical use cases; they are live today. Companies are cutting down support times by 80%, software teams are shipping code 40% faster, and HR personnel are screening thousands of resumes in minutes using standardized LLM workflows."
  },
  {
    id: 20,
    title: "Key Takeaways",
    subtitle: "What to remember from today",
    type: "text-highlight",
    bullets: [
      "💡 AI is quickly becoming a fundamental skill — like English or Computers were for previous generations.",
      "💡 Always understand core AI concepts before chasing individual, trendy software tools.",
      "💡 Master Prompt Engineering with the CRTF framework (Context, Role, Task, Format) for immediate high-value gains.",
      "💡 Think AI First: when a complex, repetitive task appears, ask yourself 'How can AI accelerate this?'",
      "💡 AI won't replace you. People using AI will replace people who don't. The future is collaborative."
    ],
    presenterNotes: "If there is one thing you take away today, let it be this: AI will not replace you. A person who understands how to collaborate with AI will replace the person who refuses to learn. Think AI-first, master CRTF, and start engineering context in your work."
  },
  {
    id: 21,
    title: "Thank You!",
    subtitle: "Questions & Discussion",
    type: "thank-you",
    bullets: [
      "Presented by Krunal Rana",
      "AI Engineer | Product Architect | AI Trainer",
      "Dhwani Agent (Voice AI) | gap2growth.in | IIT Gandhinagar",
      "Let's transition into our interactive Q&A session!"
    ],
    presenterNotes: "Thank you so much for your attention today. The slides, prompts, and frameworks are available for you to experiment with. I'd love to open the floor to any questions you have about LLMs, Prompt Engineering, or enterprise deployment."
  }
];
