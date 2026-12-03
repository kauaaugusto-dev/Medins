import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CarFront,
  ChartNoAxesCombined,
  Heart,
  House,
  Menu,
  ShieldCheck,
  Smile,
  Stethoscope,
  X,
  type LucideIcon,
} from 'lucide-react'
import './App.css'

const instagramUrl = 'https://www.instagram.com/medinscorretoradeseguros/'
const copyrightYear = new Date().getFullYear()

const navigation = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Seguros', href: '#solucoes' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Contato', href: '#contato' },
]

type Service = {
  name: string
  description: string
  icon: LucideIcon
}

type ServiceGroup = {
  title: string
  description: string
  services: Service[]
}

const serviceGroups: ServiceGroup[] = [
  {
    title: 'Para a sua vida',
    description: 'Proteção para os caminhos, a casa e as pessoas que fazem parte da sua história.',
    services: [
      { name: 'Auto', description: 'Converse com a Medins sobre proteção para o seu veículo.', icon: CarFront },
      { name: 'Residencial', description: 'Conheça possibilidades para proteger o seu lar.', icon: House },
      { name: 'Vida', description: 'Entenda opções de proteção para você e sua família.', icon: Heart },
    ],
  },
  {
    title: 'Para a sua empresa',
    description: 'Orientação para avaliar alternativas de proteção para o negócio e as pessoas.',
    services: [
      { name: 'Empresa', description: 'Converse sobre as necessidades de proteção do seu negócio.', icon: BriefcaseBusiness },
      { name: 'Saúde', description: 'Consulte possibilidades relacionadas à saúde.', icon: Stethoscope },
      { name: 'Odonto', description: 'Consulte possibilidades de assistência odontológica.', icon: Smile },
    ],
  },
  {
    title: 'Para os seus planos',
    description: 'Um espaço para conversar sobre projetos e planejamento de longo prazo.',
    services: [
      { name: 'Consórcios', description: 'Conheça as possibilidades para os seus próximos planos.', icon: ShieldCheck },
      { name: 'Previdência', description: 'Converse sobre alternativas para planejar o futuro.', icon: ChartNoAxesCombined },
    ],
  },
]

const benefits = [
  {
    number: '01',
    title: 'Escuta atenta',
    description: 'A conversa começa pelas suas prioridades, não por uma solução pronta.',
  },
  {
    number: '02',
    title: 'Orientação clara',
    description: 'Você entende as possibilidades antes de decidir o que faz sentido.',
  },
  {
    number: '03',
    title: 'Acompanhamento próximo',
    description: 'Conte com uma corretora para orientar você ao longo da contratação.',
  },
]

const steps = [
  { number: '01', title: 'Converse com a Medins', description: 'Conte o que você gostaria de proteger ou planejar.' },
  { number: '02', title: 'Compartilhe suas necessidades', description: 'Cada contexto ajuda a direcionar a conversa.' },
  { number: '03', title: 'Receba orientação', description: 'Conheça as possibilidades e esclareça suas dúvidas.' },
  { number: '04', title: 'Avalie com tranquilidade', description: 'Siga com a alternativa que fizer sentido para você.' },
]

type ContactForm = {
  name: string
  phone: string
  interest: string
  message: string
}

const emptyForm: ContactForm = {
  name: '',
  phone: '',
  interest: '',
  message: '',
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState<ContactForm>(emptyForm)
  const [preparedMessage, setPreparedMessage] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [copyFeedback, setCopyFeedback] = useState('')

  useEffect(() => {
    document.documentElement.classList.add('has-reveal')
    const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return () => document.documentElement.classList.remove('has-reveal')
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    )

    revealElements.forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('has-reveal')
    }
  }, [])

  const updateForm = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setPreparedMessage('')
    setCopyFeedback('')
    if (field === 'phone') setPhoneError('')
  }

  const selectService = (name: string) => {
    updateForm('interest', name)
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    document.getElementById('contato')?.scrollIntoView({ behavior })
  }

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const phoneDigits = form.phone.replace(/\D/g, '')
    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      setPhoneError('Informe um telefone com DDD para que a Medins possa identificar seu contato.')
      return
    }

    setPhoneError('')
    setPreparedMessage(
      [
        'Olá, Medins! Gostaria de conversar sobre uma solução de seguro.',
        '',
        `Nome: ${form.name.trim()}`,
        `Telefone: ${form.phone.trim()}`,
        `Interesse: ${form.interest}`,
        `Mensagem: ${form.message.trim()}`,
      ].join('\n'),
    )
    setCopyFeedback('')
  }

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(preparedMessage)
      setCopyFeedback('Mensagem copiada. Abra o Instagram oficial e cole o texto na conversa.')
    } catch {
      setCopyFeedback('Não foi possível copiar automaticamente. Selecione e copie o texto acima.')
    }
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Medins Corretora de Seguros — início">
            <img src="/medins-logo.jpg" alt="Medins Corretora de Seguros" width="64" height="64" />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} strokeWidth={1.6} /> : <Menu size={21} strokeWidth={1.6} />}
          </button>

          <nav
            className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
            aria-label="Navegação principal"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a className="header-cta" href="#contato" onClick={() => setMenuOpen(false)}>
              Solicitar atendimento <ArrowUpRight size={15} strokeWidth={1.7} />
            </a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero-section" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-mark" /> Corretora de seguros</p>
            <h1>Proteção para o que realmente <em>importa.</em></h1>
            <p className="hero-description">
              Conte com a Medins para encontrar soluções em seguros que acompanham suas necessidades
              e protegem o seu futuro.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#solucoes">
                Encontre o seguro ideal <ArrowRight size={16} strokeWidth={1.7} />
              </a>
              <a className="text-link" href={instagramUrl} target="_blank" rel="noreferrer">
                Fale com um especialista <ArrowUpRight size={15} strokeWidth={1.7} />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="footnote-rule" />
              <span>Orientação próxima para escolhas mais conscientes.</span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src="/hero-familia.jpg"
              alt="Família reunida à beira-mar ao pôr do sol, em um momento de convivência."
              width="1500"
              height="1000"
              fetchPriority="high"
            />
            <div className="hero-image-shade" />
            <p className="image-caption">Cuidar do que importa começa com uma conversa.</p>
            <span className="image-index">MEDINS — SEGUROS</span>
          </div>
        </section>

        <section className="intro-strip" aria-label="Áreas de proteção">
          <span>Pessoas</span><i />
          <span>Patrimônio</span><i />
          <span>Negócios</span><i />
          <span>Planos para o futuro</span>
        </section>

        <section className="about-section section-shell" id="sobre">
          <div className="about-image-wrap" data-reveal>
            <img
              src="/atendimento.jpg"
              alt="Pessoas reunidas em ambiente de trabalho, colaborando ao redor de uma mesa."
              width="1000"
              height="1500"
              loading="lazy"
            />
            <span className="about-image-label">Uma escolha bem orientada faz diferença.</span>
          </div>
          <div className="about-copy" data-reveal>
            <p className="eyebrow"><span className="eyebrow-mark" /> Sobre a Medins</p>
            <h2>Mais do que seguros, relações de <em>confiança.</em></h2>
            <p>
              Cada pessoa, família ou negócio tem uma história e prioridades próprias. A Medins
              aproxima você de possibilidades de proteção com uma conversa clara e atenta ao que
              realmente precisa.
            </p>
            <p>
              Sem fórmulas prontas: o primeiro passo é entender o seu momento, apresentar caminhos
              e ajudar você a avaliar as opções com tranquilidade.
            </p>
            <a className="text-link" href="#diferenciais">
              Conheça nosso jeito de atender <ArrowDownRight size={16} strokeWidth={1.6} />
            </a>
          </div>
        </section>

        <section className="solutions-section" id="solucoes">
          <div className="section-shell">
            <div className="section-heading solutions-heading" data-reveal>
              <div>
                <p className="eyebrow eyebrow-light"><span className="eyebrow-mark" /> Soluções em seguros</p>
                <h2>Proteção para diferentes momentos da <em>vida.</em></h2>
              </div>
              <p>
                Estas são as modalidades apresentadas nos canais da Medins. Converse com a equipe
                para entender disponibilidade, condições e o que pode fazer sentido para você.
              </p>
            </div>

            <div className="service-groups">
              {serviceGroups.map((group, groupIndex) => (
                <div className="service-group" key={group.title} data-reveal>
                  <div className="service-group-heading">
                    <span className="group-index">0{groupIndex + 1}</span>
                    <div>
                      <h3>{group.title}</h3>
                      <p>{group.description}</p>
                    </div>
                  </div>
                  <div className="service-list">
                    {group.services.map((service) => {
                      const Icon = service.icon
                      return (
                        <article className="service-item" key={service.name}>
                          <div className="service-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.45} /></div>
                          <div className="service-copy">
                            <h4>{service.name}</h4>
                            <p>{service.description}</p>
                          </div>
                          <button
                            className="service-link"
                            type="button"
                            onClick={() => selectService(service.name)}
                            aria-label={`Consultar sobre ${service.name}`}
                          >
                            <span>Consultar</span><ArrowUpRight size={15} strokeWidth={1.6} />
                          </button>
                        </article>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
            <p className="availability-note">
              A oferta e as condições de cada solução dependem de análise e confirmação no atendimento.
            </p>
          </div>
        </section>

        <section className="difference-section section-shell" id="diferenciais">
          <div className="difference-intro" data-reveal>
            <p className="eyebrow"><span className="eyebrow-mark" /> O jeito Medins</p>
            <h2>Por que contar com a <em>Medins?</em></h2>
            <p>
              Escolher proteção pode gerar dúvidas. Uma boa orientação ajuda a transformar perguntas
              em decisões mais claras.
            </p>
            <a className="text-link" href="#contato">
              Vamos conversar <ArrowRight size={16} strokeWidth={1.6} />
            </a>
          </div>
          <div className="benefit-list">
            {benefits.map((benefit) => (
              <article className="benefit-item" key={benefit.number} data-reveal>
                <span className="benefit-number">{benefit.number}</span>
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
                <ArrowUpRight className="benefit-arrow" size={17} strokeWidth={1.4} aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="process-section">
          <div className="section-shell">
            <div className="process-heading" data-reveal>
              <div>
                <p className="eyebrow"><span className="eyebrow-mark" /> Como funciona</p>
                <h2>Um caminho simples, <em>feito junto.</em></h2>
              </div>
              <p>Da primeira conversa à escolha, você sabe o que esperar em cada etapa.</p>
            </div>
            <div className="process-steps">
              {steps.map((step) => (
                <article className="process-step" key={step.number} data-reveal>
                  <span className="step-number">{step.number}</span>
                  <span className="step-line" aria-hidden="true" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-content" data-reveal>
            <p className="eyebrow eyebrow-light"><span className="eyebrow-mark" /> O próximo passo começa aqui</p>
            <h2>Proteja seu presente.<br />Planeje seu <em>futuro.</em></h2>
            <p>
              Cada pessoa e cada negócio possuem necessidades diferentes. Converse com a Medins e
              descubra as possibilidades de proteção para você.
            </p>
            <a className="button button-gold" href="#contato">
              Falar com a Medins <ArrowRight size={16} strokeWidth={1.7} />
            </a>
          </div>
          <div className="closing-mark" aria-hidden="true">M</div>
          <span className="closing-side-note">CUIDADO EM CADA ESCOLHA</span>
        </section>

        <section className="contact-section section-shell" id="contato">
          <div className="contact-intro" data-reveal>
            <p className="eyebrow"><span className="eyebrow-mark" /> Contato</p>
            <h2>Vamos conversar sobre o que importa <em>para você?</em></h2>
            <p>
              Conte um pouco sobre o que procura. A Medins está no Instagram para receber sua
              mensagem e orientar você no próximo passo.
            </p>
            <a className="instagram-contact" href={instagramUrl} target="_blank" rel="noreferrer">
              <span className="instagram-symbol" aria-hidden="true">ig</span>
              <span>
                <small>Canal oficial</small>
                <strong>@medinscorretoradeseguros</strong>
              </span>
              <ArrowUpRight size={18} strokeWidth={1.5} />
            </a>
            <p className="contact-availability">
              Telefone, WhatsApp, e-mail e endereço não estão informados publicamente no perfil consultado.
            </p>
          </div>

          <div className="contact-form-wrap" data-reveal>
            <form className="contact-form" onSubmit={submitForm}>
              <div className="form-heading">
                <span>01 / 02</span>
                <h3>Conte como podemos ajudar</h3>
              </div>
              <label>
                <span>Seu nome</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Como podemos chamar você?"
                  value={form.name}
                  onChange={(event) => updateForm('name', event.target.value)}
                  required
                />
              </label>
              <label>
                <span>Telefone com DDD</span>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="(00) 00000-0000"
                  value={form.phone}
                  onChange={(event) => updateForm('phone', event.target.value)}
                  aria-describedby={phoneError ? 'phone-error' : undefined}
                  required
                />
                {phoneError && <span className="field-error" id="phone-error" role="alert">{phoneError}</span>}
              </label>
              <label>
                <span>Tipo de seguro de interesse</span>
                <select
                  name="interest"
                  value={form.interest}
                  onChange={(event) => updateForm('interest', event.target.value)}
                  required
                >
                  <option value="" disabled>Selecione uma opção</option>
                  <option value="Auto">Auto</option>
                  <option value="Residencial">Residencial</option>
                  <option value="Vida">Vida</option>
                  <option value="Empresa">Empresa</option>
                  <option value="Saúde">Saúde</option>
                  <option value="Odonto">Odonto</option>
                  <option value="Consórcios">Consórcios</option>
                  <option value="Previdência">Previdência</option>
                  <option value="Ainda não sei">Ainda não sei</option>
                </select>
              </label>
              <label>
                <span>Mensagem</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="O que você gostaria de proteger ou planejar?"
                  value={form.message}
                  onChange={(event) => updateForm('message', event.target.value)}
                  required
                />
              </label>
              <button className="button button-primary form-submit" type="submit">
                Preparar mensagem <ArrowRight size={16} strokeWidth={1.7} />
              </button>
              <p className="form-disclaimer">
                Seus dados não são enviados nem armazenados neste site. Você escolhe se deseja
                compartilhá-los pelo Instagram.
              </p>
            </form>

            {preparedMessage && (
              <div className="prepared-message" aria-live="polite">
                <div className="prepared-message-heading">
                  <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />
                  <p>Mensagem pronta para enviar</p>
                </div>
                <textarea aria-label="Mensagem preparada para copiar" readOnly value={preparedMessage} rows={7} />
                <button className="copy-button" type="button" onClick={copyMessage}>
                  {copyFeedback.startsWith('Mensagem copiada') ? 'Copiada' : 'Copiar mensagem'}
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </button>
                {copyFeedback && <p className="copy-feedback" role="status">{copyFeedback}</p>}
                <a className="prepared-instagram-link" href={instagramUrl} target="_blank" rel="noreferrer">
                  Continuar para o Instagram oficial <ArrowUpRight size={14} strokeWidth={1.5} />
                </a>
              </div>
            )}
          </div>
        </section>

        <section className="privacy-section" id="privacidade">
          <div className="section-shell privacy-inner">
            <p className="eyebrow"><span className="eyebrow-mark" /> Privacidade</p>
            <p>
              As informações preenchidas ficam somente nesta página. Este site não armazena nem
              transmite seus dados; eles só serão compartilhados se você copiar a mensagem e enviá-la
              pelo Instagram.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-main">
          <div className="footer-brand">
            <a className="brand" href="#inicio" aria-label="Medins Corretora de Seguros — voltar ao início">
              <img src="/medins-logo.jpg" alt="" width="58" height="58" loading="lazy" />
            </a>
            <p>Corretora de Seguros</p>
            <span>Proteção para você e seu patrimônio.</span>
          </div>
          <div className="footer-navigation">
            <p className="footer-label">Navegue</p>
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
          </div>
          <div className="footer-social">
            <p className="footer-label">Acompanhe e fale com a Medins</p>
            <a href={instagramUrl} target="_blank" rel="noreferrer">
              Instagram <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
            <a href="#privacidade">Política de Privacidade</a>
          </div>
        </div>
        <div className="section-shell footer-bottom">
          <span>© {copyrightYear} Medins Corretora de Seguros</span>
          <span>Todos os direitos reservados.</span>
        </div>
      </footer>
    </>
  )
}

export default App
