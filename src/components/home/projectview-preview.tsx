'use client';

/**
 * Simulasi ProjectView — diselaraskan dengan realita produk (keputusan owner
 * 6 Agustus 2026, KEP-007; konsisten dengan ADR 0026 di repo arkavena-os).
 *
 * Klien HANYA melihat empat hal:
 *   1. Catatan & foto lapangan terbaru
 *   2. Status proyek dalam satu kalimat (5 kondisi)
 *   3. Kotak "Menunggu Persetujuan Anda" (Change Order)
 *   4. Status termin pembayaran
 *
 * Yang SENGAJA tidak ada, dan tidak boleh ditambahkan kembali:
 *   persentase progres, kurva-S, jumlah isu terbuka, catatan mutu mentah,
 *   RAB detail/harga satuan, data subkontraktor, jadwal harian tukang.
 *   Angka progres memicu perdebatan dan menyeret tim menjelaskan realita
 *   konstruksi ke pihak yang tidak memahaminya. Diganti tahapan bernama.
 */

import {
  CheckCircle2,
  Camera,
  ShieldCheck,
  Activity,
  CircleDot,
} from 'lucide-react';
import Link from 'next/link';

export function ProjectViewPreview() {
  const kondisi = {
    label: 'Berjalan Normal',
    kalimat:
      'Pengecoran pelat lantai 2 selesai kemarin. Pekerjaan berikutnya adalah pemasangan dinding lantai 2, dimulai Senin. Target penyelesaian tidak berubah.',
  };

  const linimasa = [
    { judul: 'Pengecoran pelat lantai 2 selesai', waktu: 'Kemarin, 14:30', tipe: 'progres' },
    { judul: 'Pembesian pelat lolos pemeriksaan mutu', waktu: '2 hari lalu, 09:00', tipe: 'mutu' },
    { judul: '6 foto kondisi lapangan ditambahkan', waktu: '2 hari lalu, 16:45', tipe: 'foto' },
  ];

  const termin = [
    { nama: 'Termin 1 — Mobilisasi', status: 'Lunas', lunas: true },
    { nama: 'Termin 2 — Struktur', status: 'Lunas', lunas: true },
    { nama: 'Termin 3 — Finishing', status: 'Belum jatuh tempo', lunas: false },
  ];

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col overflow-hidden border border-border-inverse bg-[var(--navy-900)] font-sans text-sm">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-border-inverse bg-[var(--navy-900)] px-5 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="border border-border-inverse p-1.5 text-text-accent">
            <Activity size={16} />
          </div>
          <div className="min-w-0">
            <h3 className="text-white font-medium text-sm truncate">Simulasi Renovasi Rumah Tinggal</h3>
            <p className="text-xs text-text-inverse-secondary">Contoh tampilan ProjectView</p>
          </div>
        </div>
        <Link
          href="/projectview"
          className="shrink-0 rounded-sm border border-border-inverse px-3 py-1.5 text-xs font-medium text-text-inverse transition-colors hover:border-[var(--gold-400)]"
        >
          Selengkapnya
        </Link>
      </div>

      <div className="space-y-5 bg-[var(--navy-900)] p-6">
        {/* 1. STATUS DALAM SATU KALIMAT */}
        <div className="border border-border-inverse bg-white/[0.03] p-5">
          <div className="flex items-center gap-2 mb-3">
            <CircleDot size={14} className="text-emerald-400" />
            <span className="text-emerald-400 text-xs font-medium uppercase tracking-wider">
              {kondisi.label}
            </span>
          </div>
          <p className="text-white/80 leading-relaxed text-sm">{kondisi.kalimat}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 2. CATATAN & FOTO LAPANGAN */}
          <div className="border border-border-inverse bg-white/[0.03] p-5 md:col-span-2">
            <h4 className="mb-4 text-xs font-medium uppercase tracking-wider text-text-inverse-secondary">
              Catatan Lapangan Terbaru
            </h4>
            <div className="space-y-4">
              {linimasa.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="mt-0.5 shrink-0">
                    {item.tipe === 'progres' && <CheckCircle2 size={14} className="text-text-inverse-secondary" />}
                    {item.tipe === 'mutu' && <ShieldCheck size={14} className="text-text-inverse-secondary" />}
                    {item.tipe === 'foto' && <Camera size={14} className="text-text-inverse-secondary" />}
                  </div>
                  <div>
                    <p className="text-xs text-white/70 leading-relaxed">{item.judul}</p>
                    <p className="mt-0.5 text-[11px] text-text-inverse-secondary">{item.waktu}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            {/* 3. MENUNGGU PERSETUJUAN ANDA */}
            <div className="border border-[var(--gold-500)] bg-white/[0.03] p-5">
              <h4 className="text-accent font-medium mb-3 text-xs uppercase tracking-wider">
                Menunggu Persetujuan Anda
              </h4>
              <p className="text-xs text-white/80 font-medium mb-1">
                Penambahan titik lampu ruang keluarga
              </p>
              <p className="text-[11px] text-white/50 mb-3 leading-relaxed">
                Menambah biaya dan 1 hari kerja. Pekerjaan belum dimulai dan tidak akan
                dimulai sebelum Anda menyetujui.
              </p>
              <button
                type="button"
                className="w-full rounded-sm bg-[var(--gold-500)] px-3 py-1.5 text-xs font-medium text-[var(--navy-950)] transition-colors hover:bg-[var(--gold-400)]"
              >
                Lihat Rincian
              </button>
            </div>

            {/* 4. TERMIN PEMBAYARAN */}
            <div className="border border-border-inverse bg-white/[0.03] p-5">
              <h4 className="mb-3 text-xs font-medium uppercase tracking-wider text-text-inverse-secondary">
                Termin Pembayaran
              </h4>
              <div className="space-y-3">
                {termin.map((t, i) => (
                  <div key={i} className="flex justify-between items-center gap-2 text-xs">
                    <span className="text-white/60">{t.nama}</span>
                    <span
                      className={
                        t.lunas ? 'text-emerald-400 font-medium shrink-0' : 'shrink-0 text-text-inverse-secondary'
                      }
                    >
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="text-[11px] leading-relaxed text-text-inverse-secondary">
          Tidak ada persentase progres, angka operasional, atau rincian harga di tampilan
          klien &mdash; yang Anda butuhkan adalah kejelasan, bukan data mentah.
        </p>
      </div>
    </div>
  );
}


