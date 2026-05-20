export default function AliveRoastCoffeeWebsite() {
  const SQUARE_LINKS = {
    colombian: "https://square.link/u/z6uoj48N",
    latinBlend: "https://square.link/u/iZCB69fb",
    espresso: "https://square.link/u/yKfggmpb",
    bundle: "https://square.link/u/tUsSHGr0",
    subscription: "https://square.link/u/cSJH8qbR",
  };

  const PRICE = "$14.99";

  const blends = [
    {
      name: "Colombian",
      notes: "Smooth and balanced single‑origin coffee with rich aroma and classic flavor.",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-6JA82x3VzTIMJmZHQhlhNgKHKfJEh4.png",
      color: "red",
    },
    {
      name: "Latin Blend",
      notes: "A vibrant blend inspired by Latin America with bold character and warmth.",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-pw87pdupPyDE91HUEBmWwKt3ZlFYWK.png",
      color: "yellow",
    },
    {
      name: "Espresso",
      notes: "Dark, powerful roast crafted for espresso shots, cappuccinos and lattes.",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-NM3nNqrjEEEveSTut5DONGhcmmc8VC.png",
      color: "blue",
    },
  ];

  const features = [
    "Premium roasted coffee with a bold identity",
    "Perfect for home brewing, cafés, and gifts",
    "Brand-ready for product launches, TV placement, and merch",
    "Built to grow with subscriptions, bundles, and wholesale",
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        {/* Bold Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bags%20AAlive.PNG-7FnRj3fbgPu5t2snpZo2Uj6SgksxfN.png')" }}
        />
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/90 to-neutral-950/70" />
        
        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <div className="mb-4 inline-flex items-center rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-1 text-sm text-yellow-300">
                ALIVE ROAST COFFEE
              </div>

              <h1 className="max-w-3xl text-5xl font-black md:text-7xl">
                Awaken Your Purpose
              </h1>

              <p className="mt-4 text-xl text-yellow-300 font-semibold">
                Drink Coffee. Bring Hope.
              </p>

              <p className="mt-6 max-w-xl text-lg text-white/70">
                Every bag of Alive Roast Coffee helps fund prison outreach,
                documentaries like "Canción de Libertad", films like "La Visita",
                and the storytelling mission of Alive The Network.
              </p>

              <div className="mt-8 flex gap-4">
                <a href="#shop" className="rounded-2xl bg-yellow-400 px-6 py-3 font-semibold text-black">
                  Shop Coffee
                </a>
                <a href="#story" className="rounded-2xl border border-white/20 px-6 py-3">
                  Our Story
                </a>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {features.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 p-8 text-center">
              <p className="text-yellow-300 uppercase text-sm">Featured Roast</p>
              <h2 className="text-4xl font-bold mt-2">Latin Blend</h2>
              <p className="mt-4 text-white/70">
                A bold Latin American blend designed to awaken your purpose.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* QR */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Images Grid */}
        <div className="absolute inset-0 grid grid-cols-3 opacity-20">
          <div 
            className="bg-cover bg-center"
            style={{ backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%20%28600%20x%20338%20px%29-ENEUVKwn58NTzZv76cjhzxw9iMT2pY.png')" }}
          />
          <div 
            className="bg-cover bg-center"
            style={{ backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/visita-hl103hw4UV59NMTL1hCkLeMaideqZi.png')" }}
          />
          <div 
            className="bg-cover bg-center"
            style={{ backgroundImage: "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LIMITED%20TIME%20ONLY-2-mYmO4yfuNHBGgOQx2TR6o3IzBFJJXE.png')" }}
          />
        </div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950/80 to-neutral-950" />
        
        {/* Content */}
        <div className="relative z-10 text-center">
          <p className="text-yellow-300 uppercase text-sm">Watch The Mission</p>
          <h2 className="text-4xl font-bold mt-3">Watch These Documentaries & Testimonies</h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">
            Scan this code to watch the documentaries and testimonies your coffee supports.
          </p>

          {/* Documentary Thumbnails */}
          <div className="flex justify-center gap-6 mt-10 max-w-5xl mx-auto px-6">
            <div className="flex-1 rounded-2xl overflow-hidden border border-white/10">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%20%28600%20x%20338%20px%29-ENEUVKwn58NTzZv76cjhzxw9iMT2pY.png"
                alt="Raul Sanchez LIVE! Voces y Vida"
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="flex-1 rounded-2xl overflow-hidden border border-white/10">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/visita-hl103hw4UV59NMTL1hCkLeMaideqZi.png"
                alt="La Visita - Una Pelicula Por Raul Sanchez"
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="flex-1 rounded-2xl overflow-hidden border border-white/10">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LIMITED%20TIME%20ONLY-2-mYmO4yfuNHBGgOQx2TR6o3IzBFJJXE.png"
                alt="Cancion de Libertad - Mientras Hay Vida Hay Esperanza"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>

          <div className="flex justify-center mt-10">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/QR%20code-PuFprpy2nnU2E3A7krw5GL9nD5AlZI.png"
              alt="Scan to watch Alive Stories"
              className="w-64 h-64 bg-white p-4 rounded-2xl"
            />
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://www.youtube.com/watch?v=pMLfDG2bft0"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              Watch on YouTube
            </a>
            <a
              href="https://apps.apple.com/us/app/alive-the-network/id6449745880"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-white/90 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              Download App
            </a>
          </div>

          {/* Download Alive The Network */}
          <div className="mt-12 flex flex-col items-center">
            <p className="text-xl font-bold uppercase tracking-wide mb-4">Download Alive The Network</p>
            <a
              href="https://apps.apple.com/us/app/alive-the-network/id6449745880"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/alive-4-eDDcBQeaU5co8H923XIMt1Uso2pPMD.png"
                alt="Alive The Network logo"
                className="h-16 w-auto"
              />
            </a>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold">More than coffee. A mission of hope.</h2>
        <p className="mt-6 text-white/70">
          Alive Roast Coffee exists to help fund prison outreach, bringing
          worship, encouragement and the message of Jesus to correctional
          facilities.
        </p>
      </section>

      {/* SHOP */}
      <section id="shop" className="py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold mb-10">Featured Coffee Blends</h2>

          <div className="grid gap-8 lg:grid-cols-3">
            {blends.map((blend) => (
              <div key={blend.name} className="border border-white/10 p-6 rounded-3xl">

                <div className="flex justify-center mb-6">
                  <img
                    src={blend.logo}
                    alt={`${blend.name} logo`}
                    className="h-40 w-auto object-contain"
                  />
                </div>

                <h3 className="text-2xl font-bold text-center">{blend.name}</h3>

                <p className="mt-3 text-white/70 text-center">{blend.notes}</p>

                <div className="flex flex-col items-center mt-6 gap-3">
                  <span className="font-bold text-2xl">{PRICE}</span>

                  <a
                    href={
                      blend.name === "Colombian"
                        ? SQUARE_LINKS.colombian
                        : blend.name === "Latin Blend"
                        ? SQUARE_LINKS.latinBlend
                        : SQUARE_LINKS.espresso
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white text-black px-6 py-2 rounded-xl font-semibold"
                  >
                    Buy Now
                  </a>
                  <p className="text-xs text-white/50">+ $7.00 flat rate shipping</p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* BUNDLES */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">

          <div className="border border-white/10 p-8 rounded-3xl">
            <div className="mb-6">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bags%20AAlive.PNG-Kr544feSDU7ntryrZq7FwGr5v92L9Z.png"
                alt="Coffee Bundle - Colombian, Latin Blend, and Espresso bags"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
            <h3 className="text-2xl font-bold">3 Coffee Bundle</h3>
            <p className="mt-3 text-white/70">Colombian + Latin Blend + Espresso</p>
            <p className="text-4xl font-bold text-yellow-400 mt-6">$39.99</p>

            <a
              href={SQUARE_LINKS.bundle}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold"
            >
              Buy Bundle
            </a>
            <p className="text-sm text-green-400 mt-3 font-semibold">FREE SHIPPING</p>
          </div>

          <div className="border border-white/10 p-8 rounded-3xl">
            <h3 className="text-2xl font-bold">Coffee Subscription</h3>
            <p className="mt-3 text-white/70">Fresh coffee every month</p>
            <p className="text-4xl font-bold text-yellow-400 mt-6">$14.99 / month</p>

            <a
              href={SQUARE_LINKS.subscription}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block bg-yellow-400 text-black px-6 py-3 rounded-xl"
            >
              Subscribe
            </a>
            <p className="text-xs text-white/50 mt-3">+ $7.00 shipping</p>
          </div>

        </div>
      </section>

    </div>
  );
}
