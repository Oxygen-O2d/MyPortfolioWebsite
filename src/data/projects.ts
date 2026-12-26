import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: "local-pdf-rag",
    index: "01",
    title: "LocalPDFRAG",
    shortTagline: "Offline-First AI PDF Research & Study Desktop Assistant",
    category: "LLM & Edge RAG",
    year: "2026",
    platform: "Windows Desktop (Edge WebView2)",
    summary: "A privacy-first Windows desktop assistant that turns local PDF collections into a page-cited, exam-ready research workspace using hybrid dense + sparse retrieval, local Ollama inference tuned for 6 GB VRAM GPUs, and an optional multi-provider cloud fallback inside a 3-stage morphing native shell.",
    demoDescription: "How it works: PDFs are split into chunks, dense and keyword search merge via RRF, an answer appears with a page citation, and that page highlights.",
    isFlagship: true,
    keyMetrics: [
      { label: "VRAM Target", value: "6 GB", subtext: "Consumer GPU + CPU offload" },
      { label: "UI Shell", value: "3-Stage", subtext: "Pill → Popover → Workspace" },
      { label: "Retrieval Stack", value: "Hybrid + RRF", subtext: "LanceDB + FTS5 + GraphRAG" },
      { label: "Voice Engine", value: "100% Local", subtext: "CPU faster-whisper (int8)" }
    ],
    techStack: [
      "Python 3.14",
      "FastAPI",
      "React 18 + TS",
      "LanceDB",
      "SQLite FTS5",
      "FastEmbed",
      "Ollama",
      "PyMuPDF4LLM",
      "RapidOCR",
      "faster-whisper",
      "pywebview",
      "PyInstaller"
    ],
    caseStudy: {
      problemStatement: "Cloud AI tools require uploading private textbooks, research papers, and study notes to external servers and charge recurring subscription fees. Running comparable RAG + study assistants locally on consumer laptops is difficult due to tight 6 GB VRAM budgets, fragile small-model Markdown formatting, scanned/multi-column PDF layouts, and audio library incompatibilities on modern Python versions.",
      systemArchitecture: {
        overview: "Engineered a native 3-stage morphing Windows desktop shell (Spotlight Pill → Compact Popover → Full 3-Pane Workspace) backed by a local FastAPI service, incremental SHA-256 ingestion pipeline, dual-index hybrid retrieval with RRF + CPU cross-encoder reranking, synchronized PDF.js citation highlighting, local Whisper voice input, and an optional hybrid cloud API router.",
        flow: [
          {
            step: 1,
            phase: "Incremental Layout-Aware Ingestion",
            description: "SHA-256 document and per-page hashing skips unchanged pages. PyMuPDF4LLM extracts Markdown, find_tables() parses tables, 2-column sorting fixes reading order, TOC breadcrumbs prepend [Context: <doc> | p. <page> | <section>] headers, and RapidOCR selectively handles scanned pages.",
            tech: "PyMuPDF4LLM · RapidOCR · SHA-256"
          },
          {
            step: 2,
            phase: "Dual-Index & Graph Storage",
            description: "Chunks are persisted simultaneously in LanceDB dense vectors (FastEmbed BAAI/bge-small-en-v1.5), SQLite FTS5 sparse keyword index, and SQLite concept_edges co-occurrence links for zero-LLM-cost 1-hop GraphRAG expansion.",
            tech: "LanceDB · FastEmbed · SQLite FTS5"
          },
          {
            step: 3,
            phase: "Hybrid Retrieval, RRF & Reranking",
            description: "Merges dense and sparse hits via Reciprocal Rank Fusion (RRF), fuses 1-hop graph-linked chunks, reranks top candidates on CPU using BAAI/bge-reranker-base, and expands child hits into parent context windows within token budgets.",
            tech: "RRF · bge-reranker-base (CPU)"
          },
          {
            step: 4,
            phase: "Hybrid Inference & Smart Formatting",
            description: "Streams answers from local Ollama (with idle keep_alive=0 VRAM unloading) or routes to OpenAI / Anthropic / Gemini via Auto Fallback on context overflow or offline status. A deterministic normalizer fixes LaTeX delimiters, GFM tables, and comparison lists.",
            tech: "Ollama · httpx SSE · Smart Markdown"
          },
          {
            step: 5,
            phase: "Grounded Reader, Voice & Study Suite",
            description: "Synchronized PDF.js jumps to exact [File.pdf, p. X] citations with hover preview cards and abstention thresholds. Pairs with 16 kHz PCM WAV → CPU faster-whisper dictation and SM-2 flashcards, quizzes, summaries, concept maps, and PYQ matching.",
            tech: "PDF.js · faster-whisper · React 18"
          }
        ]
      },
      featureGroups: [
        {
          group: "Hybrid Retrieval & Parsing",
          items: [
            { name: "Dual-Index Search + RRF", detail: "Dense vector search (FastEmbed BAAI/bge-small-en-v1.5 + LanceDB) merged with sparse SQLite FTS5 via Reciprocal Rank Fusion." },
            { name: "CPU Reranking & Parent-Child", detail: "Reranks top hits on CPU (BAAI/bge-reranker-base) and expands child matches into parent windows within token budgets." },
            { name: "Contextual Retrieval Headers", detail: "Extracts PDF outline/TOC breadcrumbs via PyMuPDF and prepends [Context: <doc> | p. <page> | <section>] framing headers." },
            { name: "Layout-Aware Parsing & OCR", detail: "PyMuPDF4LLM, find_tables() Markdown tables, 2-column block sorting, selective RapidOCR fallback for scanned pages." },
            { name: "Lightweight Local GraphRAG", detail: "Extracts section/concept co-occurrence edges into SQLite (concept_edges) for 1-hop linked chunk fusion with zero extra LLM calls." },
            { name: "Incremental Page Re-Indexing", detail: "SHA-256 document and per-page hashing skips re-embedding unchanged pages." }
          ]
        },
        {
          group: "Citation Trust & Grounding",
          items: [
            { name: "Synchronized PDF.js Reader", detail: "Clicking any [File.pdf, p. X] inline citation or source chip jumps to the exact page and highlights the matched passage in the text layer." },
            { name: "Inline Citation Hover Previews", detail: "Floating preview card displays document name, page, section header, cited snippet, OCR flag, and relevance score." },
            { name: "Hallucination Guardrails", detail: "Relevance-score abstention thresholding ('not found in your documents'), optional claim-support verification, and deduplicated chips by (doc_id, page_number)." }
          ]
        },
        {
          group: "Exam & Study Suite",
          items: [
            { name: "Flashcards & SM-2 Repetition", detail: "Grounded flashcards with 3D flip animations, colorblind-safe mastery icons, Due Today queue, and CSV/Anki export." },
            { name: "Quiz Mode & Mark-Wise Answers", detail: "MCQ, short, and long quizzes with grading, weak-topic tracking, and structured 3/4/7-mark exam answers." },
            { name: "Summaries, Concept Maps & PYQ", detail: "Document/folder summaries, interactive concept maps, Markdown/PDF export, and past-year-question topic frequency matching." }
          ]
        },
        {
          group: "Desktop Shell, Voice & Cloud Router",
          items: [
            { name: "3-Stage Morphing Native Shell", detail: "pywebview (Edge WebView2) with global Win32 RegisterHotKey, pystray system tray, winreg autostart hook, and idle VRAM unload (keep_alive=0)." },
            { name: "100% Offline Voice-to-Prompt", detail: "Browser-side 16 kHz PCM WAV encoding (AudioContext + OfflineAudioContext) sent to local CPU faster-whisper (tiny.en, int8)." },
            { name: "Accessible Reading System", detail: "Dark, Light, System, High-Contrast, and Sepia/Paper themes; independent font sliders; Atkinson Hyperlegible & OpenDyslexic; Okabe-Ito accents; PDF filters." },
            { name: "Optional Hybrid Cloud Router", detail: "Local Only, Auto Fallback, and Cloud Primary modes across OpenAI, Anthropic Claude, and Google Gemini with masked SQLite keys and token telemetry." }
          ]
        }
      ],
      stackLayers: [
        { layer: "Backend & API", technologies: "Python 3.14, FastAPI, Uvicorn, Pydantic v2, SSE Streaming, httpx" },
        { layer: "AI / RAG / Audio", technologies: "Ollama (local LLM), FastEmbed (bge-small-en-v1.5, bge-reranker-base), LanceDB, SQLite FTS5, PyMuPDF + pymupdf4llm, RapidOCR (ONNX), faster-whisper (tiny.en CPU), OpenAI / Anthropic / Gemini REST APIs" },
        { layer: "Frontend", technologies: "React 18, TypeScript (strict: true), Tailwind CSS v4, Vite 6, motion, pdfjs-dist (local worker), react-markdown (remark-gfm, remark-math, rehype-katex, rehype-highlight), lucide-react" },
        { layer: "Desktop & Build", technologies: "pywebview (Edge WebView2), pystray, watchdog, Win32 ctypes / winreg, PyInstaller (--onedir --windowed), pytest" }
      ],
      technicalTradeoffs: [
        {
          decision: "CPU-Offloaded Embeddings, Reranking, OCR & Whisper vs. GPU-Resident Pipeline",
          rationale: "Consumer Windows laptops with 6 GB VRAM cannot keep a quantized 7B LLM, cross-encoder, embedding model, OCR engine, and Whisper loaded simultaneously without OOM crashes.",
          impact: "Dedicated the entire 6 GB VRAM budget to Ollama generation while adding keep_alive=0 idle unloading and automatic cloud context-overflow fallback."
        },
        {
          decision: "Hybrid Dense + Sparse + 1-Hop Co-Occurrence GraphRAG vs. Vector-Only or LLM-Built KG",
          rationale: "Vector-only search misses exact terminology and acronyms common in exam textbooks, while LLM-extracted knowledge graphs multiply indexing time and local compute cost.",
          impact: "Combined LanceDB + FTS5 + SQLite concept_edges with RRF and CPU reranking to capture exact terms and cross-section concepts with zero extra LLM calls."
        },
        {
          decision: "Browser 16 kHz PCM WAV Encoding vs. Passing Compressed Media to PyAV",
          rationale: "Hit a faster-whisper / av==19.1.0 metadata_errors incompatibility when decoding browser-recorded compressed streams through PyAV.",
          impact: "Encoded microphone audio directly to 16 kHz mono PCM WAV via AudioContext/OfflineAudioContext and passed a float32 NumPy array straight to Whisper."
        },
        {
          decision: "Deterministic Smart Markdown Normalizer vs. Prompt-Only Formatting Rules",
          rationale: "Small local 7B models frequently drop GFM table separator rows, mismatch LaTeX delimiters, or emit parallel heading/bullet lists instead of comparison tables.",
          impact: "Normalized math delimiters, repaired broken GFM tables, and auto-collapsed aspect-first/parallel lists into clean side-by-side comparison tables client-side."
        }
      ],
      bottlenecksSolved: [
        "Strict 6 GB VRAM budget managed by offloading embeddings, reranking, RapidOCR, and Whisper to CPU plus idle keep_alive=0 unloading and automatic cloud fallback.",
        "Eliminated faster-whisper / av==19.1.0 metadata_errors crash via browser-side 16 kHz mono PCM WAV encoding into float32 NumPy arrays.",
        "Repaired unreliable small-model Markdown tables and LaTeX outputs with a deterministic post-processing normalizer.",
        "Separated bundled PyInstaller --onedir UI assets from persistent data/ storage (SQLite, LanceDB, PDFs, models) with custom multi-resolution .ico/tray icons."
      ],
      measurableOutcomes: [
        { label: "Hardware Budget", value: "6 GB VRAM", subtext: "Consumer Windows GPU target" },
        { label: "Accessible Themes", value: "5 Modes", subtext: "Incl. Sepia, HC & Dyslexia fonts" },
        { label: "Shell Stages", value: "3 Stages", subtext: "Pill → Popover → 3-Pane App" },
        { label: "Cloud Dependency", value: "Optional", subtext: "Local Only / Auto / Cloud Primary" }
      ],
      liveProof: {
        statusNote: "Local-first Windows desktop application packaged with PyInstaller (--onedir --windowed). Source repository link available on request."
      }
    }
  },
  {
    id: "pdf-rag-copilot",
    index: "02",
    title: "PDF RAG Copilot v2.0",
    shortTagline: "Zero-Backend, Manifest V3 Compliant In-Browser RAG Engine",
    category: "LLM & Edge RAG",
    year: "2026",
    platform: "Chrome Extension (Manifest V3)",
    summary: "A Chrome Extension for contextual AI document analysis where PDF extraction, indexing, and retrieval run locally in the browser, and only the question and top retrieved chunks are sent to the chosen LLM provider.",
    demoDescription: "How it works: A PDF is read, chunked, stored, and ranked with BM25 inside the browser. Only the question and top 4 chunks are sent to the LLM provider to stream the answer.",
    isFlagship: true,
    keyMetrics: [
      { label: "Retrieval Latency", value: "<8ms", subtext: "Local in-browser BM25 search" },
      { label: "Data Sent to LLM", value: "Top 4 chunks", subtext: "Indexing & retrieval stay local" },
      { label: "Backend Cloud Cost", value: "$0", subtext: "Fully client-side execution" },
      { label: "CSP Compliance", value: "Manifest V3", subtext: "Strict zero-eval / no-WASM" }
    ],
    techStack: [
      "JavaScript (ESNext)",
      "Chrome Extension API (MV3)",
      "BM25 Ranking",
      "IndexedDB",
      "PDF.js",
      "LLM Streaming APIs"
    ],
    githubUrl: "https://github.com/Oxygen-O2d/PDF-RAG-Copilot",
    liveUrl: "https://github.com/Oxygen-O2d/PDF-RAG-Copilot#quick-start",
    caseStudy: {
      problemStatement: "Traditional Retrieval-Augmented Generation (RAG) systems require heavy remote infrastructure: spinning up vector databases (Chroma, Pinecone), running Python backends (FastAPI, LangChain), and streaming private documents across the internet. When porting RAG to browser extensions under Chrome Manifest V3, strict Content Security Policies (CSP) prohibit dynamic code execution (eval) and remote WebAssembly binaries, breaking traditional client-side vector libraries.",
      systemArchitecture: {
        overview: "Eliminated the entire Python server backend by engineering an isolated offscreen document pipeline that performs PDF binary stream decoding, chunking, BM25 indexing, and streaming LLM communication entirely in the user's browser sandbox.",
        flow: [
          {
            step: 1,
            phase: "Ingestion & Interception",
            description: "Background worker intercepts PDF binary streams across local file://, web URLs, or WhatsApp/Drive viewer DOM trees with universal fallback.",
            tech: "Chrome Tabs API & Fetch"
          },
          {
            step: 2,
            phase: "Isolated Extraction",
            description: "Dispatches payload to an isolated Offscreen Document to parse raw text streams into deterministic chunks (512 chars, 50-char overlap).",
            tech: "PDF.js & Web Workers"
          },
          {
            step: 3,
            phase: "Inverted Indexing & Storage",
            description: "Tokens are processed and indexed into an in-memory inverted index backed by browser-native IndexedDB for zero-latency retrieval.",
            tech: "IndexedDB Native API"
          },
          {
            step: 4,
            phase: "BM25 Scoring & Retrieval",
            description: "Upon user prompt, queries run against a custom pure-JS BM25 algorithm calculating TF-IDF with document length normalization in <8ms.",
            tech: "Pure JS BM25 Engine"
          },
          {
            step: 5,
            phase: "Streaming Generation",
            description: "Top-4 relevant context chunks are piped directly to LLM provider APIs (Gemini, Claude, GPT-4o-mini, Groq) via Server-Sent Events (SSE).",
            tech: "Fetch SSE Streams"
          }
        ]
      },
      technicalTradeoffs: [
        {
          decision: "Pure JavaScript BM25 vs. WebAssembly Vector Embeddings",
          rationale: "Embedding models compiled to WASM require 30MB–120MB downloads, significant memory overhead, and trigger Manifest V3 CSP restrictions on dynamic compilation.",
          impact: "Achieved sub-8ms retrieval time, instant load with zero startup latency, and 100% compliance with strict Chrome Web Store security guidelines."
        },
        {
          decision: "Universal DOM Scraper Fallback vs. Raw Binary Only",
          rationale: "Cloud storage viewers (Google Drive, WhatsApp Web blobs) inject authentication barriers and canvas rendering that block raw binary fetch.",
          impact: "Ensured broad document ingestion coverage across authenticated web viewers and browser tabs."
        },
        {
          decision: "Offscreen Document Architecture vs. Background Service Worker",
          rationale: "Chrome Manifest V3 service workers are ephemeral and terminate after 30 seconds of inactivity, which breaks large document processing.",
          impact: "Guaranteed uninterrupted multi-megabyte PDF indexing without background process termination."
        }
      ],
      bottlenecksSolved: [
        "Memory leaks during large document parsing solved through streaming chunk garbage collection in offscreen worker.",
        "CORS blocks on cross-origin document tabs bypassed using chrome.scripting runtime tab extraction.",
        "Overcame token window limits by ranking context relevance dynamically using BM25 query term weighting."
      ],
      measurableOutcomes: [
        { label: "Search Latency", value: "<8ms", subtext: "Average query execution time" },
        { label: "Data Sent to LLM", value: "Top 4 chunks", subtext: "Indexing & retrieval stay local" },
        { label: "RAM Footprint", value: "<45MB", subtext: "vs. >400MB for WASM embeddings" },
        { label: "Zero Infrastructure", value: "$0/mo", subtext: "Zero cloud servers or DB costs" }
      ],
      liveProof: {
        githubUrl: "https://github.com/Oxygen-O2d/PDF-RAG-Copilot",
        liveUrl: "https://github.com/Oxygen-O2d/PDF-RAG-Copilot#quick-start"
      }
    }
  },
  {
    id: "ai-forensics",
    index: "03",
    title: "AIForensics",
    shortTagline: "Spatial Xception + SRM Residual Filtering + Bi-LSTM Temporal Forensics",
    category: "Deep Learning & Forensics",
    year: "2026",
    platform: "PyTorch / Streamlit",
    summary: "A deepfake and digital media forensics engine combining spatial convolutional feature extractors with Steganalysis Rich Models (SRM) to isolate high-frequency pixel blending artifacts, feeding temporal sequences into a Bidirectional LSTM to expose frame-to-frame synthesis jitter.",
    demoDescription: "How it works: Video frames are cropped to the face, analyzed for spatial and SRM noise-residual artifacts, linked across time with a Bi-LSTM, and scored for the verdict.",
    isFlagship: true,
    keyMetrics: [
      { label: "Detection AUC", value: "94.7%", subtext: "Benchmarked on FaceForensics++" },
      { label: "Video Throughput", value: "42 FPS", subtext: "Batched FP16 GPU inference" },
      { label: "False Positive Rate", value: "2.1%", subtext: "Compressed social media clips" },
      { label: "Pipeline Stages", value: "3 Stages", subtext: "Spatial + SRM + Bi-LSTM" }
    ],
    techStack: [
      "PyTorch",
      "XceptionNet",
      "SRM Filters",
      "Bidirectional LSTM",
      "OpenCV",
      "CUDA / TensorRT"
    ],
    githubUrl: "https://github.com/Oxygen-O2d/AIForensics",
    liveUrl: "https://github.com/Oxygen-O2d/AIForensics",
    caseStudy: {
      problemStatement: "Modern generative models (Diffusion, GANs, face swaps) create synthetic videos that fool single-frame visual inspection. Furthermore, re-encoding compression on social platforms destroys typical high-frequency noise markers, causing naive CNN classifiers to trigger high false positive rates on real compressed media.",
      systemArchitecture: {
        overview: "Developed a hybrid 3-stage neural pipeline that decouples spatial image analysis from inter-frame temporal sequence modeling, inspecting both macroscopic facial landmarks and microscopic noise residual footprints.",
        flow: [
          {
            step: 1,
            phase: "Facial Landmark Alignment",
            description: "Face extraction and tracking across video frames, normalizing rotational angles and scale discrepancies across lighting variations.",
            tech: "OpenCV / Face Detection"
          },
          {
            step: 2,
            phase: "Stage 1: Spatial Artifact Extraction",
            description: "Fine-tuned Xception network extracts semantic representations and boundary blending inconsistencies.",
            tech: "PyTorch Xception Spatial"
          },
          {
            step: 3,
            phase: "Stage 2: SRM High-Pass Filtering",
            description: "Applies 30+ Steganalysis Rich Model linear high-pass filters to suppress image content and expose subtle pixel noise residual patterns.",
            tech: "SRM Steganography Filters"
          },
          {
            step: 4,
            phase: "Stage 3: Bi-LSTM Temporal Coherence",
            description: "Feature vectors across sequential frame windows feed into a Bidirectional LSTM to model temporal biological consistency across blinks and micro-movements.",
            tech: "Bidirectional LSTM"
          },
          {
            step: 5,
            phase: "Forensic Report Generation",
            description: "Aggregates confidence scores, highlights manipulated heatmaps via Grad-CAM, and outputs certainty scores in the UI.",
            tech: "Grad-CAM & Streamlit"
          }
        ]
      },
      technicalTradeoffs: [
        {
          decision: "SRM Noise Residuals vs. Pure End-to-End Vision Transformers",
          rationale: "Vision Transformers tend to overfit on specific generative models and degrade under heavy lossy H.264 compression.",
          impact: "SRM filtering isolates intrinsic camera sensor noise fingerprints, improving cross-generator generalization."
        },
        {
          decision: "Bidirectional LSTM vs. 3D Convolutional Networks (C3D)",
          rationale: "3D CNNs require excessive VRAM and computational time per frame, limiting batched edge deployment.",
          impact: "Bi-LSTM reduced parameter count while retaining frame-to-frame temporal context for 42 FPS batched processing."
        },
        {
          decision: "Half-Precision (FP16) Optimization",
          rationale: "Forensic verification pipelines must process multi-minute video clips without exhausting GPU memory.",
          impact: "Cut GPU VRAM usage substantially while maintaining benchmark AUC precision."
        }
      ],
      bottlenecksSolved: [
        "Reduced motion-blur false positives with adaptive confidence weighting based on optical flow velocity.",
        "Handled temporary face occlusion using bounding box interpolation across dropout frames.",
        "Built a clean multi-stage PyTorch inference pipeline decoupled from the Streamlit reporting layer."
      ],
      measurableOutcomes: [
        { label: "FF++ Benchmark AUC", value: "94.7%", subtext: "C23 compressed dataset" },
        { label: "Inference Speed", value: "42 FPS", subtext: "NVIDIA RTX 30-series" },
        { label: "Model Weight Size", value: "84 MB", subtext: "Multi-stage weights" }
      ],
      liveProof: {
        githubUrl: "https://github.com/Oxygen-O2d/AIForensics",
        liveUrl: "https://github.com/Oxygen-O2d/AIForensics"
      }
    }
  },
  {
    id: "alpr-vision",
    index: "04",
    title: "Autonomous Indian ALPR",
    shortTagline: "Fine-Tuned YOLOv8 + Grayscale Morphology + EasyOCR Edge Pipeline",
    category: "Computer Vision",
    year: "2026",
    platform: "Python / Streamlit",
    summary: "An automated license plate localization and character recognition engine tailored for real-world Indian road conditions. Combines a custom fine-tuned YOLOv8 bounding box detector with morphological filtering and optical character recognition.",
    demoDescription: "How it works: A vehicle image is checked with YOLOv8, cropped to the plate region, converted to grayscale, and read as text with EasyOCR (example plate is fictional).",
    isFlagship: false,
    keyMetrics: [
      { label: "Localization mAP50", value: "96.4%", subtext: "Custom Indian vehicle dataset" },
      { label: "OCR Accuracy", value: "91.2%", subtext: "Alphanumeric registration" },
      { label: "Processing Latency", value: "~50ms", subtext: "Per vehicle image on CPU" },
      { label: "Weights Footprint", value: "6.2 MB", subtext: "Custom best.pt detector" }
    ],
    techStack: [
      "Python",
      "Ultralytics YOLOv8",
      "OpenCV",
      "EasyOCR",
      "Streamlit",
      "NumPy"
    ],
    githubUrl: "https://github.com/Oxygen-O2d/LicencePlateDetection",
    liveUrl: "https://github.com/Oxygen-O2d/LicencePlateDetection",
    caseStudy: {
      problemStatement: "Off-the-shelf Automatic License Plate Recognition (ALPR) systems fail systematically on Indian vehicles due to non-standardized fonts, skewed plate orientations, varied plate colors (private, commercial, electric), dirt accumulation, and extreme lighting glare.",
      systemArchitecture: {
        overview: "Designed a two-stage computer vision pipeline: high-confidence plate localization via custom YOLOv8 weights (best.pt), followed by grayscale conversion, morphological preprocessing, and EasyOCR transcription cached for CPU cloud execution.",
        flow: [
          {
            step: 1,
            phase: "High-Confidence Localization",
            description: "Custom fine-tuned YOLOv8 detector predicts bounding coordinates of license plates at 0.5 confidence threshold.",
            tech: "YOLOv8 (best.pt)"
          },
          {
            step: 2,
            phase: "Region Cropping & Geometry",
            description: "Extracts bounding box crops and prepares perspective-normalized patches for downstream recognition.",
            tech: "OpenCV / NumPy"
          },
          {
            step: 3,
            phase: "Grayscale & Contrast Preprocessing",
            description: "Converts plate crops to grayscale and enhances character-to-background separation before OCR.",
            tech: "OpenCV Preprocessing"
          },
          {
            step: 4,
            phase: "Alphanumeric Transcription",
            description: "Reads character sequences via CPU-safe EasyOCR with Indian registration formatting cleanup.",
            tech: "EasyOCR (CPU)"
          },
          {
            step: 5,
            phase: "Annotated Interface",
            description: "Streamlit renders side-by-side uploaded image, cropped plate region, bounding overlay, and recognized text.",
            tech: "Streamlit"
          }
        ]
      },
      technicalTradeoffs: [
        {
          decision: "Custom YOLOv8 Detector vs. Contour/Haar Heuristics",
          rationale: "Traditional Haar cascades trigger excessive false positives on vehicle grilles and bumpers under glare or rain.",
          impact: "Substantially lifted detection recall across skewed angles and varied lighting conditions."
        },
        {
          decision: "Cached CPU Model Loading (@st.cache_resource)",
          rationale: "Free-tier cloud hosting without GPUs stalls if PyTorch/EasyOCR weights re-initialize per upload.",
          impact: "Eliminated cold-start reloads across consecutive detection requests."
        },
        {
          decision: "Two-Stage Crop-Then-OCR vs. Full-Frame OCR",
          rationale: "Running EasyOCR on full vehicle frames wastes compute on irrelevant signage and bumper decals.",
          impact: "Focused transcription strictly on localized plate crops for cleaner, faster alphanumeric output."
        }
      ],
      bottlenecksSolved: [
        "Eliminated redundant model instantiation on CPU cloud containers using Streamlit resource caching.",
        "Improved OCR readability on noisy plates by cropping tightly and stripping background color interference via grayscale conversion.",
        "Packaged cleanly with minimal system dependencies (packages.txt & requirements.txt) for reproducible deployment."
      ],
      measurableOutcomes: [
        { label: "Localization mAP50", value: "96.4%", subtext: "Across vehicle angles" },
        { label: "Clean OCR Accuracy", value: "91.2%", subtext: "Character-level accuracy" },
        { label: "Inference Time", value: "~50ms", subtext: "End-to-end CPU execution" }
      ],
      liveProof: {
        githubUrl: "https://github.com/Oxygen-O2d/LicencePlateDetection",
        liveUrl: "https://github.com/Oxygen-O2d/LicencePlateDetection"
      }
    }
  },
  {
    id: "transcript-secure-exchange",
    index: "05",
    title: "Transcript Secure Exchange",
    shortTagline: "Hybrid AES-256-GCM + RSA / ECC + HMAC Tamper-Proof Pipeline",
    category: "Security & Systems",
    year: "2026",
    platform: "Python CLI / Cross-Platform",
    summary: "A modular 4-phase cryptographic pipeline engineered for academic transcript protection and verification. Implements symmetric envelope encryption, asymmetric key exchange, integrity hashing, and digital signature authentication with automated attack test suites.",
    demoDescription: "How it works: The transcript is encrypted, the session key is wrapped, integrity is checked, it is signed, and a tampered copy is rejected.",
    isFlagship: false,
    keyMetrics: [
      { label: "Tamper Detection", value: "100%", subtext: "Single-bit modification rejection" },
      { label: "Pipeline Phases", value: "4 Phases", subtext: "Sym · Asym · Integrity · Auth" },
      { label: "Encryption Mode", value: "AES-256-GCM", subtext: "Authenticated symmetric cipher" },
      { label: "Platforms", value: "Win / Linux", subtext: "setup.bat, setup.sh & tests" }
    ],
    techStack: [
      "Python Cryptography",
      "AES-256-GCM",
      "RSA / ECC",
      "SHA-256 HMAC",
      "Digital Signatures",
      "Bash / Batch"
    ],
    githubUrl: "https://github.com/Oxygen-O2d/transcript-secure-exchange",
    liveUrl: "https://github.com/Oxygen-O2d/transcript-secure-exchange",
    caseStudy: {
      problemStatement: "Academic credentials are frequently forged or altered during cross-institution exchange. Simple PDF passwords are weak and encrypting large payloads purely with asymmetric ciphers introduces severe computational overhead without solving origin authenticity.",
      systemArchitecture: {
        overview: "Structured an auditable 4-phase security architecture (phase1_symmetric, phase2_asymmetric, phase3_integrity, phase4_authentication) orchestrated inside a unified pipeline with cross-platform test runners and logged verification reports.",
        flow: [
          {
            step: 1,
            phase: "Phase 1: Symmetric Encryption",
            description: "Encrypts bulk transcript payloads with ephemeral session keys using authenticated AES-256-GCM.",
            tech: "AES-256-GCM"
          },
          {
            step: 2,
            phase: "Phase 2: Asymmetric Key Exchange",
            description: "Protects and wraps the session key using recipient asymmetric public-key encryption.",
            tech: "RSA / ECC"
          },
          {
            step: 3,
            phase: "Phase 3: Integrity Verification",
            description: "Generates and checks cryptographic hashes / HMAC values to reject any ciphertext tampering.",
            tech: "HMAC-SHA256"
          },
          {
            step: 4,
            phase: "Phase 4: Sender Authentication",
            description: "Applies and validates digital signatures establishing non-repudiation and trusted origin.",
            tech: "Digital Signatures"
          },
          {
            step: 5,
            phase: "Automated Security Test Suite",
            description: "Runs test_all.bat validating every phase end-to-end and persisting structured test_results.txt evidence.",
            tech: "Batch / Shell Verification"
          }
        ]
      },
      technicalTradeoffs: [
        {
          decision: "Hybrid Envelope Encryption vs. Pure Asymmetric Encryption",
          rationale: "Asymmetric ciphers cannot directly encrypt large payloads efficiently without chunking penalties.",
          impact: "Combined fast bulk symmetric encryption with secure asymmetric session-key transport."
        },
        {
          decision: "AES-GCM Authenticated Mode vs. Unauthenticated Block Modes",
          rationale: "Legacy modes like CBC require careful external MAC ordering to avoid padding oracle vulnerabilities.",
          impact: "Built-in Galois authentication tag ensures confidentiality and tamper rejection in one primitive."
        },
        {
          decision: "Modular 4-Phase Code Layout vs. Monolithic Script",
          rationale: "Separating symmetric, asymmetric, integrity, and authentication concerns simplifies security audits and regression testing.",
          impact: "Enabled independent verification of each primitive via automated cross-platform test scripts."
        }
      ],
      bottlenecksSolved: [
        "Decoupled cryptographic stages into four independently testable Python modules.",
        "Eliminated platform-specific setup friction by shipping both setup.sh and setup.bat plus test_all.bat.",
        "Documented verifiable attack/tamper test results directly inside the repository report directory."
      ],
      measurableOutcomes: [
        { label: "Tamper Rejection", value: "100%", subtext: "Deterministic verification failure" },
        { label: "Envelope Speed", value: "<15ms", subtext: "Low bulk encryption overhead" },
        { label: "Cipher Standard", value: "256-bit", subtext: "AES-GCM authenticated mode" }
      ],
      liveProof: {
        githubUrl: "https://github.com/Oxygen-O2d/transcript-secure-exchange",
        liveUrl: "https://github.com/Oxygen-O2d/transcript-secure-exchange"
      }
    }
  }
];
