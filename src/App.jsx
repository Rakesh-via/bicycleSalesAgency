import { motion } from 'framer-motion';
import { Bike, BadgeCheck, MapPin, Phone, ShieldCheck, Truck, Wrench, Zap } from 'lucide-react';
import clsx from 'clsx';

const brands = [
  { name: 'Firefox', note: 'Performance cycles for city rides, trails, and fitness.' },
  { name: 'Schnell', note: 'Stylish, dependable bicycles with everyday comfort.' },
  { name: 'Keysto', note: 'Value-focused models for families, students, and commuters.' },
  { name: 'Hero Lectro', note: 'Electric cycles built for modern mobility and long rides.' },
];

const highlights = [
  {
    icon: Truck,
    title: 'Ready Stock Availability',
    text: 'Fast-moving bicycle models and accessories kept in stock for quick dispatch and showroom sales.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Brand Portfolio',
    text: 'We deal in reliable bicycle brands that customers already know and ask for by name.',
  },
  {
    icon: Wrench,
    title: 'Dealer-Friendly Support',
    text: 'Guidance on model selection, product mix, and after-sales essentials for retailers and institutions.',
  },
];

const categories = [
  'Kids bicycles',
  'MTB and geared cycles',
  'City and commuter bikes',
  'Electric bicycles',
  'School and family cycles',
  'Accessories and essentials',
];

const stats = [
  { value: '4+', label: 'Popular bicycle brands' },
  { value: '100%', label: 'Focused on bicycle retail & stock supply' },
  { value: 'Daily', label: 'Support for customer and dealer enquiries' },
];

function SectionTitle({ eyebrow, title, text, light = false }) {
  return (
    <div className="space-y-3">
      <p className={clsx('text-sm font-semibold uppercase tracking-[0.24em]', light ? 'text-sand-200' : 'text-brand-600')}>
        {eyebrow}
      </p>
      <h2 className={clsx('text-3xl font-extrabold tracking-tight md:text-4xl', light ? 'text-white' : 'text-ink-900')}>
        {title}
      </h2>
      <p className={clsx('max-w-2xl text-base leading-relaxed md:text-lg', light ? 'text-sand-100/90' : 'text-ink-600')}>
        {text}
      </p>
    </div>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-sand-50 text-ink-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-accent-600 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,214,153,0.18),transparent_28%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-5 md:px-6 md:py-10">
          <div className="flex flex-col gap-6 rounded-[28px] border border-white/10 bg-white/8 p-5 backdrop-blur-sm md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 shadow-lg shadow-brand-900/20">
                  <Bike className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-lg font-bold tracking-tight">Kohinoor Sales Agency</p>
                  <p className="text-sm text-sand-100">Reseller & stockist of trusted bicycle brands</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-6 py-3 text-base font-semibold text-brand-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sand-100"
                >
                  Enquire Now
                </a>
                <a
                  href="#brands"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white transition-all duration-200 hover:bg-white/10"
                >
                  View Brands
                </a>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-medium text-sand-50">
                  <BadgeCheck className="h-4 w-4" />
                  Reliable supply for bicycles and e-bikes
                </div>
                <div className="space-y-4">
                  <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
                    Your dependable source for bestselling bicycles and electric cycles.
                  </h1>
                  <p className="max-w-2xl text-base leading-relaxed text-sand-100/95 md:text-lg">
                    Kohinoor Sales Agency supplies popular bicycle brands for customers, retailers, and institutions looking for quality, variety, and dependable availability.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 + 0.1, duration: 0.35 }}
                      className="rounded-2xl bg-white/10 p-4 shadow-lg shadow-brand-900/10"
                    >
                      <p className="text-2xl font-extrabold">{stat.value}</p>
                      <p className="mt-1 text-sm text-sand-100/90">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="rounded-[28px] bg-sand-50 p-5 text-ink-900 shadow-2xl shadow-brand-900/20 md:p-6"
              >
                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">What we offer</p>
                  <h3 className="text-2xl font-bold tracking-tight">Bicycles for every rider profile</h3>
                  <div className="grid gap-3">
                    {categories.map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                          <Zap className="h-5 w-5" />
                        </div>
                        <p className="text-base font-medium text-ink-700">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section id="brands" className="mx-auto max-w-6xl px-4 py-14 sm:px-5 md:px-6 md:py-20">
        <SectionTitle
          eyebrow="Featured brands"
          title="Popular bicycle brands your customers already trust"
          text="We focus on strong-selling bicycle names that cover fitness, commuting, family use, and electric mobility — helping you serve a wide range of riders with confidence."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {brands.map((brand, index) => (
            <motion.article
              key={brand.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08, duration: 0.35 }}
              className="rounded-[24px] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-4 inline-flex rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">
                {brand.name}
              </div>
              <p className="text-base leading-relaxed text-ink-600">{brand.note}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-sand-100/80">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-5 md:px-6 md:py-20">
          <SectionTitle
            eyebrow="Why choose us"
            title="A practical partner for bicycle sales and supply"
            text="Whether you are buying for your family, your store, or your institution, we help you choose the right models from dependable brands with a focus on availability and service."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.08, duration: 0.35 }}
                  className="rounded-[24px] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-100 text-accent-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-ink-900">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-600">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-5 md:px-6 md:py-20">
        <div className="grid gap-6 md:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35 }}
            className="rounded-[28px] bg-ink-900 p-6 text-white shadow-xl md:p-8"
          >
            <SectionTitle
              eyebrow="Business focus"
              title="Built around bicycle demand in the real market"
              text="From geared cycles to electric bikes, we keep our range aligned with what riders and retailers are actively looking for."
              light
            />
            <div className="mt-8 space-y-4">
              {[
                'Popular models for daily commuting and family use',
                'Brand mix that balances aspiration, utility, and value',
                'Support for repeat purchases and seasonal demand',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3 rounded-2xl bg-white/8 p-4">
                  <BadgeCheck className="mt-0.5 h-5 w-5 flex-none text-sand-200" />
                  <p className="text-base leading-relaxed text-sand-100">{point}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            id="contact"
            className="rounded-[28px] bg-white p-6 shadow-xl md:p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">Get in touch</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900">Let’s help you find the right bicycle range</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-600">
              Reach out to Kohinoor Sales Agency for product enquiries, brand availability, and stockist support.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl bg-sand-50 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-ink-500">Call us</p>
                  <p className="mt-1 text-base font-semibold text-ink-900">Available for customer and dealer enquiries</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl bg-sand-50 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-ink-500">Visit the shop</p>
                  <p className="mt-1 text-base font-semibold text-ink-900">Kohinoor Sales Agency</p>
                  <p className="text-base text-ink-600">Bicycle reseller and stockist for trusted brands</p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-[24px] bg-gradient-to-r from-brand-600 to-accent-600 p-5 text-white shadow-lg">
              <p className="text-lg font-bold tracking-tight">Popular brands in stock</p>
              <p className="mt-2 text-base text-sand-50/95">Firefox • Schnell • Keysto • Hero Lectro</p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
