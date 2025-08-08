
import Link from 'next/link';

export default function Home() {
  return (
    <main style={{minHeight:'100dvh', padding:'24px'}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{display:'flex', gap:8, alignItems:'center'}}>
          <img src="/logo.png" alt="Zarta" width={32} height={32}/>
          <b>Zarta</b>
        </div>
        <nav style={{display:'flex', gap:16}}>
          <Link href="/pricing">Pricing</Link>
          <Link href="/app">Open App</Link>
        </nav>
      </header>

      <section style={{textAlign:'center', marginTop:80}}>
        <h1 style={{fontSize:48, lineHeight:1.1, fontWeight:800}}>From Plain Photo to <span style={{background:'linear-gradient(90deg,#c084fc,#38bdf8)', WebkitBackgroundClip:'text', color:'transparent'}}>Campaign-Ready</span> in Seconds</h1>
        <p style={{opacity:.8, maxWidth:720, margin:'16px auto'}}>Upload a garment + a model/style reference. Zarta generates hyper‑realistic images ready for ads, PDP, and socials.</p>
        <div style={{display:'flex', justifyContent:'center', gap:12, marginTop:16}}>
          <Link href="/app" style={{background:'#fff', color:'#000', padding:'10px 16px', borderRadius:12}}>Start Now</Link>
          <Link href="/pricing" style={{border:'1px solid #333', padding:'10px 16px', borderRadius:12}}>See Pricing</Link>
        </div>
      </section>
    </main>
  );
}
