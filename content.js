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
  available: { id: "Terbuka untuk peluang baru", en: "Open to new opportunities" }, // isi null untuk menyembunyikan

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
    { value: "5", label: { id: "penghargaan", en: "awards" } },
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
      { k: { id: "Bahasa", en: "Languages" }, v: { id: "Indonesia, Inggris, Arab", en: "Indonesian, English, Arabic" } },
    ],
  },

  skills: [
    {
      group: { id: "Bahasa & pipeline", en: "Languages & pipelines" },
      items: ["Python", "SQL", "Airflow"],
    },
    {
      group: { id: "Pemodelan", en: "Modelling" },
      items: ["Machine Learning", "Deep Learning", "NLP", "Recommender Systems", "Time Series", "GenAI"],
    },
    {
      group: { id: "Cloud & data", en: "Cloud & data" },
      items: ["Google Cloud Platform", "BigQuery", "Cloud Storage", "Google Analytics"],
    },
    {
      group: { id: "Visualisasi & laporan", en: "Visualization & reporting" },
      items: ["Looker", "Redash", "Tableau"],
    },
    {
      group: { id: "Kolaborasi", en: "Collaboration" },
      items: ["Jira", "Confluence", "Microsoft Office"],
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
        id: "Proyek sistem rekomendasi untuk SISFOLOG TNI AD, dikerjakan sebagai Jr. Data Scientist di T-data Indonesia.",
        en: "A recommender system project for SISFOLOG TNI AD, delivered as a Jr. Data Scientist at T-data Indonesia.",
      },
      year: "2019",
      tags: ["RecSys", "T-data Indonesia"],
    },
  ],

  experience: [
    {
      period: { id: "Nov 2020 — Sekarang", en: "Nov 2020 — Present" },
      title: { id: "Data Scientist", en: "Data Scientist" },
      org: "Telkom Indonesia",
      desc: {
        id: "Membangun sistem rekomendasi, model prediksi dan peramalan, solusi GenAI, serta dashboard pemantauan kinerja bisnis dan fitur; menyajikan insight deskriptif dan diagnostik serta laporan insight bisnis.",
        en: "Built recommendation systems, predictive and forecasting models, GenAI solutions, and dashboards monitoring business and feature performance; delivered descriptive and diagnostic insights and business insight reports.",
      },
    },
    {
      period: { id: "Jul — Agu 2020", en: "Jul — Aug 2020" },
      title: { id: "Data Analyst (magang)", en: "Data Analyst Intern" },
      org: "Latih ID",
    },
    {
      period: { id: "Jan — Des 2019", en: "Jan — Dec 2019" },
      title: { id: "Jr. Data Scientist", en: "Jr. Data Scientist" },
      org: "T-data Indonesia",
      desc: {
        id: "Proyek sistem rekomendasi SISFOLOG TNI AD.",
        en: "SISFOLOG TNI AD recommender system project.",
      },
    },
    {
      period: { id: "Nov — Des 2018", en: "Nov — Dec 2018" },
      title: { id: "Magang", en: "Intern" },
      org: "Bank Indonesia",
      desc: {
        id: "Divisi Perencanaan, Pemantauan, dan Publikasi Riset — Departemen Pengelolaan Bantuan dan Kerja Sama Riset.",
        en: "Research Planning, Monitoring and Publication Division — Department of Aid Management and Research Cooperation.",
      },
    },
    {
      period: { id: "Jun — Agu 2018", en: "Jun — Aug 2018" },
      title: { id: "Proyek magang", en: "Internship project" },
      org: { id: "Departemen Artificial Intelligence", en: "Artificial Intelligence Department" },
    },
    {
      period: { id: "Feb — Mar 2018", en: "Feb — Mar 2018" },
      title: { id: "Magang", en: "Intern" },
      org: "Otoritas Jasa Keuangan (OJK)",
      desc: {
        id: "Direktorat Pasar Modal Syariah.",
        en: "Directorate of Sharia Capital Market.",
      },
    },
    {
      period: { id: "Sep 2014 — Nov 2018", en: "Sep 2014 — Nov 2018" },
      title: { id: "S1 Matematika", en: "B.Sc. in Mathematics" },
      org: "UIN Syarif Hidayatullah Jakarta",
      desc: {
        id: "Lulusan terbaik program studi Matematika, Fakultas Sains dan Teknologi, IPK 3,65. Aktif di SEMA FST, DEMA FST, dan HIMATIKA FST.",
        en: "Best graduate of the Mathematics programme, Faculty of Science and Technology, GPA 3.65. Active in SEMA FST, DEMA FST, and HIMATIKA FST.",
      },
    },
  ],

  publications: [
    {
      title: "The sentiment analysis of Indonesia commuter line using machine learning based on twitter data",
      venue: "Journal of Physics: Conference Series, Vol. 1193",
      year: "2019",
    },
    {
      title: "Otoritas Fatwa di Indonesia: Variasi Respons Pengguna Twitter terhadap Fatwa MUI tentang Haram Golput pada Pemilu",
      year: "2021",
    },
    {
      title: "Detecting Hot Spots Using GIS Analysis: Case Study of Indonesia's Political Opposition Hashtag",
      year: "2021",
    },
  ],

  awards: [
    {
      name: { id: "Juara 2 Algobash — Data Scientist Role", en: "2nd place, Algobash — Data Scientist Role" },
      issuer: "Chapter Data Science DBT Telkom Indonesia",
      year: "2023",
    },
    {
      name: { id: "Juara 1 Coderbite — Data Scientist Role", en: "1st place, Coderbite — Data Scientist Role" },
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
      issuer: "DBT Telkom Indonesia",
      year: "2021",
    },
    {
      name: { id: "Machine Learning — Digital Talent Scholarship", en: "Machine Learning — Digital Talent Scholarship" },
      issuer: { id: "Kementerian Komunikasi dan Informatika RI", en: "Ministry of Communication and Information Technology RI" },
      year: "2019",
    },
    {
      name: { id: "Best Paper — analisis sentimen Commuter Line berbasis data Twitter", en: "Best Paper — sentiment analysis of Indonesian Commuter Line based on Twitter data" },
      issuer: "IC2IE",
      year: "2018",
    },
    {
      name: { id: "Pemakalah — Optimal Hot Spot Analysis of Indonesia's Political Opposition Hashtag", en: "Paper presenter — Optimal Hot Spot Analysis of Indonesia's Political Opposition Hashtag" },
      issuer: "2nd Int. Conf. on Combinatorics, Graph Theory, and Network Topology",
      year: "2018",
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
