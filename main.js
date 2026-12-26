i18next
  .use(i18nextHttpBackend)
  .use(ReactI18next.initReactI18next)
  .init(
    {
      fallbackLng: "pt",
      lng: "pt",
      backend: {
        loadPath: "locales/{{lng}}/translation.json",
      },
      interpolation: {
        escapeValue: false,
      },
    },
    (err) => {
      if (err) console.error("Erro ao carregar i18next:", err);
      const rootElement = document.getElementById("root");
      const root = ReactDOM.createRoot(rootElement);
      root.render(React.createElement(App));
    },
  );

function App() {
  const { t, i18n } = ReactI18next.useTranslation();

  const [menuOpen, setMenuOpen] = React.useState(false);
  const [showScrollTop, setShowScrollTop] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const projects = [
    {
      id: 5,
      titleKey: "proj5_title",
      descKey: "proj5_desc",
      tagsKey: "proj5_tags",
      image: "./assets/project5.png",
      projectUrl: "https://compemonn.streamlit.app/",
      codeUrl: "https://github.com/kayobass/compemon",
      hasProjectLink: true,
      hasCodeLink: true,
    },
    {
      id: 6,
      titleKey: "proj6_title",
      descKey: "proj6_desc",
      tagsKey: "proj6_tags",
      image: "./assets/project6.png",
      projectUrl: "https://aapuradornotasufs.streamlit.app/",
      codeUrl: "https://github.com/kayobass/apurador-notas",
      hasProjectLink: true,
      hasCodeLink: true,
    },
    {
      id: 4,
      titleKey: "proj4_title",
      descKey: "proj4_desc",
      tagsKey: "proj4_tags",
      image: "./assets/project4.png",
      projectUrl:
        "https://discord.com/oauth2/authorize?client_id=1501777296950825121&permissions=4506247475616960&integration_type=0&scope=bot",
      codeUrl: "https://github.com/kayobass/xilove",
      hasProjectLink: true,
      hasCodeLink: true,
    },
    {
      id: 2,
      titleKey: "proj2_title",
      descKey: "proj2_desc",
      tagsKey: "proj2_tags",
      image: "./assets/project2.png",
      projectUrl: "",
      codeUrl: "https://github.com/kayobass/instagram-engagement-analysis",
      hasProjectLink: false,
      hasCodeLink: true,
    },
    {
      id: 3,
      titleKey: "proj3_title",
      descKey: "proj3_desc",
      tagsKey: "proj3_tags",
      image: "./assets/project3.png",
      projectUrl: "",
      codeUrl: "https://github.com/kayobass/drawable-app",
      hasProjectLink: false,
      hasCodeLink: true,
    },
  ];

  const professionalExp = [
    {
      id: 1,
      titleKey: "job1_title",
      companyKey: "job1_company",
      periodKey: "job1_period",
      descKey: "job1_desc",
    },
  ];

  const academicExp = [
    {
      id: 1,
      degreeKey: "academic1_degree",
      institutionKey: "academic1_inst",
      yearKey: "academic1_year",
    },
  ];

  const languages = [
    {
      id: 1,
      nameKey: "lang_pt_name",
      levelKey: "lang_pt_level",
      percentage: 100,
    },
    {
      id: 2,
      nameKey: "lang_en_name",
      levelKey: "lang_en_level",
      percentage: 33,
    },
  ];

  const courses = [
    {
      id: 3,
      titleKey: "course3_title",
      descKey: "course3_desc",
      durationKey: "course3_duration",
      yearKey: "course3_year",
      authorKey: "course3_author",
      linkKey: "course3_link",
      tagsKey: "course3_tags",
    },
    {
      id: 2,
      titleKey: "course2_title",
      descKey: "course2_desc",
      durationKey: "course2_duration",
      yearKey: "course2_year",
      authorKey: "course2_author",
      linkKey: "course2_link",
      tagsKey: "course2_tags",
    },
    {
      id: 1,
      titleKey: "course1_title",
      descKey: "course1_desc",
      durationKey: "course1_duration",
      yearKey: "course1_year",
      authorKey: "course1_author",
      linkKey: "course1_link",
      tagsKey: "course1_tags",
    },
  ];

  const socials = [
    {
      name: "GitHub",
      url: "https://github.com/kayobass",
      icon: "🐙",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/kayoaruj/",
      icon: "🔗",
    },
    {
      name: "Youtube",
      url: "https://www.youtube.com/@kayobass",
      icon: "▶️",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/eukayobass/",
      icon: "📸",
    },
    {
      name: "E-mail",
      url: "mailto:devarujo@aol.com",
      icon: "✉️",
    },
  ];

  const stacks = [
    {
      name: "Python",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "Pandas",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
    },
    {
      name: "Matplotlib",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg",
    },
    {
      name: "Streamlit",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg",
    },
    {
      name: "Sql",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
    },
    {
      name: "Git",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
  ];

  return React.createElement(
    "div",
    { className: "container" },
    React.createElement(
      "header",
      null,
      React.createElement(
        "div",
        { className: "logo" },
        React.createElement("h1", null, "Kayo Araujo"),
      ),
      React.createElement(
        "nav",
        { className: `nav-menu${menuOpen ? " open" : ""}` },
        React.createElement(
          "a",
          { href: "#about", onClick: () => setMenuOpen(false) },
          t("menu_about"),
        ),
        React.createElement(
          "a",
          { href: "#stacks", onClick: () => setMenuOpen(false) },
          t("menu_stacks"),
        ),
        React.createElement(
          "a",
          { href: "#projects", onClick: () => setMenuOpen(false) },
          t("menu_projects"),
        ),
        React.createElement(
          "a",
          { href: "#professional", onClick: () => setMenuOpen(false) },
          t("menu_professional"),
        ),
        React.createElement(
          "a",
          { href: "#academic", onClick: () => setMenuOpen(false) },
          t("menu_academic"),
        ),
        React.createElement(
          "a",
          { href: "#courses", onClick: () => setMenuOpen(false) },
          t("courses_title"),
        ),
        React.createElement(
          "a",
          { href: "#contact", onClick: () => setMenuOpen(false) },
          t("menu_contact"),
        ),
      ),
      React.createElement(
        "button",
        {
          className: "hamburger-btn",
          onClick: () => setMenuOpen(!menuOpen),
          "aria-label": menuOpen ? "Close menu" : "Open menu",
        },
        React.createElement("span", null),
        React.createElement("span", null),
        React.createElement("span", null),
      ),
      React.createElement(
        "button",
        {
          className: "lang-toggle",
          onClick: () => changeLanguage(i18n.language === "pt" ? "en" : "pt"),
        },
        `${i18n.language === "pt" ? "EN" : "PT"} ${i18n.language === "pt" ? "🇬🇧" : "🇧🇷"}`,
      ),
    ),

    // Seção Sobre com foto
    React.createElement(
      "section",
      { id: "about", className: "about-section" },
      React.createElement(
        "div",
        { className: "about-image" },
        React.createElement("img", {
          src: "./assets/foto.jpg",
          alt: "Minha foto",
          onError: (e) => {
            e.target.src = "https://via.placeholder.com/240x240?text=Foto";
          },
        }),
      ),
      React.createElement(
        "div",
        { className: "about-text" },
        React.createElement("h2", null, t("about_title")),
        React.createElement("p", null, t("about_text1")),
        React.createElement("p", null, t("about_text2")),
      ),
    ),

    // Seção Stacks (skills)
    React.createElement(
      "section",
      { id: "stacks" },
      React.createElement(
        "h2",
        { className: "section-title" },
        t("stacks_title"),
      ),
      React.createElement(
        "div",
        { className: "stacks-container" },
        stacks.map((stack) =>
          React.createElement(
            "div",
            { key: stack.name, className: "stack-badge" },
            React.createElement("img", {
              src: stack.logo,
              alt: stack.name,
              className: "stack-icon",
              onError: (e) => {
                e.target.src = `https://via.placeholder.com/20x20?text=${stack.name.charAt(0)}`;
              },
            }),
            React.createElement("span", null, stack.name),
          ),
        ),
      ),
    ),

    // Seção Projects
    React.createElement(
      "section",
      { id: "projects" },
      React.createElement(
        "h2",
        { className: "section-title" },
        t("projects_title"),
      ),
      React.createElement(
        "div",
        { className: "card-grid" },
        projects.map((proj) =>
          React.createElement(
            "div",
            { key: proj.id, className: "card" },
            React.createElement(
              "div",
              { className: "project-image-container" },
              React.createElement("img", {
                src: proj.image,
                alt: t(proj.titleKey),
                className: "project-image",
                onError: (e) => {
                  e.target.src =
                    "https://via.placeholder.com/400x200?text=Projeto";
                },
              }),
            ),
            React.createElement(
              "div",
              { className: "project-info" },
              React.createElement(
                "h3",
                { className: "project-title" },
                t(proj.titleKey),
              ),
              React.createElement("p", null, t(proj.descKey)),
              t(proj.tagsKey, { returnObjects: true }) &&
                t(proj.tagsKey, { returnObjects: true }).length > 0 &&
                React.createElement(
                  "div",
                  { className: "tags-container" },
                  t(proj.tagsKey, { returnObjects: true }).map((tag, index) =>
                    React.createElement(
                      "span",
                      { key: index, className: "tag" },
                      tag,
                    ),
                  ),
                ),
              React.createElement(
                "div",
                { className: "project-buttons" },
                React.createElement(
                  "a",
                  {
                    href: proj.hasProjectLink ? proj.projectUrl : undefined,
                    target: proj.hasProjectLink ? "_blank" : undefined,
                    rel: proj.hasProjectLink
                      ? "noopener noreferrer"
                      : undefined,
                    className: `btn btn-primary${proj.hasProjectLink ? "" : " disabled"}`,
                    "aria-disabled": proj.hasProjectLink ? undefined : "true",
                    tabIndex: proj.hasProjectLink ? undefined : -1,
                  },
                  `🌐 ${t("project_link")}`,
                ),
                React.createElement(
                  "a",
                  {
                    href: proj.hasCodeLink ? proj.codeUrl : undefined,
                    target: proj.hasCodeLink ? "_blank" : undefined,
                    rel: proj.hasCodeLink ? "noopener noreferrer" : undefined,
                    className: `btn btn-secondary${proj.hasCodeLink ? "" : " disabled"}`,
                    "aria-disabled": proj.hasCodeLink ? undefined : "true",
                    tabIndex: proj.hasCodeLink ? undefined : -1,
                  },
                  `🐙 ${t("code_link")}`,
                ),
              ),
            ),
          ),
        ),
      ),
    ),

    // Seção Professional
    React.createElement(
      "section",
      { id: "professional" },
      React.createElement(
        "h2",
        { className: "section-title" },
        t("professional_title"),
      ),
      React.createElement(
        "div",
        null,
        professionalExp.map((exp) =>
          React.createElement(
            "div",
            { key: exp.id, className: "timeline-item" },
            React.createElement(
              "div",
              { className: "timeline-title" },
              t(exp.titleKey),
            ),
            React.createElement(
              "div",
              { className: "timeline-sub" },
              `${t(exp.companyKey)} | ${t(exp.periodKey)}`,
            ),
            React.createElement("p", null, t(exp.descKey)),
          ),
        ),
      ),
    ),

    // Seção Academic
    React.createElement(
      "section",
      { id: "academic" },
      React.createElement(
        "h2",
        { className: "section-title" },
        t("academic_title"),
      ),
      React.createElement(
        "div",
        null,
        academicExp.map((acad) =>
          React.createElement(
            "div",
            { key: acad.id, className: "timeline-item" },
            React.createElement(
              "div",
              { className: "timeline-title" },
              t(acad.degreeKey),
            ),
            React.createElement(
              "div",
              { className: "timeline-sub" },
              `${t(acad.institutionKey)} • ${t(acad.yearKey)}`,
            ),
          ),
        ),
      ),
    ),

    // Seção Cursos e Certificações
    React.createElement(
      "section",
      { id: "courses" },
      React.createElement(
        "h2",
        { className: "section-title" },
        t("courses_title"),
      ),
      React.createElement(
        "div",
        { className: "courses-grid" },
        courses.map((course) =>
          React.createElement(
            "div",
            { key: course.id, className: "course-card" },
            React.createElement(
              "div",
              { className: "course-main" },
              React.createElement(
                "h3",
                { className: "course-title" },
                t(course.titleKey),
              ),
              React.createElement(
                "div",
                { className: "course-author" },
                t(course.authorKey),
              ),
              React.createElement(
                "p",
                { className: "course-desc" },
                t(course.descKey),
              ),
            ),
            React.createElement(
              "div",
              { className: "course-side" },
              React.createElement(
                "div",
                { className: "course-meta" },
                React.createElement(
                  "span",
                  { className: "course-meta-item" },
                  `📅 ${t(course.yearKey)}`,
                ),
                React.createElement(
                  "span",
                  { className: "course-meta-item" },
                  `⏱ ${t(course.durationKey)}`,
                ),
              ),
              t(course.tagsKey, { returnObjects: true }) &&
                t(course.tagsKey, { returnObjects: true }).length > 0 &&
                React.createElement(
                  "div",
                  { className: "tags-container" },
                  t(course.tagsKey, { returnObjects: true }).map((tag, index) =>
                    React.createElement(
                      "span",
                      { key: index, className: "tag" },
                      tag,
                    ),
                  ),
                ),
              React.createElement(
                "a",
                {
                  href: t(course.linkKey),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "cert-link",
                },
                `📄 ${t("view_certificate")}`,
              ),
            ),
          ),
        ),
      ),
    ),

    // Seção Idiomas
    React.createElement(
      "section",
      { id: "languages" },
      React.createElement(
        "h2",
        { className: "section-title" },
        t("languages_title"),
      ),
      React.createElement(
        "div",
        { className: "languages-grid" },
        languages.map((lang) =>
          React.createElement(
            "div",
            { key: lang.id, className: "language-card" },
            React.createElement(
              "div",
              { className: "language-header" },
              React.createElement(
                "span",
                { className: "language-name" },
                t(lang.nameKey),
              ),
              React.createElement(
                "span",
                { className: "language-level" },
                t(lang.levelKey),
              ),
            ),
            React.createElement(
              "div",
              { className: "progress-bar-bg" },
              React.createElement("div", {
                className: "progress-bar-fill",
                style: { width: `${lang.percentage}%` },
              }),
            ),
          ),
        ),
      ),
    ),

    // Seção Contact
    React.createElement(
      "section",
      { id: "contact" },
      React.createElement(
        "h2",
        { className: "section-title" },
        t("social_title"),
      ),
      React.createElement(
        "div",
        { className: "social-links" },
        socials.map((social) =>
          React.createElement(
            "a",
            {
              key: social.name,
              href: social.url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "social-icon",
            },
            `${social.icon} ${social.name}`,
          ),
        ),
      ),
    ),

    // Footer
    React.createElement(
      "footer",
      null,
      `© ${new Date().getFullYear()} — ${t("footer_text")}`,
    ),

    showScrollTop &&
      React.createElement(
        "button",
        {
          className: "scroll-top-btn",
          onClick: scrollToTop,
          "aria-label": "Voltar ao topo",
        },
        "\u2191",
      ),
  );
}
