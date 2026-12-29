import type { Metadata } from "next";
import { FileCheck2, MapPin } from "lucide-react";
import { ActionLink } from "@/components/content/blocks/CTA";
import { SectionIntro } from "@/components/ds/layout/SectionIntro";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import { ImageSlot } from "@/components/ds/media/ImageSlot";
import { projectsData } from "@/content/projects";
import { conversionSystem } from "@/config/conversion";

export const metadata: Metadata = {
  title: "Rekam Jejak Proyek — ARKAVENA",
  description:
    "Daftar proyek pembangunan dan perawatan properti yang dikerjakan tim ARKAVENA sejak 2018.",
  alternates: { canonical: "https://bangun.arkavena.com/portfolio" },
};

const PROJECT_IMAGES: Record<string, string> = {
  "perumahan-karangploso-malang-2018":
    "/images/projects/perumahan-karangploso-malang-2018/hero.webp",
  "rumah-tinggal-malang-kota-2019":
    "/images/projects/rumah-tinggal-malang-kota-2019/hero.webp",
  "kos-dau-malang-2020": "/images/projects/kos-dau-malang-2020/hero.webp",
  "hunian-lamongan-2022":
    "/images/projects/hunian-lamongan-2022/hero.webp",
  "kos-surabaya-2023-2026":
    "/images/projects/kos-surabaya-2023-2026/hero.webp",
  "kos-sidoarjo-2023-2026":
    "/images/projects/kos-sidoarjo-2023-2026/hero.webp",
  "rumah-tinggal-solo-2024":
    "/images/projects/rumah-tinggal-solo-2024/hero.webp",
};

export default function PortfolioPage() {
  const leadProject = projectsData[0];

  return (
    <div className="bg-bg">
      <SectionShell
        ground="dark"
        rhythm="open"
        grid
        innerStyle={{ paddingTop: "calc(var(--rhythm-section-tight) + 72px)" }}
      >
        <div className="content-hero-grid">
          <div className="content-hero-copy">
            <span className="arka-label text-[var(--gold-400)]">REKAM JEJAK</span>
            <h1 className="content-hero-title">Pekerjaan yang bisa kami tunjukkan.</h1>
            <p className="content-hero-lede">
              Tujuh rekam proyek sejak 2018. Kami menampilkan jenis pekerjaan,
              lokasi, tahun, dan dokumentasi yang tersedia tanpa menambahkan
              hasil atau testimoni yang belum diizinkan untuk dipublikasikan.
            </p>
            <div className="arka-cta-row content-hero-actions">
              <ActionLink link={conversionSystem.consultation} />
              <ActionLink inverse link={conversionSystem.process} />
            </div>
          </div>
          <figure className="content-hero-media">
            <ImageSlot
              name="PORTFOLIO_LEAD_IMAGE"
              src={PROJECT_IMAGES[leadProject.slug]}
              alt={`${leadProject.title}, ${leadProject.location}`}
              ratio="4:3"
              ratioMobile="3:2"
              overlay="soft"
              chrome="none"
              intent={undefined}
            >
              {null}
            </ImageSlot>
            <figcaption className="content-image-caption">
              <span>{leadProject.title}</span>
              <span>{leadProject.year}</span>
            </figcaption>
          </figure>
        </div>

        <dl className="content-hero-records" aria-label="Ringkasan rekam jejak">
          <div>
            <dt>Rentang dokumentasi</dt>
            <dd>2018–2026</dd>
          </div>
          <div>
            <dt>Rekam proyek</dt>
            <dd>{projectsData.length} pekerjaan tercatat</dd>
          </div>
          <div>
            <dt>Prinsip publikasi</dt>
            <dd>Fakta dan izin diperiksa sebelum detail diterbitkan</dd>
          </div>
        </dl>
      </SectionShell>

      <SectionShell ground="light" rhythm="open" seam>
        <div className="content-editorial-grid mb-[var(--rhythm-block)]">
          <SectionIntro
            eyebrow="DOKUMENTASI PROYEK"
            title="Lihat pekerjaan sebelum membaca klaim"
            lede="Foto dan data ringkas di bawah berasal dari rekam proyek yang telah dicatat oleh tim ARKAVENA."
          />
          <p className="arka-lede">
            Detail kasus diterbitkan hanya ketika kondisi awal, cakupan,
            pendekatan, dan hasil sudah lengkap serta memperoleh izin publikasi.
          </p>
        </div>

        <div className="portfolio-grid">
          {projectsData.map((project) => (
            <article key={project.slug} className="portfolio-record">
              <ImageSlot
                name="PROJECT_RECORD_IMAGE"
                src={PROJECT_IMAGES[project.slug]}
                alt={`${project.title}, ${project.location}`}
                ratio="3:2"
                ratioMobile="3:2"
                overlay="none"
                chrome="none"
                intent={undefined}
              >
                {null}
              </ImageSlot>
              <div className="portfolio-record-body">
                <div className="portfolio-record-meta">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h2>{project.title}</h2>
                <p>{project.scope}</p>
                <div className="portfolio-record-location">
                  <MapPin aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                  <span>{project.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell ground="alt" rhythm="standard">
        <div className="content-editorial-grid">
          <SectionIntro
            eyebrow="STANDAR PUBLIKASI"
            title="Transparansi juga berarti mengetahui batas informasi"
            lede="Kami tidak mengubah data yang belum lengkap menjadi cerita pemasaran."
            size="h3"
          />
          <div className="portfolio-policy">
            <FileCheck2 aria-hidden="true" className="h-6 w-6 flex-none text-text-accent" strokeWidth={1.5} />
            <div>
              <h2>Detail menyusul setelah verifikasi</h2>
              <p>
                Nama klien, nilai proyek, angka hasil, dan testimoni hanya akan
                ditampilkan setelah datanya diperiksa dan izin publikasinya jelas.
                Sampai saat itu, halaman ini tetap menunjukkan rekam pekerjaan yang
                dapat dipertanggungjawabkan tanpa membuat klaim tambahan.
              </p>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell ground="deep" rhythm="standard" seam width="text">
        <div className="text-center">
          <span className="arka-label text-[var(--gold-400)]">PROYEK BERIKUTNYA</span>
          <h2 className="mx-auto mt-6 max-w-[var(--measure-title)] font-display text-[length:var(--step-h2)] font-semibold leading-tight tracking-tight text-text-inverse">
            Mulai dari kondisi proyek Anda sekarang
          </h2>
          <p className="mx-auto mt-6 max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">
            Ceritakan tujuan, lokasi, dan kondisi awal. Kami akan membantu
            menentukan percakapan berikutnya yang relevan.
          </p>
          <div className="arka-cta-row mt-9 flex justify-center">
            <ActionLink link={conversionSystem.consultation} />
          </div>
        </div>
      </SectionShell>
    </div>
  );
}
