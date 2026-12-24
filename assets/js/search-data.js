// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-quiénes-somos",
    title: "¿Quiénes somos?",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-eventos",
          title: "Eventos",
          description: "Escuelas, talleres y otras actividades del colectivo.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/eventos/";
          },
        },{id: "nav-personas",
          title: "Personas",
          description: "Integrantes del colectivo.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/personas/";
          },
        },{id: "dropdown-escuela-de-machine-learning-honduras-2026",
              title: "Escuela de Machine Learning, Honduras 2026",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/eventos/escuela-machine-learning-honduras-2026/";
              },
            },{id: "dropdown-primera-escuela-de-biofísica-de-guatemala-2025",
              title: "Primera Escuela de Biofísica de Guatemala 2025",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/eventos/escuela-biofisica-2025/";
              },
            },{id: "eventos-primera-escuela-de-biofísica-de-guatemala-2025",
          title: 'Primera Escuela de Biofísica de Guatemala 2025',
          description: "26 de noviembre – 5 de diciembre de 2025, Universidad del Valle de Guatemala, Guatemala.",
          section: "Eventos",handler: () => {
              window.location.href = "/eventos/escuela-biofisica-2025/";
            },},{id: "eventos-escuela-de-teoría-y-aplicaciones-de-machine-learning-honduras-2026",
          title: 'Escuela de Teoría y Aplicaciones de Machine Learning, Honduras 2026',
          description: "23 de noviembre – 4 de diciembre de 2026, Universidad Nacional Autónoma de Honduras, Tegucigalpa.",
          section: "Eventos",handler: () => {
              window.location.href = "/eventos/escuela-machine-learning-honduras-2026/";
            },},{
        id: 'social-instagram',
        title: 'Instagram',
        section: 'Socials',
        handler: () => {
          window.open("https://instagram.com/biofisicagt", "_blank");
        },
      },{
        id: 'social-youtube',
        title: 'YouTube',
        section: 'Socials',
        handler: () => {
          window.open("https://youtube.com/@BiofisicaGuatemala", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
