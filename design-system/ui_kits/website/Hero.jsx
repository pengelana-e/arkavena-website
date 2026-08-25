const {Button,StatBlock,Icon,ImageSlot}=window.ARKAVENADesignSystem_fbc301;

/* Hero v2 — hierarchy: eyebrow, headline capped at --measure-hero, ONE lede,
   supporting copy demoted into a two-column band, CTAs on their own row,
   proof bar on a separate deep-navy band. Scrim lightened so the photograph survives. */
function Hero({onCta}){
  return <section data-theme="inverse" style={{position:'relative',background:'var(--navy-900)',overflow:'hidden'}}>
    <div style={{display:'grid'}}>
    <ImageSlot name="HERO_PROJECT_IMAGE" ratio="21:9" ratioMobile="4:5" focal="62% 44%" overlay="strong"
      intent="Structure mid-build, workers active, real city context behind" chrome="name"
      style={{gridArea:'1 / 1',width:'100%',height:'100%',minHeight:'100%'}}/>
    <div style={{gridArea:'1 / 1',position:'relative',zIndex:1,width:'100%',maxWidth:'var(--container)',marginInline:'auto',paddingInline:'var(--gutter-page)',paddingBlock:'var(--rhythm-section-open)'}}>
      <span className="arka-label" style={{color:'var(--gold-400)'}}>CONSTRUCTION &bull; RENOVATION &bull; FACILITY CARE</span>
      <h1 style={{marginTop:'var(--space-9)',fontFamily:'var(--font-display)',fontWeight:'var(--weight-bold)',fontSize:'var(--step-hero)',lineHeight:'var(--leading-hero)',letterSpacing:'var(--tracking-hero)',color:'var(--bone-050)',maxWidth:'24ch'}}>
        Bangunan bukan investasi terbesar Anda.<br/><span style={{fontWeight:'var(--weight-medium)',color:'var(--navy-200)'}}>Yang lebih berharga adalah kendali atas proses membangunnya.</span>
      </h1>
      <p style={{marginTop:'var(--rhythm-stack)',fontSize:'var(--step-lede)',lineHeight:'var(--leading-normal)',color:'var(--bone-200)',maxWidth:'var(--measure-lede)'}}>
        Kami membantu pemilik properti menjaga seluruh proses tetap transparan, terdokumentasi, dan berada dalam kendali hingga proyek selesai.
      </p>
      <div className="arka-cta-row" style={{marginTop:'var(--rhythm-block)',display:'flex',gap:'var(--space-5)',flexWrap:'wrap'}}>
        <Button variant="primary" size="lg" onClick={onCta}>Diskusikan proyek Anda</Button>
        <Button variant="inverse" size="lg" iconRight={<Icon name="arrow-right" size={18}/>}>Lihat cara kami bekerja</Button>
      </div>
      <div style={{marginTop:'var(--rhythm-block)',paddingTop:'var(--rhythm-stack)',borderTop:'1px solid var(--border-inverse)',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'var(--rhythm-stack) var(--space-11)',maxWidth:840}}>
        <p style={{fontSize:'var(--text-sm)',lineHeight:'var(--leading-relaxed)',color:'var(--navy-300)'}}>Membangun, merenovasi, atau merawat properti bukan hanya tentang pekerjaan konstruksi.</p>
        <p style={{fontSize:'var(--text-sm)',lineHeight:'var(--leading-relaxed)',color:'var(--navy-300)'}}>Yang menentukan keberhasilan adalah bagaimana setiap keputusan, perubahan, biaya, kualitas, dan progres dikelola sejak hari pertama.</p>
      </div>
    </div>
    </div>
    <div style={{position:'relative',borderTop:'1px solid var(--border-inverse)',background:'var(--navy-950)'}}>
      <div style={{width:'100%',maxWidth:'var(--container)',marginInline:'auto',paddingInline:'var(--gutter-page)',paddingBlock:'var(--space-9)',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))',gap:'var(--rhythm-stack)'}}>
        <StatBlock figure="[SLOT]" caption="Scope &amp; transparansi"/>
        <StatBlock figure="[SLOT]" caption="Pengendalian biaya"/>
        <StatBlock figure="[SLOT]" caption="Laporan berkala"/>
        <StatBlock figure="[SLOT]" caption="Wilayah layanan"/>
      </div>
    </div>
  </section>;
}
Object.assign(window,{Hero});
