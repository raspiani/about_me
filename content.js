/* ==========================================================================
   SEMUA ISI PORTOFOLIO ADA DI FILE INI.
   Ganti teks di bawah dengan data kamu sendiri — tidak perlu menyentuh file lain.

   - Teks dua bahasa ditulis sebagai { id: "...", en: "..." }.
   - Setelah semua contoh diganti, ubah `isPlaceholder` menjadi false
     supaya pita "contoh" di atas halaman hilang.
   ========================================================================== */

window.PORTFOLIO = {
  isPlaceholder: true,

  name: "Raspiani",
  role: { id: "Data Scientist & AI Engineer", en: "Data Scientist & AI Engineer" },
  location: { id: "Indonesia", en: "Indonesia" },
  email: "nama@email.com",
  available: {
    id: "Terbuka untuk peluang baru",
    en: "Open to new opportunities",
  },

  links: [
    { label: "GitHub", url: "https://github.com/raspiani" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/username" },
    { label: "Kaggle", url: "https://www.kaggle.com/username" },
  ],
  cvUrl: "#", // taruh file CV di repo (mis. cv.pdf) lalu isi "cv.pdf"

  hero: {
    headline: {
      id: "Mengubah data yang berantakan menjadi <em>keputusan</em> yang jelas.",
      en: "Turning messy data into <em>decisions</em> people can trust.",
    },
    intro: {
      id: "Saya membangun model machine learning dan produk AI dari eksplorasi sampai produksi — dengan fokus pada dampak yang bisa diukur, bukan sekadar akurasi.",
      en: "I build machine learning models and AI products from exploration to production — focused on measurable impact, not just accuracy.",
    },
  },

  stats: [
    { value: "3+", label: { id: "tahun pengalaman", en: "years of experience" } },
    { value: "12", label: { id: "proyek data selesai", en: "data projects shipped" } },
    { value: "5", label: { id: "model di produksi", en: "models in production" } },
  ],

  about: {
    paragraphs: [
      {
        id: "Saya seorang data scientist yang senang berada di titik temu antara statistik, rekayasa, dan bisnis. Pekerjaan terbaik saya biasanya dimulai dari pertanyaan sederhana: keputusan apa yang ingin kita buat lebih baik?",
        en: "I'm a data scientist who enjoys the intersection of statistics, engineering, and business. My best work usually starts with a simple question: which decision are we trying to make better?",
      },
      {
        id: "Saya terbiasa menangani seluruh alur kerja — merapikan data, eksperimen model, evaluasi yang jujur, hingga deployment dan pemantauan. Belakangan saya banyak mengerjakan NLP bahasa Indonesia dan aplikasi berbasis LLM.",
        en: "I'm comfortable across the whole workflow — cleaning data, model experiments, honest evaluation, through to deployment and monitoring. Lately I've been working on Indonesian-language NLP and LLM-based applications.",
      },
    ],
    facts: [
      { k: { id: "Fokus", en: "Focus" }, v: { id: "ML terapan, NLP, LLM", en: "Applied ML, NLP, LLMs" } },
      { k: { id: "Pendidikan", en: "Education" }, v: { id: "S1 Statistika / Informatika", en: "B.Sc. Statistics / Informatics" } },
      { k: { id: "Bahasa", en: "Languages" }, v: { id: "Indonesia, Inggris", en: "Indonesian, English" } },
    ],
  },

  skills: [
    {
      group: { id: "Bahasa & analisis", en: "Languages & analysis" },
      items: ["Python", "SQL", "R", "pandas", "NumPy", "Statistika"],
    },
    {
      group: { id: "Machine learning", en: "Machine learning" },
      items: ["scikit-learn", "XGBoost", "PyTorch", "Time series", "A/B testing"],
    },
    {
      group: { id: "NLP & LLM", en: "NLP & LLMs" },
      items: ["Transformers", "RAG", "Embeddings", "Prompt design", "Evaluasi model"],
    },
    {
      group: { id: "Data & deployment", en: "Data & deployment" },
      items: ["BigQuery", "Airflow", "Docker", "FastAPI", "MLflow", "Git"],
    },
    {
      group: { id: "Visualisasi", en: "Visualization" },
      items: ["Tableau", "Looker Studio", "Plotly", "Streamlit"],
    },
  ],

  projects: [
    {
      title: { id: "Prediksi churn pelanggan", en: "Customer churn prediction" },
      year: "2026",
      summary: {
        id: "Model gradient boosting untuk mendeteksi pelanggan berisiko berhenti berlangganan, lengkap dengan penjelasan SHAP agar tim retensi tahu alasan di balik tiap skor.",
        en: "A gradient boosting model that flags customers at risk of leaving, with SHAP explanations so the retention team knows the reason behind every score.",
      },
      metric: { value: { id: "0,91", en: "0.91" }, label: { id: "ROC-AUC", en: "ROC-AUC" } },
      tags: ["XGBoost", "SHAP", "SQL"],
      url: "#",
    },
    {
      title: { id: "Analisis sentimen ulasan berbahasa Indonesia", en: "Sentiment analysis for Indonesian reviews" },
      year: "2026",
      summary: {
        id: "Fine-tuning IndoBERT pada 50 ribu ulasan aplikasi untuk memetakan keluhan pengguna per fitur, disajikan dalam dashboard mingguan.",
        en: "Fine-tuned IndoBERT on 50k app reviews to map user complaints by feature, surfaced in a weekly dashboard.",
      },
      metric: { value: { id: "0,88", en: "0.88" }, label: { id: "F1 makro", en: "macro F1" } },
      tags: ["IndoBERT", "PyTorch", "Streamlit"],
      url: "#",
    },
    {
      title: { id: "Peramalan permintaan ritel", en: "Retail demand forecasting" },
      year: "2025",
      summary: {
        id: "Pipeline peramalan harian untuk ratusan produk dengan fitur musiman dan hari libur nasional, menggantikan perkiraan manual di spreadsheet.",
        en: "A daily forecasting pipeline for hundreds of products with seasonality and national holiday features, replacing manual spreadsheet estimates.",
      },
      metric: { value: "−18%", label: { id: "galat (MAPE)", en: "error (MAPE)" } },
      tags: ["LightGBM", "Airflow", "BigQuery"],
      url: "#",
    },
    {
      title: { id: "Asisten tanya-jawab dokumen internal", en: "Internal document Q&A assistant" },
      year: "2025",
      summary: {
        id: "Aplikasi RAG yang menjawab pertanyaan karyawan dari dokumen kebijakan perusahaan, dengan kutipan sumber dan set evaluasi untuk mengukur ketepatan jawaban.",
        en: "A RAG application answering employee questions from company policy documents, with source citations and an evaluation set to measure answer accuracy.",
      },
      metric: { value: "−40%", label: { id: "waktu pencarian", en: "search time" } },
      tags: ["RAG", "Embeddings", "FastAPI"],
      url: "#",
    },
  ],

  experience: [
    {
      period: { id: "2024 — Sekarang", en: "2024 — Present" },
      title: { id: "Data Scientist", en: "Data Scientist" },
      org: "Nama Perusahaan",
      desc: {
        id: "Mengembangkan dan memelihara model prediktif untuk tim produk dan pemasaran; membangun pipeline evaluasi dan pemantauan model.",
        en: "Building and maintaining predictive models for product and marketing teams; set up the model evaluation and monitoring pipeline.",
      },
    },
    {
      period: { id: "2023 — 2024", en: "2023 — 2024" },
      title: { id: "Data Analyst", en: "Data Analyst" },
      org: "Nama Perusahaan",
      desc: {
        id: "Menyusun dashboard metrik utama dan analisis eksperimen A/B yang dipakai untuk keputusan peluncuran fitur.",
        en: "Built core metric dashboards and A/B experiment analyses used for feature launch decisions.",
      },
    },
    {
      period: { id: "2019 — 2023", en: "2019 — 2023" },
      title: { id: "S1 Statistika", en: "B.Sc. in Statistics" },
      org: "Nama Universitas",
      desc: {
        id: "Skripsi tentang pemodelan deret waktu. Asisten praktikum analisis data.",
        en: "Thesis on time series modelling. Teaching assistant for the data analysis lab.",
      },
    },
  ],

  certifications: [
    { name: "Nama Sertifikasi Machine Learning", issuer: "Penerbit", year: "2025" },
    { name: "Nama Sertifikasi Cloud / Data Engineering", issuer: "Penerbit", year: "2024" },
  ],

  contact: {
    headline: {
      id: "Punya data yang ingin dijadikan sesuatu yang berguna?",
      en: "Have data you'd like to turn into something useful?",
    },
    text: {
      id: "Saya senang berdiskusi soal peluang kerja, kolaborasi proyek, atau sekadar bertukar pikiran tentang data dan AI.",
      en: "I'm happy to talk about roles, project collaborations, or simply trade ideas about data and AI.",
    },
  },
};
