import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { withBasePath } from "@/lib/base-path";
import { getAllHizmetler } from "@/lib/static-data";

const featuredServices = [
  {
    slug: "isi-pompalari",
    title: "Isı Pompaları",
    description: "Isıtma, soğutma ve sıcak su için ihtiyacınıza uygun sistemler.",
  },
  {
    slug: "su-depolari",
    title: "Su Depoları",
    description: "Konut ve işletmeler için ihtiyaca uygun su depolama çözümleri.",
  },
  {
    slug: "gunes-enerjisi",
    title: "Güneş Enerjisi",
    description: "Sıcak su ve enerji ihtiyaçlarınız için güneş enerjisi çözümleri.",
  },
  {
    slug: "klima-sistemleri",
    title: "Klima",
    description: "Yaşam ve çalışma alanları için konfor odaklı klima sistemleri.",
  },
  {
    slug: "yerden-isitma-sistemleri",
    title: "Yerden Isıtma",
    description: "Mekânınıza uygun projelendirme ile dengeli ve konforlu ısıtma.",
  },
  {
    slug: "su-aritma-sistemleri",
    title: "Su Arıtma",
    description: "Kullanım ihtiyacınıza uygun su arıtma ve filtrasyon çözümleri.",
  },
];

export function IntegrationsSection() {
  const allServices = getAllHizmetler();
  const services = featuredServices.flatMap((featured) => {
    const service = allServices.find(
      (item) => item.slug === featured.slug && item.aktif !== false
    );

    if (!service) return [];

    return [{ ...featured, image: service.cloudinary_url || service.resim_url }];
  });

  if (services.length === 0) return null;

  return (
    <section
      id="integrations"
      aria-labelledby="home-services-heading"
      className="scroll-mt-24 border-y border-slate-200/70 bg-slate-50 py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 max-w-2xl sm:mb-8">
          <span aria-hidden="true" className="mb-4 block h-1 w-10 rounded-full bg-red-600" />
          <h2
            id="home-services-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            Hizmetler
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Isıtma, iklimlendirme ve su sistemlerinde ihtiyacınıza uygun hizmeti keşfedin.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug} className="min-w-0">
              <Link
                href={`/hizmetler/${service.slug}`}
                aria-label={`${service.title} hizmetini incele`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-red-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 motion-reduce:transition-none"
              >
                <div className="relative h-28 overflow-hidden border-b border-slate-100 bg-gradient-to-br from-white to-slate-100 sm:h-40 lg:h-44">
                  {service.image ? (
                    <Image
                      src={withBasePath(service.image)}
                      alt={service.title}
                      fill
                      sizes="(min-width: 1280px) 390px, (min-width: 1024px) 31vw, 47vw"
                      className="object-contain p-2 sm:p-3"
                      loading="lazy"
                      unoptimized
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">
                      <Wrench className="h-12 w-12" aria-hidden="true" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <h3 className="text-sm font-bold leading-5 text-slate-900 group-hover:text-red-700 sm:text-lg sm:leading-7">
                    {service.title}
                  </h3>
                  <p className="mb-4 mt-2 text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
                    {service.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 border-t border-slate-100 pt-3 text-xs font-semibold text-red-700 sm:text-sm">
                    Hizmeti incele
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-center sm:mt-8">
          <Link
            href="/hizmetler"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 motion-reduce:transition-none sm:w-auto"
          >
            Tüm Hizmetler
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
