import { Github, Linkedin, Mail, Twitter } from './Icons'

const inbox = 'joseppascualbadia@gmail.com'

const channels = [
  { href: 'https://github.com/hatsyio', label: 'GitHub', Icon: Github },
  { href: 'https://x.com/hatsyio', label: 'X', Icon: Twitter },
  { href: 'https://www.linkedin.com/in/josep-pascual-badia-123219441/', label: 'LinkedIn', Icon: Linkedin },
]

const sectionLabelClass = 'text-xs font-semibold uppercase text-primary'
const sectionLabelStyle = { letterSpacing: '0.09em' }

function ContactTile({ href, label, Icon }: Readonly<(typeof channels)[number]>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-[44px] items-center gap-3 rounded-[var(--radius)] border border-border bg-card/40 px-[var(--space-lg)] py-[var(--space-md)] text-foreground transition-colors duration-[var(--dur-short)] hover:border-primary hover:text-primary focus-visible:border-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
    >
      <Icon className="h-5 w-5 shrink-0 text-current transition-colors duration-[var(--dur-short)]" />
      <span className="font-medium">{label}</span>
    </a>
  )
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-6 py-[var(--space-2xl)]">
      <div className="mx-auto w-full max-w-[58ch]">
        <h2 className={`${sectionLabelClass} mb-[var(--space-lg)]`} style={sectionLabelStyle}>
          Contact
        </h2>

        <p className="mb-[var(--space-lg)] font-body text-lg leading-[1.65] text-muted-foreground">
          Tell me about a project you&rsquo;d like to hire me for or an idea you&rsquo;d like to build together.
        </p>

        <div className="mb-[var(--space-xl)] flex flex-wrap items-center gap-x-[var(--space-md)] gap-y-[var(--space-xs)]">
          <a
            href={`mailto:${inbox}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius)] bg-primary px-[var(--space-md)] font-semibold text-primary-foreground hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
            Email me
          </a>
          <span className="text-muted-foreground">{inbox}</span>
        </div>

        <div className="grid grid-cols-1 gap-[var(--space-md)] min-[40rem]:grid-cols-2">
          {channels.map((channel) => (
            <ContactTile key={channel.label} {...channel} />
          ))}
        </div>
      </div>
    </section>
  )
}
