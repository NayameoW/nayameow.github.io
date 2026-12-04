// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Research papers and preprints in reverse chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-photography",
          title: "Photography",
          description: "Quiet corners, winter slopes, and city walks — shot across Japan and beyond.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/photography/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-our-paper-raf-is-accepted-by-acl-26-main-conference",
          title: 'Our paper RAF is accepted by ACL 26 Main conference.',
          description: "",
          section: "News",},{id: "news-i-will-start-as-a-ph-d-student-at-the-institute-of-science-tokyo-in-fall-2026",
          title: 'I will start as a Ph.D. student at the Institute of Science Tokyo...',
          description: "",
          section: "News",},{id: "news-i-attended-acl-2026-presented-my-poster-and-made-many-new-friends",
          title: 'I attended ACL 2026, presented my poster, and made many new friends.',
          description: "",
          section: "News",},{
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
