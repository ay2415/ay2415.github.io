// Verified GitHub, AICost, Master Resume, and Credential dataset
window.PORTFOLIO_DATA = {
  "username": "ay2415",
  "name": "Aashrith Sai Yamsani",
  "avatar_url": "https://avatars.githubusercontent.com/u/129343778?v=4",
  "html_url": "https://github.com/ay2415",
  "public_repos": 31,
  "hidden_repos": [
    "au-final",
    "ay2415",
    "calculator",
    "countdown-timer",
    "dairy-operations",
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
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": null,
      "homepage": null,
      "problem": "Teams adopting multiple LLM providers lack visibility into token spend, request failures, sensitive data exposure in logs, and whether cheaper models actually preserve output quality.",
      "solution": "Built a Python and SQLite platform ingesting CSV and JSONL AI usage logs with automated PII and API key redaction, central spending and failure analytics, Ollama local LLM benchmarking, and evidence based model recommendations.",
      "highlights": [
        "Built an AI usage monitoring pipeline ingesting structured CSV and JSONL usage records across model, provider, workload, token consumption, latency, and cost.",
        "Developed a centralised analytics engine tracking AI usage, spending patterns, model performance, and request failures across providers and workloads.",
        "Implemented privacy conscious processing with automatic detection and redaction of email addresses, phone numbers, and API keys before storage.",
        "Integrated locally hosted LLMs via Ollama to run and compare models using consistent prompts and evaluation datasets.",
        "Built persistent benchmark tracking in SQLite retaining experiment configurations, predictions, evaluation results, and prompt/dataset versions.",
        "Prioritises output quality thresholds before cost and performance trade offs, backed by Pytest automated tests across ingestion, redaction, analytics, and benchmarking."
      ],
      "metrics": [
        "CSV & JSONL ingestion",
        "PII & key redaction",
        "Ollama benchmarking",
        "SQLite + Pytest suite"
      ],
      "name": "aicost",
      "title": "AICost: AI Cost Intelligence and Governance Platform",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE",
        "Data & Analytics"
      ],
      "featured": true,
      "badge": "AI Governance & FinOps",
      "summary": "Designed and developed an AI cost intelligence platform to help organisations monitor AI consumption, analyse operational costs, evaluate LLM performance, and identify cost efficient models while maintaining output quality.",
      "tags": [
        "Python",
        "SQLite",
        "Ollama",
        "REST APIs",
        "Pytest",
        "Git"
      ],
      "language": "Python",
      "pushed_at": "2026-12-10T00:00:00Z"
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
        "50,000+ records",
        "SQL + Pandas EDA",
        "Power BI filters",
        "Retention insights"
      ],
      "name": "customer-churn-intelligence",
      "title": "Customer Churn Intelligence Dashboard",
      "role": "Data & Analytics",
      "roles": [
        "Data & Analytics"
      ],
      "featured": true,
      "badge": "Data Analyst \u00b7 50,000+ Records",
      "summary": "Exploratory data analysis across more than 50,000 customer records using SQL, Python, and Power BI to uncover churn drivers such as contract type, monthly charges, and tenure for retention teams.",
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
      "metrics": [],
      "name": "retail-sales-customer-insights",
      "title": "Retail Sales and Customer Insights Platform",
      "role": "Data & Analytics",
      "roles": [
        "Data & Analytics"
      ],
      "featured": false,
      "badge": "Data Analyst \u00b7 Power BI",
      "summary": "Analysed sales data in SQL and Python to measure repeat customer revenue share, cleaned transaction logs, segmented buyers into three behavioural groups, and built a regional Power BI sales dashboard.",
      "tags": [
        "SQL",
        "Python",
        "Pandas",
        "Power BI"
      ],
      "language": "SQL & Power BI",
      "pushed_at": "2026-03-15T00:00:00Z"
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
      "metrics": [],
      "name": "edgeai-orchestrator",
      "title": "EdgeAI Orchestrator: Model Deployment Platform",
      "role": "SDE",
      "roles": [
        "SDE",
        "AI & ML"
      ],
      "featured": false,
      "badge": "MLOps & Serving",
      "summary": "A Dockerized FastAPI model serving platform with versioning, health checks, and async WebSocket inference, benchmarking latency, memory, and CPU load across ONNX Runtime and Ollama.",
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
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": null,
      "homepage": null,
      "problem": "",
      "solution": "",
      "highlights": [],
      "metrics": [],
      "name": "end-to-end-mlops-pipeline",
      "title": "Automated MLOps Training and Serving Pipeline",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE"
      ],
      "featured": false,
      "badge": "MLflow \u00b7 DVC \u00b7 CI/CD",
      "summary": "Automated machine learning lifecycle combining data validation, MLflow experiment tracking, DVC dataset versioning, automated retraining, and Dockerized FastAPI serving via GitHub Actions.",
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
      "name": "sentinel-aml",
      "title": "SentinelAML: Financial Crime Alert Assistant",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE",
        "Data & Analytics"
      ],
      "featured": false,
      "badge": "FinTech & Compliance",
      "summary": "A decision support platform for financial crime teams that ranks money laundering alerts with XGBoost and Isolation Forest, retrieves policy docs via pgvector and BM25 search, and verifies drafted narratives deterministically.",
      "problem": "Traditional compliance rules produce heavy false positives, delaying review of genuine financial crime alerts.",
      "solution": "Built a FastAPI and Streamlit platform pairing ML risk ranking with hybrid RAG policy lookup, deterministic number checking, and tamper evident audit logs using Docker and Azure Bicep.",
      "highlights": [
        "Combines calibrated XGBoost and Isolation Forest scores to rank risky alerts first.",
        "Searches compliance policy documents with pgvector and BM25 hybrid retrieval.",
        "Verifies every numeric claim deterministically before human analyst approval."
      ],
      "metrics": [],
      "tags": [
        "Python",
        "XGBoost",
        "FastAPI",
        "PostgreSQL",
        "pgvector",
        "Docker",
        "Streamlit"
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
      "created_at": "2026-09-20T10:30:13Z",
      "updated_at": "2026-10-13T15:28:15Z",
      "pushed_at": "2026-10-13T15:28:07Z"
    },
    {
      "name": "LiveScribe_AI",
      "title": "LiveScribe AI: Live Meeting Intelligence",
      "role": "SDE",
      "roles": [
        "SDE",
        "AI & ML"
      ],
      "featured": true,
      "badge": "Real Time GenAI \u00b7 WebSockets",
      "summary": "A Google Meet assistant that captures live call audio via a Chrome extension, transcribes over WebSockets in under five seconds, extracts summaries and action items, and lets users search past meetings in ChromaDB.",
      "problem": "Teams lose track of decisions across back to back video calls and waste time searching through old recordings.",
      "solution": "Built a Chrome extension streaming tab audio to an asynchronous FastAPI WebSocket backend with Deepgram transcription, OpenAI and Ollama summarisation, SQLite session logs, and ChromaDB vector search.",
      "highlights": [
        "Engineered concurrent WebSocket audio streaming keeping processing under five seconds across active users.",
        "Built a ChromaDB retrieval pipeline using Sentence Transformers so users can ask questions over past meetings.",
        "Automated rolling meeting summaries, minutes of meeting, topic detection, and action item extraction.",
        "Structured cleanly into ingestion, embedding, retrieval, and generation modules with a Streamlit UI."
      ],
      "metrics": [
        "Under 5s latency",
        "Chrome Web Audio API",
        "ChromaDB RAG search",
        "Concurrent WebSockets"
      ],
      "tags": [
        "Python",
        "FastAPI",
        "WebSockets",
        "Chrome Extension",
        "ChromaDB",
        "Deepgram",
        "Streamlit"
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
      "name": "organiclink",
      "title": "OrganicLink: Full Stack Computer Vision Marketplace & Quality Arbitration Platform",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE",
        "Data & Analytics"
      ],
      "featured": true,
      "badge": "M.Eng Capstone Thesis · University of Limerick",
      "summary": "Built a complete Irish organic produce marketplace featuring a multi head ResNet18 and YOLOv8 grading pipeline and a dual inspection variance protocol that holds escrow payments on transit quality drops (>10%).",
      "problem": "When farms sell organic produce online, buyers cannot inspect freshness prior to delivery, causing disputes over transit bruising, quality variance, and unfair escrow settlements.",
      "solution": "Engineered a singleton PyTorch inference service combining shared ResNet18 multi head classification with OpenCV HSV colourimetry (80:20 weighting), perceptual hash deduplication across 46,867 images, YOLOv8 bulk tray detection, and an explicit FastAPI and PostgreSQL order lifecycle state machine.",
      "highlights": [
        "Multi Head & Hybrid Vision Engine: Engineered a singleton PyTorch inference service combining a shared ResNet18 backbone (14 produce species plus binary fresh or defect heads) with OpenCV HSV colourimetry (80:20 weighting), achieving 96.8% product classification accuracy and 98.3% quality grading accuracy on a held out test set.",
        "Leakage Free Dataset Curation: Audited 46,867 images using perceptual hashing and Hamming distance, isolating 16,267 near duplicates (34.7%) into a grouped train and test split and rejecting a third dataset with 61.8% contamination.",
        "Two Stage Bulk Detection & Backend State Machine: Built a YOLOv8 bulk grading pipeline with IoU filtering (0.50), 95% central bounding box shrinkage, whole image mismatch pre checks, JWT role based access, QR traceability passports, and an explicit order lifecycle state machine in FastAPI and PostgreSQL.",
        "Dual Inspection Escrow Arbitration: Compares farm dispatch and buyer delivery grades automatically, holding escrow payment whenever transit quality variance exceeds 10%."
      ],
      "metrics": [
        "96.8% species accuracy",
        "98.3% grading accuracy",
        "46,867 images audited",
        ">10% escrow hold"
      ],
      "tags": [
        "FastAPI",
        "React",
        "PyTorch",
        "ResNet18",
        "YOLOv8",
        "OpenCV",
        "SQLAlchemy",
        "PostgreSQL",
        "Docker"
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
      "name": "FinTech_Risk_Dashboard",
      "title": "FinTech Risk and Fraud Detection Dashboard",
      "role": "Data & Analytics",
      "roles": [
        "Data & Analytics",
        "AI & ML"
      ],
      "featured": true,
      "badge": "Data Analytics \u00b7 6.3M Transactions",
      "summary": "A fraud analytics and risk monitoring dashboard over 6.3 million PaySim transactions. Segments customer behaviour with K Means clustering, surfaces ledger anomalies, and runs an imbalanced Random Forest classifier with a live simulator.",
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
        "K Means profiling",
        "12 behavioural tests",
        "Live risk simulator"
      ],
      "tags": [
        "Python",
        "Pandas",
        "Scikit Learn",
        "XGBoost",
        "K Means",
        "SQL",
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
      "name": "aws-serverless-ticket-classifier",
      "title": "Serverless NLP Ticket Classification API on AWS",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE",
        "Data & Analytics"
      ],
      "featured": true,
      "badge": "AWS Serverless · Ireland Region",
      "summary": "Deployed a low latency serverless text classification microservice in the AWS Ireland region to automate customer support routing across five ticket categories at 35 ms complete API response time.",
      "problem": "Manual helpdesk triage delays routing across support queues, whereas always on cloud servers inflate hosting cost for lightweight NLP workloads.",
      "solution": "Built a Scikit Learn TF IDF and Logistic Regression pipeline tuned via GridSearchCV in Amazon SageMaker Notebook, serialised model artefacts to Amazon S3, and deployed AWS Lambda behind Amazon API Gateway with least privilege IAM execution roles.",
      "highlights": [
        "ML Training & Tuning: Built a Scikit Learn NLP pipeline (TF IDF vectorisation plus Logistic Regression), tuned hyperparameters via GridSearchCV in Amazon SageMaker Notebook, and serialised model artefacts (model.joblib) to Amazon S3.",
        "Serverless API & Least Privilege Security: Integrated AWS Lambda (with custom NumPy, SciPy, and Scikit Learn layers) behind an Amazon API Gateway POST /predict endpoint, governed by least privilege AWS IAM execution roles.",
        "Verified Latency & Cost Efficiency: Validated live JSON inference via Postman (35 ms complete API response time) while keeping total cloud infrastructure spend at $2.16/month in the AWS Ireland region."
      ],
      "metrics": [
        "35 ms API latency",
        "$2.16/month cloud cost",
        "5 ticket categories",
        "AWS Ireland region"
      ],
      "tags": [
        "Python",
        "Scikit Learn",
        "AWS Lambda",
        "Amazon API Gateway",
        "Amazon S3",
        "Amazon SageMaker",
        "AWS IAM"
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
      "title": "Edge AI Face Mask Compliance System (OpenMV IMXRT1060)",
      "role": "Embedded & Edge",
      "roles": [
        "Embedded & Edge",
        "AI & ML",
        "SDE"
      ],
      "featured": true,
      "badge": "EE6008 Team · 21% Core ML Ownership",
      "summary": "Co developed an offline capable embedded computer vision system running quantised int8 TensorFlow Lite inference on an ARM Cortex M7 microcontroller with sub second alerting.",
      "problem": "Streaming video continuously to cloud servers introduces bandwidth load, privacy concerns, and notification lag for local compliance monitoring.",
      "solution": "Owned 21% of the five person EE6008 module team delivery covering Edge Impulse model design, training, and int8 quantisation, paired with conditional Haar Cascade face gating and WiFi alerts to Flask and Telegram.",
      "highlights": [
        "Model Design & Quantisation (Core Ownership, 21% of 5 person team): Designed, trained, and tuned a binary int8 quantised TensorFlow Lite classifier in Edge Impulse, achieving 91.2% validation accuracy and 0.88 weighted F1 / 0.88 ROC AUC on an unseen held out test set while cutting model footprint by roughly 75%.",
        "Conditional Edge Pipeline: Gated TFLite classification behind a ROM based Haar Cascade face detector (240x160 HQVGA greyscale), sustaining 45 to 47 FPS in idle mode and 12 to 21 FPS during active face classification.",
        "Confidence Gating & Alerting: Enforced an 80% confidence threshold and 5 second cooldown (producing 0 false positive alerts in live testing), transmitting 6.4 to 7.5 KB JPEG frames over WiFi to a Flask server and Telegram bot in under 1 second."
      ],
      "metrics": [
        "91.2% val accuracy",
        "0.88 F1 & ROC AUC",
        "~75% footprint cut",
        "0 false positive alerts"
      ],
      "tags": [
        "TensorFlow Lite (int8)",
        "Edge Impulse",
        "MicroPython",
        "OpenMV IMXRT1060",
        "Flask",
        "REST APIs"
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
      "name": "smart-ticket-system",
      "title": "Smart Support Ticket Triage on AWS",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE",
        "Data & Analytics"
      ],
      "featured": true,
      "badge": "NLP & Cloud \u00b7 7 AWS Services",
      "summary": "An automated helpdesk triage system deployed across seven AWS services. Fine tunes DistilBERT on about 8,000 English support tickets (~83% accuracy) and scores urgency, sentiment, and ticket age in under five seconds.",
      "problem": "Support teams lose hours manually reading incoming tickets, leaving critical outages stuck behind routine questions.",
      "solution": "Filtered 8,000 English tickets from a 30,000 record corpus to fine tune DistilBERT, built a priority scoring engine, and deployed across SageMaker, Lambda, API Gateway, S3, DynamoDB, EC2, and CloudWatch with a Streamlit dashboard.",
      "highlights": [
        "Reached about 83% accuracy classifying Low, Medium, and High urgency, performing strongest on critical high urgency tickets.",
        "Replaced manual sorting with an automated priority score returned in under five seconds.",
        "Connected SageMaker, Lambda, API Gateway, S3, DynamoDB, EC2, and CloudWatch with a CI/CD release pipeline.",
        "Built a Streamlit dashboard showing live ticket predictions and feature importance explanations."
      ],
      "metrics": [
        "~83% urgency accuracy",
        "Under 5s decision time",
        "7 AWS services",
        "30,000 ticket corpus"
      ],
      "tags": [
        "Python",
        "DistilBERT",
        "FastAPI",
        "AWS SageMaker",
        "Lambda",
        "DynamoDB",
        "Streamlit"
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
      "name": "AI-powered-Audio-Able-Insight-to-Support-Blind",
      "title": "Audible Sight: Wearable Aid for Visually Impaired",
      "role": "Embedded & Edge",
      "roles": [
        "Embedded & Edge",
        "AI & ML"
      ],
      "featured": true,
      "badge": "Patent Filed (2023)",
      "summary": "An offline wearable camera assistant that detects nearby objects at 10 to 20 FPS on Raspberry Pi and speaks distance warnings aloud, helping visually impaired users navigate safely without internet access.",
      "problem": "Cloud based assistive apps fail where mobile signal drops and introduce unsafe delays when walking.",
      "solution": "Co invented an offline camera to audio pipeline combining YOLOv9 object detection, OpenCV processing, confidence filtering, and text to speech tuned for Raspberry Pi hardware.",
      "highlights": [
        "Co inventor (four co inventors) on the 2023 Audible Sight patent filing covering the camera to audio architecture.",
        "Runs completely offline at 10 to 20 FPS on Raspberry Pi with zero network dependency.",
        "Added confidence threshold filtering before audio output to cut false positive spoken alerts.",
        "Balanced detection accuracy against real time throughput for embedded hardware constraints."
      ],
      "metrics": [
        "2023 Patent Filing",
        "10 to 20 FPS offline",
        "Zero cloud required",
        "Raspberry Pi"
      ],
      "tags": [
        "Python",
        "YOLOv9",
        "OpenCV",
        "Raspberry Pi",
        "Text to Speech",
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
      "homepage": null,
      "created_at": "2024-09-23T02:19:08Z",
      "updated_at": "2026-04-24T05:40:25Z",
      "pushed_at": "2026-04-24T05:40:21Z"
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
      "id": "mace-ireland",
      "category": "Experience",
      "title": "Sales Analyst, Mace Ireland",
      "issuer": "Mace Ireland \u00b7 Nov 2025 to Present",
      "description": "Analysing daily sales, profit margins, stock discrepancies, and building custom reporting dashboards for store reordering and pricing.",
      "file": null,
      "status": "Current Role"
    },
    {
      "id": "kodebloom-internship",
      "category": "Experience",
      "title": "Full Stack Developer Intern Certificate",
      "issuer": "KodeBloom Technology and Services Pvt. Ltd. \u00b7 Feb 2025 to Jul 2025",
      "description": "Internship completion certificate verifying REST API, MongoDB, authentication, Figma UI, and agile sprint delivery on internal CRM tools.",
      "file": null,
      "status": "Certificate ready to attach"
    },
    {
      "id": "inlustro-internship",
      "category": "Experience",
      "title": "InLustro Internship Certificate and Recommendation Letter",
      "issuer": "InLustro Learning Pvt. Ltd. \u00b7 Sept 2023 to Mar 2024",
      "description": "Completion certificate and recommendation letter signed by Abhishek Mehta (Co founder and COO) for front end engineering on the eHub marketplace.",
      "file": null,
      "status": "Letter & certificate ready to attach"
    },
    {
      "id": "audible-sight-patent",
      "category": "Patent",
      "title": "Audible Sight Patent Filing (2023)",
      "issuer": "Co inventor (four co inventors) \u00b7 Edge AI Wearable",
      "description": "Patent filing covering the offline camera capture, YOLOv9 detection, confidence filtering, and spoken audio feedback pipeline for visually impaired users.",
      "file": null,
      "status": "Patent record ready to attach"
    },
    {
      "id": "ul-meng",
      "category": "Education",
      "title": "M.Eng in Computer Vision and Artificial Intelligence",
      "issuer": "University of Limerick \u00b7 2025 to 2026 \u00b7 GPA 3.6/4.0",
      "description": "Master's degree and OrganicLink dissertation completed with the Digital Futures Innovation Lab (CE6013).",
      "file": null,
      "status": "Degree & transcript ready to attach"
    },
    {
      "id": "mlrit-btech",
      "category": "Education",
      "title": "B.Tech in Artificial Intelligence and Machine Learning",
      "issuer": "MLR Institute of Technology \u00b7 2021 to 2025 \u00b7 CGPA 8.56/10",
      "description": "First Class Honours degree covering algorithms, databases, machine learning, computer vision, and software engineering.",
      "file": null,
      "status": "Degree & transcript ready to attach"
    },
    {
      "id": "aws-ml",
      "category": "Certifications",
      "title": "AWS Academy Machine Learning Foundations",
      "issuer": "Amazon Web Services Academy \u00b7 Apr 2026",
      "description": "Foundational machine learning concepts, model training, evaluation, and AWS SageMaker cloud workflows.",
      "file": null,
      "status": "Credential ready to attach"
    },
    {
      "id": "aws-cloud",
      "category": "Certifications",
      "title": "AWS Academy Cloud Foundations",
      "issuer": "Amazon Web Services Academy \u00b7 Apr 2026",
      "description": "Core AWS cloud architecture, IAM security, networking, compute, storage, and monitoring fundamentals.",
      "file": null,
      "status": "Credential ready to attach"
    },
    {
      "id": "ibm-ai",
      "category": "Certifications",
      "title": "IBM Introduction to Artificial Intelligence",
      "issuer": "IBM SkillsBuild / Coursera",
      "description": "Core artificial intelligence principles, machine learning concepts, and real world ethical deployment.",
      "file": null,
      "status": "Credential ready to attach"
    },
    {
      "id": "cisco-pcap",
      "category": "Certifications",
      "title": "Cisco PCAP Programming Essentials in Python",
      "issuer": "Cisco Networking Academy",
      "description": "Python data structures, object oriented programming, modules, exceptions, and software engineering practices.",
      "file": null,
      "status": "Credential ready to attach"
    }
  ]
};
