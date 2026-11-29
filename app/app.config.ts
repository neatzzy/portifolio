export default defineAppConfig({
  global: {
    picture: {
      dark: 'https://avatars.githubusercontent.com/u/138946211?v=4',
      light: 'https://avatars.githubusercontent.com/u/138946211?v=4',
      alt: 'Foto de Élvis'
    },
    meetingLink: 'https://www.linkedin.com/in/elviscmjr/',
    email: 'elviscorreamirandajr@gmail.com',
    available: true
  },
  ui: {
    colors: {
      primary: 'blue',
      neutral: 'neutral'
    },
    pageHero: {
      slots: {
        container: 'py-18 sm:py-24 lg:py-32',
        title: 'mx-auto max-w-xl text-pretty text-3xl sm:text-4xl lg:text-5xl',
        description: 'mt-2 text-md mx-auto max-w-2xl text-pretty sm:text-md text-muted'
      }
    }
  },
  footer: {
    colorMode: false,
    links: [{
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/neatzzy',
      'target': '_blank',
      'aria-label': 'GitHub'
    }, {
      'icon': 'i-simple-icons-linkedin',
      'to': 'https://www.linkedin.com/in/elviscmjr/',
      'target': '_blank',
      'aria-label': 'LinkedIn'
    }, {
      'icon': 'i-lucide-mail',
      'to': 'mailto:elviscorreamirandajr@gmail.com',
      'aria-label': 'Email'
    }]
  }
})
