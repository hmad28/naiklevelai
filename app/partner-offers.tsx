import Image from "next/image";

const offers = [
  {
    type: "video" as const,
    eyebrow: "AI ECOSYSTEM / PARTNER 01",
    title: "JOIN AI",
    description: "Platform, eCourse, dan komunitas Affiliate AI dalam satu ekosistem belajar.",
    price: "IDR 197.000",
    media: "https://drive.google.com/file/d/17H4mBBYDv_AWPUY5so26iLDbKv0pRsQB/preview",
    mediaTitle: "Preview JOIN AI — Platform, eCourse, dan Komunitas Affiliate AI",
    href: "https://email1-hammad-gmail--1786084666499715604.affiliate.id/affiliate/product/ai-platform-ecourse-komunitas-affiliate-ai-q9AmAGxyrzxJYiTwPGYY?aff=email1-hammad-gmail--1786084666499715604",
    cta: "Daftar JOIN AI",
    className: "partner-card-featured",
  },
  {
    type: "video" as const,
    eyebrow: "INTENSIVE PROGRAM / PARTNER 02",
    title: "Jago AI dalam 14 Hari",
    description: "Program eCourse, AI tools, dan sesi live untuk membangun workflow AI yang lebih terarah.",
    note: "OMSET 100 JUTA / PROGRAM CAMPAIGN",
    media: "https://drive.google.com/file/d/1P3ULBxOdUQtQ2IT9npNfyBU2YoKvU9GB/preview",
    mediaTitle: "Preview program Jago AI dalam 14 Hari",
    href: "https://email1-hammad-gmail--1786084666499715604.affiliate.id/karyawan-ai/product/14-hari-ecourse-ai-tools-live-jago-ai-dalam-14-hari-dan-omset-100juta-OZuvU6mhl3mm9Qcx6if8?aff=email1-hammad-gmail--1786084666499715604",
    cta: "Lihat program 14 hari",
    className: "partner-card-violet",
  },
  {
    type: "image" as const,
    eyebrow: "WEBINAR BISNIS / PARTNER 03",
    title: "Mulai Bisnis Impor",
    description: "Webinar bisnis impor modal Rp7.500.000 langsung dari partner resmi Alibaba, 1688, dan Taobao.",
    note: "IMPORTIR.COM / WEBINAR",
    media: "/ads/importir-webinar.jpg",
    mediaTitle: "Poster webinar mulai bisnis impor dari China",
    href: "https://email1-hammad-gmail--1786084666499715604.affiliate.id/importir-org/product/webinar-12-08-2026-mulai-bisnis-impor-modal-rp7-500-000-langsung-dari-partner-resmi-alibaba-1688-dan-k2oRyk2s3u5lt2h1YrTo?aff=email1-hammad-gmail--1786084666499715604",
    cta: "Daftar webinar impor",
    className: "partner-card-yellow",
  },
];

export default function PartnerOffers() {
  return (
    <section className="partner-offers" aria-labelledby="partner-offers-title">
      <div className="partner-glow partner-glow-one" aria-hidden="true" />
      <div className="partner-glow partner-glow-two" aria-hidden="true" />
      <div className="shell partner-offers-inner">
        <header className="partner-offers-heading">
          <div>
            <p className="partner-label"><i /> PARTNER PICKS / AFFILIATE</p>
            <h2 id="partner-offers-title">Pilihan buat<br /><em>naik level.</em></h2>
          </div>
          <div className="partner-heading-copy">
            <p>Program pilihan di luar NaikLevelAI untuk belajar, membangun skill, dan mengeksplorasi peluang baru.</p>
            <small>TRANSPARENCY NOTE — TAUTAN DI BAWAH ADALAH TAUTAN AFFILIATE. NAIKLEVELAI DAPAT MENERIMA KOMISI TANPA BIAYA TAMBAHAN UNTUK KAMU.</small>
          </div>
        </header>

        <div className="partner-grid">
          {offers.map((offer, index) => (
            <article className={`partner-card ${offer.className}`} key={offer.href}>
              <div className="partner-media">
                {offer.type === "video" ? (
                  <iframe
                    src={offer.media}
                    title={offer.mediaTitle}
                    loading="lazy"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <Image
                    src={offer.media}
                    alt={offer.mediaTitle}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                )}
                <span className="partner-media-index">0{index + 1}</span>
              </div>
              <div className="partner-card-body">
                <p className="partner-eyebrow">{offer.eyebrow}</p>
                <h3>{offer.title}</h3>
                <p className="partner-description">{offer.description}</p>
                {offer.price ? <strong className="partner-price"><small>ONE-TIME ACCESS</small>{offer.price}</strong> : <span className="partner-note">{offer.note}</span>}
                <a
                  className="partner-cta"
                  href={offer.href}
                  target="_blank"
                  rel="sponsored nofollow noreferrer"
                  aria-label={`${offer.cta} — buka situs partner di tab baru`}
                >
                  <span>{offer.cta}</span><b aria-hidden="true">↗</b>
                </a>
              </div>
            </article>
          ))}
        </div>

        <footer className="partner-offers-foot">
          <span>CURATED BY NAIKLEVELAI / 2026</span>
          <span>VIDEO TIDAK AUTOPLAY · BUKA SAAT KAMU SIAP</span>
        </footer>
      </div>
    </section>
  );
}
