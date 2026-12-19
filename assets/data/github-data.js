// Verified GitHub, Dissertation, Module, and Credential dataset
window.PORTFOLIO_DATA = {
  "username": "ay2415",
  "name": "Aashrith Sai Yamsani",
  "avatar_url": "https://avatars.githubusercontent.com/u/129343778?v=4",
  "html_url": "https://github.com/ay2415",
  "public_repos": 31,
  "hidden_repos": [
    "au-final",
    "ay2415",
    "ay2415.github.io",
    "calculator",
    "countdown-timer",
    "dairy-operations",
    "deep-learning-project-using-openmv-device",
    "ecommerce-fnb",
    "ehub-",
    "ehubrr",
    "gesture-recognition",
    "login",
    "mlrit-e-canteen",
    "oibsip",
    "python-",
    "qrcode-generator-using-python",
    "temperature-converter",
    "text-to-speech-converter-using-python",
    "tgproperty",
    "url-shortener",
    "zysec",
    "zysec-ai"
  ],
  "language_totals": {
    "Python": 987087,
    "Bicep": 8574,
    "Dockerfile": 3467,
    "Makefile": 1307,
    "JavaScript": 461812,
    "HTML": 112120,
    "CSS": 11760,
    "Jupyter Notebook": 3591878,
    "Dart": 16318,
    "CMake": 8744,
    "C++": 4061,
    "Swift": 1637,
    "C": 691,
    "Kotlin": 128,
    "Objective-C": 38,
    "SCSS": 21335,
    "Batchfile": 87
  },
  "repos": [
    {
      "name": "organiclink",
      "title": "OrganicLink \u2014 Computer Vision Marketplace and Quality Arbitration Platform",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE",
        "Data & Analytics"
      ],
      "featured": true,
      "badge": "M.Eng dissertation \u00b7 University of Limerick",
      "summary": "Irish organic produce marketplace where dispatch and delivery photos are graded by the same model; if quality drops beyond a 10% tolerance, payment is held in-system and the order is flagged for negotiation or dispute.",
      "problem": "When farms sell organic produce online, buyers cannot inspect freshness prior to delivery, causing disputes over transit variance.",
      "solution": "Multi-head ResNet-18 (14 produce classes + fresh/defect heads) fused with OpenCV HSV colour metrics at 80:20 weighting, leakage-free splits across 46,867 audited images, two-stage YOLOv8 bulk grading, explicit order state machine, JWT role-based access, QR traceability passports, PDF invoices, and insert-only audit log.",
      "highlights": [
        "Multi-head ResNet-18 (14 produce classes + fresh/defect heads) fused with OpenCV HSV colour metrics at 80:20 weighting, served by a singleton PyTorch inference engine: 96.8% product classification and 98.3% quality grading on a held-out test set.",
        "Audited 46,867 images with perceptual hashing; 16,267 near-duplicates (34.7%) isolated into a grouped train/test split, and a third dataset rejected at 61.8% contamination, so reported accuracy is leakage-free.",
        "Two-stage YOLOv8 bulk grading (whole-image mismatch pre-check, IoU filtering at 0.5, 0.95 central crop shrinkage, per-item grading), explicit order state machine, JWT role-based access, QR traceability passports, PDF invoices, insert-only audit log."
      ],
      "metrics": [
        "96.8% species accuracy",
        "98.3% grading accuracy",
        "46,867 images audited",
        "10% tolerance hold"
      ],
      "tags": [
        "FastAPI (17 routers)",
        "React",
        "TypeScript",
        "PyTorch",
        "YOLOv8",
        "OpenCV",
        "SQLAlchemy",
        "PostgreSQL",
        "Docker",
        "Azure"
      ],
      "language": "Python",
      "languages": {
        "Python": 274554,
        "JavaScript": 221185,
        "Dockerfile": 911,
        "HTML": 700,
        "CSS": 489
      },
      "total_bytes": 497839,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/organiclink",
      "homepage": null,
      "created_at": "2026-07-22T21:45:38Z",
      "updated_at": "2026-09-15T10:05:02Z",
      "pushed_at": "2026-11-25T11:27:25Z"
    },
    {
      "name": "sentinel-aml",
      "title": "SentinelAML \u2014 Multi-Agent AML Triage and Regulatory RAG Platform",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE",
        "Data & Analytics"
      ],
      "featured": true,
      "badge": "Financial Crime AI \u00b7 Compliance & Verification",
      "summary": "Calibrated XGBoost and Isolation Forest alert ranking (0.976 PR-AUC, 91.7% recall, 0 false positives at threshold) routing 73.7% of synthetic alerts, paired with hybrid pgvector/BM25 regulatory RAG (0.903 Recall@5) and a verified 5-stage multi-agent investigation workflow (100% task success across 160 alerts).",
      "problem": "Compliance teams face overwhelming false-positive transaction alerts and require auditable, deterministic policy verification rather than unverified LLM summaries.",
      "solution": "Built a FastAPI decision platform combining calibrated XGBoost + Isolation Forest triage, hybrid PostgreSQL (pgvector) + BM25 + cross-encoder RAG, a 5-stage verified multi-agent investigation workflow, RBAC, PII redaction, hash-chained audit logs, OpenTelemetry, Prometheus, and Azure deployment manifests.",
      "highlights": [
        "Calibrated ML Risk Ranking: Calibrated XGBoost + Isolation Forest triage achieving 0.976 PR-AUC (vs. 0.958 logistic regression baseline) and 91.7% recall with 0 false positives at the selected threshold.",
        "False-Positive Workload Reduction: Automated risk-tiering policy safely routing 73.7% of synthetic alerts to lighter review queues.",
        "Hybrid Regulatory RAG Pipeline: PostgreSQL (pgvector) dense embeddings + BM25 sparse search + cross-encoder reranking reaching 0.903 Recall@5 across compliance policies.",
        "Multi-Agent Investigation & Verification: 5-stage workflow (triage, evidence gathering, policy research, investigation, reporting) achieving 100% task success across 160 held-out workflow alerts with deterministic claim checks and human-in-the-loop approval gates (0 unauthorised actions).",
        "Enterprise Security, Auditability & Observability: RBAC, multi-tenant isolation, PII redaction, prompt-injection guards, hash-chained immutable audit logs, OpenTelemetry tracing, Prometheus metrics, and Azure manifests."
      ],
      "metrics": [
        "0.976 PR-AUC / 91.7% recall",
        "73.7% alert workload cut",
        "0.903 RAG Recall@5",
        "100% across 160 alerts"
      ],
      "tags": [
        "Python",
        "XGBoost",
        "Isolation Forest",
        "FastAPI",
        "PostgreSQL (pgvector)",
        "BM25",
        "OpenTelemetry",
        "Prometheus",
        "Azure"
      ],
      "language": "Python",
      "languages": {
        "Python": 376572,
        "Bicep": 8574,
        "Dockerfile": 1654,
        "Makefile": 1307
      },
      "total_bytes": 388107,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/sentinel-aml",
      "homepage": null,
      "created_at": "2026-03-04T20:10:15Z",
      "updated_at": "2026-10-03T16:13:55Z",
      "pushed_at": "2026-10-03T16:13:51Z"
    },
    {
      "name": "LiveScribe_AI",
      "title": "LiveScribe AI \u2014 Real-Time Meeting Intelligence",
      "role": "SDE",
      "roles": [
        "AI & ML",
        "SDE"
      ],
      "featured": true,
      "badge": "GenAI \u00b7 WebSockets \u00b7 Hybrid Audio & RAG",
      "summary": "Low-latency WebSocket audio streaming to Whisper / Faster-Whisper (320 ms latency, 5.8% WER), pyannote speaker diarisation (91.4% accuracy, up to 6 speakers), FastAPI LLM summarisation (~75% note-taking reduction), and PostgreSQL pgvector RAG (< 180 ms, 0.89 Recall@5) across 25+ concurrent streams.",
      "problem": "Multi-speaker video calls lose attribution and action items, while manual note-taking across 45-minute meetings slows down execution.",
      "solution": "Containerised FastAPI WebSocket streaming backend pairing Whisper / Faster-Whisper, VAD + pyannote speaker diarisation, LLM function calling for structured summaries, PostgreSQL (pgvector) semantic RAG, JWT auth, and rate limiting across 25+ concurrent audio streams.",
      "highlights": [
        "Real-Time Audio Streaming & Transcription: Low-latency WebSocket pipeline streaming chunked PCM audio to Whisper / Faster-Whisper (320 ms end-to-end latency, 5.8% WER on clean speech).",
        "Speaker Diarisation & Transcript Structuring: VAD and pyannote speaker diarisation segmenting up to 6 speakers with 91.4% attribution accuracy.",
        "LLM Summarisation & Action-Item Extraction: FastAPI post-processing pipeline with LLM function calling cutting manual note-taking time by ~75% across 45-minute test sessions.",
        "Semantic Search & RAG Q&A: PostgreSQL (pgvector) chunked embeddings achieving < 180 ms retrieval latency and 0.89 Recall@5.",
        "Production API & Concurrency: Docker containerised backend with JWT authentication, async queues, and rate limiting sustaining 25+ concurrent live audio streams without frame drops."
      ],
      "metrics": [
        "320 ms latency / 5.8% WER",
        "91.4% diarisation (6 speakers)",
        "< 180 ms RAG / 0.89 Recall@5",
        "25+ concurrent streams"
      ],
      "tags": [
        "Python",
        "FastAPI",
        "WebSockets",
        "Whisper",
        "pyannote",
        "PostgreSQL (pgvector)",
        "Docker",
        "JWT"
      ],
      "language": "Python",
      "languages": {
        "Python": 54297,
        "JavaScript": 18326,
        "HTML": 10688
      },
      "total_bytes": 83311,
      "stars": 1,
      "forks": 0,
      "html_url": "https://github.com/ay2415/LiveScribe_AI",
      "homepage": null,
      "created_at": "2026-05-15T18:28:56Z",
      "updated_at": "2026-10-04T01:20:23Z",
      "pushed_at": "2026-06-20T17:01:30Z"
    },
    {
      "name": "smart-ticket-system",
      "title": "Smart Support Ticket Triage \u2014 DistilBERT Prioritisation",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE",
        "Data & Analytics"
      ],
      "featured": true,
      "badge": "NLP \u00b7 AWS deployment",
      "summary": "Ticket prioritisation combining model prediction with sentiment, urgency and ticket age.",
      "problem": "Support teams lose hours manually reading incoming tickets, leaving critical incidents delayed.",
      "solution": "DistilBERT fine-tuned on 8,000 records filtered from 30,000 with SHAP explanations, deployed across seven AWS services: Lambda, API Gateway, SageMaker, DynamoDB, S3, CloudWatch and SAM, with CI/CD.",
      "highlights": [
        "DistilBERT fine-tuned on 8,000 records filtered from 30,000, 83% accuracy, results in under five seconds, 100+ requests per minute, SHAP explanations.",
        "Deployed across seven AWS services: Lambda, API Gateway, SageMaker, DynamoDB, S3, CloudWatch and SAM, with CI/CD."
      ],
      "metrics": [
        "83% accuracy",
        "Under 5s inference",
        "100+ req/min",
        "7 AWS services"
      ],
      "tags": [
        "Python",
        "DistilBERT",
        "Hugging Face",
        "AWS",
        "SHAP"
      ],
      "language": "Python",
      "languages": {
        "Python": 9212
      },
      "total_bytes": 9212,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/smart-ticket-system",
      "homepage": null,
      "created_at": "2026-01-17T11:24:55Z",
      "updated_at": "2026-05-24T17:57:30Z",
      "pushed_at": "2026-05-24T17:57:25Z"
    },
    {
      "name": "aws-serverless-ticket-classifier",
      "title": "Serverless Ticket Classification API on AWS",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE",
        "Data & Analytics"
      ],
      "featured": true,
      "badge": "Serverless NLP \u00b7 Five ticket categories",
      "summary": "Serverless text classification microservice routing support tickets into five categories: account access, billing, technical issue, refund and feature request.",
      "problem": "Support teams need automated ticket category routing without running dedicated always-on servers.",
      "solution": "TF-IDF + Logistic Regression pipeline trained in Python, tuning experiments in Amazon SageMaker Notebook, model artefact stored in Amazon S3, with Amazon API Gateway POST /predict invoking AWS Lambda governed by IAM roles.",
      "highlights": [
        "Routes support tickets into account access, billing, technical issue, refund and feature request categories.",
        "TF-IDF + Logistic Regression pipeline trained in Python, tuning experiments in Amazon SageMaker Notebook, model artefact stored in Amazon S3.",
        "Amazon API Gateway POST /predict endpoint invoking AWS Lambda, returning predicted label with confidence score; IAM roles govern access between services.",
        "Validated with Postman JSON requests; month-to-date AWS cost about $2.16 at proof-of-concept scale."
      ],
      "metrics": [
        "5 ticket categories",
        "~$2.16/mo AWS cost",
        "SageMaker + S3",
        "API Gateway + Lambda"
      ],
      "tags": [
        "Python",
        "scikit-learn",
        "AWS Lambda",
        "API Gateway",
        "S3",
        "SageMaker",
        "IAM"
      ],
      "language": "Python",
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": null,
      "homepage": null
    },
    {
      "name": "edge-ai-face-mask-detection",
      "title": "Edge-AI Face Mask Detection System",
      "role": "Embedded & Edge",
      "roles": [
        "Embedded & Edge",
        "AI & ML",
        "SDE"
      ],
      "featured": true,
      "badge": "Group project, 5 members \u00b7 21% role (model design)",
      "summary": "Offline embedded vision on OpenMV IMXRT1060: Haar Cascade face detection gating an int8 TensorFlow Lite classifier, alerting only above 80% confidence.",
      "problem": "Real-time compliance detection requires offline embedded execution without streaming continuous camera feeds to cloud servers.",
      "solution": "Designed and trained the int8 TensorFlow Lite model in Edge Impulse (21% contribution in 5-member group project), gated behind Haar Cascade detection with Flask and sub-second Telegram alerting.",
      "highlights": [
        "Group project, 5 members; my role: model design and Edge Impulse training (21% contribution).",
        "91.2% validation accuracy, 78.57% held-out test accuracy, weighted F1 0.88, ROC-AUC 0.88.",
        "45\u201347 FPS idle, 12\u201321 FPS active detection, sub-second Telegram alerts via Flask server (6.4\u20137.5 KB JPEG frames), 0 false-positive alerts in testing."
      ],
      "metrics": [
        "78.57% test accuracy",
        "91.2% val accuracy",
        "F1 & ROC-AUC 0.88",
        "0 false-positive alerts"
      ],
      "tags": [
        "TensorFlow Lite (int8)",
        "Edge Impulse",
        "MicroPython",
        "OpenMV IMXRT1060",
        "Flask"
      ],
      "language": "Python",
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/Deep-Learning-Project-Using-OpenMV-Device",
      "homepage": null
    },
    {
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": null,
      "homepage": null,
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [
        "4+ models",
        "50+ concurrent requests",
        "Latency down 35%",
        "RAM down 25%"
      ],
      "name": "edgeai-orchestrator",
      "title": "EdgeAI Orchestrator: Model Deployment Service",
      "role": "SDE",
      "roles": [
        "SDE",
        "AI & ML"
      ],
      "featured": false,
      "badge": "MLOps & Serving",
      "summary": "Model deployment service built with FastAPI, Docker, ONNX Runtime, and Ollama serving 4+ models across 50+ concurrent requests with latency down 35% and RAM down 25%.",
      "tags": [
        "Python",
        "FastAPI",
        "Docker",
        "ONNX Runtime",
        "Ollama",
        "Linux"
      ],
      "language": "Python",
      "pushed_at": "2026-06-01T00:00:00Z"
    },
    {
      "name": "FinTech_Risk_Dashboard",
      "title": "FinTech Risk and Fraud Detection Dashboard",
      "role": "Data & Analytics",
      "roles": [
        "Data & Analytics",
        "AI & ML"
      ],
      "featured": false,
      "badge": "Data Analytics \u00b7 6.3M Transactions",
      "summary": "About 6.3 million PaySim transactions scored with Random Forest and XGBoost reaching 0.89 ROC-AUC, 86% recall, under 300 ms scoring, and 5 risk tiers.",
      "problem": "Large transaction logs make it difficult for analysts to spot genuine fraud patterns or separate technical sync glitches from suspicious behaviour.",
      "solution": "Cleaned and clustered 6.3 million records across transfer, cash out, payment, and debit channels, tuned a Random Forest model on precision, recall, and AUC, and built an interactive Plotly and Streamlit risk simulator.",
      "highlights": [
        "Cleaned and profiled 6.3 million PaySim financial transactions using Python, Pandas, SQL, and K Means clustering.",
        "Tuned a Random Forest fraud classifier for imbalanced data, evaluating with precision, recall, and AUC rather than raw accuracy.",
        "Built feature importance charts so non technical stakeholders can follow what drives each prediction.",
        "Created a custom transaction risk simulator backed by twelve behavioural test functions."
      ],
      "metrics": [
        "6.3M transactions",
        "0.89 ROC-AUC",
        "86% recall",
        "Under 300 ms scoring"
      ],
      "tags": [
        "Python",
        "Pandas",
        "scikit-learn",
        "XGBoost",
        "Plotly",
        "Streamlit"
      ],
      "language": "Python",
      "languages": {
        "Python": 69713
      },
      "total_bytes": 69713,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/FinTech_Risk_Dashboard",
      "homepage": null,
      "created_at": "2026-04-05T21:56:32Z",
      "updated_at": "2026-09-13T13:38:19Z",
      "pushed_at": "2026-09-13T13:38:16Z"
    },
    {
      "name": "netmind-ai",
      "title": "NetMind AI: Multi-Agent LangGraph System",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE"
      ],
      "featured": false,
      "badge": "LangGraph \u00b7 Multi-Agent",
      "summary": "4-agent LangGraph system tested across 20+ scenarios, 1,000+ events, and 100+ automated runbooks.",
      "problem": "",
      "solution": "",
      "highlights": [
        "Designed a 4-agent LangGraph system handling 20+ scenarios, 1,000+ events, and 100+ runbooks."
      ],
      "metrics": [
        "4-agent LangGraph",
        "20+ scenarios",
        "1,000+ events",
        "100+ runbooks"
      ],
      "tags": [
        "Python",
        "LangGraph",
        "LLMs"
      ],
      "language": "Python",
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": null,
      "homepage": null,
      "pushed_at": "2026-04-20T00:00:00Z"
    },
    {
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": null,
      "homepage": null,
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [
        "5 stages",
        "30+ MLflow runs",
        "DVC versioning",
        "CI/CD under 4 min"
      ],
      "name": "end-to-end-mlops-pipeline",
      "title": "MLOps Pipeline: Automated Training and Serving",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE"
      ],
      "featured": false,
      "badge": "MLflow \u00b7 DVC \u00b7 CI/CD",
      "summary": "Five stage automated ML pipeline with 30+ MLflow runs, DVC dataset versioning, and CI/CD completing in under four minutes.",
      "tags": [
        "Python",
        "MLflow",
        "DVC",
        "Docker",
        "FastAPI",
        "GitHub Actions"
      ],
      "language": "Python",
      "pushed_at": "2026-05-01T00:00:00Z"
    },
    {
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": null,
      "homepage": null,
      "problem": "Teams adopting multiple LLM providers lack visibility into token spend and sensitive PII or API-key exposure before usage logs are stored.",
      "solution": "Built a Python and SQLite toolkit integrating locally hosted models via Ollama, with automatic PII and API-key redaction before persistence and repeatable local model benchmarking.",
      "highlights": [
        "Monitors LLM operational costs and usage across workloads using Python and SQLite.",
        "Detects and redacts PII and API keys automatically prior to database storage.",
        "Benchmarks locally hosted models via Ollama on consistent prompts."
      ],
      "metrics": [],
      "name": "aicost",
      "title": "AICost: LLM Cost and Governance Toolkit",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE",
        "Data & Analytics"
      ],
      "featured": false,
      "badge": "AI Governance",
      "summary": "LLM cost and governance toolkit built in Python with SQLite and Ollama featuring PII and API-key redaction before storage and local model benchmarking.",
      "tags": [
        "Python",
        "SQLite",
        "Ollama"
      ],
      "language": "Python",
      "pushed_at": "2026-12-10T00:00:00Z"
    },
    {
      "name": "AI-powered-Audio-Able-Insight-to-Support-Blind",
      "title": "Audible Sight: Assistive-Vision Wearable (Application 202341067746)",
      "role": "Embedded & Edge",
      "roles": [
        "Embedded & Edge",
        "AI & ML"
      ],
      "featured": false,
      "badge": "Patent Co-Inventor (2023)",
      "summary": "Assistive-vision wearable (YOLOv7 + gTTS); co-inventor (one of four named inventors) on Indian patent application 202341067746.",
      "problem": "Assistive navigation requires offline camera-to-audio alerts without cloud connectivity.",
      "solution": "Built a YOLOv7 + gTTS assistive-vision pipeline documented in Indian patent application 202341067746 (filed 10 October 2023, published 24 November 2023, applicant MLR Institute of Technology).",
      "highlights": [
        "One of four named co-inventors on Indian patent application 202341067746 (filed 10 October 2023, published 24 November 2023).",
        "Combines YOLOv7 object detection with gTTS spoken alerts."
      ],
      "metrics": [
        "App 202341067746",
        "YOLOv7 + gTTS",
        "1 of 4 co-inventors"
      ],
      "tags": [
        "Python",
        "YOLOv7",
        "gTTS",
        "Edge AI"
      ],
      "language": "Python",
      "languages": {
        "Python": 4314
      },
      "total_bytes": 4314,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/AI-powered-Audio-Able-Insight-to-Support-Blind",
      "homepage": "assets/docs/audible-sight-patent-application-202341067746.pdf",
      "created_at": "2024-09-23T02:19:08Z",
      "updated_at": "2026-04-24T05:40:25Z",
      "pushed_at": "2026-04-24T05:40:21Z"
    },
    {
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": null,
      "homepage": null,
      "problem": "Retention teams lacked clear visibility into which customer segments were most likely to cancel and why.",
      "solution": "Wrote SQL queries and Python Pandas analysis over 50,000+ customer records, then built a Power BI dashboard with dynamic filters to isolate high risk customer groups.",
      "highlights": [
        "Analysed over 50,000 customer records to isolate contract type, charge tier, and tenure churn drivers.",
        "Built dynamic Power BI dashboard filters allowing stakeholders to segment high risk groups easily.",
        "Summarised clear findings and practical retention recommendations for business stakeholders."
      ],
      "metrics": [
        "50k records",
        "Power BI"
      ],
      "name": "customer-churn-intelligence",
      "title": "Customer Churn Intelligence Dashboard",
      "role": "Data & Analytics",
      "roles": [
        "Data & Analytics"
      ],
      "featured": false,
      "badge": "Data Analytics \u00b7 50k records",
      "summary": "Customer churn exploration across 50,000 records using SQL, Python, and Power BI dashboards.",
      "tags": [
        "SQL",
        "Python",
        "Pandas",
        "Power BI",
        "Data Analysis"
      ],
      "language": "SQL & Power BI",
      "pushed_at": "2026-04-01T00:00:00Z"
    },
    {
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": null,
      "homepage": null,
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [
        "100k transactions",
        "RFM segmentation"
      ],
      "name": "retail-sales-customer-insights",
      "title": "Retail Sales and Customer Insights Platform",
      "role": "Data & Analytics",
      "roles": [
        "Data & Analytics"
      ],
      "featured": false,
      "badge": "Data Analytics \u00b7 100k transactions",
      "summary": "RFM customer segmentation and sales analytics across 100,000 transactions using SQL, Python, and Power BI.",
      "tags": [
        "SQL",
        "Python",
        "Pandas",
        "Power BI",
        "RFM"
      ],
      "language": "SQL & Power BI",
      "pushed_at": "2026-03-15T00:00:00Z"
    },
    {
      "name": "dairy-processing-forecaster",
      "title": "Dairy Processing Demand Forecaster",
      "role": "Data & Analytics",
      "roles": [
        "Data & Analytics",
        "AI & ML"
      ],
      "featured": false,
      "badge": "XGBoost Forecasting",
      "summary": "XGBoost forecaster for dairy processing achieving 6% MAPE.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [
        "XGBoost",
        "6% MAPE"
      ],
      "tags": [
        "Python",
        "XGBoost",
        "Pandas"
      ],
      "language": "Python",
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": null,
      "homepage": null,
      "pushed_at": "2026-03-10T00:00:00Z"
    },
    {
      "name": "FreshGrade",
      "title": "FreshGrade: Food Quality Inspection Platform",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "Data & Analytics",
        "SDE"
      ],
      "featured": false,
      "badge": "Computer Vision & Data",
      "summary": "A modular food quality inspection platform where uploaded food images pass through YOLO detection and PyTorch classification to output freshness and defect grades into audit ready SQLite logs and Streamlit analytics.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [],
      "tags": [
        "Python",
        "FastAPI",
        "YOLO",
        "PyTorch",
        "OpenCV",
        "SQLite",
        "Streamlit"
      ],
      "language": "Code",
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/FreshGrade",
      "homepage": null,
      "created_at": "2026-06-14T10:53:55Z",
      "updated_at": "2026-09-05T21:30:47Z",
      "pushed_at": "2026-09-05T21:30:43Z"
    },
    {
      "name": "Farmer-to-Market-Mobile-App-Platform",
      "title": "Farmer to Market Produce Platform",
      "role": "SDE",
      "roles": [
        "SDE",
        "AI & ML"
      ],
      "featured": false,
      "badge": "Full Stack & CV",
      "summary": "Containerized farm to buyer platform pairing a Python and YOLOv8 produce inspection pipeline with a JavaScript frontend and Docker Compose setup.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [],
      "tags": [
        "Python",
        "JavaScript",
        "YOLOv8",
        "Docker"
      ],
      "language": "Python",
      "languages": {
        "Python": 169131,
        "JavaScript": 130979,
        "CSS": 6527,
        "Dockerfile": 902,
        "HTML": 360
      },
      "total_bytes": 307899,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/Farmer-to-Market-Mobile-App-Platform",
      "homepage": null,
      "created_at": "2026-07-21T21:52:56Z",
      "updated_at": "2026-07-21T22:05:19Z",
      "pushed_at": "2026-08-15T18:17:59Z"
    },
    {
      "name": "EE6008",
      "title": "Deep Learning and Model Compression Labs (EE6008)",
      "role": "AI & ML",
      "roles": [
        "AI & ML"
      ],
      "featured": false,
      "badge": "University of Limerick",
      "summary": "University of Limerick graduate notebooks covering neural networks from scratch, regularisation, Keras CNNs, MobileNet, weight pruning, and quantisation.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [],
      "tags": [
        "Jupyter Notebook",
        "Python",
        "Keras",
        "MobileNet",
        "Quantisation"
      ],
      "language": "Jupyter Notebook",
      "languages": {
        "Jupyter Notebook": 3591878,
        "Python": 1756
      },
      "total_bytes": 3593634,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/EE6008",
      "homepage": null,
      "created_at": "2026-02-04T12:24:29Z",
      "updated_at": "2026-03-22T13:45:49Z",
      "pushed_at": "2026-03-22T13:45:46Z"
    },
    {
      "name": "role_based_workflow_api",
      "title": "Role Based Workflow and Auth REST API",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "Backend Engineering",
      "summary": "A FastAPI and PostgreSQL backend service handling user accounts, bcrypt password hashing, JWT login tokens, and role based workflow permissions.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [],
      "tags": [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "SQLAlchemy",
        "JWT Auth"
      ],
      "language": "Python",
      "languages": {
        "Python": 250
      },
      "total_bytes": 250,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/role_based_workflow_api",
      "homepage": null,
      "created_at": "2026-01-25T18:43:40Z",
      "updated_at": "2026-01-30T19:01:21Z",
      "pushed_at": "2026-01-30T19:01:18Z"
    },
    {
      "name": "facial_recognition_with_realtimedetection",
      "title": "Real Time Face and Object Detection on Raspberry Pi",
      "role": "Embedded & Edge",
      "roles": [
        "Embedded & Edge",
        "AI & ML",
        "Data & Analytics"
      ],
      "featured": false,
      "badge": "Edge Hardware",
      "summary": "An embedded vision system on Raspberry Pi 4 running face recognition (5 to 10 faces per frame) alongside YOLOv3 Tiny detection at 5 to 10 FPS, logging timestamps and confidence scores to CSV.",
      "problem": "Heavy computer vision models run too slowly on CPU only Raspberry Pi boards.",
      "solution": "Applied YOLOv3 Tiny with Non Maximum Suppression and threshold tuning across bright, dim, and backlit lighting, exporting CSV telemetry for benchmarking.",
      "highlights": [
        "Ran face recognition and YOLOv3 Tiny together on Raspberry Pi 4 at 5 to 10 FPS.",
        "Removed duplicate detections with Non Maximum Suppression and confidence filtering.",
        "Benchmarked accuracy across bright, dim, and backlit rooms with structured CSV logs."
      ],
      "metrics": [],
      "tags": [
        "Python",
        "OpenCV",
        "YOLOv3 Tiny",
        "Raspberry Pi 4",
        "CSV Logging"
      ],
      "language": "Python",
      "languages": {
        "Python": 9058
      },
      "total_bytes": 9058,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/facial_recognition_with_realtimedetection",
      "homepage": null,
      "created_at": "2025-12-14T19:59:30Z",
      "updated_at": "2025-12-22T11:45:09Z",
      "pushed_at": "2025-12-22T11:45:05Z"
    },
    {
      "name": "Smart-Attendance",
      "title": "Automated Face Recognition Attendance Tracker",
      "role": "Data & Analytics",
      "roles": [
        "Data & Analytics",
        "AI & ML"
      ],
      "featured": false,
      "badge": "Automation",
      "summary": "Webcam and CCTV face recognition tool that records entry and exit timestamps, calculates duration, and exports clean attendance logs to Excel.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [],
      "tags": [
        "Python",
        "OpenCV",
        "Excel Reporting",
        "Automation"
      ],
      "language": "Python",
      "languages": {
        "Python": 3378
      },
      "total_bytes": 3378,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/Smart-Attendance",
      "homepage": null,
      "created_at": "2025-10-28T15:49:23Z",
      "updated_at": "2025-10-28T15:51:20Z",
      "pushed_at": "2025-10-28T15:51:16Z"
    },
    {
      "name": "FoobarQ3",
      "title": "Banking Security Hardening Challenge (FooBar)",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "Security Engineering",
      "summary": "Security engineering challenge patching banking vulnerabilities including weak MD5 hashing, timing attacks, transfer race conditions, and missing authorisation checks.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [],
      "tags": [
        "Python",
        "Security",
        "Backend",
        "Concurrency"
      ],
      "language": "Python",
      "languages": {
        "Python": 14852
      },
      "total_bytes": 14852,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/FoobarQ3",
      "homepage": null,
      "created_at": "2025-10-16T13:33:58Z",
      "updated_at": "2025-10-19T09:34:07Z",
      "pushed_at": "2025-10-16T14:54:30Z"
    },
    {
      "name": "voice_calculator-main",
      "title": "Voice Calculator (Flutter Mobile App)",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "Mobile App",
      "summary": "Cross platform Flutter mobile app supporting spoken math expressions and button input with light and dark themes.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [],
      "tags": [
        "Dart",
        "Flutter",
        "Speech to Text",
        "Mobile"
      ],
      "language": "Dart",
      "languages": {
        "Dart": 16318,
        "CMake": 8744,
        "C++": 4061,
        "HTML": 1847,
        "Swift": 1637,
        "C": 691,
        "Kotlin": 128,
        "Objective-C": 38
      },
      "total_bytes": 33464,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/voice_calculator-main",
      "homepage": null,
      "created_at": "2024-08-06T13:15:03Z",
      "updated_at": "2024-09-23T02:37:05Z",
      "pushed_at": "2024-08-06T13:16:46Z"
    },
    {
      "name": "SIS",
      "title": "Student Information System (SIS)",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "Web App",
      "summary": "Web based Student Information System built with JavaScript, SCSS, and HTML, deployed live on Vercel.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [],
      "tags": [
        "JavaScript",
        "SCSS",
        "HTML",
        "Vercel"
      ],
      "language": "HTML",
      "languages": {
        "HTML": 98525,
        "JavaScript": 91322,
        "SCSS": 21335,
        "CSS": 4744,
        "Batchfile": 87
      },
      "total_bytes": 216013,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/SIS",
      "homepage": "https://sis-zeta.vercel.app",
      "created_at": "2024-01-28T13:32:26Z",
      "updated_at": "2024-01-30T16:55:54Z",
      "pushed_at": "2024-02-08T06:05:12Z"
    }
  ],
  "credentials": [
    {
      "id": "kodebloom-internship",
      "category": "Experience",
      "title": "Full Stack Developer Intern Certificate",
      "issuer": "KodeBloom Technology and Services Pvt. Ltd. \u00b7 Secunderabad (Remote) \u00b7 Feb 2025 to Jul 2025",
      "description": "Built 12 REST API endpoints across 5 MongoDB collections for an internal CRM used by ~20 people across 12 two-week sprints; cut dashboard load times by 30%, fixed 15+ bugs, wrote 25+ unit tests, designed 6 Figma screens, and joined 30+ code reviews.",
      "file": "assets/docs/kodebloom-internship-certificate.pdf",
      "status": "Certificate PDF hosted"
    },
    {
      "id": "tela-solutions-internship",
      "category": "Experience",
      "title": "Web Development Intern — Internship Offer Letter",
      "issuer": "Tela Solutions \u00b7 Annamalai University Website Portal Modernization \u00b7 Dec 2023 to May 2024",
      "description": "Redesigned 15+ legacy fixed-width pages into a responsive Bootstrap grid across mobile, tablet, and desktop; consolidated department content into 6 unified templates reducing navigation depth from 4-5 clicks to 2 clicks; added 6 accessibility/utility controls, 5 interactive components (Swiper, Glightbox, AOS, news ticker, Google Maps), and standardised a reusable PHP contact-form template across 10+ pages.",
      "file": "assets/docs/tela-solutions-internship-letter.pdf",
      "status": "Offer Letter PDF hosted"
    },
    {
      "id": "inlustro-internship",
      "category": "Experience",
      "title": "Full Stack Development Intern — Certificate and Recommendation Letter",
      "issuer": "InLustro Learning Pvt. Ltd. \u00b7 Chennai \u00b7 Sept 2023 to Mar 2024",
      "description": "One of two front-end developers building eHub (8 core pages in HTML, CSS, JavaScript, Bootstrap), handed over at about 80% completion after six months; integrated Firebase auth and database with 200+ listings across 3 user roles, 15+ views, 24 weekly demos, and 10+ UI/UX revisions.",
      "file": "assets/docs/inlustro-internship-certificate.pdf",
      "status": "Certificate & Letter PDFs hosted",
      "secondary_file": "assets/docs/inlustro-recommendation-letter.pdf",
      "secondary_label": "Open Recommendation Letter (PDF) \u2197"
    },
    {
      "id": "mace-ireland",
      "category": "Experience",
      "title": "Sales Analyst, Mace Ireland",
      "issuer": "Mace Ireland \u00b7 Limerick \u00b7 Nov 2025 to Present",
      "description": "Analyse weekly profit margins and sales across 12 product categories and 1,500+ SKUs (high-margin sales up 10%); replaced 4 manual Excel spreadsheets with automated dashboards (~3 hours/week saved); flag 15+ slow-moving or overstocked lines monthly, helping reduce stock loss by 5%.",
      "file": null,
      "status": "Current Role"
    },
    {
      "id": "audible-sight-patent",
      "category": "Patent",
      "title": "Audible Sight \u2014 patent co-inventor",
      "issuer": "Indian patent application 202341067746 \u00b7 MLR Institute of Technology",
      "description": "One of four named co-inventors on Indian patent application 202341067746 (filed 10 October 2023, published 24 November 2023, awaiting request for examination) covering the YOLOv7 + gTTS assistive-vision wearable.",
      "file": "assets/docs/audible-sight-patent-application-202341067746.pdf",
      "status": "Patent PDF hosted"
    },
    {
      "id": "aws-ml",
      "category": "Certifications",
      "title": "AWS Academy Graduate \u2014 Machine Learning Foundations",
      "issuer": "Amazon Web Services (AWS) \u00b7 Apr 2026",
      "description": "Training badge covering Machine Learning and AWS SageMaker foundations.",
      "file": null,
      "status": "LinkedIn verified"
    },
    {
      "id": "aws-cloud",
      "category": "Certifications",
      "title": "AWS Academy Graduate \u2014 Cloud Foundations",
      "issuer": "Amazon Web Services (AWS) \u00b7 Apr 2026",
      "description": "Training badge covering Cloud Applications and AWS architecture.",
      "file": null,
      "status": "LinkedIn verified"
    },
    {
      "id": "microsoft-ai-fest",
      "category": "Certifications",
      "title": "AI Skills Fest 2026",
      "issuer": "Microsoft \u00b7 Jun 2026",
      "description": "Verified Credly credential for AI Skills Fest 2026.",
      "file": null,
      "status": "LinkedIn verified"
    },
    {
      "id": "cisco-pcap",
      "category": "Certifications",
      "title": "PCAP \u2014 Certified Associate in Python Programming",
      "issuer": "Cisco \u00b7 May 2024",
      "description": "Certified Associate in Python Programming.",
      "file": "assets/docs/cisco-pcap-python-certificate.pdf",
      "status": "Certificate PDF hosted"
    },
    {
      "id": "coursera-ai",
      "category": "Certifications",
      "title": "Introduction to Artificial Intelligence (AI)",
      "issuer": "IBM via Coursera \u00b7 Jun 2023",
      "description": "Foundational artificial intelligence certification verified on LinkedIn.",
      "file": "assets/docs/ibm-coursera-intro-to-ai-certificate.pdf",
      "status": "Certificate PDF hosted"
    },
    {
      "id": "ul-meng",
      "category": "Education",
      "title": "M.Eng Computer Vision and AI",
      "issuer": "University of Limerick \u00b7 GPA 3.6/4.0",
      "description": "Postgraduate degree in Computer Vision and AI including the OrganicLink dissertation.",
      "file": null,
      "status": "University record"
    },
    {
      "id": "mlrit-btech",
      "category": "Education",
      "title": "B.Tech AI and Machine Learning",
      "issuer": "MLR Institute of Technology \u00b7 CGPA 8.56/10",
      "description": "Undergraduate degree in Artificial Intelligence and Machine Learning.",
      "file": null,
      "status": "University record"
    },
    {
      "id": "cisco-ccna",
      "category": "Certifications",
      "title": "CCNAv7: Introduction to Networks",
      "issuer": "Cisco Networking Academy \u00b7 Jun 2024",
      "description": "Completed CCNAv7: Introduction to Networks covering switches, routers, Ethernet, IPv4/IPv6 addressing, OSI model, and network troubleshooting.",
      "file": "assets/docs/cisco-ccnav7-networks-certificate.pdf",
      "status": "Certificate PDF hosted"
    },
    {
      "id": "inlustro-prolog",
      "category": "Certifications",
      "title": "Hands-on Training and Bootcamp on Prolog Programming",
      "issuer": "InLustro Learning & MLRIT \u00b7 Jun 2023",
      "description": "Two-day hands-on training and bootcamp on Prolog programming facilitated with the Department of AI & ML, MLRIT.",
      "file": "assets/docs/inlustro-prolog-bootcamp-certificate.pdf",
      "status": "Certificate PDF hosted"
    },
    {
      "id": "coursera-react",
      "category": "Certifications",
      "title": "React.js Tutorial (ReactJS for Beginners)",
      "issuer": "W3Schools via Coursera \u00b7 Dec 2023",
      "description": "Non-credit course authorised by W3Schools and offered through Coursera.",
      "file": "assets/docs/coursera-reactjs-certificate.pdf",
      "status": "Certificate PDF hosted"
    },
    {
      "id": "codeclause-java",
      "category": "Certifications",
      "title": "Java Development Certificate of Completion",
      "issuer": "CodeClause / Sprint \u00b7 Sep 2023",
      "description": "Completed Java Development webinar with CodeClause and Sprint.",
      "file": "assets/docs/codeclause-java-certificate.pdf",
      "status": "Certificate PDF hosted"
    }
  ]
};
