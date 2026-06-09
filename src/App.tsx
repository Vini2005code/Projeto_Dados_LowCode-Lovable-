import { FormEvent, useState } from "react";
import {
  Award,
  Check,
  Drill,
  Facebook,
  Heart,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Wrench,
  X,
} from "lucide-react";

const phoneDisplay = "+351 928 327 998";
const phoneNumber = "351928327998";
const whatsappText = encodeURIComponent(
  "Olá, gostaria de solicitar um orçamento para redes de proteção."
);
const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappText}`;

const logo = "/elshaday/original-logo.jpeg";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
];

const trustBadges = [
  "Atendimento Profissional",
  "Materiais de Qualidade",
  "Instalação Segura",
  "Orçamento Sem Compromisso",
];

const highlights = [
  "Atendimento personalizado",
  "Compromisso com a segurança",
  "Instalação profissional",
  "Materiais resistentes",
];

const services = [
  {
    title: "Venda de Redes",
    description: "Redes de proteção resistentes e de alta qualidade.",
    icon: ShoppingCart,
  },
  {
    title: "Instalação",
    description: "Instalação profissional realizada com segurança e precisão.",
    icon: Drill,
  },
  {
    title: "Manutenção",
    description: "Inspeção e manutenção para garantir máxima durabilidade.",
    icon: Wrench,
  },
  {
    title: "Desmontagem",
    description: "Remoção segura sem causar danos ao local.",
    icon: PackageCheck,
  },
];

const reasons = [
  "Segurança para sua família",
  "Materiais certificados",
  "Atendimento rápido",
  "Instalação profissional",
  "Excelente custo-benefício",
  "Garantia de qualidade",
];

const gallery = [
  {
    src: "/elshaday/hero-balcony.jpg",
    title: "Varandas Protegidas",
    alt: "Varanda de apartamento com rede de proteção",
  },
  {
    src: "/elshaday/gallery-window.jpg",
    title: "Janelas Seguras",
    alt: "Janela residencial com rede de proteção",
  },
  {
    src: "/elshaday/gallery-terrace.jpg",
    title: "Terraços Residenciais",
    alt: "Terraço moderno com rede de proteção",
  },
  {
    src: "/elshaday/gallery-stairs.jpg",
    title: "Escadarias",
    alt: "Escadaria interna com rede de segurança",
  },
];

const testimonials = [
  {
    name: "Mariana Costa",
    text: "Serviço impecável. A equipa foi pontual, explicou tudo com clareza e deixou a varanda segura para as crianças.",
  },
  {
    name: "Ricardo Almeida",
    text: "Instalação muito profissional e acabamento discreto. Recomendo para quem tem animais em apartamento.",
  },
  {
    name: "Sofia Martins",
    text: "Atendimento rápido, material de qualidade e preço justo. A casa ficou protegida sem perder a estética.",
  },
];

function App() {
  const [selectedImage, setSelectedImage] = useState<(typeof gallery)[number] | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);
  const handleQuoteSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = encodeURIComponent(
      [
        "Olá, gostaria de solicitar um orçamento.",
        `Nome: ${data.get("nome") || ""}`,
        `Telefone: ${data.get("telefone") || ""}`,
        `Email: ${data.get("email") || ""}`,
        `Mensagem: ${data.get("mensagem") || ""}`,
      ].join("\n")
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#23003F]">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#23003F]/90 shadow-2xl shadow-[#23003F]/20 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Elshaday Redes">
            <img
              src={logo}
              alt="Logo Elshaday Redes"
              className="h-14 w-14 rounded-2xl border border-[#D4A017]/50 object-cover shadow-lg shadow-[#D4A017]/20"
            />
            <div className="leading-tight">
              <span className="block text-lg font-black tracking-tight text-white">Elshaday</span>
              <span className="block text-sm font-bold uppercase tracking-[0.28em] text-[#D4A017]">Redes</span>
            </div>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-white/85 transition hover:text-[#D4A017]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4A017] px-5 py-3 text-sm font-black text-[#23003F] shadow-lg shadow-[#D4A017]/30 transition hover:-translate-y-0.5 hover:bg-[#f0bd34]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((value) => !value)}
            className="rounded-full border border-white/15 p-3 text-white lg:hidden"
            aria-label="Abrir menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {isMenuOpen && (
          <div className="border-t border-white/10 bg-[#23003F] px-4 py-5 lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-2xl px-3 py-2 text-base font-semibold text-white/90 hover:bg-white/10"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4A017] px-5 py-3 font-black text-[#23003F]"
              >
                <MessageCircle className="h-5 w-5" />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative isolate overflow-hidden bg-[#23003F] pt-24 text-white">
          <div className="absolute inset-0 -z-20">
            <img
              src="/elshaday/hero-balcony.jpg"
              alt="Varanda com rede de proteção instalada"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#23003F] via-[#23003F]/88 to-[#23003F]/35" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(212,160,23,0.25),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(216,139,255,0.24),transparent_28%)]" />
          </div>

          <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
            <div className="animate-[fade-up_0.8s_ease_both]">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D4A017]/40 bg-white/10 px-4 py-2 text-sm font-bold text-[#D4A017] backdrop-blur">
                <ShieldCheck className="h-4 w-4" />
                Segurança • Qualidade • Confiança
              </div>
              <h1 className="max-w-4xl text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl lg:text-7xl">
                Redes de Proteção com Segurança, Qualidade e Confiança
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">
                Protegemos famílias, crianças e animais de estimação com soluções profissionais em redes de proteção
                para apartamentos, janelas, varandas e residências.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contato"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4A017] px-8 py-4 text-base font-black text-[#23003F] shadow-2xl shadow-[#D4A017]/30 transition hover:-translate-y-1 hover:bg-[#f0bd34]"
                >
                  Solicitar Orçamento
                  <Sparkles className="h-5 w-5" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-8 py-4 text-base font-black text-white backdrop-blur transition hover:-translate-y-1 hover:border-[#D4A017] hover:text-[#D4A017]"
                >
                  <MessageCircle className="h-5 w-5" />
                  Falar no WhatsApp
                </a>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {trustBadges.map((badge) => (
                  <div key={badge} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
                    <Check className="h-5 w-5 flex-none rounded-full bg-[#D4A017] p-1 text-[#23003F]" />
                    <span className="font-semibold text-white/90">{badge}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md animate-[float-in_1s_ease_both] lg:max-w-lg">
              <div className="absolute -inset-8 rounded-[3rem] bg-[#D4A017]/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-[#D4A017]/55 bg-[#120020]/70 p-3 shadow-2xl shadow-black/40">
                <img src={logo} alt="Logo oficial Elshaday Redes" className="aspect-[3/4] w-full rounded-[1.5rem] object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section id="sobre" className="relative overflow-hidden bg-white py-20 sm:py-28">
          <div className="absolute left-0 top-0 h-48 w-48 rounded-full bg-[#D88BFF]/20 blur-3xl" />
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div className="relative">
              <div className="rounded-[2rem] border border-[#D4A017]/30 bg-[#23003F] p-3 shadow-2xl shadow-[#23003F]/20">
                <img
                  src="/elshaday/original-services.jpeg"
                  alt="Apresentação dos serviços da Elshaday Redes"
                  className="rounded-[1.5rem] object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-sm font-black uppercase tracking-[0.28em] text-[#D4A017]">Quem Somos</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
                Proteção residencial com acabamento profissional.
              </h2>
              <p className="mt-6 text-lg leading-8 text-[#3f2854]">
                A Elshaday Redes é uma empresa comprometida com segurança, qualidade e satisfação do cliente. Atuamos em
                Portugal com soluções sob medida para proteger apartamentos, varandas, janelas, terraços, escadarias e
                outros ambientes residenciais.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div key={item} className="rounded-3xl border border-[#23003F]/10 bg-[#F7F7F7] p-5 shadow-sm">
                    <ShieldCheck className="mb-4 h-8 w-8 text-[#D4A017]" />
                    <h3 className="font-black">{item}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="bg-[#F7F7F7] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-black uppercase tracking-[0.28em] text-[#D4A017]">Serviços</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Soluções completas em redes de proteção</h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {services.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="group rounded-[2rem] border border-[#23003F]/10 bg-white p-7 shadow-xl shadow-[#23003F]/5 transition hover:-translate-y-2 hover:border-[#D4A017]/60 hover:shadow-2xl hover:shadow-[#23003F]/12"
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4A017]/40 bg-[#23003F] text-[#D4A017] transition group-hover:scale-110">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-black">{title}</h3>
                  <p className="mt-3 leading-7 text-[#5d4b6b]">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#23003F] py-20 text-white sm:py-28">
          <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(45deg,transparent_45%,#D4A017_46%,#D4A017_48%,transparent_49%),linear-gradient(-45deg,transparent_45%,#D88BFF_46%,#D88BFF_48%,transparent_49%)] [background-size:46px_46px]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.28em] text-[#D4A017]">Confiança</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Por Que Escolher a Elshaday Redes?</h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map((reason) => (
                <div key={reason} className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur transition hover:border-[#D4A017]/70 hover:bg-white/15">
                  <Award className="mb-5 h-9 w-9 text-[#D4A017]" />
                  <h3 className="text-xl font-black">{reason}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="galeria" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.28em] text-[#D4A017]">Galeria</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Projetos Realizados</h2>
              </div>
              <p className="max-w-xl text-lg leading-8 text-[#5d4b6b]">
                Ambientes residenciais protegidos com instalação discreta, resistente e alinhada à estética da sua casa.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-4 md:grid-rows-2">
              {gallery.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  className={`group relative min-h-72 overflow-hidden rounded-[2rem] text-left shadow-2xl shadow-[#23003F]/10 ${
                    index === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-2"
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#23003F]/86 via-[#23003F]/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-flex rounded-full bg-[#D4A017] px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-[#23003F]">
                      Ver projeto
                    </span>
                    <h3 className="mt-3 text-2xl font-black text-white">{image.title}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F7F7F7] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-black uppercase tracking-[0.28em] text-[#D4A017]">Depoimentos</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">O Que Nossos Clientes Dizem</h2>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article key={testimonial.name} className="rounded-[2rem] border border-[#23003F]/10 bg-white p-7 shadow-xl shadow-[#23003F]/5">
                  <div className="mb-5 flex gap-1 text-[#D4A017]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <p className="leading-8 text-[#5d4b6b]">“{testimonial.text}”</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#23003F] text-[#D4A017]">
                      <Heart className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-black">{testimonial.name}</h3>
                      <p className="text-sm text-[#5d4b6b]">Cliente Elshaday Redes</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#23003F] py-20 text-white">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#D4A017]/20 blur-3xl" />
          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <ShieldCheck className="mx-auto mb-6 h-14 w-14 text-[#D4A017]" />
            <h2 className="text-4xl font-black tracking-tight sm:text-6xl">Proteja Quem Você Ama</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/78">
              Solicite um orçamento sem compromisso e descubra a melhor solução para sua residência.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-[#D4A017] px-9 py-5 text-lg font-black text-[#23003F] shadow-2xl shadow-[#D4A017]/25 transition hover:-translate-y-1 hover:bg-[#f0bd34]"
            >
              <MessageCircle className="h-6 w-6" />
              Falar no WhatsApp
            </a>
          </div>
        </section>

        <section id="contato" className="bg-white py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-[#D4A017]">Contato</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Solicite seu orçamento</h2>
              <p className="mt-5 text-lg leading-8 text-[#5d4b6b]">
                Fale com a Elshaday Redes e receba orientação profissional para proteger sua residência.
              </p>

              <div className="mt-8 space-y-4">
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-3xl border border-[#23003F]/10 bg-[#F7F7F7] p-5 transition hover:border-[#D4A017]">
                  <Phone className="h-6 w-6 text-[#D4A017]" />
                  <span className="font-bold">WhatsApp: {phoneDisplay}</span>
                </a>
                <a href="mailto:elshadayredes17@gmail.com" className="flex items-center gap-4 rounded-3xl border border-[#23003F]/10 bg-[#F7F7F7] p-5 transition hover:border-[#D4A017]">
                  <Mail className="h-6 w-6 text-[#D4A017]" />
                  <span className="font-bold">elshadayredes17@gmail.com</span>
                </a>
                <div className="flex items-center gap-4 rounded-3xl border border-[#23003F]/10 bg-[#F7F7F7] p-5">
                  <Facebook className="h-6 w-6 text-[#D4A017]" />
                  <span className="font-bold">Elshaday Redes de Proteção</span>
                </div>
                <div className="flex items-center gap-4 rounded-3xl border border-[#23003F]/10 bg-[#F7F7F7] p-5">
                  <Instagram className="h-6 w-6 text-[#D4A017]" />
                  <span className="font-bold">@elshadayredes17</span>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleQuoteSubmit}
              className="rounded-[2rem] border border-[#23003F]/10 bg-[#F7F7F7] p-5 shadow-2xl shadow-[#23003F]/10 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-black">Nome</span>
                  <input name="nome" className="w-full rounded-2xl border border-[#23003F]/10 bg-white px-4 py-4 outline-none transition focus:border-[#D4A017] focus:ring-4 focus:ring-[#D4A017]/15" placeholder="Seu nome" />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-black">Telefone</span>
                  <input name="telefone" className="w-full rounded-2xl border border-[#23003F]/10 bg-white px-4 py-4 outline-none transition focus:border-[#D4A017] focus:ring-4 focus:ring-[#D4A017]/15" placeholder="+351 000 000 000" />
                </label>
                <label className="space-y-2 sm:col-span-2">
                  <span className="text-sm font-black">Email</span>
                  <input name="email" type="email" className="w-full rounded-2xl border border-[#23003F]/10 bg-white px-4 py-4 outline-none transition focus:border-[#D4A017] focus:ring-4 focus:ring-[#D4A017]/15" placeholder="email@exemplo.com" />
                </label>
                <label className="space-y-2 sm:col-span-2">
                  <span className="text-sm font-black">Mensagem</span>
                  <textarea name="mensagem" className="min-h-36 w-full resize-none rounded-2xl border border-[#23003F]/10 bg-white px-4 py-4 outline-none transition focus:border-[#D4A017] focus:ring-4 focus:ring-[#D4A017]/15" placeholder="Conte-nos onde pretende instalar a rede de proteção." />
                </label>
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#23003F] px-8 py-4 text-base font-black text-white shadow-xl shadow-[#23003F]/20 transition hover:-translate-y-1 hover:bg-[#D4A017] hover:text-[#23003F]"
              >
                Solicitar Orçamento
                <MessageCircle className="h-5 w-5" />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[#140024] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <a href="#home" className="flex items-center gap-3">
              <img src={logo} alt="Logo Elshaday Redes" className="h-16 w-16 rounded-2xl border border-[#D4A017]/50 object-cover" />
              <div>
                <p className="text-2xl font-black">Elshaday Redes</p>
                <p className="text-[#D88BFF]">Proteção que você vê, cuidado que você sente.</p>
              </div>
            </a>
            <div className="flex flex-wrap gap-4">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="text-sm font-semibold text-white/75 hover:text-[#D4A017]">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/60 md:flex-row">
            <p>© 2026 Elshaday Redes. Todos os direitos reservados.</p>
            <p>WhatsApp {phoneDisplay} • @elshadayredes17</p>
          </div>
        </div>
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40 transition hover:-translate-y-1"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="h-8 w-8" />
      </a>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#140024]/90 p-4 backdrop-blur"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            aria-label="Fechar galeria"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="max-h-[86vh] max-w-6xl overflow-hidden rounded-[2rem] border border-[#D4A017]/40 bg-white p-2 shadow-2xl">
            <img src={selectedImage.src} alt={selectedImage.alt} className="max-h-[78vh] w-full rounded-[1.5rem] object-contain" />
            <div className="px-4 py-3">
              <h3 className="text-xl font-black text-[#23003F]">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
