const {Label,Icon,StatusTag,Button}=window.ARKAVENADesignSystem_fbc301;

const NAV=[['gauge','Ringkasan','ringkasan'],['bar-chart-3','Progres','progres'],['wallet','Biaya','biaya'],['file-text','Dokumen','dokumen'],['git-pull-request','Perubahan','perubahan'],['camera','Dokumentasi','dokumentasi'],['life-buoy','Facility care','facility']];

function Sidebar({active,onNavigate}){
  return <aside style={{width:252,flex:'none',background:'var(--navy-950)',borderRight:'1px solid var(--border-inverse)',display:'flex',flexDirection:'column'}}>
    <div style={{padding:'var(--space-7) var(--space-7)',borderBottom:'1px solid var(--border-inverse)'}}>
      <img src="../../assets/logo-lockup-onnavy.png" alt="ARKAVENA" style={{height:38,display:'block'}}/>
      <Label tone="muted" style={{marginTop:'var(--space-5)'}}>PROJECTVIEW</Label>
    </div>
    <nav style={{padding:'var(--space-6) var(--space-4)',display:'flex',flexDirection:'column',gap:2}}>
      {NAV.map(([icon,label,id])=><NavRow key={id} icon={icon} label={label} active={active===id} onClick={()=>onNavigate(id)}/>)}
    </nav>
    <div style={{marginTop:'auto',padding:'var(--space-7)',borderTop:'1px solid var(--border-inverse)'}}>
      <Label tone="muted">PENDAMPING PROYEK</Label>
      <div style={{marginTop:'var(--space-5)',display:'flex',alignItems:'center',gap:'var(--space-4)'}}>
        <span style={{width:36,height:36,borderRadius:'var(--radius-sm)',background:'var(--gold-500)',color:'var(--navy-900)',display:'grid',placeItems:'center',fontFamily:'var(--font-display)',fontWeight:700,fontSize:14,flex:'none'}}>RA</span>
        <div style={{minWidth:0}}>
          <div style={{fontFamily:'var(--font-display)',fontWeight:600,fontSize:'var(--text-sm)',color:'var(--bone-050)'}}>Rizal A.</div>
          <div style={{fontFamily:'var(--font-mono)',fontSize:'var(--text-2xs)',color:'var(--navy-400)',letterSpacing:'0.04em'}}>Project controller</div>
        </div>
      </div>
    </div>
  </aside>;
}

function NavRow({icon,label,active,onClick}){
  const [h,setH]=React.useState(false);
  return <button onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
    style={{display:'flex',alignItems:'center',gap:'var(--space-5)',padding:'11px var(--space-5)',background:active?'rgb(255 255 255 / 0.06)':h?'rgb(255 255 255 / 0.03)':'transparent',border:0,borderLeft:'2px solid '+(active?'var(--gold-500)':'transparent'),cursor:'pointer',textAlign:'left',fontFamily:'var(--font-display)',fontWeight:500,fontSize:'var(--text-sm)',color:active?'var(--bone-050)':'var(--navy-300)',transition:'var(--transition-control)'}}>
    <Icon name={icon} size={17}/>{label}
  </button>;
}

function Topbar({onApprove}){
  return <header style={{borderBottom:'1px solid var(--border-subtle)',background:'var(--surface-card)',padding:'var(--space-6) var(--space-9)',display:'flex',alignItems:'center',gap:'var(--space-7)'}}>
    <div style={{minWidth:0}}>
      <div style={{display:'flex',alignItems:'center',gap:'var(--space-5)'}}>
        <span style={{fontFamily:'var(--font-mono)',fontSize:'var(--text-2xs)',letterSpacing:'0.06em',color:'var(--text-muted)'}}>PRJ-2508</span>
        <StatusTag status="info">Berjalan</StatusTag>
      </div>
      <h1 style={{marginTop:'var(--space-3)',fontFamily:'var(--font-display)',fontWeight:700,fontSize:'var(--text-xl)',letterSpacing:'var(--tracking-snug)'}}>Bangun baru ruko 3 unit &mdash; Surabaya Barat</h1>
    </div>
    <div style={{marginLeft:'auto',display:'flex',gap:'var(--space-4)',alignItems:'center'}}>
      <Button variant="secondary" size="sm" iconLeft={<Icon name="download" size={16}/>}>Unduh laporan</Button>
      <Button variant="primary" size="sm" onClick={onApprove}>Tinjau perubahan</Button>
    </div>
  </header>;
}
Object.assign(window,{Sidebar,Topbar});
