import Image from "next/image";
import Link from "next/link";

const bannerUrl =
  "https://res.cloudinary.com/dgfdk0l8j/image/upload/v1797520461/gul-tekin/kampanyalar/bodrum-aldea-solimpeks-20261217.webp";

const productLinkClass =
  "inline-flex items-center justify-center rounded-lg border border-amber-700 bg-white px-5 py-3 text-sm font-semibold text-amber-800 transition-colors hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700";

export default function BodrumHeatPumpPromo() {
  return (
    <section
      id="bodrum-isi-pompasi-tanitimi"
      aria-labelledby="bodrum-isi-pompasi-baslik"
      className="border-y border-slate-200/70 bg-slate-50 py-12 sm:py-16"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="bodrum-isi-pompasi-baslik" className="sr-only">
          Bodrum ve Yalıkavak için Aldea ve Solimpeks/MAXA ısı pompası çözümleri
        </h2>
        <figure>
          <Image
            src={bannerUrl}
            alt="Bodrum ve Yalıkavak için Aldea Blue ve Solimpeks/MAXA ısı pompası tanıtımı; villa arka planı konsept görseldir."
            width={1920}
            height={1080}
            sizes="(max-width: 1280px) 100vw, 1280px"
            loading="lazy"
            className="h-auto w-full rounded-2xl shadow-md"
          />
          <figcaption className="mt-3 text-xs leading-relaxed text-slate-500">
            Villa arka planı yapay zekâ ile üretilmiş konsepttir; gerçek müşteri
            uygulaması değildir. Ürünler, üretici kaynaklı fotoğraflarıyla
            gösterilmiştir.
          </figcaption>
        </figure>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={"/urunler?marka=ALDEA&kategori=Is%C4%B1%20Pompalar%C4%B1"}
            className={productLinkClass}
          >
            Aldea ürünlerini incele
          </Link>
          <Link href="/solimpeks-isi-pompalari" className={productLinkClass}>
            Solimpeks/MAXA çözümleri
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-amber-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
          >
            Size uygun sistemi birlikte belirleyelim
          </Link>
        </div>
      </div>
    </section>
  );
}
