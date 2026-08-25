// @ts-nocheck
import { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/json-ld';
import { siteConfig } from '@/config/site';
import { buildWhatsAppUrl } from '@/lib/contact/whatsapp';
import { buildHomepageGraph } from '@/lib/seo/schema-builders';
import { FaqAccordion } from '@/components/home/faq-accordion';
import { ProjectViewPreview } from '@/components/home/projectview-preview';

// Design System components
import { Button } from '@/components/ui/button';
import { SectionShell } from '@/components/ds/layout/SectionShell';
import { SectionIntro } from '@/components/ds/layout/SectionIntro';
import { ImageSlot } from '@/components/ds/media/ImageSlot';
import { Icon } from '@/components/ds/core/Icon';
import { StatBlock } from '@/components/ds/surfaces/StatBlock';
import { FeatureItem } from '@/components/ds/surfaces/FeatureItem';

export const metadata: Metadata = {
  title: 'ARKAVENA — Project Control Partner',
  description: 'Membangun, merenovasi, dan merawat fasilitas properti dengan sistem kerja terukur, transparan, dan terdokumentasi.',
};

export default function HomePage() {
  const whatsappUrl = buildWhatsAppUrl({
    number: siteConfig.whatsApp,
    message: "Halo Arkavena, saya ingin berkonsultasi mengenai rencana proyek konstruksi.",
  });

  const faqs = [
    {
      question: "Apa perbedaan ARKAVENA dengan kontraktor konvensional?",
      answer: "ARKAVENA bekerja sebagai Project Control Partner. Kami tidak hanya mengeksekusi pekerjaan fisik, tetapi mengelola ruang lingkup, biaya, perubahan, dan mutu pekerjaan dengan sistem yang transparan dan terdokumentasi."
    },
    {
      question: "Bagaimana ARKAVENA mencegah pembengkakan biaya (cost overrun)?",
      answer: "Kami menggunakan mekanisme ScopeLock di mana seluruh spesifikasi dan gambar kerja disepakati di awal. Jika ada perubahan di lapangan, perubahan tersebut harus disetujui secara tertulis melalui Change Order sebelum dikerjakan."
    },
    {
      question: "Apakah saya bisa memantau perkembangan proyek jika berada di luar kota?",
      answer: "Bisa. Seluruh laporan progres, foto hasil pekerjaan, dan status keputusan dapat diakses secara digital melalui platform ProjectView kami."
    },
    {
      question: "Layanan apa saja yang disediakan oleh ARKAVENA?",
      answer: "Kami melayani 2 divisi utama: Residential (Bangun Rumah Baru, Renovasi Besar, Tambah Lantai) dan Facility Care (Maintenance Sekolah, Maintenance Gedung, Waterproofing/Atap, dan Minor Works Industri)."
    }
  ];

  const SPLIT = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 'var(--rhythm-block) var(--space-11)', alignItems: 'start' } as const;

  return (
    <>
      <JsonLd data={buildHomepageGraph()} />
      
      {/* 1. HERO */}
      <section data-theme="inverse" style={{ position: 'relative', background: 'var(--navy-900)', overflow: 'hidden' }}>
        <div style={{ display: 'grid' }}>
          <ImageSlot 
            name="HERO_PROJECT_IMAGE" 
            src="/images/hero_home_v15.jpg"
            alt="ARKAVENA Proyek Pembangunan Rumah Tinggal LT 2 Surabaya"
            ratio="21:9" ratioMobile="4:5" focal="62% 44%" overlay="strong"
            intent="Structure mid-build, workers active, real city context behind" chrome="none"
            style={{ gridArea: '1 / 1', width: '100%', height: '100%', minHeight: '100%' }} 
          />
          <div style={{ gridArea: '1 / 1', position: 'relative', zIndex: 1, width: '100%', maxWidth: 'var(--container)', marginInline: 'auto', paddingInline: 'var(--gutter-page)', paddingBlock: 'var(--rhythm-section-open)' }}>
            <span className="arka-label" style={{ color: 'var(--gold-400)' }}>CONSTRUCTION &bull; RENOVATION &bull; FACILITY CARE</span>
            <h1 style={{ marginTop: 'var(--space-9)', fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)', fontSize: 'var(--step-hero)', lineHeight: 'var(--leading-hero)', letterSpacing: 'var(--tracking-hero)', color: 'var(--bone-050)', maxWidth: '24ch' }}>
              Bangunan bukan investasi terbesar Anda.<br /><span style={{ fontWeight: 'var(--weight-medium)', color: 'var(--navy-200)' }}>Yang lebih berharga adalah kendali atas proses membangunnya.</span>
            </h1>
            <p style={{ marginTop: 'var(--rhythm-stack)', fontSize: 'var(--step-lede)', lineHeight: 'var(--leading-normal)', color: 'var(--bone-200)', maxWidth: 'var(--measure-lede)' }}>
              Kami membantu pemilik properti menjaga seluruh proses tetap transparan, terdokumentasi, dan berada dalam kendali hingga proyek selesai.
            </p>
            <div className="arka-cta-row" style={{ marginTop: 'var(--rhythm-block)', display: 'flex', gap: 'var(--space-5)', flexWrap: 'wrap' }}>
              <Link href="/assessment">
                <Button variant="primary" size="lg">Diskusikan proyek Anda</Button>
              </Link>
              <Link href="/#cara-kerja">
                <Button variant="inverse" size="lg" iconRight={<Icon name="arrow-right" size={18}/>}>Lihat cara kami bekerja</Button>
              </Link>
            </div>
            <div style={{ marginTop: 'var(--rhythm-block)', paddingTop: 'var(--rhythm-stack)', borderTop: '1px solid var(--border-inverse)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 'var(--rhythm-stack) var(--space-11)', maxWidth: 840 }}>
              <p style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', color: 'var(--navy-300)' }}>Membangun, merenovasi, atau merawat properti bukan hanya tentang pekerjaan konstruksi.</p>
              <p style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', color: 'var(--navy-300)' }}>Yang menentukan keberhasilan adalah bagaimana setiap keputusan, perubahan, biaya, kualitas, dan progres dikelola sejak hari pertama.</p>
            </div>
          </div>
        </div>
        <div style={{ position: 'relative', borderTop: '1px solid var(--border-inverse)', background: 'var(--navy-950)' }}>
          <div style={{ width: '100%', maxWidth: 'var(--container)', marginInline: 'auto', paddingInline: 'var(--gutter-page)', paddingBlock: 'var(--space-9)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: 'var(--rhythm-stack)' }}>
            <StatBlock figure="ScopeLock" caption="Spesifikasi dikunci tertulis" />
            <StatBlock figure="Change Order" caption="Disetujui sebelum dikerjakan" />
            <StatBlock figure="ProjectView" caption="Progres & keputusan tercatat" />
            <StatBlock figure="Surabaya+" caption="Sidoarjo & Gresik" />
          </div>
        </div>
      </section>

      {/* 2. SERVICES */}
      <SectionShell ground="light" rhythm="standard" id="layanan">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 'var(--space-9)', flexWrap: 'wrap' }}>
          <SectionIntro eyebrow="LAYANAN" title="Dua fokus utama untuk properti Anda"
            lede="Setiap layanan menjawab satu pertanyaan yang sama: bagaimana memastikan proyek tetap terkendali." />
          <Link href="/layanan">
            <Button variant="tertiary" iconRight={<Icon name="arrow-right" size={17}/>}>Pelajari layanan kami</Button>
          </Link>
        </div>
        <div style={{ marginTop: 'var(--rhythm-block)', borderTop: '1px solid var(--border)' }}>
          {[
            ['01', 'Pembangunan & Renovasi Hunian', 'Residensial', 'Rumah tinggal, perumahan, dan bangunan kos di Malang, Lamongan, Solo, Surabaya, dan Sidoarjo — dikerjakan sejak 2018.'],
            ['02', 'Perawatan & Perbaikan Fasilitas', 'Facility Care', 'Perawatan berkala, perbaikan atap dan kebocoran, serta pekerjaan minor terjadwal untuk bangunan yang tetap beroperasi.']
          ].map(([n, title, scope, body]) => (
            <div key={n} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 'var(--rhythm-stack) var(--space-10)', alignItems: 'start', paddingBlock: 'var(--rhythm-stack)', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'flex-start' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', letterSpacing: 'var(--tracking-meta)', color: 'var(--text-accent)', paddingTop: 4, flex: 'none' }}>{n}</span>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-semibold)', fontSize: 'var(--step-h3)', letterSpacing: 'var(--tracking-snug)', lineHeight: 'var(--leading-snug)' }}>{title}</h3>
                  <span className="arka-meta" style={{ display: 'block', marginTop: 'var(--space-4)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-label)', fontSize: 'var(--text-3xs)' }}>{scope}</span>
                </div>
              </div>
              <p style={{ fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)' }}>{body}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* 3. PROOF (Rekam Jejak) */}
      <SectionShell ground="dark" rhythm="open" seam id="proyek">
        <div style={SPLIT}>
          <SectionIntro eyebrow="PROYEK" title="Bukti Terbaik Bukan Klaim."
            lede="Karena itu kami hanya mencantumkan pekerjaan yang benar-benar kami tangani — tanpa angka hasil atau testimoni yang belum diverifikasi." />
          <div style={{ paddingTop: 'var(--space-10)' }}>
            <span className="arka-meta" style={{ display: 'block', textTransform: 'uppercase', letterSpacing: 'var(--tracking-label)', fontSize: 'var(--text-3xs)', color: 'var(--gold-400)' }}>REKAM JEJAK SEJAK 2018</span>
            <p style={{ marginTop: 'var(--space-5)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)' }}>
              Setiap proyek memiliki tantangan berbeda. Yang membedakan adalah cara mengelolanya.
            </p>
          </div>
        </div>
        <div style={{ marginTop: 'var(--rhythm-block)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-3)' }}>
           {[
             { name: "Perumahan Karangploso", type: "Perumahan", place: "Malang", year: "2018" },
             { name: "Rumah Tinggal Malang Kota", type: "Rumah tinggal", place: "Malang", year: "2019" },
             { name: "Kos Dau", type: "Hunian sewa", place: "Malang", year: "2020" },
             { name: "Hunian Lamongan", type: "Rumah tinggal", place: "Lamongan", year: "2022" },
             { name: "Rumah Tinggal Solo", type: "Rumah tinggal", place: "Solo", year: "2024" },
             { name: "Portofolio Kos Multi-Lokasi", type: "Hunian sewa", place: "Surabaya & Sidoarjo", year: "2023–2026" }
           ].map((p, idx) => (
             <div key={idx} style={{ padding: 'var(--space-7)', background: 'var(--navy-850)', border: '1px solid var(--border-inverse)' }}>
                <span className="arka-meta" style={{ display: 'block', textTransform: 'uppercase', letterSpacing: 'var(--tracking-label)', fontSize: 'var(--text-3xs)', color: 'var(--gold-400)' }}>{p.year} &middot; {p.type}</span>
                <div style={{ marginTop: 'var(--space-3)', fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-medium)', fontSize: 'var(--step-h4)', color: 'var(--bone-050)' }}>{p.name}</div>
                <div style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-inverse-muted)' }}>{p.place}</div>
             </div>
           ))}
        </div>
      </SectionShell>

      {/* 4. TRUST */}
      <SectionShell ground="light" rhythm="standard" grid id="cara-kerja">
        <div style={SPLIT}>
          <div>
            <SectionIntro eyebrow="CARA KERJA" rule title="Cara Kami Menjaga Proyek Tetap Dalam Kendali"
              lede="Tanpa dokumentasi dan pengendalian yang konsisten, proyek yang seharusnya sederhana dapat berubah menjadi sumber stres." />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--rhythm-stack)' }}>
            <FeatureItem layout="inline" icon="target" title="Scope yang Jelas" body="Seluruh ruang lingkup pekerjaan disepakati sejak awal sehingga semua pihak memahami apa yang akan dikerjakan." />
            <FeatureItem layout="inline" icon="file-signature" title="Dokumentasi Perubahan" body="Setiap perubahan dibahas, dicatat, dan disetujui sebelum dilaksanakan." />
            <FeatureItem layout="inline" icon="activity" title="Monitoring Berkala" body="Klien memperoleh laporan perkembangan proyek secara berkala tanpa harus selalu berada di lokasi." />
            <FeatureItem layout="inline" icon="check-square" title="Quality Control" body="Setiap tahapan pekerjaan diperiksa sebelum berlanjut ke tahap berikutnya." />
          </div>
        </div>
      </SectionShell>

      {/* 5. PROJECTVIEW */}
      <SectionShell ground="alt" rhythm="tight" id="projectview">
        <div style={SPLIT}>
          <div>
            <SectionIntro eyebrow="PROJECTVIEW" size="h3" title="Transparansi Proyek Dalam Satu Dashboard"
              lede="Pantau perkembangan pekerjaan, laporan progres, riwayat keputusan, dan penyesuaian biaya secara real-time dari mana saja." />
            <p style={{ marginTop: 'var(--rhythm-stack)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)' }}>
              Ini bukan produk perangkat lunak yang kami jual. Ini alat kerja yang mengurangi ketidakpastian Anda selama proyek berjalan.
            </p>
          </div>
          <div style={{ position: 'relative', zIndex: 10 }}>
            <ProjectViewPreview />
          </div>
        </div>
      </SectionShell>

      {/* 6. FAQ */}
      <SectionShell ground="light" rhythm="standard">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <SectionIntro align="center" title="Pertanyaan Yang Sering Ditanyakan" />
          <div style={{ marginTop: 'var(--rhythm-block)' }}>
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </SectionShell>

      {/* 7. CTA */}
      <SectionShell ground="deep" rhythm="standard">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <SectionIntro 
            align="center"
            title="Setiap Proyek Dimulai Dari Keputusan Yang Tepat." 
            lede="Jika Anda sedang merencanakan pembangunan, renovasi, atau pengelolaan fasilitas, mari mulai dengan sebuah percakapan."
          />
          <div className="arka-cta-row" style={{ marginTop: 'var(--rhythm-block)', display: 'flex', gap: 'var(--space-5)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/assessment">
              <Button variant="primary" size="lg">Jadwalkan Diskusi Proyek</Button>
            </Link>
            <Link href={whatsappUrl ?? '/konsultasi-proyek'} target={whatsappUrl ? '_blank' : undefined}>
              <Button variant="inverse" size="lg" iconLeft={<Icon name="message-circle" size={18}/>}>Hubungi Kami via WhatsApp</Button>
            </Link>
          </div>
        </div>
      </SectionShell>
    </>
  );
}

