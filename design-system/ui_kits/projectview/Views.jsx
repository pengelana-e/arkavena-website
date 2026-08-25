const {Label,Card,RuledGrid,FeatureItem,DataTable,ProgressMeter,StatusTag,Callout,Tabs,Button,Icon,SectionHeading,IconTile}=window.ARKAVENADesignSystem_fbc301;

const PAD={padding:'var(--space-9)'};

function Metric({label,value,sub,tone}){
  return <div>
    <Label tone="muted">{label}</Label>
    <div style={{marginTop:'var(--space-4)',fontFamily:'var(--font-mono)',fontWeight:700,fontSize:'var(--text-2xl)',letterSpacing:'-0.01em',color:tone==='risk'?'var(--signal-risk)':'var(--text-primary)'}}>{value}</div>
    {sub&&<div style={{marginTop:'var(--space-2)',fontSize:'var(--text-xs)',color:'var(--text-muted)'}}>{sub}</div>}
  </div>;
}

function Ringkasan({onApprove}){
  return <div style={PAD}>
    <RuledGrid columns={4}>
      <Metric label="PROGRES FISIK" value="62%" sub="Rencana 68% &middot; tertinggal 6%" tone="risk"/>
      <Metric label="PENYERAPAN BIAYA" value="54%" sub="Rp 1,28 M dari Rp 2,37 M"/>
      <Metric label="PERUBAHAN DISETUJUI" value="13" sub="1 menunggu keputusan Anda"/>
      <Metric label="SERAH TERIMA" value="18 Des" sub="Bergeser 4 hari kerja"/>
    </RuledGrid>
    <div style={{marginTop:'var(--space-9)',display:'grid',gridTemplateColumns:'7fr 5fr',gap:'var(--space-8)',alignItems:'start'}}>
      <div style={{display:'flex',flexDirection:'column',gap:'var(--space-8)'}}>
        <Callout status="risk" title="Perlu keputusan Anda">Perubahan material lantai lantai 2 (CO-014) menunggu persetujuan sejak 19 Agu 2026. Menambah Rp 24.500.000 dan menggeser serah terima 4 hari kerja. <a href="#" onClick={e=>{e.preventDefault();onApprove()}}>Tinjau perubahan &rarr;</a></Callout>
        <div>
          <Label style={{marginBottom:'var(--space-6)'}}>PROGRES PER PAKET PEKERJAAN</Label>
          <Card padding="var(--space-8)">
            <div style={{display:'flex',flexDirection:'column',gap:'var(--space-7)'}}>
              <ProgressMeter label="STRUKTUR" value={96} plan={96}/>
              <ProgressMeter label="ARSITEKTUR" value={58} plan={64}/>
              <ProgressMeter label="MEP" value={41} plan={44}/>
              <ProgressMeter label="FINISHING" value={12} plan={18}/>
            </div>
          </Card>
        </div>
        <div>
          <Label style={{marginBottom:'var(--space-6)'}}>PERUBAHAN TERAKHIR</Label>
          <DataTable columns={[{key:'id',label:'ID',mono:true},{key:'item',label:'Pekerjaan'},{key:'tgl',label:'Diajukan',mono:true},{key:'st',label:'Status'},{key:'nilai',label:'Nilai',align:'right',mono:true}]}
            rows={[{id:'CO-014',item:'Ganti material lantai lt.2',tgl:'19 AGU',st:<StatusTag status="hold">Menunggu</StatusTag>,nilai:'Rp 24.500.000'},
                   {id:'CO-013',item:'Tambah titik lampu teras',tgl:'12 AGU',st:<StatusTag status="ok">Disetujui</StatusTag>,nilai:'Rp 3.200.000'},
                   {id:'CO-012',item:'Revisi dimensi kanopi depan',tgl:'05 AGU',st:<StatusTag status="ok">Disetujui</StatusTag>,nilai:'Rp 11.750.000'},
                   {id:'CO-011',item:'Penyesuaian elevasi carport',tgl:'28 JUL',st:<StatusTag status="neutral">Ditolak</StatusTag>,nilai:'Rp 0'}]}/>
        </div>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:'var(--space-8)'}}>
        <div>
          <Label style={{marginBottom:'var(--space-6)'}}>AKTIVITAS LAPANGAN</Label>
          <Card padding="0">
            {[['hard-hat','Pengecoran plat lantai 2 zona B','22 Agu 2026 &middot; 14 pekerja'],
              ['square-check','Pemeriksaan mutu beton kolom lulus','21 Agu 2026 &middot; QC-0092'],
              ['camera','18 foto progres diunggah','21 Agu 2026 &middot; Zona A, B'],
              ['truck','Material keramik tahap 1 diterima','20 Agu 2026 &middot; DO-1184']].map(([i,t,m],n)=>
              <div key={n} style={{display:'flex',gap:'var(--space-5)',padding:'var(--space-6) var(--space-7)',borderBottom:n<3?'1px solid var(--border-subtle)':'none',alignItems:'flex-start'}}>
                <IconTile name={i} size={32} tone="neutral"/>
                <div style={{minWidth:0}}>
                  <div style={{fontSize:'var(--text-sm)',fontWeight:500,lineHeight:1.45,color:'var(--text-primary)'}}>{t}</div>
                  <div style={{marginTop:3,fontFamily:'var(--font-mono)',fontSize:'var(--text-2xs)',letterSpacing:'0.04em',color:'var(--text-muted)'}} dangerouslySetInnerHTML={{__html:m}}/>
                </div>
              </div>)}
          </Card>
        </div>
        <div>
          <Label style={{marginBottom:'var(--space-6)'}}>DOKUMEN KUNCI</Label>
          <Card padding="0">
            {[['Kontrak & lampiran scope','PDF &middot; 2,4 MB'],['Gambar kerja A-201 rev.C','PDF &middot; 8,1 MB'],['Laporan mingguan W-33','PDF &middot; 1,2 MB'],['Berita acara CO-013','PDF &middot; 340 KB']].map(([t,m],n)=>
              <a key={n} href="#" onClick={e=>e.preventDefault()} style={{display:'flex',alignItems:'center',gap:'var(--space-5)',padding:'var(--space-5) var(--space-7)',borderBottom:n<3?'1px solid var(--border-subtle)':'none',border:0,color:'inherit'}}>
                <Icon name="file-text" size={17} style={{color:'var(--text-muted)'}}/>
                <span style={{minWidth:0}}>
                  <span style={{display:'block',fontSize:'var(--text-sm)',fontWeight:500,color:'var(--text-primary)'}}>{t}</span>
                  <span style={{display:'block',marginTop:2,fontFamily:'var(--font-mono)',fontSize:'var(--text-2xs)',color:'var(--text-muted)',letterSpacing:'0.04em'}}>{m}</span>
                </span>
                <Icon name="download" size={16} style={{marginLeft:'auto',color:'var(--text-muted)'}}/>
              </a>)}
          </Card>
        </div>
      </div>
    </div>
  </div>;
}

function Placeholder({title}){
  return <div style={{...PAD,minHeight:420}}>
    <SectionHeading label="BELUM DIRANCANG" title={title}>
      <p>Tampilan ini belum tersedia dalam materi sumber yang diberikan, sehingga sengaja dibiarkan kosong daripada dikira-kira.</p>
    </SectionHeading>
  </div>;
}
Object.assign(window,{Ringkasan,Placeholder});
