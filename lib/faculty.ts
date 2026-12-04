export type Department = { slug: string; label: string; fullName: string; note?: string };
export type Faculty = { slug: string; dept: string; name: string; role: string; photo: string };

export const departments: Record<string, Department> = {
  "computer-science": {
    "slug": "computer-science",
    "label": "Computer Science",
    "fullName": "Department of Computer Science"
  },
  "commerce": {
    "slug": "commerce",
    "label": "Commerce",
    "fullName": "Department of Commerce"
  },
  "management-studies": {
    "slug": "management-studies",
    "label": "Management Studies",
    "fullName": "Department of Management Studies"
  },
  "english": {
    "slug": "english",
    "label": "English",
    "fullName": "Department of English"
  },
  "psychology": {
    "slug": "psychology",
    "label": "Psychology",
    "fullName": "Department of Psychology"
  },
  "economics": {
    "slug": "economics",
    "label": "Economics",
    "fullName": "Department of Economics"
  },
  "library-science": {
    "slug": "library-science",
    "label": "Library Science",
    "fullName": "Department of Library Science",
    "note": "More faculty details will be added soon."
  },
  "mathematics-statistics": {
    "slug": "mathematics-statistics",
    "label": "Mathematics & Statistics",
    "fullName": "Department of Mathematics & Statistics"
  },
  "language": {
    "slug": "language",
    "label": "Language",
    "fullName": "Department of Language"
  },
  "social-welfare": {
    "slug": "social-welfare",
    "label": "Social Welfare",
    "fullName": "Department of Social Welfare",
    "note": "Photos and names shown are placeholders — replace with real faculty details and photos."
  }
};

export const faculty: Faculty[] = [
  {
    "slug": "computer-science-ms-deepa-n-namboothiri",
    "dept": "computer-science",
    "name": "Ms. Deepa N Namboothiri",
    "role": "Head of Department",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731688977888_deepa.jpg"
  },
  {
    "slug": "computer-science-ms-sini-e-m",
    "dept": "computer-science",
    "name": "Ms. Sini E M",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1725868327880_IMG-20240819-WA0023%20-%20Sini%20E%20M.jpg"
  },
  {
    "slug": "computer-science-ms-shyni-t-ummer",
    "dept": "computer-science",
    "name": "Ms. Shyni T Ummer",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1780297939799_1731952002561_female.jpg"
  },
  {
    "slug": "computer-science-ms-raseela-m-k",
    "dept": "computer-science",
    "name": "Ms. Raseela M K",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1725812195329_WhatsApp%20Image%202024-08-17%20at%201.41.23%20PM%20-%20Hijas%20Moideen%20Sha.jpeg"
  },
  {
    "slug": "computer-science-ms-anilamol-m-m",
    "dept": "computer-science",
    "name": "Ms. Anilamol M M",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731689865369_anila.jpg"
  },
  {
    "slug": "computer-science-ms-anumol-k-j",
    "dept": "computer-science",
    "name": "Ms. Anumol K J",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731689756213_anumol.jpg"
  },
  {
    "slug": "computer-science-ms-anu-p-abraham",
    "dept": "computer-science",
    "name": "Ms. Anu P Abraham",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731690036320_anup.jpg"
  },
  {
    "slug": "computer-science-ms-reshmi-revi",
    "dept": "computer-science",
    "name": "Ms. Reshmi Revi",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/3ab8b807a7ba6a4f01880951b6a299c7_WhatsApp%20Image%202026-06-25%20at%207.27.49%20AM%20(1).jpeg"
  },
  {
    "slug": "computer-science-ms-ardra-krishna",
    "dept": "computer-science",
    "name": "Ms. Ardra Krishna",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731689569006_ardra.jpg"
  },
  {
    "slug": "computer-science-ms-akshaya-a-h",
    "dept": "computer-science",
    "name": "Ms. Akshaya A H",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731689428784_akshaya.jpg"
  },
  {
    "slug": "computer-science-ms-sakkiya-parvin",
    "dept": "computer-science",
    "name": "Ms. Sakkiya Parvin",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731689650469_sakiya.jpg"
  },
  {
    "slug": "computer-science-ms-sneha-babuji",
    "dept": "computer-science",
    "name": "Ms. Sneha Babuji",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1780297986839_1731952002561_female.jpg"
  },
  {
    "slug": "computer-science-ms-arathy-surendran",
    "dept": "computer-science",
    "name": "Ms. Arathy Surendran",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1780298016972_1731952002561_female.jpg"
  },
  {
    "slug": "commerce-mr-rajeev-k-k",
    "dept": "commerce",
    "name": "Mr. Rajeev K K",
    "role": "Head of Department",
    "photo": "https://www.icas.ac.in/icas/department_staff/1727371680102_1L6A4049a%20-%20Rajeev%20K.k.jpg"
  },
  {
    "slug": "commerce-ms-sajeena-p-e",
    "dept": "commerce",
    "name": "Ms. Sajeena P E",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731690830839_sajeena.jpg"
  },
  {
    "slug": "commerce-ms-haseena-p-m",
    "dept": "commerce",
    "name": "Ms. Haseena P M",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731691755733_haseena.jpg"
  },
  {
    "slug": "commerce-ms-nija-rasheed",
    "dept": "commerce",
    "name": "Ms. Nija Rasheed",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731690729126_nija.jpg"
  },
  {
    "slug": "commerce-ms-anitha-a-r",
    "dept": "commerce",
    "name": "Ms. Anitha A R",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/700dd6e52af573d144235a3392456c9b_1731952002561_female.jpg"
  },
  {
    "slug": "commerce-ms-shaliya-sherief",
    "dept": "commerce",
    "name": "Ms. Shaliya Sherief",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731690924632_shaliya.jpg"
  },
  {
    "slug": "commerce-ms-aswathy-a-g",
    "dept": "commerce",
    "name": "Ms. Aswathy A G",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/d21ca35cccab0ce607dafb17aff388ee_1731952002561_female.jpg"
  },
  {
    "slug": "commerce-ms-jesna-jobin",
    "dept": "commerce",
    "name": "Ms. Jesna Jobin",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/9a72fa3bdcf79cdb77a1a78caddef79b_1731952002561_female.jpg"
  },
  {
    "slug": "commerce-ms-surya-sudhakaran",
    "dept": "commerce",
    "name": "Ms. Surya Sudhakaran",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/d012d6a068c474b9691b15558d5c0b9d_1731952002561_female.jpg"
  },
  {
    "slug": "commerce-ms-manju-jithesh",
    "dept": "commerce",
    "name": "Ms. Manju Jithesh",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1c35e28d660f2cfb09cdb36a2230b1a9_1731952002561_female.jpg"
  },
  {
    "slug": "commerce-ms-salma-beevi-k-a",
    "dept": "commerce",
    "name": "Ms. Salma Beevi K A",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/52a1dd427db7020a1ba695b85ff4a7d4_1731952002561_female.jpg"
  },
  {
    "slug": "commerce-ms-nesmi-m-e",
    "dept": "commerce",
    "name": "Ms. Nesmi M E",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/4de68a563213fd311ad0b7a358575c99_1731952002561_female.jpg"
  },
  {
    "slug": "management-studies-ms-sandhya-venugopal",
    "dept": "management-studies",
    "name": "Ms Sandhya Venugopal",
    "role": "Head of Department",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731681409487_IMG_7786%20sandhya%20miss.jpg"
  },
  {
    "slug": "management-studies-ms-ashna-salim",
    "dept": "management-studies",
    "name": "Ms Ashna Salim",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731690216587_Ashna.jpg"
  },
  {
    "slug": "management-studies-ms-divya-e",
    "dept": "management-studies",
    "name": "Ms. Divya E",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/65f271709fe4f8ce5cc9368327e351fb_1731952002561_female.jpg"
  },
  {
    "slug": "management-studies-ms-sarah-rasheed",
    "dept": "management-studies",
    "name": "Ms. Sarah Rasheed",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/4ed3ee6b106e8a609d918eed5f101cca_1731952002561_female.jpg"
  },
  {
    "slug": "management-studies-ms-alifna-mytheen",
    "dept": "management-studies",
    "name": "Ms. Alifna Mytheen",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/08d5c30cf72e7a1079e4bed820b6104a_1731952002561_female.jpg"
  },
  {
    "slug": "management-studies-ms-jomol-joy",
    "dept": "management-studies",
    "name": "Ms. Jomol Joy",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/08d5c30cf72e7a1079e4bed820b6104a_1731952002561_female.jpg"
  },
  {
    "slug": "english-dr-divya-u",
    "dept": "english",
    "name": "Dr. Divya U",
    "role": "Head of Department",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731681295967_IMG_7871%20edited.jpg"
  },
  {
    "slug": "english-ms-jeseena-v-m",
    "dept": "english",
    "name": "Ms. Jeseena V M",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731692057056_jeseena.jpg"
  },
  {
    "slug": "english-ms-aneesa-m-y",
    "dept": "english",
    "name": "Ms. Aneesa M Y",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731692151678_aneesa.jpg"
  },
  {
    "slug": "english-ms-soniya-c-n",
    "dept": "english",
    "name": "Ms. Soniya C N",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731692606606_soniya.jpg"
  },
  {
    "slug": "english-ms-akhila-satheesh",
    "dept": "english",
    "name": "Ms. Akhila Satheesh",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1726403444379_0166b6be-8cfc-4d2b-b298-e6aedf0e8f8b%20-%20Akhila%20Satheesh.jpeg"
  },
  {
    "slug": "english-mr-siyad-ebrahim",
    "dept": "english",
    "name": "Mr. Siyad Ebrahim",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731692476201_siyad.jpg"
  },
  {
    "slug": "english-ms-ahila-babu",
    "dept": "english",
    "name": "Ms. Ahila Babu",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731691961837_ahila.jpg"
  },
  {
    "slug": "psychology-mr-akhil-t-chandran",
    "dept": "psychology",
    "name": "Mr. Akhil T Chandran",
    "role": "Head of Department",
    "photo": "https://www.icas.ac.in/icas/department_staff/1780297704961_avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg"
  },
  {
    "slug": "psychology-ms-britney-boban",
    "dept": "psychology",
    "name": "Ms. Britney Boban",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1780297729274_1731952002561_female.jpg"
  },
  {
    "slug": "psychology-ms-sethulakshmi-p-v",
    "dept": "psychology",
    "name": "Ms. Sethulakshmi P V",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1780297751944_1731952002561_female.jpg"
  },
  {
    "slug": "psychology-ms-safeela-a-k",
    "dept": "psychology",
    "name": "Ms. Safeela A K",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1780297770410_1731952002561_female.jpg"
  },
  {
    "slug": "psychology-ms-fadiya-ali",
    "dept": "psychology",
    "name": "Ms. Fadiya Ali",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1780297786994_1731952002561_female.jpg"
  },
  {
    "slug": "psychology-ms-aysha-jina",
    "dept": "psychology",
    "name": "Ms. Aysha Jina",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1780297852138_1731952002561_female.jpg"
  },
  {
    "slug": "economics-ms-bijina-chandran",
    "dept": "economics",
    "name": "Ms. Bijina Chandran",
    "role": "Head of Department",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731693333966_bijina.jpg"
  },
  {
    "slug": "economics-ms-anu-babuson",
    "dept": "economics",
    "name": "Ms. Anu Babuson",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731693342927_anubabson.jpg"
  },
  {
    "slug": "economics-ms-ambily-vijayan",
    "dept": "economics",
    "name": "Ms. Ambily Vijayan",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/19da8cfef2a088761c15ea553954c2ef_1731952002561_female.jpg"
  },
  {
    "slug": "library-science-ms-benseera-k-b",
    "dept": "library-science",
    "name": "Ms Benseera K B",
    "role": "Head of Department",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731681560736_IMG_7845%20benseera%20miss.jpg"
  },
  {
    "slug": "mathematics-statistics-ms-bindu-s",
    "dept": "mathematics-statistics",
    "name": "Ms. Bindu S",
    "role": "Head of Department",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731688511205_bindu%20miss.jpg"
  },
  {
    "slug": "mathematics-statistics-ms-richu-baby",
    "dept": "mathematics-statistics",
    "name": "Ms. Richu Baby",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731688416760_Richu.jpg"
  },
  {
    "slug": "mathematics-statistics-ms-suminamol-majeed",
    "dept": "mathematics-statistics",
    "name": "Ms. Suminamol Majeed",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731688766110_sumina%20miss.jpg"
  },
  {
    "slug": "mathematics-statistics-ms-farida-b",
    "dept": "mathematics-statistics",
    "name": "Ms. Farida B",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731688308003_farida%20miss.jpg"
  },
  {
    "slug": "language-ms-rahana-ismail-malayalam",
    "dept": "language",
    "name": "Ms Rahana Ismail (Malayalam)",
    "role": "Head of Department",
    "photo": "https://www.icas.ac.in/icas/department_staff/1728469930939_20240817_110404%20-%20Rahana%20Ismail.jpg"
  },
  {
    "slug": "language-ms-libina-k-a-hindi",
    "dept": "language",
    "name": "Ms Libina K A (Hindi)",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/1731408063348_WhatsApp%20Image%202024-11-12%20at%204.09.52%20PM.jpeg"
  },
  {
    "slug": "language-ms-neeraja-sukumaran-malayalam",
    "dept": "language",
    "name": "Ms. Neeraja Sukumaran (Malayalam)",
    "role": "Assistant Professor",
    "photo": "https://www.icas.ac.in/icas/department_staff/d3c8f51f50df7269fd3582da05d8d812_1731952002561_female.jpg"
  },
  {
    "slug": "social-welfare-faculty-name-head-of-department",
    "dept": "social-welfare",
    "name": "Faculty Name",
    "role": "Head of Department",
    "photo": "https://i.pravatar.cc/300?img=12"
  },
  {
    "slug": "social-welfare-faculty-name-associate-professor",
    "dept": "social-welfare",
    "name": "Faculty Name",
    "role": "Associate Professor",
    "photo": "https://i.pravatar.cc/300?img=47"
  },
  {
    "slug": "social-welfare-faculty-name-assistant-professor",
    "dept": "social-welfare",
    "name": "Faculty Name",
    "role": "Assistant Professor",
    "photo": "https://i.pravatar.cc/300?img=33"
  },
  {
    "slug": "social-welfare-faculty-name-assistant-professor-2",
    "dept": "social-welfare",
    "name": "Faculty Name",
    "role": "Assistant Professor",
    "photo": "https://i.pravatar.cc/300?img=25"
  }
];

export const facultyByDept = (dept: string) => faculty.filter((f) => f.dept === dept);
export const facultyBySlug = (slug: string) => faculty.find((f) => f.slug === slug);

/** Placeholder avatars get a generic alt text; real photos use "Name — Role". */
export const isPlaceholder = (f: Faculty) => f.photo.startsWith("https://i.pravatar.cc");

export const facultyAlt = (f: Faculty) =>
  isPlaceholder(f) ? `Placeholder photo — ${f.role}` : `${f.name} — ${f.role}`;
