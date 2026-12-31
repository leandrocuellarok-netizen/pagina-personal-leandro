// Rebuild forzar publicación de la versión vigente.
// Publicación solicitada nuevamente.
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import MonthlyVisits from "@/components/MonthlyVisits";

const Index = () => (
  <>
    <SEO title="Inteligencia artificial, filosofía y comunicación" description="Capacitación en inteligencia artificial para empresas, comunicación estratégica y formación profesional. Conocé los proyectos, servicios y publicaciones de Leandro A. Cuellar." />
    <div className="min-h-screen bg-[#35101f] text-[#f1e8df]">
      <Header />
      <main>
        <section className="px-6 pb-12 pt-20 md:px-10 md:pb-16 md:pt-28 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#d8b978]">Filosofía · Inteligencia artificial · Transformación de organizaciones</p>
            <h1 className="mt-6 max-w-5xl font-serif text-5xl font-normal leading-[0.98] tracking-[-0.035em] sm:text-7xl lg:text-8xl">Leandro A. Cuellar</h1>
            <img src="/photos/leandro-cuellar.webp" alt="Leandro A. Cuellar" className="mt-8 h-48 w-48 rounded-sm border border-[#d8b978]/70 object-cover object-center sm:h-56 sm:w-56" />
            <div className="mt-7 max-w-3xl text-base leading-8 text-[#f1e8df]/85 sm:text-lg sm:leading-9"><p>Representante literario y comercial de Rondanini Publishing Ltd. en Argentina y América Latina. Soy fundador y presidente de Vilanova Group y Comunicadores Libres. Un simple profesor de Filosofía apasionado por los libros y por escribir, activista en Belén de Escobar y, sobre toda etiqueta, fanático de los Baba.</p><p className="mt-3 text-sm sm:text-base"><a href="https://linkedin.com/in/leandrocuellar" target="_blank" rel="noopener noreferrer" className="underline decoration-[#d8b978] underline-offset-4 hover:text-[#d8b978]">+18.000 contactos profesionales en LinkedIn ↗</a></p></div>
            <div className="mt-8 max-w-3xl border border-[#d8b978]/50 bg-[#2b0c19] p-4 sm:p-5">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#d8b978]">Banda sonora personal</p>
              <h2 className="mt-2 font-serif text-2xl">Babasónicos</h2>
              <p className="mt-1 mb-4 text-xs text-[#f1e8df]/65">Un disco para acompañar la visita. Dale play cuando quieras.</p>
              <iframe
                title="Álbum de Babasónicos en Spotify"
                src="https://open.spotify.com/embed/album/7FYLw9fTOiYnJFbFk2Mntn?utm_source=generator&theme=0"
                width="100%"
                height="352"
                style={{ borderRadius: "8px" }}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section id="articulos-prensa" className="border-y border-white/15 bg-[#35101f] px-6 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#d8b978]">Prensa · Artículos de opinión</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Artículos y colaboraciones</h2>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-[#f1e8df]/75">Una selección de intervenciones, análisis y artículos publicados en medios periodísticos.</p>
            <article className="mt-8 max-w-4xl border border-[#d8b978]/50 bg-[#2b0c19] p-6 sm:p-8">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#d8b978]">Eccos Multimedios · 29 de diciembre de 2026 · Mundo / Opinión / Política</p>
              <h3 className="mt-3 font-serif text-2xl leading-snug sm:text-3xl">El comienzo del ataque sobre Cuba: soberanía, poder y el lugar de Argentina</h3>
              <p className="mt-4 text-sm leading-7 text-[#f1e8df]/75">Artículo de opinión sobre soberanía, política exterior, el alineamiento argentino con Estados Unidos y las tensiones geopolíticas en América Latina.</p>
              <p className="mt-3 text-xs text-[#f1e8df]/55">Por Leandro A. Cuellar · Profesor de Filosofía y periodista</p>
              <a href="https://infoeccos.com/comienzo-ataque-cuba-soberania-poder-argentina/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex border border-[#d8b978] bg-[#d8b978] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#35101f] transition-colors hover:bg-[#f1e8df]">Leer artículo en Eccos Multimedios ↗</a>
            </article>
          </div>
        </section>

        <section aria-label="Tecnologías y plataformas" className="overflow-hidden border-y-2 border-[#e6a900] bg-[#f3e8d2] py-6 text-[#211b17]">
          <style>{`@keyframes home-tech-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}.home-tech-track{animation:home-tech-scroll 38s linear infinite;width:max-content}.home-tech-marquee:hover .home-tech-track{animation-play-state:paused}@media(prefers-reduced-motion:reduce){.home-tech-track{animation:none}}`}</style>
          <p className="mb-4 text-center text-[9px] font-black uppercase tracking-[.25em] text-[#65172d]">Tecnologías y plataformas del ecosistema digital</p>
          <div className="home-tech-marquee overflow-hidden" style={{maskImage:"linear-gradient(to right,transparent,black 6%,black 94%,transparent)"}}>
            <div className="home-tech-track flex items-center">
              {[0,1].map(copy=><div key={copy} aria-hidden={copy===1} className="flex shrink-0 items-center gap-10 px-6 sm:gap-14 sm:px-8">
                {[
                  ["OpenAI","openai"],["Gemini","googlegemini"],["Grok","xai"],["Pinterest","pinterest"],["Meta","meta"],["Anthropic","anthropic"],["Hostinger","hostinger"],["LinkedIn","linkedin"],["CapCut","capcut"],["Google Flow","google"]
                ].map(([name,slug])=><div key={name} className="flex shrink-0 items-center gap-2 whitespace-nowrap">
                  <img src={`https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/${slug}.svg`} alt="" loading="lazy" className="h-7 w-7 object-contain sm:h-8 sm:w-8" onError={e=>{e.currentTarget.style.display="none"}}/>
                  <span className="font-sans text-sm font-extrabold sm:text-base">{name}</span>
                </div>)}
              </div>)}
            </div>
          </div>
        </section>

        <section aria-label="Video de presentación" className="border-y border-white/15 px-6 py-10 md:px-10 lg:px-14">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mx-auto aspect-video w-full overflow-hidden border border-white/15 bg-black shadow-2xl">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/bAQ2NK9ZABk?rel=0"
                title="Video de Leandro A. Cuellar"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <a href="https://www.youtube.com/watch?v=bAQ2NK9ZABk" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-[10px] uppercase tracking-[0.2em] text-[#d8b978]">Ver video en YouTube ↗</a>
            <Link to="/videogames" className="mt-6 inline-flex border border-[#d8b978] bg-[#d8b978] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#35101f] transition-colors hover:bg-[#f1e8df]">Entrar a la sala de videojuegos ↗</Link>
          </div>
        </section>

        <section id="servicios-profesionales" className="border-y border-white/15 bg-[#2b0c19] px-6 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#d8b978]">Consultoría · Creatividad · Estrategia</p>
            <h2 className="mt-3 max-w-4xl font-serif text-4xl leading-tight sm:text-5xl">Servicios profesionales</h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[#f1e8df]/80">Soluciones para marcas, profesionales y organizaciones. Creatividad humana potenciada por inteligencia artificial, con estrategia y dirección personalizada.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Diseño web + IA by Vilanova AI Solutions","Diseño, publicación y 12 meses de mantenimiento incluidos: $1.050.000 ARS / USD 600. Sitios y landing pages para comunicar, posicionar y convertir. Hosting y dominio no incluidos."],
                ["Community Manager · Nivel Dios by Vilanova AI Solutions","Lead / Head of Social Media · +10 años de experiencia. Estrategia, contenidos y gestión de comunidades. Desde $440.000 ARS / USD 250 por mes."],
                ["BRANDING by Vilanova AI Solutions","Identidad, posicionamiento, narrativa y universo visual. Desde $525.000 ARS / USD 300 por única vez. Tres modificaciones adicionales: $100.000 ARS / USD 60."],
                ["Inteligencia artificial para empresas","Capacitación, automatización y mejora de procesos. Desde $700.000 ARS / USD 400 por capacitación."],
                ["Comunicación estratégica","Prensa, reputación, contenidos y comunicación institucional. Desde $525.000 ARS / USD 300 por mes."],
                ["Conferencias y formación ejecutiva","Talleres y seminarios para equipos y organizaciones. Desde $440.000 ARS / USD 250 por encuentro."]
              ].map(([name,description]) => (
                <article key={name} className="border border-[#d8b978]/50 p-5">
                  <h3 className="font-serif text-xl text-[#f1e8df]">{name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#f1e8df]/70">{description}</p>
                </article>
              ))}
            </div>
            <div className="mt-9 border border-[#d8b978] bg-[#f1e8df] p-6 text-[#35101f] sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8d3c36]">Primera consulta sin cargo</p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl">Reservá un Meet de 30 minutos</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7">Conversamos sobre tu proyecto y recibís consejos, sugerencias y una auditoría rápida de tu marca, sin costo ni compromiso.</p>
              <a href="https://wa.me/5491130538404?text=Hola%2C%20quiero%20reservar%20un%20Meet%20de%2030%20minutos%20para%20recibir%20una%20consulta%20y%20una%20auditor%C3%ADa%20r%C3%A1pida%20de%20mi%20marca%20sin%20cargo." target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex bg-[#35101f] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f1e8df] hover:bg-[#65283c]">Reservar mi Meet gratuito ↗</a>
              <p className="mt-3 text-xs text-[#35101f]/70">Coordinamos día y horario por WhatsApp.</p>
            </div>
            <Link to="/servicios-profesionales" className="mt-7 inline-flex border border-[#d8b978]/60 px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-[#f1e8df] hover:bg-white/5">Ver servicios y detalles ↗</Link>
          </div>
        </section>

        <section id="libros" className="border-y border-white/15 bg-[#2b0c19] px-6 py-16 md:px-10 md:py-20 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#d8b978]">Obra publicada</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Libros</h2>
            <div className="mt-10 grid gap-12 md:grid-cols-2">
              <article className="grid gap-6 sm:grid-cols-[0.8fr_1.2fr] sm:items-start">
                <img src="/photos/portada_libro.webp" alt="Portada de Mientras todavía haya imágenes" className="w-full border border-white/15" loading="lazy" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#d8b978]">2026</p>
                  <h3 className="mt-2 font-serif text-2xl">Mientras todavía haya imágenes</h3>
                  <p className="mt-4 text-sm leading-7 text-[#f1e8df]/70">El diario privado de un espectador. Una exploración de la imagen, la memoria y la experiencia contemporánea.</p>
                  <a href="https://www.academia.edu/175471821/MIENTRAS_TODAV%C3%8DA_HAYA_IM%C3%81GENES_El_diario_privado_de_un_espectador_2023_2025_Versi%C3%B3n_e_book_completa_Leandro_A_Cuellar" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex border border-[#d8b978]/60 px-4 py-3 text-[10px] uppercase tracking-[0.18em]">Leer el libro · Acceso libre ↗</a>
                </div>
              </article>
              <article className="grid gap-6 sm:grid-cols-[0.8fr_1.2fr] sm:items-start">
                <img src="/photos/intec_1.webp" alt="Portada de El cine en tiempos de angustia" className="w-full border border-white/15" loading="lazy" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#d8b978]">Primera edición 2022 · Segunda edición 2023</p>
                  <h3 className="mt-2 font-serif text-2xl">El cine en tiempos de angustia</h3>
                  <p className="mt-4 text-sm leading-7 text-[#f1e8df]/70">Ensayos, reflexiones y críticas sobre cine, filosofía y experiencia humana.</p>
                  <a href="https://www.academia.edu/144239998/Cuellar_Leandro_Abel_Comp_El_cine_en_tiempos_de_angustia_ensayos_reflexiones_y_cr%C3%ADticas_Segunda_ed_Selecci%C3%B3n_78_p%C3%A1ginas" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex border border-[#d8b978]/60 px-4 py-3 text-[10px] uppercase tracking-[0.18em]">Leer el libro · Acceso libre ↗</a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section aria-labelledby="un-shakespeareano" className="border-y-2 border-[#d8b978] bg-[#f1e8df] px-6 py-14 text-[#35101f] md:px-10 md:py-20 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#8d3c36]">Relato · Adaptación al inglés</p>
            <h2 id="un-shakespeareano" className="mt-4 max-w-5xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Mi relato <em>“Un shakespeareano en Boedo”</em></h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[#35101f]/80 sm:text-lg">Adaptado al inglés por Rondanini Publishing.</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="https://youtu.be/AVIp4A5Tchw?si=Wl0fVIIArtlS-01J" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-16 items-center justify-center bg-[#35101f] px-7 py-5 text-center text-sm font-bold uppercase tracking-[0.16em] text-[#f1e8df] transition-colors hover:bg-[#65283c] sm:text-base">Ver adaptación en inglés ↗</a>
              <a href="https://rondanini.com/beyond-the-page/a-shakespearean-in-boedo" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-16 items-center justify-center border-2 border-[#35101f] px-7 py-5 text-center text-sm font-bold uppercase tracking-[0.16em] text-[#35101f] transition-colors hover:bg-[#35101f] hover:text-[#f1e8df] sm:text-base">Leer el relato ↗</a>
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-[#35101f]/60">Rondanini Publishing · Beyond the Page</p>
            <div className="mt-10 border-t border-[#35101f]/20 pt-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8d3c36]">También en Spotify</p>
              <a href="https://open.spotify.com/episode/0HQWMeWdVe5tTN1ihGH6Dz?si=5wp4VfQnR5anEnYxww-pcQ" target="_blank" rel="noopener noreferrer" aria-label="Escuchar episodio en Spotify" className="mt-4 inline-flex min-h-16 items-center gap-4 bg-[#1DB954] px-7 py-5 text-base font-bold text-[#102318] transition-colors hover:bg-[#19a64b] sm:text-lg">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-9 w-9 fill-current"><path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.49 17.3a.75.75 0 0 1-1.032.247c-2.828-1.728-6.39-2.12-10.585-1.162a.75.75 0 1 1-.334-1.462c4.59-1.048 8.527-.595 11.704 1.345.354.216.466.678.247 1.032zm1.472-3.274a.94.94 0 0 1-1.292.31c-3.237-1.99-8.17-2.566-11.999-1.404a.94.94 0 1 1-.546-1.799c4.373-1.326 9.806-.684 13.527 1.602a.94.94 0 0 1 .31 1.291zm.126-3.41c-3.882-2.306-10.29-2.518-14.004-1.39a1.125 1.125 0 1 1-.654-2.153c4.265-1.295 11.354-1.045 15.836 1.617a1.125 1.125 0 0 1-1.178 1.926z"/></svg>
                Escuchar en Spotify ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <a
        href="https://wa.me/5491145639270?text=MATEO%2C%20QUIERO%20SABER%20POR%20ARREGLO%20DE%20CELULARES"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="MATEO, QUIERO SABER POR ARREGLO DE CELULARES"
        className="fixed bottom-5 right-5 z-50 block w-28 rounded-md border border-white/20 bg-[#101a2b]/95 p-2 shadow-lg transition hover:scale-105 sm:bottom-7 sm:right-7 sm:w-32"
      >
        <img
          src="https://raw.githubusercontent.com/leandrocuellarok-netizen/pagina-personal-leandro/main/src/assets/MATEO%20CUELLAR.png"
          alt="CELULARES - TECNOLOGÍA & ARREGLO"
          className="h-auto w-full rounded-sm"
          loading="lazy"
        />
        <span className="mt-1 block text-center text-[8px] font-semibold leading-tight tracking-wide text-white sm:text-[9px]">
          Consultas por WhatsApp
        </span>
      </a>
    </div>
  </>
);

export default Index;
