const NS=window.ARKAVENADesignSystem_fbc301;
const {RuledGrid,FeatureItem,ProcessStep,Button,Icon,Card,StatusTag}=NS;
/* Resolved with fallbacks so a stale or mid-compile bundle degrades instead of blanking the page. */
const GROUND={light:'var(--bone-100)',alt:'var(--bone-200)',dark:'var(--navy-900)',deep:'var(--navy-950)'};
const RH={open:'var(--rhythm-section-open)',standard:'var(--rhythm-section)',tight:'var(--rhythm-section-tight)'};
const SectionShell=NS.SectionShell||function({ground='light',rhythm='standard',grid,seam,width,children,style,innerStyle,...p}){
  const inv=ground==='dark'||ground==='deep';
  return <section data-theme={inv?'inverse':undefined} className={grid?'arka-grid':undefined} style={{background:GROUND[ground],borderTop:seam?'1px solid var(--seam)':undefined,...style}} {...p}>
    <div style={{width:'100%',maxWidth:width==='text'?'var(--container-text)':'var(--container)',marginInline:'auto',paddingInline:'var(--gutter-page)',paddingBlock:RH[rhythm],...innerStyle}}>{children}</div></section>;
};
const SectionIntro=NS.SectionIntro||function({eyebrow,title,lede,meta,align='left',rule,size='h2'}){
  return <div style={{textAlign:align}}>
    {eyebrow&&<span className="arka-label">{eyebrow}</span>}
    {rule&&<div style={{width:32,height:1,background:'var(--accent)',margin:align==='center'?'var(--space-6) auto 0':'var(--space-6) 0 0'}}/>}
    <h2 style={{marginTop:'var(--space-7)',fontFamily:'var(--font-display)',fontWeight:'var(--weight-semibold)',fontSize:size==='h3'?'var(--step-h3)':'var(--step-h2)',lineHeight:'var(--leading-tight)',letterSpacing:'var(--tracking-tight)',maxWidth:'var(--measure-title)',marginInline:align==='center'?'auto':undefined}}>{title}</h2>
    {lede&&<p className="arka-lede" style={{marginTop:'var(--space-7)',marginInline:align==='center'?'auto':undefined}}>{lede}</p>}
    {meta&&<div style={{marginTop:'var(--rhythm-stack)',color:'var(--text-secondary)',maxWidth:'var(--measure-body)',marginInline:align==='center'?'auto':undefined}}>{meta}</div>}
  </div>;
};

const SPLIT={display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:'var(--rhythm-block) var(--space-11)',alignItems:'start'};

function ProblemSection(){
  return <SectionShell ground="dark" rhythm="standard" grid>
    <div style={SPLIT}>
      <SectionIntro eyebrow="MASALAH" title="Mengapa banyak proyek menjadi lebih sulit dari yang seharusnya?"
        lede="Sebagian besar proyek tidak bermasalah karena kurangnya tenaga kerja."/>
      <p style={{fontSize:'var(--text-base)',lineHeight:'var(--leading-relaxed)',color:'var(--text-secondary)',paddingTop:'var(--space-10)'}}>
        Masalah justru muncul ketika proses berjalan tanpa sistem yang jelas. Tanpa dokumentasi, komunikasi yang baik, dan pengendalian yang konsisten, proyek yang seharusnya sederhana dapat berubah menjadi sumber stres, pembengkakan biaya, dan keterlambatan.
      </p>
    </div>
    <div style={{marginTop:'var(--rhythm-block)'}}>
      <ImageSlot name="SITE_ACTIVITY_IMAGE" ratio="3:2" ratioMobile="4:3" overlay="flat"
        intent="Unresolved site conditions — scaffolding, stacked material, partial work"/>
    </div>
    <RuledGrid columns={2} tone="inverse" style={{marginTop:'var(--rhythm-block)'}}>
      <FeatureItem tone="inverse" icon="alert-triangle" title="Biaya sulit dikendalikan" body="Perubahan pekerjaan yang tidak tercatat sering menyebabkan anggaran berkembang tanpa disadari."/>
      <FeatureItem tone="inverse" icon="eye-off" title="Progress tidak transparan" body="Pemilik proyek sering tidak mengetahui pekerjaan apa yang sudah selesai dan apa yang sedang berjalan."/>
      <FeatureItem tone="inverse" icon="unplug" title="Komunikasi terputus" body="Instruksi yang tersebar di banyak kanal membuat keputusan sulit dilacak."/>
      <FeatureItem tone="inverse" icon="shield-alert" title="Kualitas tidak konsisten" body="Tanpa pemeriksaan bertahap, kesalahan baru ditemukan setelah pekerjaan selesai."/>
    </RuledGrid>
  </SectionShell>;
}

function MethodSection(){
  const items=[
    ['target','Scope yang jelas','Seluruh ruang lingkup pekerjaan disepakati sejak awal sehingga semua pihak memahami apa yang akan dikerjakan.'],
    ['file-pen','Dokumentasi perubahan','Setiap perubahan dibahas, dicatat, dan disetujui sebelum dilaksanakan.'],
    ['activity','Monitoring berkala','Klien memperoleh laporan perkembangan proyek secara berkala tanpa harus selalu berada di lokasi.'],
    ['square-check','Quality control','Setiap tahapan pekerjaan diperiksa sebelum berlanjut ke tahap berikutnya.'],
    ['share-2','Komunikasi terpusat','Seluruh koordinasi dilakukan melalui jalur komunikasi yang jelas sehingga informasi tidak terpecah.']];
  return <SectionShell ground="light" rhythm="open" seam>
    <div style={SPLIT}>
      <div>
        <SectionIntro eyebrow="METODE" rule title="Cara kami menjaga proyek tetap dalam kendali"
          lede="Kami percaya bahwa hasil terbaik lahir dari proses yang dapat dipertanggungjawabkan."
          meta={<p>Karena itu kami membangun setiap proyek menggunakan sistem kerja yang mengutamakan transparansi, koordinasi, dan dokumentasi.</p>}/>
        <Button variant="secondary" style={{marginTop:'var(--rhythm-stack)'}}>Pelajari cara kami mengelola proyek</Button>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:'var(--rhythm-stack)'}}>
        {items.map(([i,t,b])=><FeatureItem key={t} layout="inline" icon={i} title={t} body={b}/>)}
      </div>
    </div>
  </SectionShell>;
}

function ProcessSection(){
  const steps=[['message-circle','Diskusi awal','Kami memahami kebutuhan, tujuan, dan kondisi proyek Anda.'],
    ['map','Survey lokasi','Tim melakukan peninjauan untuk memperoleh gambaran teknis secara langsung.'],
    ['clipboard-list','Perencanaan','Kami menyusun ruang lingkup pekerjaan, estimasi biaya, dan pendekatan pelaksanaan.'],
    ['handshake','Kesepakatan','Seluruh pekerjaan disepakati sebelum proyek dimulai.'],
    ['wrench','Pelaksanaan','Tim menjalankan pekerjaan sesuai rencana yang telah disetujui.'],
    ['bar-chart-3','Monitoring','Kami memberikan laporan perkembangan proyek secara berkala.'],
    ['key','Serah terima','Kami memastikan pekerjaan selesai sesuai standar yang telah ditetapkan.']];
  return <SectionShell ground="alt" rhythm="tight">
    <SectionIntro eyebrow="PROSES" title="Apa yang akan terjadi setelah Anda menghubungi kami?"
      lede="Kami menggunakan proses yang jelas agar setiap tahap proyek dapat dipahami sejak awal."/>
    <div style={{marginTop:'var(--rhythm-block)',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:'var(--space-11) var(--space-9)'}}>
      {steps.map(([i,t,b],n)=><ProcessStep key={t} index={n+1} icon={i} title={t} body={b}/>)}
    </div>
  </SectionShell>;
}

function ServicesSection({onOpen}){
  const svc=[['building-2','Bangun baru','Rumah tinggal, ruko, dan bangunan komersial skala menengah.','Residential \u00B7 Komersial'],
    ['hammer','Renovasi','Penambahan ruang, perbaikan struktur, dan peningkatan fungsi bangunan.','Terukur \u00B7 Terdokumentasi'],
    ['clipboard-check','Project management','Pengendalian scope, biaya, mutu, dan waktu untuk proyek yang dikerjakan pihak lain.','Owner representative'],
    ['life-buoy','Facility care','Perawatan berkala gedung dan fasilitas setelah proyek selesai.','Kontrak berkala']];
  return <SectionShell ground="light" rhythm="standard">
    <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',gap:'var(--space-9)',flexWrap:'wrap'}}>
      <SectionIntro eyebrow="LAYANAN" title="Empat cara kami bekerja bersama pemilik properti"/>
      <Button variant="tertiary" iconRight={<Icon name="arrow-right" size={17}/>} onClick={onOpen}>Lihat portofolio proyek</Button>
    </div>
    <RuledGrid columns={4} minCell={250} style={{marginTop:'var(--rhythm-block)'}}>
      {svc.map(([i,t,b,tag])=><div key={t}>
        <FeatureItem icon={i} title={t} body={b}/>
        <span className="arka-meta" style={{display:'block',marginTop:'var(--rhythm-stack)',textTransform:'uppercase',letterSpacing:'var(--tracking-label)',fontSize:'var(--text-3xs)'}}>{tag}</span>
      </div>)}
    </RuledGrid>
  </SectionShell>;
}

function RegionSection(){
  const rows=[['PRJ-2411','Renovasi rumah 2 lantai','Sidoarjo','Selesai','ok'],
    ['PRJ-2508','Bangun baru ruko 3 unit','Surabaya Barat','Berjalan','info'],
    ['PRJ-2512','Facility care gedung kantor','Gresik','Kontrak berkala','ok']];
  return <SectionShell ground="alt" rhythm="tight">
    <div style={SPLIT}>
      <SectionIntro eyebrow="WILAYAH" title="Surabaya, Sidoarjo, dan Gresik"
        lede="Kami bekerja pada wilayah yang dapat kami awasi secara langsung, sehingga pengendalian mutu dan progres tetap dapat dipertanggungjawabkan."/>
      <Card padding="0">
        {rows.map(([id,t,loc,st,tone],i)=><div key={id} style={{display:'grid',gridTemplateColumns:'auto 1fr auto auto',gap:'var(--space-6)',alignItems:'center',padding:'var(--space-6) var(--space-7)',borderBottom:i<rows.length-1?'1px solid var(--border)':'none'}}>
          <span className="arka-meta">{id}</span>
          <span style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-medium)',fontSize:'var(--text-base)'}}>{t}</span>
          <span style={{fontSize:'var(--text-sm)',color:'var(--text-secondary)'}}>{loc}</span>
          <StatusTag status={tone}>{st}</StatusTag>
        </div>)}
      </Card>
    </div>
  </SectionShell>;
}

function CtaSection({onCta}){
  return <SectionShell ground="dark" rhythm="open" seam grid width="text" innerStyle={{textAlign:'center'}}>
    <SectionIntro align="center" title="Setiap proyek dimulai dari keputusan yang tepat."
      lede="Jika Anda sedang merencanakan pembangunan, renovasi, atau pengelolaan fasilitas, mari mulai dengan sebuah percakapan."
      meta={<p style={{marginInline:'auto'}}>Kami akan membantu Anda memahami langkah yang perlu dipersiapkan agar proyek berjalan lebih terarah, transparan, dan terkendali.</p>}/>
    <div className="arka-cta-row" style={{marginTop:'var(--rhythm-block)',display:'flex',gap:'var(--space-5)',justifyContent:'center',flexWrap:'wrap'}}>
      <Button variant="primary" size="lg" onClick={onCta}>Jadwalkan diskusi proyek</Button>
      <Button variant="inverse" size="lg" iconLeft={<Icon name="message-circle" size={18}/>}>Hubungi kami via WhatsApp</Button>
    </div>
  </SectionShell>;
}
Object.assign(window,{ProblemSection,MethodSection,ProcessSection,ServicesSection,RegionSection,CtaSection});
