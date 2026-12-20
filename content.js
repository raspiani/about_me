/* ==========================================================================
   SEMUA ISI PORTOFOLIO ADA DI FILE INI.
   Ganti teks di bawah untuk memperbarui halaman — tidak perlu menyentuh file lain.

   - Teks dua bahasa ditulis sebagai { id: "...", en: "..." }.
   - Bagian yang opsional (available, cvUrl, serta url/year/metric pada proyek)
     boleh dikosongkan; halaman akan menyembunyikannya.
   - `isPlaceholder: true` menampilkan pita "contoh" di atas halaman.
   ========================================================================== */

window.PORTFOLIO = {
  isPlaceholder: false,

  name: "Raspiani",
  role: { id: "Data Scientist", en: "Data Scientist" },
  location: { id: "Karawang, Jawa Barat", en: "Karawang, West Java, Indonesia" },
  email: "raspianiyani@gmail.com",
  available: null, // mis. { id: "Terbuka untuk peluang baru", en: "Open to new opportunities" }

  links: [
    { label: "GitHub", url: "https://github.com/Raspiani" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/raspiani" },
  ],
  cvUrl: "", // taruh file CV di repo (mis. cv.pdf) lalu isi "cv.pdf"

  hero: {
    headline: {
      id: "Menggali <em>insight</em> dari data, lalu menjadikannya produk.",
      en: "Gaining <em>insights</em> from data, then turning them into products.",
    },
    intro: {
      id: "Data scientist di Telkom Indonesia sejak 2020. Saya membangun sistem rekomendasi, model prediksi, dan solusi GenAI untuk produk seperti PaDi UMKM, IndiHome, dan IndiBox.",
      en: "Data scientist at Telkom Indonesia since 2020. I build recommendation systems, predictive models, and GenAI solutions for products such as PaDi UMKM, IndiHome, and IndiBox.",
    },
  },

  stats: [
    { value: "6", label: { id: "tahun di Telkom Indonesia", en: "years at Telkom Indonesia" } },
    { value: "3", label: { id: "publikasi ilmiah", en: "research publications" } },
    { value: "6", label: { id: "penghargaan", en: "awards" } },
  ],

  about: {
    paragraphs: [
      {
        id: "Saya data scientist berlatar belakang matematika yang senang mengubah data menjadi insight dan produk yang benar-benar dipakai — dengan kemauan belajar yang tinggi dan komitmen memberi yang terbaik di setiap proyek.",
        en: "I'm a data scientist with a mathematics background who enjoys turning data into insights and products people actually use — with a strong willingness to learn and a commitment to doing my best on every project.",
      },
      {
        id: "Di Telkom Indonesia saya mengerjakan sistem rekomendasi untuk marketplace dan layanan konten, peramalan deret waktu, prediksi churn, seller scoring, hingga GenAI untuk kurasi produk pengadaan pemerintah. Selain pemodelan, saya terbiasa menyusun dashboard pemantauan kinerja dan laporan insight bisnis.",
        en: "At Telkom Indonesia I've worked on recommendation systems for a marketplace and content services, time series forecasting, churn prediction, seller scoring, and GenAI for curating government procurement products. Beyond modelling, I regularly build performance monitoring dashboards and business insight reports.",
      },
      {
        id: "Minat riset saya meliputi NLP, spatial data science, sistem rekomendasi, GenAI, dan big data — beberapa di antaranya sudah terbit sebagai publikasi ilmiah.",
        en: "My research interests span NLP, spatial data science, recommender systems, GenAI, and big data — some of which have been published as research papers.",
      },
    ],
    facts: [
      { k: { id: "Fokus", en: "Focus" }, v: { id: "RecSys, NLP, GenAI, spatial data science", en: "RecSys, NLP, GenAI, spatial data science" } },
      { k: { id: "Pendidikan", en: "Education" }, v: { id: "S1 Matematika, UIN Syarif Hidayatullah Jakarta", en: "B.Sc. Mathematics, UIN Syarif Hidayatullah Jakarta" } },
      {
        k: { id: "Bahasa", en: "Languages" },
        // Nilai berupa daftar ditampilkan satu baris per butir.
        v: [
          { id: "Indonesia — penutur asli", en: "Indonesian — native" },
          { id: "Sunda — penutur asli", en: "Sundanese — native" },
          { id: "Inggris — profesional (English Proficiency Test 607, Feb 2026)", en: "English — professional (English Proficiency Test 607, Feb 2026)" },
          { id: "Arab — dasar", en: "Arabic — basic" },
        ],
      },
    ],
  },

  skills: [
    {
      group: { id: "Pemrograman", en: "Programming" },
      items: ["Python", "SQL", "R", "Git"],
    },
    {
      group: { id: "Machine learning", en: "Machine learning" },
      items: ["Machine Learning", "Deep Learning", "Recommender Systems", "Time Series Forecasting", "Computer Vision", "TensorFlow", "PyTorch"],
    },
    {
      group: { id: "NLP & GenAI", en: "NLP & GenAI" },
      items: ["Natural Language Processing", "Large Language Models (LLM)", "Generative AI", "Google Gemini", "Sentiment Analysis", "Text Mining", "Topic Modeling", "NLTK"],
    },
    {
      group: { id: "Cloud & data engineering", en: "Cloud & data engineering" },
      items: ["Google Cloud Platform", "BigQuery", "Vertex AI", "Cloud Run Functions", "Cloud Storage", "Airflow", "ETL"],
    },
    {
      group: { id: "Analisis & statistika", en: "Analysis & statistics" },
      items: [
        { id: "Analisis statistik", en: "Statistical Analysis" },
        "Exploratory Data Analysis",
        "Data Modeling",
        "Spatial Data Science",
        "Big Data Analytics",
      ],
    },
    {
      group: { id: "Visualisasi & BI", en: "Visualization & BI" },
      items: ["Looker", "Metabase", "Apache Superset", "Power BI", "Tableau", "Redash", "Google Analytics"],
    },
    {
      group: { id: "Bisnis & kolaborasi", en: "Business & collaboration" },
      items: [
        { id: "Analisis bisnis", en: "Business Analysis" },
        { id: "Manajemen stakeholder", en: "Stakeholder Management" },
        { id: "Data governance", en: "Data Governance" },
        { id: "Dokumentasi teknis", en: "Technical Documentation" },
        "Jira",
        "Confluence",
      ],
    },
  ],

  // url, year, dan metric bersifat opsional, mis.:
  //   url: "https://github.com/Raspiani/nama-repo", year: "2025",
  //   metric: { value: "−18%", label: { id: "galat (MAPE)", en: "error (MAPE)" } },
  projects: [
    {
      title: { id: "GenAI untuk kurasi produk pengadaan", en: "GenAI for procurement product curation" },
      summary: {
        id: "Membangun solusi GenAI untuk mengurasi produk pada platform pengadaan GovTech.",
        en: "Built a GenAI solution to curate products on a GovTech procurement platform.",
      },
      tags: ["GenAI", "GovTech", "Telkom Indonesia"],
    },
    {
      title: { id: "Sistem rekomendasi marketplace & konten", en: "Marketplace & content recommendation systems" },
      summary: {
        id: "Membangun recommendation engine untuk marketplace PaDi UMKM serta layanan content on demand IndiBox dan UseeTV GO.",
        en: "Built recommendation engines for the PaDi UMKM marketplace and the IndiBox and UseeTV GO content-on-demand services.",
      },
      tags: ["RecSys", "PaDi UMKM", "IndiBox", "UseeTV GO"],
    },
    {
      title: { id: "Prediksi churn pelanggan IndiHome", en: "IndiHome customer churn prediction" },
      summary: {
        id: "Membangun model untuk memprediksi pelanggan IndiHome yang berisiko berhenti berlangganan.",
        en: "Built a model to predict which IndiHome customers are at risk of churning.",
      },
      tags: ["Churn prediction", "IndiHome"],
    },
    {
      title: { id: "Peramalan data jaringan IndiHome", en: "IndiHome network data forecasting" },
      summary: {
        id: "Membangun peramalan deret waktu untuk data jaringan IndiHome.",
        en: "Built time series forecasting for IndiHome network data.",
      },
      tags: ["Time series", "Forecasting", "IndiHome"],
    },
    {
      title: { id: "Seller scoring untuk pembiayaan", en: "Seller scoring for financing" },
      summary: {
        id: "Membangun skor penjual untuk proyek pembiayaan di PaDi UMKM.",
        en: "Built seller scoring for a financing project on PaDi UMKM.",
      },
      tags: ["Scoring", "PaDi UMKM"],
    },
    {
      title: { id: "Sistem rekomendasi SISFOLOG TNI AD", en: "SISFOLOG TNI AD recommender system" },
      summary: {
        id: "Proyek sistem rekomendasi untuk SISFOLOG TNI AD, dikerjakan sebagai Data Scientist di tau-data Indonesia.",
        en: "A recommender system project for SISFOLOG TNI AD, delivered as a Data Scientist at tau-data Indonesia.",
      },
      year: "2019",
      tags: ["RecSys", "tau-data Indonesia"],
    },
  ],

  // Proyek dari pelatihan dan kursus; tampil sebagai daftar yang bisa dibuka
  // di bawah proyek pilihan. `date` berformat "TTTT-BB"; `note` opsional.
  trainingProjects: [
    {
      group: { id: "Digital Talent Scholarship — Data Scientist 2020", en: "Digital Talent Scholarship — Data Scientist 2020" },
      items: [
        { name: { id: "Klasifikasi Data Kanker", en: "Cancer Data Classification" }, date: "2020-10", note: { id: "proyek akhir", en: "final project" } },
        { name: "Get Insight from Restaurant Data", date: "2020-10" },
        { name: "Get Insight from McDonald's Dataset", date: "2020-10", note: { id: "challenge 1", en: "challenge 1" } },
      ],
    },
    {
      group: { id: "Digital Talent Scholarship — Python Cisco 2020", en: "Digital Talent Scholarship — Python Cisco 2020" },
      items: [
        { name: "List and Dictionary", date: "2020-06", note: { id: "nilai 100/100", en: "score 100/100" } },
        { name: "Monte Carlo", date: "2020-06", note: { id: "nilai 100/100", en: "score 100/100" } },
        { name: { id: "Kriptografi", en: "Cryptography" }, date: "2020-06", note: { id: "nilai 100/100", en: "score 100/100" } },
      ],
    },
    {
      group: { id: "DataCamp — guided projects", en: "DataCamp — guided projects" },
      items: [
        { name: "Book Recommendations from Charles Darwin", date: "2020-05" },
        { name: "Real-time Insights from Social Media Data", date: "2020-05" },
        { name: "The Hottest Topics in Machine Learning", date: "2020-05" },
        { name: "Mobile Games A/B Testing with Cookie Cats", date: "2020-05" },
        { name: "Give Life: Predict Blood Donations", date: "2020-05" },
        { name: "Name Game: Gender Prediction using Sound", date: "2020-05" },
        { name: "Generating Keywords for Google Ads", date: "2020-05" },
        { name: "Comparing Cosmetics by Ingredients", date: "2020-05" },
        { name: "Predicting Credit Card Approvals", date: "2020-03" },
        { name: "Exploring the Bitcoin Cryptocurrency Market", date: "2020-03" },
        { name: "The GitHub History of the Scala Language", date: "2020-03" },
        { name: "The Android App Market on Google Play", date: "2020-03" },
        { name: "A Visual History of Nobel Prize Winners", date: "2020-03" },
        { name: "Dr. Semmelweis and the Discovery of Handwashing", date: "2020-03" },
        { name: "Exploring 67 Years of LEGO", date: "2020-03" },
        { name: "TV, Halftime Shows, and the Big Game", date: "2020-03" },
      ],
    },
  ],

  // Pengalaman dikelompokkan; tiap item boleh punya `roles` (penugasan di dalam
  // satu perusahaan) dan `desc` opsional.
  experience: [
    {
      group: { id: "Pekerjaan", en: "Work" },
      items: [
        {
          period: { id: "Nov 2020 — Sekarang", en: "Nov 2020 — Present" },
          title: { id: "Data Scientist", en: "Data Scientist" },
          org: "Telkom Indonesia",
          desc: {
            id: "Membangun sistem rekomendasi untuk layanan content on demand IndiBox dan UseeTV GO, peramalan deret waktu data jaringan serta prediksi churn pelanggan IndiHome, dan dashboard pemantauan kinerja bisnis dan fitur; menyajikan insight deskriptif dan diagnostik serta laporan insight bisnis.",
            en: "Built recommendation systems for the IndiBox and UseeTV GO content-on-demand services, time series forecasting of network data and customer churn prediction for IndiHome, and dashboards monitoring business and feature performance; delivered descriptive and diagnostic insights and business insight reports.",
          },
          roles: [
            {
              period: { id: "Agu 2024 — Sekarang", en: "Aug 2024 — Present" },
              name: "GovTech Procurement",
              desc: {
                id: "Membangun solusi GenAI berbasis LLM untuk kurasi produk pada platform pengadaan pemerintah.",
                en: "Building an LLM-based GenAI solution for product curation on the government procurement platform.",
              },
            },
            {
              period: { id: "Jan 2021 — Jul 2024", en: "Jan 2021 — Jul 2024" },
              name: "PaDi UMKM",
              desc: {
                id: "Membangun recommendation engine marketplace dan seller scoring untuk proyek pembiayaan.",
                en: "Built the marketplace recommendation engine and seller scoring for a financing project.",
              },
            },
          ],
        },
        {
          period: { id: "Jul — Agu 2020", en: "Jul — Aug 2020" },
          title: { id: "Data Analyst (magang)", en: "Data Analyst Intern" },
          org: "LatihID",
        },
        {
          period: { id: "Jan — Des 2019", en: "Jan — Dec 2019" },
          title: { id: "Data Scientist", en: "Data Scientist" },
          org: "tau-data Indonesia",
          desc: {
            id: "Mengerjakan proyek sistem rekomendasi SISFOLOG TNI AD.",
            en: "Worked on the SISFOLOG TNI AD recommender system project.",
          },
        },
        {
          period: { id: "Mei — Jun 2019", en: "May — Jun 2019" },
          title: { id: "Asisten Dosen", en: "Teaching Assistant" },
          org: "UIN Syarif Hidayatullah Jakarta",
          desc: {
            id: "Mendampingi mata kuliah Python Class, Metode Numerik, dan Kapita Selekta dalam Komputasi.",
            en: "Assisted the Python Class, Numerical Methods, and Selected Topics in Computing courses.",
          },
        },
      ],
    },
    {
      group: { id: "Magang", en: "Internships" },
      items: [
        {
          period: { id: "Nov — Des 2018", en: "Nov — Dec 2018" },
          title: { id: "Program magang", en: "Internship programme" },
          org: "Bank Indonesia",
          desc: {
            id: "Divisi Perencanaan, Pemantauan, dan Publikasi Riset (P3R) — Departemen Fungsi Pengelolaan Bantuan dan Kerja Sama Riset.",
            en: "Research Planning, Monitoring and Publication Division (P3R) — Department of Aid Management and Research Cooperation.",
          },
        },
        {
          period: { id: "Jun — Agu 2018", en: "Jun — Aug 2018" },
          title: { id: "Proyek magang", en: "Internship project" },
          org: "PT Premier Optima Sattiga",
          desc: {
            id: "Departemen Artificial Intelligence.",
            en: "Artificial Intelligence Department.",
          },
        },
        {
          period: { id: "Feb — Mar 2018", en: "Feb — Mar 2018" },
          title: { id: "Program magang", en: "Internship programme" },
          org: "Otoritas Jasa Keuangan (OJK)",
          desc: {
            id: "Direktorat Pasar Modal Syariah.",
            en: "Directorate of Sharia Capital Market.",
          },
        },
        {
          period: { id: "Jan — Feb 2018", en: "Jan — Feb 2018" },
          title: { id: "Program magang", en: "Internship programme" },
          org: "Perum Peruri",
          desc: {
            id: "Departemen Akuntansi.",
            en: "Accounting Department.",
          },
        },
      ],
    },
    {
      group: { id: "Pendidikan", en: "Education" },
      items: [
        {
          period: { id: "Sep 2014 — Nov 2018", en: "Sep 2014 — Nov 2018" },
          title: { id: "S1 Matematika", en: "B.Sc. in Mathematics" },
          org: "UIN Syarif Hidayatullah Jakarta",
          desc: {
            id: "Wisudawati terbaik Program Studi Matematika pada Wisuda ke-111 Fakultas Sains dan Teknologi, IPK 3,65. Penerima beasiswa PT Angkasa Pura II (2015–2018).",
            en: "Best graduate of the Mathematics programme at the 111th graduation of the Faculty of Science and Technology, GPA 3.65. PT Angkasa Pura II scholarship awardee (2015–2018).",
          },
        },
      ],
    },
    {
      group: { id: "Pelatihan (pendidikan nonformal)", en: "Training (non-formal education)" },
      items: [
        {
          period: { id: "Sep — Okt 2020", en: "Sep — Oct 2020" },
          title: { id: "FGA Data Scientist", en: "FGA Data Scientist" },
          org: "Digital Talent Scholarship, Kominfo",
          desc: {
            id: "Proyek akhir: klasifikasi data kanker.",
            en: "Final project: cancer data classification.",
          },
        },
        {
          period: { id: "Mei — Jul 2020", en: "May — Jul 2020" },
          title: { id: "Online Academy Python (Cisco)", en: "Online Academy Python (Cisco)" },
          org: "Digital Talent Scholarship, Kominfo",
          desc: {
            id: "PCAP Programming Essentials in Python, Cisco Networking Academy.",
            en: "PCAP Programming Essentials in Python, Cisco Networking Academy.",
          },
        },
        {
          period: { id: "Jul — Agu 2019", en: "Jul — Aug 2019" },
          title: { id: "FGA Machine Learning", en: "FGA Machine Learning" },
          org: "Digital Talent Scholarship, Kominfo",
        },
      ],
    },
    {
      group: { id: "Organisasi & kerelawanan", en: "Organisations & volunteering" },
      items: [
        {
          period: { id: "Mei 2020 — 2021", en: "May 2020 — 2021" },
          title: { id: "PIC Reproducibility Session", en: "PIC, Reproducibility Session" },
          org: "Data Science Indonesia",
          desc: {
            id: "Mengoordinasikan program yang mendampingi peneliti membangun kultur riset yang baik, dengan luaran berupa ulasan paper atau paper baru.",
            en: "Coordinated a programme that supports researchers in building good research culture, with paper reviews or new papers as its output.",
          },
        },
        {
          period: { id: "Jul — Agu 2017", en: "Jul — Aug 2017" },
          title: { id: "Bendahara I (relawan)", en: "Treasurer I (volunteer)" },
          org: { id: "KKN 13 Balas Budi, UIN Syarif Hidayatullah Jakarta", en: "KKN 13 Balas Budi, UIN Syarif Hidayatullah Jakarta" },
          desc: {
            id: "Mengelola dana kegiatan Kuliah Kerja Nyata (pengabdian masyarakat) di Desa Bojongloa, Cisoka, Tangerang.",
            en: "Managed the funds of a community service programme (KKN) in Bojongloa village, Cisoka, Tangerang.",
          },
        },
        {
          period: { id: "Feb 2016 — Feb 2017", en: "Feb 2016 — Feb 2017" },
          title: { id: "Kepala Divisi Internal", en: "Head of Internal Division" },
          org: { id: "HIMATIKA FST, UIN Syarif Hidayatullah Jakarta", en: "HIMATIKA FST, UIN Syarif Hidayatullah Jakarta" },
          desc: {
            id: "Himpunan mahasiswa Matematika Fakultas Sains dan Teknologi.",
            en: "Mathematics student association of the Faculty of Science and Technology.",
          },
        },
        {
          period: { id: "Feb 2016 — Feb 2017", en: "Feb 2016 — Feb 2017" },
          title: { id: "Anggota Komisi Aspirasi", en: "Member, Aspirations Commission" },
          org: { id: "SEMA FST, UIN Syarif Hidayatullah Jakarta", en: "SEMA FST, UIN Syarif Hidayatullah Jakarta" },
          desc: {
            id: "Lembaga legislatif mahasiswa tingkat fakultas.",
            en: "Faculty-level student legislative body.",
          },
        },
        {
          period: "",
          title: { id: "Anggota", en: "Member" },
          org: { id: "DEMA FST, UIN Syarif Hidayatullah Jakarta", en: "DEMA FST, UIN Syarif Hidayatullah Jakarta" },
          desc: {
            id: "Lembaga eksekutif mahasiswa tingkat fakultas.",
            en: "Faculty-level student executive body.",
          },
        },
      ],
    },
  ],

  publications: [
    {
      title: "Detecting Hot Spots Using GIS Analysis: Case Study of Indonesia's Political Opposition Hashtag",
      venue: "9th International Conference on Cyber and IT Service Management (CITSM), IEEE",
      year: "2021",
      url: "https://ieeexplore.ieee.org/abstract/document/9588911",
    },
    {
      title: "Otoritas Fatwa di Indonesia: Variasi Respons Pengguna Twitter terhadap Fatwa MUI tentang Haram Golput pada Pemilu",
      venue: "JISPO: Jurnal Ilmu Sosial dan Ilmu Politik",
      year: "2021",
      url: "https://journal.uinsgd.ac.id/index.php/jispo/article/view/13879",
    },
    {
      title: "The Sentiment Analysis of Indonesia Commuter Line using Machine Learning based on Twitter Data",
      venue: "Journal of Physics: Conference Series, Vol. 1193 (IC2IE)",
      year: "2019",
      url: "https://iopscience.iop.org/article/10.1088/1742-6596/1193/1/012029",
    },
  ],

  // Artikel dan dashboard publik. `date` berformat "TTTT-BB".
  writing: [
    { title: "Dashboard Kasus COVID-19 Jawa Barat", venue: "Tableau Public", date: "2020-08", url: "https://public.tableau.com/profile/raspiani#!/vizhome/JDS_P2/Dashboard2" },
    { title: "Dashboard Kasus Prevalensi Stunting Jawa Barat", venue: "Tableau Public", date: "2020-08", url: "https://public.tableau.com/profile/raspiani#!/vizhome/JDS_P1/Dashboard1" },
    { title: "Social Network Analysis — Rapid Test", venue: "Medium", date: "2020-07", url: "https://medium.com/@raspiani_/social-network-analysis-rapid-test-8f9b9be7161b" },
    { title: "Pengenalan Google Analytics", venue: "Medium", date: "2020-07", url: "https://medium.com/@raspiani_/pengenalan-google-analytics-92e8e2bf1aa9" },
    { title: "Cara Mengumpulkan Data", venue: "Medium", date: "2020-05", url: "https://medium.com/@raspiani_/cara-mengumpulkan-data-95eea1911bbe" },
    { title: "Sensus X Sampel", venue: "Medium", date: "2020-05", url: "https://medium.com/@raspiani_/sensus-x-sampel-cf6282cafe60" },
    { title: "Apa itu Data?", venue: "Medium", date: "2020-05", url: "https://medium.com/@raspiani_/apa-itu-data-1874a37c6a5b" },
    { title: "Dash Plotly: Web Application Development Framework", venue: "Medium", date: "2020-02", url: "https://medium.com/@raspiani_/tutorial-dash-plotly-de0c068c86ee" },
  ],

  awards: [
    {
      name: { id: "Juara 2 Algobash — Data Scientist Role", en: "2nd place, Algobash — Data Scientist Role" },
      issuer: "Chapter Data Science DBT Telkom Indonesia",
      year: "2023",
    },
    {
      name: { id: "Juara 1 Coderbyte — Data Scientist Role", en: "1st place, Coderbyte — Data Scientist Role" },
      issuer: "Chapter Data Science DBT Telkom Indonesia",
      year: "2022",
    },
    {
      name: { id: "Juara 3 Inalyst Recommendation System", en: "3rd place, Inalyst Recommendation System" },
      issuer: "Chapter Data Science DBT Telkom Indonesia",
      year: "2021",
    },
    {
      name: { id: "Best Employee of Diarium — Chapter Data Science", en: "Best Employee of Diarium — Chapter Data Science" },
      issuer: "Divisi Digital Business & Technology, Telkom Indonesia",
      year: "2021",
    },
    {
      name: { id: "Wisudawati Terbaik Program Studi Matematika", en: "Best graduate, Mathematics programme" },
      issuer: "Fakultas Sains dan Teknologi, UIN Syarif Hidayatullah Jakarta",
      year: "2019",
    },
    {
      name: { id: "Best Paper — analisis sentimen Commuter Line berbasis data Twitter", en: "Best Paper — sentiment analysis of Indonesian Commuter Line based on Twitter data" },
      issuer: "IC2IE",
      year: "2018",
    },
    {
      name: { id: "Pemakalah — Optimal Hot Spot Analysis of Indonesia's Political Opposition Hashtag", en: "Paper presenter — Optimal Hot Spot Analysis of Indonesia's Political Opposition Hashtag" },
      issuer: { id: "2nd Int. Conf. on Combinatorics, Graph Theory, and Network Topology, Universitas Jember", en: "2nd Int. Conf. on Combinatorics, Graph Theory, and Network Topology, University of Jember" },
      year: "2018",
    },
    {
      name: { id: "Penerima beasiswa PT Angkasa Pura II", en: "PT Angkasa Pura II scholarship awardee" },
      issuer: "PT Angkasa Pura II",
      year: "2015–2018",
    },
  ],

  // Kegiatan mengajar, kampus, dan pengabdian; tampil sebagai daftar yang bisa dibuka.
  activities: [
    {
      name: { id: "Pemateri Matematika — Bimbingan Tes ABC KOMFAKA", en: "Mathematics instructor — ABC KOMFAKA entrance test prep" },
      issuer: "PMII KOMFAKA",
      year: "2018",
    },
    {
      name: { id: "Delegasi — PYC International Energy Conference 2017", en: "Delegate — PYC International Energy Conference 2017" },
      issuer: "The Purnomo Yusgiantoro Center",
      year: "2017",
    },
    {
      name: { id: "Pemateri Matematika — Bimbingan Tes KMIK Jakarta 2017", en: "Mathematics instructor — KMIK Jakarta entrance test prep 2017" },
      issuer: "KMIK Jakarta",
      year: "2017",
    },
    {
      name: { id: "Pengajar Matematika — Bimbingan Tes SPMB Mandiri UIN Jakarta 2017", en: "Mathematics teacher — UIN Jakarta SPMB Mandiri test prep 2017" },
      issuer: "HIMATIKA UIN Syarif Hidayatullah Jakarta",
      year: "2017",
    },
    {
      name: { id: "Pemateri Matematika — Bimbingan Tes SPMB Mandiri UIN Jakarta 2017", en: "Mathematics instructor — UIN Jakarta SPMB Mandiri test prep 2017" },
      issuer: "PMII KOMFAKDA Ciputat",
      year: "2017",
    },
    {
      name: { id: "Ketua kelompok studi statistika — Departemen Prisma", en: "Leader, statistics study group — Prisma Department" },
      year: "2017",
    },
    {
      name: { id: "Pemateri — Bimbingan Tes Bersama DEMA UIN Jakarta", en: "Instructor — DEMA UIN Jakarta joint entrance test prep" },
      issuer: "DEMA UIN Syarif Hidayatullah Jakarta",
      year: "2015",
    },
  ],

  contact: {
    headline: {
      id: "Punya data yang ingin dijadikan sesuatu yang berguna?",
      en: "Have data you'd like to turn into something useful?",
    },
    text: {
      id: "Saya senang berdiskusi soal peluang kerja, kolaborasi proyek atau riset, atau sekadar bertukar pikiran tentang data dan AI.",
      en: "I'm happy to talk about roles, project or research collaborations, or simply trade ideas about data and AI.",
    },
  },
};
