// Verified GitHub + Master Resume dataset for Aashrith Sai Yamsani
window.PORTFOLIO_DATA = {
  "username": "ay2415",
  "name": "Aashrith Sai Yamsani",
  "avatar_url": "https://avatars.githubusercontent.com/u/129343778?v=4",
  "html_url": "https://github.com/ay2415",
  "public_repos": 31,
  "created_at": "2023-03-30T00:14:10Z",
  "updated_at": "2026-11-20T22:48:48Z",
  "language_totals": {
    "Python": 995399,
    "Bicep": 8574,
    "Dockerfile": 3467,
    "Makefile": 1307,
    "JavaScript": 689990,
    "HTML": 1439912,
    "CSS": 566887,
    "Jupyter Notebook": 3591878,
    "Dart": 16318,
    "CMake": 8744,
    "C++": 4061,
    "Swift": 1637,
    "C": 691,
    "Kotlin": 128,
    "Objective-C": 38,
    "SCSS": 194192,
    "PHP": 3219,
    "Batchfile": 87,
    "PureBasic": 14696
  },
  "repos": [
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
      "badge": "1 \u2605 on GitHub \u00b7 Real Time GenAI",
      "summary": "A Google Meet assistant that captures live call audio via a Chrome extension, transcribes over WebSockets in under five seconds, extracts summaries and action items, and lets users search past meetings in ChromaDB.",
      "problem": "Teams lose track of decisions across back to back video calls and waste time searching through old recordings.",
      "solution": "Built a Chrome extension streaming tab audio to an asynchronous FastAPI WebSocket backend with Deepgram transcription, OpenAI and Ollama summarization, SQLite session logs, and ChromaDB vector search.",
      "highlights": [
        "Engineered concurrent WebSocket audio streaming keeping processing under five seconds across active users.",
        "Built a ChromaDB retrieval pipeline using Sentence Transformers so users can ask questions over past meetings.",
        "Automated rolling meeting summaries, minutes of meeting, topic detection, and action item extraction.",
        "Structured cleanly into ingestion, embedding, retrieval, and generation modules with a Streamlit UI."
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
      "title": "OrganicLink: Smart Produce Marketplace",
      "role": "AI & ML",
      "roles": [
        "AI & ML",
        "SDE",
        "Data & Analytics"
      ],
      "featured": true,
      "badge": "M.Eng Dissertation \u00b7 University of Limerick",
      "summary": "An online marketplace for Irish organic farmers that checks fruit and vegetable quality directly from photos. Built with React 18, FastAPI, PostgreSQL, and PyTorch models trained on 48,817 images, reaching 96.8% product and 98.3% freshness accuracy.",
      "problem": "When farms sell fresh produce online, buyers cannot inspect quality before delivery, leading to disputes and wasted food.",
      "solution": "Built a marketplace with separate farmer, buyer, and admin roles, 17 FastAPI routers, QR traceability records, PDF invoices, and a two stage YOLOv8 and ResNet18 grading pipeline deployed on Azure.",
      "highlights": [
        "Trained a shared ResNet18 backbone on 48,817 images across 14 product classes, reaching 96.8% product and 98.3% quality accuracy.",
        "Blended 80% neural network confidence with 20% OpenCV colour metrics into A, B, C, and R grades.",
        "Discovered with perceptual hashing that 34.7% to 61.8% of public training images were near duplicates, then rebuilt grouped splits for honest evaluation.",
        "Added YOLOv8 tray detection for batch grading and a dispatch vs delivery inspection hold when quality drops."
      ],
      "tags": [
        "Python",
        "FastAPI",
        "React 18",
        "PostgreSQL",
        "PyTorch",
        "YOLOv8",
        "OpenCV",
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
      "badge": "",
      "summary": "Containerized farm to buyer platform pairing a Python and YOLOv8 produce inspection pipeline with a JavaScript frontend and Docker Compose setup.",
      "problem": "",
      "solution": "",
      "highlights": [],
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
      "badge": "",
      "summary": "University of Limerick graduate notebooks covering neural networks from scratch, regularization, Keras CNNs, MobileNet, weight pruning, and quantization.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "Jupyter Notebook",
        "Python",
        "Keras",
        "MobileNet",
        "Quantization"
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
      "badge": "",
      "summary": "Webcam and CCTV face recognition tool that records entry and exit timestamps, calculates duration, and exports clean attendance logs to Excel.",
      "problem": "",
      "solution": "",
      "highlights": [],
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
      "badge": "",
      "summary": "Security engineering challenge patching banking vulnerabilities including weak MD5 hashing, timing attacks, transfer race conditions, and missing authorization checks.",
      "problem": "",
      "solution": "",
      "highlights": [],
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
      "name": "Ecommerce-FnB",
      "title": "Food and Beverage Storefront",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Interactive Food and Beverage storefront built with JavaScript, HTML, and CSS.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "JavaScript",
        "HTML",
        "CSS"
      ],
      "language": "JavaScript",
      "languages": {
        "JavaScript": 56689,
        "CSS": 5983,
        "HTML": 1834
      },
      "total_bytes": 64506,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/Ecommerce-FnB",
      "homepage": null,
      "created_at": "2025-04-16T03:01:40Z",
      "updated_at": "2025-04-16T03:03:45Z",
      "pushed_at": "2025-04-16T03:03:41Z"
    },
    {
      "name": "Python-",
      "title": "Python Problem Solving",
      "role": "SDE",
      "roles": [
        "SDE",
        "Data & Analytics"
      ],
      "featured": false,
      "badge": "",
      "summary": "Collection of Python coding exercises and scripts.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "Python"
      ],
      "language": "Python",
      "languages": {
        "Python": 5821
      },
      "total_bytes": 5821,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/Python-",
      "homepage": null,
      "created_at": "2023-09-24T12:58:27Z",
      "updated_at": "2025-03-15T13:13:12Z",
      "pushed_at": "2023-09-24T13:22:02Z"
    },
    {
      "name": "voice_calculator-main",
      "title": "Voice Calculator (Flutter Mobile App)",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Cross platform Flutter mobile app supporting spoken math expressions and button input with light and dark themes.",
      "problem": "",
      "solution": "",
      "highlights": [],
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
      "name": "EHUB-",
      "title": "eHub Marketplace Portal",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Multi page web marketplace interface built with HTML, SCSS, JavaScript, and PHP.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "HTML",
        "SCSS",
        "JavaScript",
        "PHP"
      ],
      "language": "HTML",
      "languages": {
        "HTML": 865064,
        "CSS": 253656,
        "SCSS": 172857,
        "JavaScript": 17367,
        "PHP": 1919
      },
      "total_bytes": 1310863,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/EHUB-",
      "homepage": null,
      "created_at": "2023-11-19T06:48:54Z",
      "updated_at": "2024-08-06T13:06:49Z",
      "pushed_at": "2024-03-05T15:15:50Z"
    },
    {
      "name": "ehubrr",
      "title": "eHub React Web Frontend",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "React web interface built during undergraduate software engineering projects.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "React",
        "JavaScript",
        "CSS"
      ],
      "language": "CSS",
      "languages": {
        "CSS": 238058,
        "JavaScript": 135969,
        "HTML": 3639
      },
      "total_bytes": 377666,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/ehubrr",
      "homepage": null,
      "created_at": "2024-03-05T15:14:23Z",
      "updated_at": "2024-08-06T13:05:51Z",
      "pushed_at": "2024-03-22T08:50:57Z"
    },
    {
      "name": "URL-Shortener",
      "title": "Python URL Shortener",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Compact Python script for generating shortened URLs.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "Python"
      ],
      "language": "Python",
      "languages": {
        "Python": 160
      },
      "total_bytes": 160,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/URL-Shortener",
      "homepage": null,
      "created_at": "2024-04-26T01:32:53Z",
      "updated_at": "2024-04-26T01:33:17Z",
      "pushed_at": "2024-04-26T01:33:14Z"
    },
    {
      "name": "Text-To-Speech-Converter-using-Python",
      "title": "Python Text to Speech Utility",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Simple offline Python tool converting text input to spoken audio.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "Python",
        "Audio"
      ],
      "language": "Python",
      "languages": {
        "Python": 184
      },
      "total_bytes": 184,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/Text-To-Speech-Converter-using-Python",
      "homepage": null,
      "created_at": "2024-04-24T14:43:25Z",
      "updated_at": "2024-04-24T14:46:50Z",
      "pushed_at": "2024-04-24T14:45:00Z"
    },
    {
      "name": "Countdown-Timer",
      "title": "Countdown Timer",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Simple browser countdown timer built with vanilla JavaScript.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "language": "HTML",
      "languages": {
        "HTML": 1216,
        "CSS": 999,
        "JavaScript": 555
      },
      "total_bytes": 2770,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/Countdown-Timer",
      "homepage": null,
      "created_at": "2024-04-23T13:45:50Z",
      "updated_at": "2024-04-23T13:46:58Z",
      "pushed_at": "2024-04-23T13:46:55Z"
    },
    {
      "name": "AU-FINAL",
      "title": "AU Web Application",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Multi page web application with responsive layouts and PHP backend handling.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "HTML",
        "CSS",
        "JavaScript",
        "PHP"
      ],
      "language": "HTML",
      "languages": {
        "HTML": 436937,
        "CSS": 51862,
        "JavaScript": 16426,
        "PHP": 1300
      },
      "total_bytes": 506525,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/AU-FINAL",
      "homepage": null,
      "created_at": "2024-03-07T05:23:18Z",
      "updated_at": "2024-03-07T08:16:30Z",
      "pushed_at": "2024-03-09T14:28:46Z"
    },
    {
      "name": "SIS",
      "title": "Student Information System (SIS)",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Web based Student Information System built with JavaScript, SCSS, and HTML, deployed live on Vercel.",
      "problem": "",
      "solution": "",
      "highlights": [],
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
    },
    {
      "name": "Gesture-Recognition",
      "title": "Hand Gesture Recognition Experiment",
      "role": "Embedded & Edge",
      "roles": [
        "Embedded & Edge",
        "AI & ML"
      ],
      "featured": false,
      "badge": "",
      "summary": "Computer vision experiment recognizing hand gestures using Python scripts.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "Python",
        "Computer Vision"
      ],
      "language": "PureBasic",
      "languages": {
        "PureBasic": 14696,
        "Python": 1884
      },
      "total_bytes": 16580,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/Gesture-Recognition",
      "homepage": null,
      "created_at": "2024-01-26T20:17:03Z",
      "updated_at": "2024-01-26T20:20:18Z",
      "pushed_at": "2024-01-26T20:20:14Z"
    },
    {
      "name": "QRCODE-Generator-Using-Python",
      "title": "Python QR Code Generator",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Lightweight Python script for creating scannable QR codes.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "Python"
      ],
      "language": "Python",
      "languages": {
        "Python": 263
      },
      "total_bytes": 263,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/QRCODE-Generator-Using-Python",
      "homepage": null,
      "created_at": "2024-01-26T19:40:21Z",
      "updated_at": "2024-01-26T19:42:01Z",
      "pushed_at": "2024-01-26T19:41:08Z"
    },
    {
      "name": "OIBSIP",
      "title": "Web Development Practice Tasks",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Frontend web exercises completed for Oasis Infobyte.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "HTML",
        "CSS"
      ],
      "language": "HTML",
      "languages": {
        "HTML": 9471
      },
      "total_bytes": 9471,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/OIBSIP",
      "homepage": null,
      "created_at": "2023-08-24T06:22:40Z",
      "updated_at": "2023-08-24T06:26:21Z",
      "pushed_at": "2024-01-28T05:46:33Z"
    },
    {
      "name": "MLRIT-E-CANTEEN",
      "title": "MLRIT Canteen Web App",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Campus food ordering web interface built for MLR Institute of Technology.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "language": "HTML",
      "languages": {
        "HTML": 8057,
        "CSS": 1482,
        "JavaScript": 526
      },
      "total_bytes": 10065,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/MLRIT-E-CANTEEN",
      "homepage": null,
      "created_at": "2023-08-19T16:02:52Z",
      "updated_at": "2023-08-19T16:05:15Z",
      "pushed_at": "2023-08-19T16:05:12Z"
    },
    {
      "name": "TEMPERATURE-CONVERTER",
      "title": "Temperature Converter",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Interactive browser tool to convert temperature units.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "language": "CSS",
      "languages": {
        "CSS": 3087,
        "HTML": 1574,
        "JavaScript": 646
      },
      "total_bytes": 5307,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/TEMPERATURE-CONVERTER",
      "homepage": null,
      "created_at": "2023-08-19T15:54:25Z",
      "updated_at": "2023-08-19T15:56:29Z",
      "pushed_at": "2023-08-19T15:56:26Z"
    },
    {
      "name": "login",
      "title": "Login Screen Prototype",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Clean HTML and CSS login page layout.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "HTML",
        "CSS"
      ],
      "language": "HTML",
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/login",
      "homepage": null,
      "created_at": "2023-03-30T16:03:55Z",
      "updated_at": "2023-04-02T15:53:52Z",
      "pushed_at": "2023-04-02T15:53:49Z"
    },
    {
      "name": "calculator",
      "title": "Web Calculator",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "",
      "summary": "Basic calculator interface built in HTML and CSS.",
      "problem": "",
      "solution": "",
      "highlights": [],
      "tags": [
        "HTML",
        "CSS"
      ],
      "language": "HTML",
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": "https://github.com/ay2415/calculator",
      "homepage": null,
      "created_at": "2023-03-30T00:18:13Z",
      "updated_at": "2023-03-30T16:07:26Z",
      "pushed_at": "2023-03-30T16:25:24Z"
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
      "languages": {},
      "total_bytes": 0,
      "stars": 0,
      "forks": 0,
      "html_url": null,
      "homepage": null,
      "problem": "",
      "solution": "",
      "highlights": [],
      "name": "dairy-operations-intelligence",
      "title": "Dairy Processing Operations Intelligence Platform",
      "role": "Data & Analytics",
      "roles": [
        "Data & Analytics",
        "AI & ML"
      ],
      "featured": false,
      "badge": "M.Eng Project \u00b7 XGBoost",
      "summary": "A 2,000 line Python operations platform combining an XGBoost capacity forecaster, bottleneck detector, batch scheduler, and Claude API recommendation engine.",
      "tags": [
        "Python",
        "XGBoost",
        "Forecasting",
        "Claude API"
      ],
      "language": "Python",
      "pushed_at": "2026-02-01T00:00:00Z"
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
      "name": "zysec-ai-dashboard",
      "title": "ZySec Cybersecurity LLM Dashboard",
      "role": "SDE",
      "roles": [
        "SDE",
        "AI & ML"
      ],
      "featured": false,
      "badge": "Team Build",
      "summary": "Built a Streamlit dashboard for a cybersecurity LLM supporting both hosted (Hugging Face, Featherless) and local (vLLM, Ollama) inference with retry logic and clear error handling.",
      "tags": [
        "Python",
        "Streamlit",
        "Hugging Face",
        "vLLM",
        "Ollama"
      ],
      "language": "Python",
      "pushed_at": "2026-04-15T00:00:00Z"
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
      "name": "tgproperty-react-platform",
      "title": "TGProperty Real Estate Platform",
      "role": "SDE",
      "roles": [
        "SDE"
      ],
      "featured": false,
      "badge": "Production React",
      "summary": "Production frontend rebuild and rebrand in React and JavaScript for a Hyderabad real estate platform.",
      "tags": [
        "React",
        "JavaScript"
      ],
      "language": "JavaScript",
      "pushed_at": "2026-05-10T00:00:00Z"
    }
  ]
};
