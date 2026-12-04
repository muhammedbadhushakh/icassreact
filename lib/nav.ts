export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navItems: NavItem[] = [
  {
    "label": "Home",
    "href": "/"
  },
  {
    "label": "About",
    "href": "/about",
    "children": [
      {
        "label": "History",
        "href": "/about/history"
      },
      {
        "label": "Vision and Mission",
        "href": "/about/vision-and-mission"
      },
      {
        "label": "Milestones",
        "href": "/about/milestones"
      },
      {
        "label": "Code of Conduct",
        "href": "/about/code-of-conduct"
      },
      {
        "label": "Policy Document",
        "href": "/about/policy-document"
      },
      {
        "label": "Governance",
        "href": "/about/governance"
      },
      {
        "label": "Administration",
        "href": "/about/administration"
      },
      {
        "label": "Organogram",
        "href": "/about/organogram"
      }
    ]
  },
  {
    "label": "Academics",
    "href": "/academics",
    "children": [
      {
        "label": "UG/PG Programs",
        "href": "/academics/ug-pg-programs"
      },
      {
        "label": "Downloads",
        "href": "/academics/downloads"
      },
      {
        "label": "Library",
        "href": "/academics/library"
      },
      {
        "label": "Activities",
        "href": "/academics/activities"
      },
      {
        "label": "Admissions",
        "href": "/academics/admissions"
      },
      {
        "label": "Calendar & Handbook",
        "href": "/academics/calendar-handbook"
      },
      {
        "label": "Certificates & Add on Courses",
        "href": "/academics/certificates-addon-courses"
      }
    ]
  },
  {
    "label": "Departments",
    "href": "/departments",
    "children": [
      {
        "label": "Computer Science",
        "href": "/departments/computer-science"
      },
      {
        "label": "Commerce",
        "href": "/departments/commerce"
      },
      {
        "label": "Management Studies",
        "href": "/departments/management-studies"
      },
      {
        "label": "English",
        "href": "/departments/english"
      },
      {
        "label": "Psychology",
        "href": "/departments/psychology"
      },
      {
        "label": "Economics",
        "href": "/departments/economics"
      },
      {
        "label": "Library Science",
        "href": "/departments/library-science"
      },
      {
        "label": "Mathematics & Statistics",
        "href": "/departments/mathematics-statistics"
      },
      {
        "label": "Language",
        "href": "/departments/language"
      },
      {
        "label": "Social Welfare",
        "href": "/departments/social-welfare"
      }
    ]
  },
  {
    "label": "Students",
    "href": "/students"
  },
  {
    "label": "Resources",
    "href": "/resources",
    "children": [
      {
        "label": "Labs",
        "href": "/resources/labs"
      },
      {
        "label": "Hostel",
        "href": "/resources/hostel"
      },
      {
        "label": "Library",
        "href": "/resources/library"
      },
      {
        "label": "Gym",
        "href": "/resources/gym"
      },
      {
        "label": "College Bus",
        "href": "/resources/college-bus"
      },
      {
        "label": "Playgrounds",
        "href": "/resources/playgrounds"
      },
      {
        "label": "Refreshment Zone",
        "href": "/resources/refreshment-zone"
      },
      {
        "label": "Counselling Center",
        "href": "/resources/counselling-center"
      },
      {
        "label": "Auditorium/Halls",
        "href": "/resources/auditorium-halls"
      }
    ]
  },
  {
    "label": "IQAC",
    "href": "/iqac",
    "children": [
      {
        "label": "About",
        "href": "/iqac/about"
      },
      {
        "label": "Profile",
        "href": "/iqac/profile"
      },
      {
        "label": "Composition",
        "href": "/iqac/composition"
      },
      {
        "label": "AQAR",
        "href": "/iqac/aqar"
      },
      {
        "label": "Minutes & ATR",
        "href": "/iqac/minutes-atr"
      },
      {
        "label": "SSR",
        "href": "/iqac/ssr"
      },
      {
        "label": "Feedbacks",
        "href": "/iqac/feedbacks"
      },
      {
        "label": "Audit Reports",
        "href": "/iqac/audit-reports"
      },
      {
        "label": "Distinctiveness",
        "href": "/iqac/distinctiveness"
      },
      {
        "label": "Best Practices",
        "href": "/iqac/best-practices"
      },
      {
        "label": "Institutional Certificates",
        "href": "/iqac/institutional-certificates"
      }
    ]
  },
  {
    "label": "Campus Life",
    "href": "/campus-life"
  },
  {
    "label": "Innovation",
    "href": "/innovation",
    "children": [
      {
        "label": "IPR Cell",
        "href": "/innovation/ipr-cell"
      },
      {
        "label": "Publications",
        "href": "/innovation/publications"
      },
      {
        "label": "Institution Innovation Council",
        "href": "/innovation/institution-innovation-council"
      },
      {
        "label": "Young Innovators Programme",
        "href": "/innovation/young-innovators-programme"
      },
      {
        "label": "Innovation & Entrepreneurship Development Cell",
        "href": "/innovation/innovation-entrepreneurship-development-cell"
      }
    ]
  }
];

export const marqueeItems: string[] = [
  "Department of Management Studies Association Inauguration",
  "FIFA World Cup Celebration 2026",
  "Basheer Remembrance Day",
  "Students Placed in 2026",
  "Computer Science Association Inauguration",
  "Induction Programme 2026",
  "Department of Commerce Association Inauguration"
];
