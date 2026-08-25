const {SectionShell,SectionIntro,ImageSlot,Button,Icon,IconTile,StatusTag,RuledGrid,FeatureItem,Label}=window.ARKAVENADesignSystem_fbc301;

const SPLIT={display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:'var(--rhythm-block) var(--space-11)',alignItems:'start'};

/* ---- 05 SERVICES — editorial rows, not four generic cards.
   Each service is a full-width record: index, portrait image slot, name,
   the accomplishment it delivers, and a mono scope line. ---- */
function ServicesSection({onOpen}){
  const svc=[
    ['01','Construction / Design & Build','SERVICE_CONSTRUCTION_IMAGE','Rumah tinggal, ruko, dan bangunan komersial skala menengah — dibangun dengan scope yang disepakati sejak awal.','Perencanaan \u00B7 Pelaksanaan \u00B7 Serah terima'],
    ['02','Renovasi','SERVICE_RENOVATION_IMAGE','Penambahan ruang, perbaikan struktur, dan peningkatan fungsi bangunan yang sudah berdiri.','Survey \u00B7 Struktur \u00B7 Finishing'],
    ['03','Project Management / Project Control','SERVICE_PROJECT_CONTROL_IMAGE','Pengendalian scope, biaya, mutu, dan waktu untuk proyek yang dikerjakan pihak lain. Kami mewakili kepentingan Anda.','Owner representative \u00B7 Cost control \u00B7 QC'],
    ['04','Facility Care','SERVICE_FACILITY_IMAGE','Perawatan berkala gedung dan fasilitas setelah proyek selesai, agar bangunan tetap terjaga nilainya.','Kontrak berkala \u00B7 Inspeksi \u00B7 Perbaikan']];
  return <SectionShell ground="light" rhythm="standard" id="layanan">
    <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',gap:'var(--space-9)',flexWrap:'wrap'}}>
      <SectionIntro eyebrow="LAYANAN" title="Empat cara kami bekerja bersama pemilik properti"
        lede="Setiap layanan menjawab satu pertanyaan yang sama: apa yang sebenarnya Anda capai."/>
      <Button variant="tertiary" iconRight={<Icon name="arrow-right" size={17}/>} onClick={onOpen}>Diskusikan kebutuhan Anda</Button>
    </div>
    <div style={{marginTop:'var(--rhythm-block)',borderTop:'1px solid var(--border)'}}>
      {svc.map(([n,title,slot,body,scope])=>
        <div key={n} style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:'var(--rhythm-stack) var(--space-10)',alignItems:'start',paddingBlock:'var(--rhythm-stack)',borderBottom:'1px solid var(--border)'}}>
          <div style={{display:'flex',gap:'var(--space-6)',alignItems:'flex-start'}}>
            <span style={{fontFamily:'var(--font-mono)',fontSize:'var(--text-2xs)',letterSpacing:'var(--tracking-meta)',color:'var(--text-accent)',paddingTop:4,flex:'none'}}>{n}</span>
            <div style={{minWidth:0}}>
              <h3 style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-semibold)',fontSize:'var(--step-h3)',letterSpacing:'var(--tracking-snug)',lineHeight:'var(--leading-snug)'}}>{title}</h3>
              <span className="arka-meta" style={{display:'block',marginTop:'var(--space-4)',textTransform:'uppercase',letterSpacing:'var(--tracking-label)',fontSize:'var(--text-3xs)'}}>{scope}</span>
            </div>
          </div>
          <p style={{fontSize:'var(--text-base)',lineHeight:'var(--leading-relaxed)',color:'var(--text-secondary)'}}>{body}</p>
          <ImageSlot name={slot} ratio="3:2" ratioMobile="3:2" tone="light" intent="Lihat imagery.md"/>
        </div>)}
    </div>
  </SectionShell>;
}

/* ---- 06 PROOF — one large editorial image with metadata, two portrait companions.
   No invented project names, locations, clients, or outcomes. ---- */
function ProofSection(){
  return <SectionShell ground="dark" rhythm="open" seam id="proyek">
    <div style={SPLIT}>
      <SectionIntro eyebrow="PROYEK" title="Bangunan nyata, lokasi nyata, pekerjaan nyata."
        lede="Setiap proyek yang kami tangani berdiri di lokasi yang dapat kami awasi secara langsung."/>
      <div style={{paddingTop:'var(--space-10)'}}>
        <span className="arka-meta" style={{display:'block',textTransform:'uppercase',letterSpacing:'var(--tracking-label)',fontSize:'var(--text-3xs)',color:'var(--gold-400)'}}>[PROJECT PROOF SLOT]</span>
        <p style={{marginTop:'var(--space-5)',fontSize:'var(--text-sm)',lineHeight:'var(--leading-relaxed)',color:'var(--text-secondary)'}}>Nama proyek, lokasi, lingkup, dan hasil akan diisi setelah data proyek nyata tersedia. Tidak ada klaim yang dibuat sebelum itu.</p>
      </div>
    </div>
    <div style={{marginTop:'var(--rhythm-block)'}}>
      <ImageSlot name="PROJECT_IMAGE_01" ratio="3:2" ratioMobile="4:5" focal="50% 45%" overlay="soft" intent="Lead editorial project image">
        <div style={{position:'absolute',left:0,right:0,bottom:0,padding:'var(--space-9)',display:'flex',alignItems:'flex-end',justifyContent:'space-between',gap:'var(--space-7)',flexWrap:'wrap'}}>
          <div style={{minWidth:0}}>
            <span className="arka-meta" style={{display:'block',textTransform:'uppercase',letterSpacing:'var(--tracking-label)',fontSize:'var(--text-3xs)',color:'var(--gold-400)'}}>[PROJECT CATEGORY SLOT]</span>
            <div style={{marginTop:'var(--space-4)',fontFamily:'var(--font-display)',fontWeight:'var(--weight-semibold)',fontSize:'var(--step-h3)',color:'var(--bone-050)',letterSpacing:'var(--tracking-snug)'}}>[PROJECT NAME SLOT]</div>
            <span className="arka-meta" style={{display:'block',marginTop:'var(--space-3)',color:'rgb(255 255 255 / 0.6)'}}>[LOCATION SLOT] &middot; [SCOPE SLOT]</span>
          </div>
          <StatusTag status="info">[STATUS SLOT]</StatusTag>
        </div>
      </ImageSlot>
      <div style={{marginTop:'var(--space-1)',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:'var(--space-1)'}}>
        {['PROJECT_IMAGE_02','PROJECT_IMAGE_03'].map(n=>
          <ImageSlot key={n} name={n} ratio="4:5" ratioMobile="4:5" overlay="soft" intent="Secondary project, portrait crop">
            <div style={{position:'absolute',left:0,right:0,bottom:0,padding:'var(--space-7)'}}>
              <span className="arka-meta" style={{display:'block',textTransform:'uppercase',letterSpacing:'var(--tracking-label)',fontSize:'var(--text-3xs)',color:'var(--gold-400)'}}>[CATEGORY SLOT]</span>
              <div style={{marginTop:'var(--space-3)',fontFamily:'var(--font-display)',fontWeight:'var(--weight-medium)',fontSize:'var(--step-h4)',color:'var(--bone-050)'}}>[PROJECT NAME SLOT]</div>
            </div>
          </ImageSlot>)}
      </div>
    </div>
  </SectionShell>;
}

/* ---- 07 TRUST — why the approach differs. No certifications, no numbers. ---- */
function TrustSection(){
  const why=[
    ['user-round-check','Berpihak pada pemilik','Kami bekerja dari sudut pandang pemilik properti, bukan dari sudut pandang pelaksana pekerjaan.'],
    ['ruler','Kendali yang terstruktur','Scope, biaya, mutu, dan waktu dikelola sebagai satu sistem, bukan empat urusan terpisah.'],
    ['archive','Disiplin dokumentasi','Setiap keputusan dan perubahan memiliki catatan yang dapat ditelusuri kembali.'],
    ['hard-hat','Pengetahuan lapangan','Keputusan kami lahir dari pengalaman membangun, bukan dari teori manajemen.']];
  return <SectionShell ground="light" rhythm="standard" grid id="tentang">
    <div style={SPLIT}>
      <div>
        <SectionIntro eyebrow="MENGAPA ARKAVENA" rule title="Kami mengelola prosesnya, bukan hanya mengerjakan pekerjaannya."
          lede="Perbedaannya bukan pada alat atau ukuran tim, melainkan pada cara setiap keputusan diambil dan dicatat."/>
        <div style={{marginTop:'var(--rhythm-block)'}}>
          <ImageSlot name="DOCUMENTATION_IMAGE" ratio="4:3" ratioMobile="3:2" tone="light" intent="Photo log, marked drawing, signed record"/>
        </div>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:'var(--rhythm-stack)'}}>
        {why.map(([i,t,b])=><FeatureItem key={t} layout="inline" icon={i} title={t} body={b}/>)}
        <div style={{marginTop:'var(--space-5)',paddingTop:'var(--rhythm-stack)',borderTop:'1px solid var(--border)'}}>
          <span className="arka-meta" style={{display:'block',textTransform:'uppercase',letterSpacing:'var(--tracking-label)',fontSize:'var(--text-3xs)',color:'var(--text-accent)'}}>[CLIENT TESTIMONIAL SLOT]</span>
          <p style={{marginTop:'var(--space-5)',fontSize:'var(--text-sm)',lineHeight:'var(--leading-relaxed)',color:'var(--text-muted)'}}>Testimoni klien akan ditampilkan di sini setelah tersedia dengan persetujuan pemilik proyek.</p>
        </div>
      </div>
    </div>
  </SectionShell>;
}

/* ---- 08 PROJECTVIEW — a tool for visibility. Deliberately secondary. ---- */
function ProjectViewSection(){
  return <SectionShell ground="alt" rhythm="tight" id="projectview">
    <div style={SPLIT}>
      <div>
        <SectionIntro eyebrow="PROJECTVIEW" size="h3" title="Visibilitas proyek tanpa harus selalu ke lokasi."
          lede="ProjectView adalah cara kami menyampaikan progres, biaya, dan dokumentasi kepada pemilik proyek secara berkala."/>
        <p style={{marginTop:'var(--rhythm-stack)',fontSize:'var(--text-sm)',lineHeight:'var(--leading-relaxed)',color:'var(--text-secondary)'}}>
          Ini bukan produk perangkat lunak yang kami jual. Ini alat kerja yang mengurangi ketidakpastian Anda selama proyek berjalan.
        </p>
        <span className="arka-meta" style={{display:'block',marginTop:'var(--rhythm-stack)',textTransform:'uppercase',letterSpacing:'var(--tracking-label)',fontSize:'var(--text-3xs)',color:'var(--text-accent)'}}>[PROJECTVIEW SCOPE SLOT &mdash; FUNGSI FINAL BELUM DIKONFIRMASI]</span>
      </div>
      <ImageSlot name="PROJECTVIEW_UI_IMAGE" ratio="16:9" ratioMobile="3:2" tone="light" intent="Real ProjectView screen — do not mock a fake dashboard"/>
    </div>
  </SectionShell>;
}
Object.assign(window,{ServicesSection,ProofSection,TrustSection,ProjectViewSection});
