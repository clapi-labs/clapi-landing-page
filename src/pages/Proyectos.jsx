import Container from '../components/Container.jsx';
import SectionReveal from '../components/SectionReveal.jsx';
import PageHeader from '../components/PageHeader.jsx';
import PageCTA from '../components/PageCTA.jsx';
import Testimonials from '../sections/Testimonials.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import bgcImage from '../assets/proyecto-bgc-platform.webp';
import cetronikImage from '../assets/proyecto-cetronik.webp';
import dispatchImage from '../assets/proyecto-clapi-dispatch.webp';

// CLAPI Solutions: el módulo de proyectos personalizados, hechos para un solo cliente.
const SOLUTIONS_CASES = [
  {
    name: 'BGC Platform',
    client: 'BGC (Cooperativa)',
    industry: 'Cooperativa · Finanzas',
    image: {
      src: bgcImage,
      alt: 'Ilustración de BGC Platform: una nota de voz se convierte en un aporte registrado, con confirmación en el chat y recibo enviado por WhatsApp al socio.',
    },
    description:
      'Plataforma de automatización contable y gestión financiera con inteligencia artificial impulsada por agentes de voz y bots de mensajería.',
    features: [
      {
        title: 'Procesamiento inteligente por voz (NLU)',
        text: 'Transcripción automática de notas de voz de operadores y extracción de intenciones financieras con confirmación en dos pasos antes de ejecutar transacciones.',
      },
      {
        title: 'Sistema de notificaciones duales',
        text: 'Generación y envío automático de comprobantes en PDF (recibos y tablas de amortización) por Telegram al operador y por WhatsApp a los socios involucrados.',
      },
      {
        title: 'API financiera idempotente y resiliente',
        text: 'Backend robusto en PostgreSQL para registro de aportes, retiros, créditos, abonos a capital y pagos de cuotas, con garantía de integridad transaccional (rollback completo ante errores).',
      },
      {
        title: 'Recordatorios proactivos de cuotas',
        text: 'Módulo automatizado de notificaciones previas y de morosidad a socios con consentimiento previo (opt-in de WhatsApp).',
      },
      {
        title: 'Modo híbrido escritorio / nube',
        text: 'App de escritorio conectada a PostgreSQL en la nube, con modo de solo lectura sobre un snapshot local cuando no hay conexión.',
      },
    ],
    stack: [
      'Python',
      'PostgreSQL',
      'Telegram Bot API',
      'WhatsApp Cloud API',
      'NLU / Whisper (voz a texto)',
      'Docker',
      'Application APIs',
    ],
  },
  {
    name: 'Cetronik',
    client: 'Cetronik (Taller de electrodomésticos)',
    industry: 'Servicio técnico · Reparaciones',
    image: {
      src: cetronikImage,
      alt: 'Ilustración del proyecto de Cetronik: un ventilador en el taller marcado con el código A-07, la cotización aprobada por WhatsApp y el portal en el celular con el paso a paso de la reparación.',
    },
    description:
      'Sistema a la medida para un taller que repara electrodomésticos: cada equipo se sigue desde que llega hasta que se entrega, el cliente se entera de todo por WhatsApp y el negocio completo se maneja desde el celular.',
    features: [
      {
        title: 'Cada equipo con su código',
        text: 'Al recibirlo se registran las fotos, la falla y la fecha límite, y queda con un código único que lo acompaña hasta la entrega. Los urgentes aparecen primero.',
      },
      {
        title: 'Cotización y avisos por WhatsApp',
        text: 'El cliente recibe el valor del arreglo, responde si lo aprueba y se entera cuando su equipo está listo. Si no contesta o no lo recoge, hay recordatorios.',
      },
      {
        title: 'Lista de precios del taller',
        text: 'Se escoge el equipo y el arreglo, y el precio se llena solo. El dueño la ajusta cuando quiera.',
      },
      {
        title: 'Almacén con código de barras',
        text: 'Los productos de mostrador se venden escaneándolos con un lector o con la cámara del celular, y el inventario se descuenta solo.',
      },
      {
        title: 'Cuentas claras',
        text: 'Ingresos, gastos y repuestos en un solo lugar, para ver la ganancia real de cada reparación.',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Fastify', 'PostgreSQL', 'Prisma', 'WhatsApp Business', 'PWA', 'Docker'],
  },
];

const DISPATCH_CASE = {
  name: 'CLAPI Dispatch',
  client: 'Agencia de domicilios B2B',
  industry: 'Logística · Domicilios',
  image: {
    src: dispatchImage,
    alt: 'Ilustración de CLAPI Dispatch: un pedido confirmado por WhatsApp, una moto de reparto siguiendo la ruta sobre una maqueta de Cali y la app con los datos de la entrega.',
  },
  description:
    'Plataforma de despacho para una agencia de domicilios: los restaurantes piden la moto por WhatsApp, un bot con inteligencia artificial cotiza y arma el pedido, y la central sigue cada entrega desde un portal web.',
  features: [
    {
      title: 'Pedidos por WhatsApp con IA',
      text: 'El bot entiende pedidos escritos en lenguaje natural o en foto, pide los datos que faltan y confirma el servicio con el restaurante. Si surge una duda, pasa el chat a la central.',
    },
    {
      title: 'Cotización por distancia real',
      text: 'Ubica la dirección en el mapa y calcula el precio del domicilio según los kilómetros por calle y la zona de entrega.',
    },
    {
      title: 'Motor de asignación de domiciliarios',
      text: 'Algoritmo propio que compara ubicación, ruta y entregas pendientes de cada moto para elegir la más conveniente, con opción de asignar a mano desde la central.',
    },
    {
      title: 'App web para domiciliarios',
      text: 'Cada domiciliario ve en su celular el paso que sigue, abre la navegación en Waze o Google Maps y consulta su historial y sus ganancias.',
    },
    {
      title: 'Portal de la central',
      text: 'Viajes, conversaciones, flota con GPS, tarifas y cuadre semanal en un solo lugar, con alertas al celular cuando algo necesita atención.',
    },
  ],
  stack: [
    'Next.js',
    'TypeScript',
    'Python',
    'PostgreSQL',
    'WhatsApp Cloud API',
    'OpenAI',
    'Google Maps',
    'OSRM',
    'Docker',
  ],
};

function CaseCard({ item, as: Heading = 'h2' }) {
  const { name, client, industry, image, description, features, stack } = item;

  return (
    <SectionReveal className="rounded-card bg-white p-8 shadow-card md:p-10">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <span className="inline-block rounded-pill bg-lilac px-4 py-1.5 text-sm font-medium text-brand">
            {industry}
          </span>
          <Heading className="mt-4 text-2xl font-semibold text-ink">{name}</Heading>
          <p className="mt-1 text-sm font-medium text-ink/50">{client}</p>
          <p className="mt-4 leading-relaxed text-ink/80">{description}</p>

          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-ink/50">
              Qué construimos
            </p>
            <ul className="mt-3 space-y-4">
              {features.map((f) => (
                <li key={f.title} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <div>
                    <p className="font-semibold text-ink">{f.title}</p>
                    <p className="mt-1 leading-relaxed text-ink/80">{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-ink/50">Tecnologías</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-pill border border-brand/15 bg-mist px-3 py-1 text-sm font-medium text-ink/70"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            width={1600}
            height={1600}
            loading="lazy"
            decoding="async"
            className="aspect-square h-auto w-full rounded-card object-cover lg:sticky lg:top-28"
          />
        ) : (
          <div className="flex aspect-video items-center justify-center rounded-card bg-[linear-gradient(160deg,#EDE6FF_0%,#F7F7F7_100%)] lg:sticky lg:top-28 lg:aspect-square">
            <span className="text-sm font-medium text-ink/30">Screenshot próximamente</span>
          </div>
        )}
      </div>
    </SectionReveal>
  );
}

export default function Proyectos() {
  usePageMeta(
    'CLAPI — Proyectos',
    'Casos de éxito y automatizaciones que hemos construido para negocios como el tuyo.'
  );

  return (
    <>
      <PageHeader title="Proyectos" subtitle="Lo que hemos construido para negocios como el tuyo." />

      <section className="pb-8 md:pb-12">
        <Container>
          <div className="flex flex-col gap-8">
            <CaseCard item={DISPATCH_CASE} />

            <div className="-mx-3 rounded-[32px] bg-lilac px-3 pb-3 pt-10 sm:mx-0 sm:px-6 sm:pb-6 md:px-8 md:pb-8 md:pt-14">
              <SectionReveal className="mx-auto max-w-2xl px-3 text-center">
                <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                  CLAPI Solutions
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-ink/80">
                  Proyectos personalizados para negocios con su propia forma de trabajar. Nos
                  cuentas el problema y construimos contigo una solución que nadie más tiene.
                </p>
              </SectionReveal>

              <div className="mt-10 flex flex-col gap-6 md:mt-12 md:gap-8">
                {SOLUTIONS_CASES.map((item) => (
                  <CaseCard key={item.name} item={item} as="h3" />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Testimonials />

      <PageCTA
        title="¿Quieres algo así para tu negocio?"
        primaryLabel="Quiero algo así →"
        secondaryLabel="Ver precios →"
        secondaryTo="/precios"
      />
    </>
  );
}
