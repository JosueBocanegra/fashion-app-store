
import { Link } from "react-router-dom";

import {
  Store,
  Target,
  Eye,
  Heart,
  Shield,
  Lightbulb,
  Users,
  Globe,
  CheckCircle,
  Award,
  Star,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const About = () => {
  const valores = [
    {
      icon: Shield,
      title: "Calidad en cada prenda",
      desc: "Seleccionamos los mejores materiales para garantizar durabilidad y confort.",
    },
    {
      icon: Lightbulb,
      title: "Innovación constante",
      desc: "Siempre a la vanguardia de las últimas tendencias y tecnologías.",
    },
    {
      icon: Heart,
      title: "Compromiso con el cliente",
      desc: "Tu satisfacción es nuestra prioridad número uno.",
    },
    {
      icon: Globe,
      title: "Responsabilidad social",
      desc: "Comprometidos con prácticas sostenibles y éticas.",
    },
  ];

  const stats = [
    { number: "10+", label: "Productos", icon: Store },
    { number: "50%", label: "Descuentos", icon: TrendingUp },
    { number: "24/7", label: "Atención", icon: Users },
    { number: "4.9", label: "Calificación", icon: Star },
  ];

  return (
    <main className="min-h-[70vh] bg-[#F5F1EB] text-[#292522]">

      <div className="mx-auto w-full max-w-[1300px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">

        {/* =====================================================
            ENCABEZADO
        ====================================================== */}

        <section className="mb-12 text-center sm:mb-16">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D8CFC4] bg-white/70 px-4 py-2">
            <Award size={15} className="text-[#702D40]" />

            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
              Conoce nuestra historia
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium tracking-tight text-[#292522] sm:text-5xl lg:text-6xl">
            Sobre{" "}
            <span className="italic text-[#702D40]">
              Nosotros
            </span>
          </h1>

          <div className="mx-auto my-5 h-[2px] w-12 rounded-full bg-[#B7A493]" />

          <p className="mx-auto max-w-2xl text-sm leading-7 text-[#827970] sm:text-base">
            Descubre quiénes somos, nuestra misión y los valores
            que nos impulsan a ofrecerte lo mejor en moda.
          </p>

        </section>

        {/* =====================================================
            ESTADÍSTICAS
        ====================================================== */}

        <section
          aria-label="Datos de Fashion Store"
          className="mb-14 grid grid-cols-2 gap-3 sm:mb-16 sm:gap-5 lg:grid-cols-4"
        >

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group rounded-2xl border border-[#E6DED4] bg-white p-5 text-center shadow-[0_3px_14px_rgba(41,37,34,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D8CFC4] hover:shadow-md sm:p-7"
            >

              <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#702D40]/10 text-[#702D40] transition-colors duration-300 group-hover:bg-[#702D40] group-hover:text-white">
                <stat.icon size={21} strokeWidth={1.7} />
              </div>

              <p className="font-serif text-3xl font-medium text-[#292522] sm:text-4xl">
                {stat.number}
              </p>

              <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#827970] sm:text-[10px]">
                {stat.label}
              </p>

            </div>
          ))}

        </section>

        {/* =====================================================
            HISTORIA, MISIÓN Y VISIÓN
        ====================================================== */}

        <section className="mb-14 overflow-hidden rounded-[24px] border border-[#E6DED4] bg-white shadow-[0_5px_24px_rgba(41,37,34,0.045)] sm:mb-16">

          {/* HISTORIA */}

          <div className="grid gap-6 border-b border-[#EEE8E0] p-6 sm:p-9 md:grid-cols-[auto_1fr] md:gap-7 md:p-11">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#702D40]/10 text-[#702D40]">
              <Store size={23} strokeWidth={1.7} />
            </div>

            <div>

              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#702D40]">
                Nuestra trayectoria
              </p>

              <h2 className="mb-3 font-serif text-2xl font-medium text-[#292522] sm:text-3xl">
                Nuestra Historia
              </h2>

              <p className="max-w-3xl text-sm leading-7 text-[#766C63]">
                Fashion Store nació en 2024 con la misión de ofrecer
                ropa de calidad a precios accesibles. Desde entonces,
                nos hemos convertido en la tienda de moda favorita
                de miles de clientes en todo el país, gracias a
                nuestro compromiso con la excelencia y la innovación.
              </p>

            </div>

          </div>

          {/* MISIÓN Y VISIÓN */}

          <div className="grid md:grid-cols-2">

            <div className="border-b border-[#EEE8E0] p-6 sm:p-9 md:border-b-0 md:border-r md:p-10">

              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#B7A493]/20 text-[#702D40]">
                <Target size={21} strokeWidth={1.7} />
              </div>

              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9A9087]">
                Nuestro propósito
              </p>

              <h2 className="mb-3 font-serif text-2xl font-medium text-[#292522]">
                Nuestra Misión
              </h2>

              <p className="text-sm leading-7 text-[#766C63]">
                Proporcionar a nuestros clientes las mejores prendas
                de vestir, combinando calidad, estilo y precios
                competitivos, para que siempre luzcan y se sientan bien.
                Nos esforzamos por superar tus expectativas en cada compra.
              </p>

            </div>

            <div className="p-6 sm:p-9 md:p-10">

              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#B7A493]/20 text-[#702D40]">
                <Eye size={21} strokeWidth={1.7} />
              </div>

              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9A9087]">
                Hacia dónde vamos
              </p>

              <h2 className="mb-3 font-serif text-2xl font-medium text-[#292522]">
                Nuestra Visión
              </h2>

              <p className="text-sm leading-7 text-[#766C63]">
                Ser la tienda de moda líder en el mercado peruano,
                reconocida por nuestra calidad, innovación y excelente
                servicio al cliente. Queremos ser tu primera opción
                cuando pienses en moda y estilo.
              </p>

            </div>

          </div>

        </section>

        {/* =====================================================
            VALORES
        ====================================================== */}

        <section className="mb-14 sm:mb-16">

          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <div className="mb-3 flex items-center gap-2">
                <span className="h-[2px] w-7 rounded-full bg-[#702D40]" />

                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#702D40]">
                  Lo que nos representa
                </span>
              </div>

              <h2 className="font-serif text-3xl font-medium text-[#292522] sm:text-4xl">
                Nuestros Valores
              </h2>

            </div>

            <p className="max-w-md text-xs leading-6 text-[#827970] sm:text-sm">
              Estos son los principios que guían cada una de
              nuestras decisiones.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {valores.map((valor) => (
              <article
                key={valor.title}
                className="group flex gap-4 rounded-2xl border border-[#E6DED4] bg-white p-5 shadow-[0_3px_14px_rgba(41,37,34,0.025)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D8CFC4] hover:shadow-md sm:p-6"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F1EB] text-[#702D40] transition-colors duration-300 group-hover:bg-[#702D40] group-hover:text-white">
                  <valor.icon size={21} strokeWidth={1.7} />
                </div>

                <div>

                  <h3 className="mb-2 text-sm font-bold text-[#292522] sm:text-base">
                    {valor.title}
                  </h3>

                  <p className="text-xs leading-6 text-[#827970] sm:text-sm">
                    {valor.desc}
                  </p>

                </div>

              </article>
            ))}

          </div>

        </section>

        {/* =====================================================
            LLAMADO A LA ACCIÓN
        ====================================================== */}

        <section className="relative overflow-hidden rounded-[24px] bg-[#702D40] px-6 py-10 text-center sm:px-10 sm:py-14">

          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full border border-white/10" />

          <div className="relative z-10">

            <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D8C5A5]">
              Fashion Store
            </p>

            <h2 className="mx-auto max-w-2xl font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
              ¿Listo para descubrir nuestra colección?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-white/75 sm:text-sm">
              Encuentra las mejores prendas al mejor precio.
              Explora nuestra colección y descubre tu próximo estilo.
            </p>

            <Link
              to="/productos"
              className="mt-7 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F5F1EB] px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#702D40] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#702D40]"
            >
              Ver productos

              <ArrowRight size={15} />
            </Link>

          </div>

        </section>

      </div>

    </main>
  );
};

export default About;


