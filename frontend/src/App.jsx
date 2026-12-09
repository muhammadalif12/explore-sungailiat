import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  ArrowRight, BarChart3, CalendarDays, ChevronRight,
  CircleDollarSign, Compass, GalleryHorizontalEnd,
  LogIn, LogOut, MapPin, Menu, Search, Star, UserRound,
  Users, X, Waves, Building2, Landmark,
  TreePine, Utensils, Settings, BookOpen, Church, Palette
} from 'lucide-react'

const api = axios.create({ baseURL: '/api' })
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

const fallbackImages = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=82'
]

function categoryIcon(name) {
  if (name?.includes('Pantai'))
    return <Waves size={27} strokeWidth={1.8}/>

  if (name?.includes('Alam'))
    return <TreePine size={27} strokeWidth={1.8}/>

  if (name?.includes('Sejarah'))
    return <Landmark size={27} strokeWidth={1.8}/>

  if (name?.includes('Kuliner'))
    return <Utensils size={27} strokeWidth={1.8}/>

  if (name?.includes('Buatan'))
    return <Building2 size={27} strokeWidth={1.8}/>

  if (name?.includes('Edukasi'))
    return <BookOpen size={27} strokeWidth={1.8}/>

  if (name?.includes('Religi'))
    return <Church size={27} strokeWidth={1.8}/>

  return <Palette size={27}/>
}

function categoryClass(name) {
  if (name?.includes('Pantai')) return 'pantai'
  if (name?.includes('Alam')) return 'alam'
  if (name?.includes('Sejarah')) return 'sejarah'
  if (name?.includes('Kuliner')) return 'kuliner'
  if (name?.includes('Buatan')) return 'buatan'
  if (name?.includes('Edukasi')) return 'edukasi'
  if (name?.includes('Religi')) return 'religi'
  return 'lainnya'
}

function Navbar() {
  const [open,setOpen] = useState(false)
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const navigate = useNavigate()
  function logout() { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/') }
  return <header className="nav-wrap">
    <nav className="nav">
      <Link to="/" className="brand"><span className="brand-mark"><Compass/></span><span><b>EXPLORE</b><small>SUNGAILIAT</small></span></Link>
      <button className="menu-btn" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <div className={`nav-links ${open?'open':''}`}>
        <NavLink to="/" end>Beranda</NavLink>
        <NavLink to="/wisata">Destinasi</NavLink>
        <NavLink to="/peta">Peta Wisata</NavLink>
        <NavLink to="/kategori">Kategori</NavLink>
        {user?.role==='ADMIN' && <NavLink to="/admin">Dashboard</NavLink>}
        {user ? <button className="btn-login" onClick={logout}><LogOut size={16}/> Keluar</button>
          : <Link className="btn-login" to="/login"><LogIn size={16}/> Masuk</Link>}
      </div>
    </nav>
  </header>
}

function Footer() {
  return <footer><div className="footer-inner"><div><div className="brand footer-brand"><span className="brand-mark"><Compass/></span><span><b>EXPLORE</b><small>SUNGAILIAT</small></span></div><p>Sistem Informasi Geografis destinasi wisata Kecamatan Sungailiat, Kabupaten Bangka.</p></div><div><b>Eksplorasi</b><Link to="/wisata">Destinasi</Link><Link to="/peta">Peta interaktif</Link><Link to="/kategori">Kategori wisata</Link></div><div><b>Kontak</b><p>Sungailiat, Kabupaten Bangka</p><p>Kepulauan Bangka Belitung</p></div></div><div className="copyright">© 2026 Explore Sungailiat</div></footer>
}

function SectionTitle({eyebrow,title,action}) {
  return <div className="section-head"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{action}</div>
}

function DestinationCard({item}) {
  const image = item.galeri?.[0]?.nama_file ? `/images/${item.galeri[0].nama_file}` : fallbackImages[item.wisata_id % fallbackImages.length]
  return <article className="card">
    <Link to={`/wisata/${item.wisata_id}`} className="card-image" style={{backgroundImage:`url(${image})`}}><span className="category-pill">{item.nama_kategori}</span></Link>
    <div className="card-body"><div className="rating"><Star size={15} fill="currentColor"/>{Number(item.rating_rata||0).toFixed(1)} <span>({item.jumlah_ulasan||0})</span></div><h3><Link to={`/wisata/${item.wisata_id}`}>{item.nama_wisata}</Link></h3><p><MapPin size={15}/>{item.alamat?.split(',')[0]||'Sungailiat, Bangka'}</p><div className="card-foot"><span><CircleDollarSign size={16}/>Rp {Number(item.harga_tiket||0).toLocaleString('id-ID')}</span><Link to={`/wisata/${item.wisata_id}`}>Detail <ChevronRight size={16}/></Link></div></div>
  </article>
}

function Home() {
  const [wisata,setWisata]=useState([]); const [kategori,setKategori]=useState([])
  useEffect(()=>{api.get('/wisata').then(r=>setWisata(r.data));api.get('/kategori').then(r=>setKategori(r.data))},[])
  return <>
    <section className="hero-section"><div className="hero-overlay"/><div className="hero-content"><span className="hero-label"><MapPin size={16}/> Kepulauan Bangka Belitung</span><h1>Jelajahi Keindahan<br/><em>Wisata Sungailiat</em></h1><p>Temukan pesona pantai, alam, sejarah, dan budaya melalui pengalaman wisata yang autentik di Kabupaten Bangka.</p><div className="hero-actions"><Link className="btn-primary" to="/wisata">Jelajahi Wisata <ArrowRight size={18}/></Link><Link className="btn-glass" to="/peta"><MapPin size={18}/> Lihat Peta</Link></div></div></section>
    <section className="content"><SectionTitle eyebrow="DESTINASI PILIHAN" title="Tempat terbaik untuk dikunjungi"/><div className="card-grid">{wisata.slice(0,6).map(w=><DestinationCard key={w.wisata_id} item={w}/>)}</div></section>
    <section className="content category-section"><SectionTitle eyebrow="JELAJAHI BERDASARKAN" title="Kategori Wisata"/><div className="category-grid">{kategori.map(k=><Link to={`/wisata?kategori=${k.kategori_id}`} className="category-card" key={k.kategori_id}><span className={`category-icon ${categoryClass(k.nama_kategori)}`}>
  {categoryIcon(k.nama_kategori)}
</span><b>{k.nama_kategori}</b><small>{k.jumlah_wisata} destinasi</small><ChevronRight size={18}/></Link>)}</div></section>
  </>
}

function WisataList() {
  const [items,setItems]=useState([]); const [kategori,setKategori]=useState([])
  const [q,setQ]=useState(''); const [filter,setFilter]=useState(new URLSearchParams(location.search).get('kategori')||''); const [sort,setSort]=useState('nama')
  useEffect(()=>{api.get('/kategori').then(r=>setKategori(r.data));},[])
  useEffect(()=>{api.get('/wisata',{params:{q:kategori&&'','kategori':filter,sort}}).then(r=>setItems(r.data))},[filter,sort])
  function search(e){e.preventDefault();api.get('/wisata',{params:{q, kategori:filter, sort}}).then(r=>setItems(r.data))}
  
return <main className="page">
  <div className="page-heading">
    <span>Eksplorasi Sungailiat</span>
    <h1>Destinasi Wisata</h1>
  </div>

  <section className="wisata-stats">
    <article>
      <span className="stats-icon">🏝️</span>
      <div>
        <b>{items.length}</b>
        <small>Hasil ditemukan</small>
      </div>
    </article>

    <article>
      <span className="stats-icon">🧭</span>
      <div>
        <b>{kategori.length}</b>
        <small>Kategori wisata</small>
      </div>
    </article>

    <article>
      <span className="stats-icon">📍</span>
      <div>
        <b>Sungailiat</b>
        <small>Wilayah eksplorasi</small>
      </div>
    </article>
  </section>

  <div className="content page-content">

    <form className="toolbar" onSubmit={search}><label className="search-box"><Search size={18}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari destinasi wisata..."/></label><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">Semua kategori</option>{kategori.map(k=><option key={k.kategori_id} value={k.kategori_id}>{k.nama_kategori}</option>)}</select><select value={sort} onChange={e=>setSort(e.target.value)}><option value="nama">Urutkan: Nama</option><option value="rating">Rating tertinggi</option><option value="terbaru">Terbaru</option><option value="termurah">Harga termurah</option></select></form>
    <p className="result-count">{items.length} destinasi ditemukan</p><div className="card-grid">{items.map(w=><DestinationCard key={w.wisata_id} item={w}/>)}</div>
  </div></main>
}

function Detail() {
  const {id}=useParams(); const [w,setW]=useState(null); const [nama,setNama]=useState(''); const [rating,setRating]=useState(5); const [komentar,setKomentar]=useState('')
  function load(){api.get(`/wisata/${id}`).then(r=>setW(r.data))}
  useEffect(load,[id])
  async function submitReview(e){e.preventDefault();await api.post('/ulasan',{wisata_id:id,nama_pengunjung:nama,rating:Number(rating),komentar});setNama('');setKomentar('');load()}
  if(!w)return <main className="loading">Memuat destinasi...</main>
  const photo=w.galeri?.[0]?.nama_file?`/images/${w.galeri[0].nama_file}`:fallbackImages[Number(id)%fallbackImages.length]
  return <main><div className="detail-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(23,74,91,.92),rgba(23,74,91,.2)),url(${photo})`}}><div><span className="category-pill">{w.nama_kategori}</span><h1>{w.nama_wisata}</h1><p><MapPin size={17}/>{w.alamat}</p></div></div><div className="content detail-layout"><section><div className="detail-section"><h2>Tentang Destinasi</h2><p>{w.deskripsi}</p></div><div className="detail-section"><h2>Fasilitas</h2><div className="facility-grid">{w.fasilitas.map(f=><div key={f.fasilitas_id}><span>{categoryIcon(f.nama_fasilitas)}</span>{f.nama_fasilitas}</div>)}</div></div><div className="detail-section"><h2>Lokasi</h2>{w.latitude&&w.longitude?<MapContainer center={[w.latitude,w.longitude]} zoom={13} className="detail-map"><TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/><Marker position={[w.latitude,w.longitude]}><Popup>{w.nama_wisata}</Popup></Marker></MapContainer>:<div className="empty-state">Koordinat lokasi belum tersedia.</div>}</div></section><aside><div className="info-card"><h3>Informasi Singkat</h3><p><CircleDollarSign/> <span>Harga tiket<b>Rp {Number(w.harga_tiket).toLocaleString('id-ID')}</b></span></p><p><CalendarDays/> <span>Jam operasional<b>{w.jam_operasional||'Belum tersedia'}</b></span></p><p><MapPin/> <span>Koorinat<b>{w.latitude||'-'}, {w.longitude||'-'}</b></span></p></div></aside></div><div className="content review-section"><h2>Ulasan Pengunjung <span>({w.ulasan.length})</span></h2><div className="review-layout"><form className="review-form" onSubmit={submitReview}><h3>Tulis ulasan</h3><input required value={nama} onChange={e=>setNama(e.target.value)} placeholder="Nama Anda"/><div className="stars">{[1,2,3,4,5].map(n=><button type="button" key={n} onClick={()=>setRating(n)}><Star fill={n<=rating?'currentColor':'none'} size={22}/></button>)}</div><textarea required value={komentar} onChange={e=>setKomentar(e.target.value)} placeholder="Bagikan pengalaman Anda..." /><button className="btn-primary" type="submit">Kirim Ulasan</button></form><div className="review-list">{w.ulasan.map(u=><article key={u.ulasan_id}><div className="avatar">{u.nama_pengunjung[0]}</div><div><b>{u.nama_pengunjung}</b><div className="mini-stars">{[1,2,3,4,5].map(n=><Star key={n} size={14} fill={n<=u.rating?'currentColor':'none'}/>)}</div><p>{u.komentar}</p><small>{new Date(u.tanggal_ulasan).toLocaleDateString('id-ID')}</small></div></article>)}</div></div></div></main>
}

function MapPage() {
  const [items,setItems]=useState([]); const [kategori,setKategori]=useState([]); const [filter,setFilter]=useState('')
  useEffect(()=>{api.get('/kategori').then(r=>setKategori(r.data));api.get('/peta').then(r=>setItems(r.data))},[])
  useEffect(()=>{api.get('/peta',{params:{kategori:filter||undefined}}).then(r=>setItems(r.data))},[filter])
  const valid=items.filter(i=>i.lokasi_tersedia)
  return <main className="page"><div className="page-heading"><span>Geospasial Sungailiat</span><h1>Peta Persebaran Wisata</h1></div><div className="content map-layout"><aside className="map-filter"><h3>Filter lokasi</h3><button className={!filter?'active':''} onClick={()=>setFilter('')}>Semua destinasi</button>{kategori.map(k=><button className={filter==k.kategori_id?'active':''} key={k.kategori_id} onClick={()=>setFilter(String(k.kategori_id))}>{categoryIcon(k.nama_kategori)}{k.nama_kategori}</button>)}</aside><div><MapContainer center={[-1.85575,106.117611]} zoom={11} className="main-map"><TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>{valid.map(w=>{const icon=L.divIcon({className:'custom-marker',html:`<div>${w.nama_kategori?.includes('Pantai')?'🌊':'📍'}</div>`});return <Marker key={w.wisata_id} position={[w.latitude,w.longitude]} icon={icon}><Popup><b>{w.nama_wisata}</b><br/><small>{w.nama_kategori}</small><br/><Link to={`/wisata/${w.wisata_id}`}>Lihat detail</Link></Popup></Marker>})}</MapContainer><p className="map-note">{valid.length} lokasi tersedia · data koordinat berasal dari database</p></div></div></main>
}

function Categories() {
  const [items,setItems]=useState([])
  useEffect(()=>{api.get('/kategori').then(r=>setItems(r.data))},[])
  return <main className="page"><div className="page-heading"><span>Temukan sesuai minat</span><h1>Kategori Wisata</h1></div><div className="content category-page-grid">{items.map(k=><Link to={`/wisata?kategori=${k.kategori_id}`} key={k.kategori_id} className="category-page-card"><span>{categoryIcon(k.nama_kategori)}</span><h3>{k.nama_kategori}</h3><p>{k.deskripsi}</p><b>{k.jumlah_wisata} destinasi <ArrowRight size={16}/></b></Link>)}</div></main>
}

function Login() {
  const [isRegister,setIsRegister]=useState(false); const [form,setForm]=useState({nama:'',email:'',password:''}); const [error,setError]=useState(''); const navigate=useNavigate()
  async function submit(e){e.preventDefault();setError('');try{if(isRegister)await api.post('/auth/register',form);const r=await api.post('/auth/login',{email:form.email,password:form.password});localStorage.setItem('token',r.data.token);localStorage.setItem('user',JSON.stringify(r.data.user));navigate(r.data.user.role==='ADMIN'?'/admin':'/')}catch(err){setError(err.response?.data?.message||'Gagal memproses akun')}}
  return <main className="auth-page"><div className="auth-card"><span className="brand-mark"><Compass/></span><h1>{isRegister?'Daftar Akun':'Selamat Datang'}</h1><p>{isRegister?'Buat akun pengunjung Explore Sungailiat':'Masuk untuk mengelola atau menjelajahi wisata'}</p>{error&&<div className="form-error">{error}</div>}<form onSubmit={submit}>{isRegister&&<label>Nama lengkap<input required value={form.nama} onChange={e=>setForm({...form,nama:e.target.value})}/></label>}<label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label><button className="btn-primary" type="submit">{isRegister?'Daftar':'Masuk'} <ArrowRight size={17}/></button></form><button className="text-button" onClick={()=>setIsRegister(!isRegister)}>{isRegister?'Sudah punya akun? Masuk':'Belum punya akun? Daftar'}</button></div></main>
}

function Admin() {
  const user=JSON.parse(localStorage.getItem('user')||'null')
  const [stats,setStats]=useState(null); const [wisata,setWisata]=useState([]); const [tab,setTab]=useState('ringkas')
  useEffect(()=>{
  api.get('/dashboard/stats').then(r=>setStats(r.data)).catch(()=>{});
  api.get('/wisata').then(r=>setWisata(r.data)).catch(()=>{});
  api.get('/ulasan').then(r=>setUlasan(r.data)).catch(()=>{});
},[]);
  async function remove(id){if(confirm('Hapus destinasi ini?')){await api.delete(`/wisata/${id}`);setWisata(wisata.filter(w=>w.wisata_id!==id))}}
  if(user?.role!=='ADMIN')return <Navigate to="/login"/>
  return <main className="admin-layout"><aside className="admin-sidebar"><div className="admin-user"><div>{user.nama[0]}</div><span><b>{user.nama}</b><small>Administrator</small></span></div><button className={tab==='ringkas'?'active':''} onClick={()=>setTab('ringkas')}><BarChart3/>Ringkasan</button><button className={tab==='wisata'?'active':''} onClick={()=>setTab('wisata')}><MapPin/>Destinasi Wisata</button><button className={tab==='ulasan'?'active':''} onClick={()=>setTab('ulasan')}><Star/>Ulasan</button><Link to="/"><Compass/>Lihat Situs</Link></aside><section className="admin-main"><div className="admin-title"><div><span>Dashboard administrator</span><h1>Selamat datang, {user.nama}</h1></div></div>{tab==='ringkas'?<>{stats&&<div className="stats-grid">{[[stats.total_wisata,'Destinasi',MapPin],[stats.total_kategori,'Kategori',Palette],[stats.total_fasilitas,'Fasilitas',Settings],[stats.total_pengguna,'Pengguna',Users],[stats.total_ulasan,'Ulasan',Star],[stats.total_galeri,'Galeri',GalleryHorizontalEnd]].map(([n,label,Icon])=><article key={label}><span><Icon/></span><div><b>{n}</b><small>{label}</small></div></article>)}</div>}<div className="chart-card"><h3>Wisata berdasarkan kategori</h3>{stats?.kategori.map(k=><div className="bar-row" key={k.nama_kategori}><span>{k.nama_kategori}</span><div><i style={{width:`${Math.max(8,k.jumlah/stats.total_wisata*100)}%`}}/></div><b>{k.jumlah}</b></div>)}</div></>:<div className="table-card"><div className="table-head"><h3>Kelola Destinasi</h3><span>{wisata.length} data</span></div><div className="table-scroll"><table><thead><tr><th>Nama</th><th>Kategori</th><th>Koordinat</th><th>Harga</th><th>Aksi</th></tr></thead><tbody>{wisata.map(w=><tr key={w.wisata_id}><td><b>{w.nama_wisata}</b></td><td>{w.nama_kategori}</td><td>{w.latitude||'-'}, {w.longitude||'-'}</td><td>Rp {Number(w.harga_tiket).toLocaleString('id-ID')}</td><td><Link to={`/wisata/${w.wisata_id}`}>Lihat</Link><button className="delete-btn" onClick={()=>remove(w.wisata_id)}>Hapus</button></td></tr>)}</tbody></table></div></div>}</section></main>
}

export default function App() {
  return <BrowserRouter><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/wisata" element={<WisataList/>}/><Route path="/wisata/:id" element={<Detail/>}/><Route path="/peta" element={<MapPage/>}/><Route path="/kategori" element={<Categories/>}/><Route path="/login" element={<Login/>}/><Route path="/admin" element={<Admin/>}/></Routes><Footer/></BrowserRouter>
}
