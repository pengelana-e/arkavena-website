import type { Metadata } from "next";
import { Activity, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import { ImageSlot } from "@/components/ds/media/ImageSlot";
import { ActionLink } from "@/components/content/blocks/CTA";
import { conversionSystem } from "@/config/conversion";

export const metadata: Metadata = {
  alternates: { canonical: "https://bangun.arkavena.com/trust-center" },
  title: "Trust Center — ARKAVENA",
  description:
    "Struktur kontrak, standar mutu, kepatuhan keselamatan (HSE), serta kebijakan garansi dan retensi yang mengatur operasional ARKAVENA.",
};

const navigation = [
  { href: "#kontrak", label: "Struktur kontrak" },
  { href: "#kualitas", label: "Standar mutu" },
  { href: "#keselamatan", label: "HSE dan keselamatan" },
  { href: "#garansi", label: "Garansi dan retensi" },
];

export default function TrustCenterPage() {
  return (
    <div className="bg-bg">
      <SectionShell
        ground="dark"
        rhythm="open"
        grid
        innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)" }}
      >
        <div className="content-hero-grid">
          <div className="content-hero-copy">
            <span className="arka-label text-[var(--gold-400)]">TRUST CENTER</span>
            <h1 className="content-hero-title">
              Kepercayaan dibangun dengan aturan kerja yang dapat diperiksa.
            </h1>
            <p className="content-hero-lede">
              Pusat informasi mengenai struktur kontrak, standar mutu, keselamatan kerja, serta kebijakan garansi dan retensi ARKAVENA.
            </p>
          </div>
          <figure className="content-hero-media">
            <ImageSlot
              name="TRUST_CONTROL_IMAGE"
              src="/images/hero_trust_v5.jpg"
              alt="Inspeksi standar dan kualitas struktur ARKAVENA"
              ratio="4:3"
              ratioMobile="3:2"
              overlay="soft"
              chrome="none"
              intent={undefined}
            >
              {null}
            </ImageSlot>
            <figcaption className="content-image-caption">
              Inspeksi menjadi bagian dari rekam pengendalian mutu.
            </figcaption>
          </figure>
        </div>
        <dl className="content-hero-records" aria-label="Cakupan Trust Center">
          <div><dt>Komersial</dt><dd>Struktur kontrak</dd></div>
          <div><dt>Teknis</dt><dd>Mutu dan HSE</dd></div>
          <div><dt>Pascaproyek</dt><dd>Garansi dan retensi</dd></div>
        </dl>
      </SectionShell>

      <SectionShell ground="light" rhythm="open" seam>
        <div className="content-editorial-grid items-start">
          <aside className="content-rail" aria-label="Navigasi kebijakan">
            <div className="content-rail-stack lg:sticky lg:top-32">
              <p className="arka-label">NAVIGASI KEBIJAKAN</p>
              <ul className="content-ruled-list">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block border-0 px-5 py-4 text-sm font-medium text-text-secondary no-underline transition-colors hover:bg-surface-alt hover:text-text"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="trust-policy-stack">
            <section id="kontrak" className="trust-policy-section scroll-mt-32">
              <div className="trust-policy-heading">
                <FileText aria-hidden="true" />
                <div>
                  <span className="arka-label">KOMERSIAL</span>
                  <h2>Struktur kontrak</h2>
                </div>
              </div>
              <p className="arka-lede">
                ARKAVENA menyediakan dua skema kontrak, disesuaikan dengan kebutuhan administrasi masing-masing klien. Skema yang berlaku ditentukan sejak tahap penawaran dan tercantum dalam kontrak.
              </p>
              <div className="content-ruled-grid mt-8 sm:grid-cols-2">
                <article className="p-6">
                  <span className="arka-label">SKEMA A</span>
                  <h3 className="mt-4 font-display text-[length:var(--step-h4)] font-medium text-text">Kontrak langsung</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    Untuk pemilik properti perorangan yang tidak memerlukan faktur pajak. Pekerjaan dikontrakkan langsung tanpa komponen PPN.
                  </p>
                </article>
                <article className="p-6">
                  <span className="arka-label">SKEMA B</span>
                  <h3 className="mt-4 font-display text-[length:var(--step-h4)] font-medium text-text">Kontrak badan usaha</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    Untuk perusahaan, yayasan, dan institusi yang memerlukan faktur pajak dan dokumen pengadaan formal.
                  </p>
                </article>
              </div>
              <p className="mt-6 border-l-2 border-[var(--gold-500)] bg-[var(--bg-inverse)] p-6 text-sm leading-relaxed text-text-inverse-secondary">
                Skema yang berlaku disampaikan sejak percakapan awal. Jika kebutuhan administrasi tidak dapat dipenuhi, hal tersebut disampaikan sebelum negosiasi berjalan lebih jauh.
              </p>
            </section>

            <section id="kualitas" className="trust-policy-section scroll-mt-32">
              <div className="trust-policy-heading">
                <ShieldCheck aria-hidden="true" />
                <div><span className="arka-label">QUALITY CONTROL</span><h2>Manajemen mutu dan material</h2></div>
              </div>
              <div className="space-y-5 text-[length:var(--step-lede)] leading-normal text-text-secondary">
                <p>Setiap penerimaan material utama di lapangan diperiksa kesesuaiannya dengan Rencana Anggaran Biaya dan spesifikasi teknis.</p>
                <p>Quality Hold Points menahan pekerjaan pada tahap kritis sampai pemeriksaan yang diperlukan selesai.</p>
              </div>
            </section>

            <section id="keselamatan" className="trust-policy-section scroll-mt-32">
              <div className="trust-policy-heading">
                <Activity aria-hidden="true" />
                <div><span className="arka-label">HSE</span><h2>Health, Safety, and Environment</h2></div>
              </div>
              <div className="space-y-5 text-[length:var(--step-lede)] leading-normal text-text-secondary">
                <p>Penggunaan Alat Pelindung Diri diwajibkan bagi pekerja dan staf di lapangan.</p>
                <p>Untuk proyek komersial dan industri, sistem izin kerja mengikuti prosedur dan regulasi fasilitas klien.</p>
              </div>
            </section>

            <section id="garansi" className="trust-policy-section scroll-mt-32">
              <div className="trust-policy-heading">
                <CheckCircle2 aria-hidden="true" />
                <div><span className="arka-label">PASCAPROYEK</span><h2>Kebijakan garansi dan retensi</h2></div>
              </div>
              <div className="space-y-5 text-[length:var(--step-lede)] leading-normal text-text-secondary">
                <p>Masa Pemeliharaan atau Defect Liability Period diatur dalam kontrak setiap proyek konstruksi.</p>
                <p>Ketentuan retensi dan pencairannya mengikuti kesepakatan kontrak setelah kewajiban perbaikan pada masa pemeliharaan diselesaikan.</p>
              </div>
            </section>
          </div>
        </div>
      </SectionShell>

      <SectionShell ground="dark" rhythm="standard" grid seam width="text" innerStyle={{ textAlign: "center" }}>
        <span className="arka-label text-[var(--gold-400)]">LANGKAH BERIKUTNYA</span>
        <h2 className="mx-auto mt-6 max-w-[var(--measure-title)] font-display text-[length:var(--step-h2)] font-semibold leading-tight text-text-inverse">
          Bahas kebutuhan kontrak dan kontrol proyek sejak awal.
        </h2>
        <p className="mx-auto mt-6 max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">
          Ceritakan jenis proyek dan kebutuhan administrasi Anda agar pembahasan dimulai dari struktur kerja yang tepat.
        </p>
        <div className="mt-9 flex justify-center">
          <ActionLink link={conversionSystem.consultation} />
        </div>
      </SectionShell>
    </div>
  );
}
