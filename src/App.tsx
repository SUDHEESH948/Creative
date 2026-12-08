import { type FormEvent, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, HardHat, Mail, MapPin, Menu, MessageCircle, Phone, Ruler, ShieldCheck, X } from 'lucide-react'

const navLinks = [['Home','home'],['About','about'],['Services','services'],['Projects','projects'],['Our Process','process'],['Contact','contact']]
const services = [
  ['01','Turnkey Residential Construction','Complete home construction from foundation to key handover, including materials and labour.','/images/kerala-residence.jpg'],
  ['02','Architectural Planning & 3D Design','Custom floor plans, elevations, structural detailing and realistic visualisations.','/images/planning.jpg'],
  ['03','Statutory Approvals & Liaison','Assistance with permits, electrical connections and building numbering.','/images/commercial.jpg'],
  ['04','Interior Designing & Furnishing','Modular kitchens, marine plywood wardrobes, ceilings, custom furniture and landscaping.','/images/interior.jpg'],
  ['05','Renovation & Extension','Structural modifications, floor extensions and contemporary remodelling.','/images/renovation.jpg'],
]
const projects = [
  {name:'Courtyard House',location:'Ernakulam',category:'Modern Residences',image:'/images/kerala-residence.jpg',desc:'A calm tropical residence organised around light, landscape and natural ventilation.'},
  {name:'Nalumukettu Reimagined',location:'North Paravur',category:'Traditional Kerala Homes',image:'/images/kerala-home.jpg',desc:'Traditional proportions and warm timber translated for contemporary family life.'},
  {name:'Reem Workplace',location:'Aluva',category:'Commercial Buildings',image:'/images/commercial.jpg',desc:'A refined, daylight-led workplace with flexible collaborative spaces.'},
  {name:'The Teak Residence',location:'Kakkanad',category:'Luxury Interiors',image:'/images/interior.jpg',desc:'Layered natural materials, considered detailing and a quietly luxurious palette.'},
  {name:'House No. 18',location:'Angamaly',category:'Renovation Projects',image:'/images/renovation.jpg',desc:'An existing family home opened to light and given a purposeful new chapter.'},
]
const features = ['Uncompromised Material Quality','Qualified Civil Engineering Supervision','Transparent Pricing','Regular Photo & Video Updates','Timely Project Completion','Statutory & GST Compliance']
const process = [
  ['Consultation','Understand client requirements, preferences and budget.'],
  ['Planning & Design','Develop architectural plans, elevations and 3D visualisations.'],
  ['Estimation & Approvals','Prepare transparent cost estimates and statutory documentation.'],
  ['Construction','Execute the project under qualified engineering supervision.'],
  ['Interior & Finishing','Complete interior works, furnishing and finishing details.'],
  ['Final Handover','Conduct final inspections and hand over the completed property.'],
]
const materials = [
  ['FE 500D Steel','ISI-certified reinforcement for dependable structural strength.'],
  ['Premium Cement','UltraTech, Dalmia and Ramco brands as specified.'],
  ['Teak & Anjily Wood','Seasoned natural timber selected for longevity and character.'],
  ['Marine Plywood','Moisture-resistant boards for durable interior applications.'],
  ['Finishing Materials','Carefully sourced surfaces, fittings and architectural finishes.'],
]
const reveal = {initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:true,margin:'-80px'},transition:{duration:.7,ease:[.22,1,.36,1] as const}}

function Logo({light=false}:{light?:boolean}) {
  return <a href="#home" className="logo" aria-label="Creative Interiors and Contractors home"><img src={light ? "/images/creative-logo-light.png" : "/images/creative-logo.png"} alt="" width={1930} height={515}/></a>
}
function Label({children,light=false}:{children:React.ReactNode;light?:boolean}) {
  return <p className={`eyebrow ${light?'eyebrow-light':''}`}><span/>{children}</p>
}
function Field({label,name,type='text',error}:{label:string;name:string;type?:string;error?:string}) {
  return <label className={error?'has-error':''}><span>{label}</span><input name={name} type={type}/><small>{error}</small></label>
}

export default function App() {
  const [scrolled,setScrolled]=useState(false)
  const [menuOpen,setMenuOpen]=useState(false)
  const [category,setCategory]=useState('All')
  const [activeProject,setActiveProject]=useState<(typeof projects)[number]|null>(null)
  const [activeStep,setActiveStep]=useState(0)
  const [formState,setFormState]=useState<'idle'|'loading'|'success'>('idle')
  const [errors,setErrors]=useState<Record<string,string>>({})
  useEffect(()=>{const fn=()=>setScrolled(scrollY>40);fn();addEventListener('scroll',fn,{passive:true});return()=>removeEventListener('scroll',fn)},[])
  useEffect(()=>{document.body.style.overflow=activeProject||menuOpen?'hidden':'';return()=>{document.body.style.overflow=''}},[activeProject,menuOpen])
  const submit=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault(); const data=new FormData(e.currentTarget), next:Record<string,string>={}
    ;['name','phone','email','location','service','requirements'].forEach(k=>{if(!String(data.get(k)||'').trim())next[k]='This field is required'})
    if(data.get('email')&&!/^\S+@\S+\.\S+$/.test(String(data.get('email'))))next.email='Enter a valid email'
    if(data.get('phone')&&!/^[+\d\s-]{8,}$/.test(String(data.get('phone'))))next.phone='Enter a valid phone number'
    setErrors(next); if(Object.keys(next).length)return; setFormState('loading');setTimeout(()=>setFormState('success'),900)
  }
  const filtered=category==='All'?projects:projects.filter(p=>p.category===category)
  return <div className="site-shell">
    <header className={`nav ${scrolled?'nav-scrolled':''}`}>
      <Logo light={!scrolled}/><nav className="desktop-nav" aria-label="Primary">{navLinks.map(([l,id])=><a key={id} href={`#${id}`}>{l}</a>)}</nav>
      <a className="nav-cta" href="#contact">Get a Quote <ArrowUpRight size={15}/></a>
      <button className="menu-btn" onClick={()=>setMenuOpen(true)} aria-label="Open menu"><Menu/></button>
    </header>
    <AnimatePresence>{menuOpen&&<motion.div className="mobile-menu" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}}>
      <button onClick={()=>setMenuOpen(false)} aria-label="Close menu"><X/></button><Logo light/><nav>{navLinks.map(([l,id],i)=><a key={id} href={`#${id}`} onClick={()=>setMenuOpen(false)}><span>0{i+1}</span>{l}</a>)}</nav><a href="tel:+919037280389">+91 90372 80389</a>
    </motion.div>}</AnimatePresence>
    <main>
      <section id="home" className="hero">
        <motion.img className="hero-image" src="/images/kerala-residence.jpg" alt="Contemporary luxury Kerala residence at dusk" initial={{scale:1.08,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:1.6}}/>
        <div className="hero-overlay"/><div className="hero-lines"><span/><span/><span/></div>
        <motion.div className="hero-content" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.35,duration:.9}}>
          <Label light>Established in 2015 · Kerala, India</Label><h1>Building Dreams.<br/><em>Crafting Spaces.</em></h1>
          <p>From architectural planning to turnkey construction and refined interiors, we bring your vision to life with precision, quality and trust.</p>
          <div className="hero-actions"><a href="#contact" className="button button-light">Start Your Project <ArrowUpRight size={17}/></a><a href="#projects" className="button button-ghost">Explore Our Work <ArrowDown size={17}/></a></div>
        </motion.div><a className="scroll-cue" href="#highlights"><span>Scroll to discover</span><i><ArrowDown size={14}/></i></a>
      </section>
      <section id="highlights" className="highlights" aria-label="Company highlights">{[['Since 2015','Industry Experience'],['End-to-End','Turnkey Solutions'],['ISI Certified','Quality Materials'],['Expert','Engineering Supervision']].map(([a,b])=><div key={a}><strong>{a}</strong><span>{b}</span></div>)}</section>
      <section id="about" className="section about">
        <motion.div className="about-visual" {...reveal}><img src="/images/about-residence.jpg" alt="Contemporary Kerala home with timber screens and a garden" loading="lazy"/><img src="/images/planning.jpg" alt="House floor plans and a scale model of a Kerala home" loading="lazy"/><div className="year-stamp"><strong>10+</strong><span>Years of<br/>craftsmanship</span></div></motion.div>
        <motion.div className="about-copy" {...reveal}><Label>Who we are</Label><h2>Built on Trust.<br/><em>Designed for Life.</em></h2><p className="lead">Established in 2015, M/S Creative Interiors and Contractors is a civil construction and interior design firm based in Thattampady, Ernakulam.</p><p>We specialise in residential and commercial construction, combining modern architectural practices, quality materials and transparent project management.</p><div className="vision-grid"><div><span>01</span><h3>Our Vision</h3><p>To be Kerala’s most trusted and quality-driven construction and interior design partner.</p></div><div><span>02</span><h3>Our Mission</h3><p>To deliver complete customer satisfaction through meticulous planning, expert supervision, timely execution and transparent pricing.</p></div></div></motion.div>
      </section>
      <section id="services" className="section services">
        <motion.div className="split-heading" {...reveal}><div><Label>What we do</Label><h2>From the First Sketch<br/><em>to the Final Detail.</em></h2></div><p>A complete, accountable service shaped around your vision—from early feasibility to the moment we hand over the keys.</p></motion.div>
        <div className="services-grid">{services.map((s,i)=><motion.article className={`service-card service-${i+1}`} key={s[0]} {...reveal}><img src={s[3]} alt="" loading="lazy"/><div className="service-shade"/><span className="service-number">{s[0]}</span><div className="service-copy"><h3>{s[1]}</h3><p>{s[2]}</p></div><ArrowUpRight className="service-arrow"/></motion.article>)}</div>
      </section>
      <section id="projects" className="section projects">
        <motion.div {...reveal}><Label>Selected works</Label><h2>Spaces That Speak<br/><em>for Themselves.</em></h2></motion.div>
        <div className="filters" role="group" aria-label="Filter projects">{['All',...projects.map(p=>p.category)].map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <motion.div layout className="project-grid"><AnimatePresence mode="popLayout">{filtered.map((p,i)=><motion.button layout initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className={`project-card project-card-${i%4}`} key={p.name} onClick={()=>setActiveProject(p)}><img src={p.image} alt={`${p.name}, AI-generated architectural concept`} loading="lazy"/><span className="placeholder-tag">AI concept image</span><div className="project-caption"><div><small>{p.category}</small><h3>{p.name}</h3><p>{p.location}</p></div><span><ArrowUpRight/></span></div></motion.button>)}</AnimatePresence></motion.div>
      </section>
      <section className="quality"><div className="quality-pattern"/><motion.div className="quality-intro" {...reveal}><Label light>Why choose us</Label><h2>Quality Is Not an Option.<br/><em>It's Our Foundation.</em></h2><p>Our promise is built into every specification: ISI-certified FE 500D steel, trusted cement brands, and seasoned Teak and Anjily wood.</p></motion.div><div className="feature-grid">{features.map((f,i)=><motion.div key={f} {...reveal}><span>0{i+1}</span><ShieldCheck size={21}/><h3>{f}</h3></motion.div>)}</div></section>
      <section id="process" className="section process">
        <motion.div className="split-heading" {...reveal}><div><Label>How we work</Label><h2>A Clear Journey from<br/><em>Vision to Reality.</em></h2></div><p>Clarity at every milestone. Select a stage to understand how we keep your project moving with confidence.</p></motion.div>
        <div className="timeline"><div className="timeline-line"><motion.span animate={{width:`${activeStep/5*100}%`}}/></div>{process.map(([a,b],i)=><button key={a} className={activeStep===i?'active':''} onClick={()=>setActiveStep(i)}><i>{String(i+1).padStart(2,'0')}</i><span><strong>{a}</strong><small>{b}</small></span></button>)}</div>
      </section>
      <section className="materials"><div className="materials-image"><img src="/images/material-wood.jpg" alt="Close-up of premium seasoned timber" loading="lazy"/></div><motion.div className="materials-copy" {...reveal}><Label>Material integrity</Label><h2>Built with Materials<br/><em>You Can Trust.</em></h2><div className="material-list">{materials.map(([a,b],i)=><div key={a}><span>0{i+1}</span><h3>{a}</h3><p>{b}</p></div>)}</div></motion.div></section>
      <section className="enquiry-banner"><img src="/images/kerala-home.jpg" alt="" loading="lazy"/><div className="enquiry-overlay"/><motion.div {...reveal}><Label light>Begin a conversation</Label><h2>Your Dream Space<br/><em>Begins Here.</em></h2><p>Planning a new home, commercial building or interior transformation? Connect with our team to discuss your vision.</p><div><a className="button button-light" href="#contact">Get a Free Consultation <ArrowUpRight size={17}/></a><a className="button button-ghost" href="https://wa.me/919037280389" target="_blank" rel="noreferrer">WhatsApp Us <MessageCircle size={17}/></a></div></motion.div></section>
      <section id="contact" className="section contact">
        <motion.div className="contact-info" {...reveal}><Label>Start your project</Label><h2>Let's Build<br/><em>Something Lasting.</em></h2><p>M/S Creative Interiors and Contractors</p><dl><div><dt><HardHat size={18}/> Managing Partner</dt><dd>Dileep K.</dd></div><div><dt><MapPin size={18}/> Office</dt><dd>First Floor, Reem Tower,<br/>Aluva Paravoor Road,<br/>Ernakulam, Kerala – 683511</dd></div><div><dt><Phone size={18}/> Phone</dt><dd><a href="tel:+919037280389">+91 90372 80389</a></dd></div><div><dt><Mail size={18}/> Email</dt><dd><a href="mailto:creativeaarchs@gmail.com">creativeaarchs@gmail.com</a></dd></div></dl><div className="gst">GSTIN <strong>32AALFC6881E1ZF</strong></div><div className="map-placeholder"><MapPin/><div><strong>Office map</strong><span>Map pin verification pending</span></div><a href="https://www.google.com/maps/search/?api=1&query=Reem+Tower+Aluva+Paravoor+Road+Ernakulam+683511" target="_blank" rel="noreferrer">Search location <ArrowUpRight size={15}/></a></div></motion.div>
        <motion.div className="form-wrap" {...reveal}>{formState==='success'?<div className="form-success"><span><Check/></span><Label>Enquiry received</Label><h3>Thank you for reaching out.</h3><p>Your project details have been captured. Our team will contact you shortly.</p><button onClick={()=>setFormState('idle')}>Send another enquiry</button><small>Production note: connect this form to the company’s approved submission endpoint before launch.</small></div>:<form onSubmit={submit} noValidate><div className="form-head"><span>Project Enquiry</span><Ruler/></div><div className="field-row"><Field label="Full Name" name="name" error={errors.name}/><Field label="Phone Number" name="phone" type="tel" error={errors.phone}/></div><div className="field-row"><Field label="Email Address" name="email" type="email" error={errors.email}/><Field label="Project Location" name="location" error={errors.location}/></div><div className="field-row"><label className={errors.service?'has-error':''}><span>Required Service</span><select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map(s=><option key={s[0]}>{s[1]}</option>)}</select><small>{errors.service}</small></label><label><span>Estimated Budget</span><select name="budget" defaultValue=""><option value="">Select a range</option><option>₹25–40 Lakhs</option><option>₹40–75 Lakhs</option><option>₹75 Lakhs–1.5 Crore</option><option>Above ₹1.5 Crore</option></select></label></div><label className={errors.requirements?'has-error':''}><span>Project Requirements</span><textarea name="requirements" rows={3} placeholder="Tell us about your vision, site and timeline..."/><small>{errors.requirements}</small></label><button className="submit-button" disabled={formState==='loading'}>{formState==='loading'?'Submitting…':'Submit Enquiry'} <ArrowRight size={17}/></button></form>}</motion.div>
      </section>
    </main>
    <footer><div className="footer-main"><div className="footer-brand"><Logo light/><p>Building Dreams with Precision,<br/>Quality & Trust.</p></div><div><h3>Navigate</h3>{navLinks.map(([l,id])=><a key={id} href={`#${id}`}>{l}</a>)}</div><div><h3>Core Services</h3><a href="#services">Turnkey Construction</a><a href="#services">Architecture & 3D</a><a href="#services">Interior Design</a><a href="#services">Renovation</a></div><div><h3>Contact</h3><a href="tel:+919037280389">+91 90372 80389</a><a href="mailto:creativeaarchs@gmail.com">creativeaarchs@gmail.com</a><p>Ernakulam, Kerala – 683511</p><p>GSTIN 32AALFC6881E1ZF</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} M/S Creative Interiors & Contractors</span><a href="#privacy">Privacy Policy</a><a href="#home">Back to top <ArrowDown size={13}/></a></div></footer>
    <a className="whatsapp-float" href="https://wa.me/919037280389?text=Hello%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp"><MessageCircle/></a>
    <AnimatePresence>{activeProject&&<motion.div className="lightbox" role="dialog" aria-modal="true" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActiveProject(null)}><button className="lightbox-close" onClick={()=>setActiveProject(null)} aria-label="Close project"><X/></button><motion.div className="lightbox-inner" initial={{y:30}} animate={{y:0}} onClick={e=>e.stopPropagation()}><img src={activeProject.image} alt={`${activeProject.name}, AI-generated architectural concept`}/><div><Label>{activeProject.category}</Label><h2>{activeProject.name}</h2><p className="lightbox-location"><MapPin size={15}/>{activeProject.location}</p><p>{activeProject.desc}</p><small>AI-generated image illustrating the design concept.</small></div></motion.div></motion.div>}</AnimatePresence>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'GeneralContractor',name:'M/S Creative Interiors and Contractors',foundingDate:'2015',telephone:'+91 90372 80389',email:'creativeaarchs@gmail.com',address:{'@type':'PostalAddress',streetAddress:'First Floor, Reem Tower, Aluva Paravoor Road',addressLocality:'Ernakulam',addressRegion:'Kerala',postalCode:'683511',addressCountry:'IN'},areaServed:'Kerala'})}}/>
  </div>
}
