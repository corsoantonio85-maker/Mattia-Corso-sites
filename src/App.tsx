import { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Scale,
  Users,
  Award,
  CheckCircle,
  ChevronUp,
  Menu,
  X,
  Gavel,
  Shield,
  Heart,
} from 'lucide-react';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-navy-950 shadow-xl' : 'bg-transparent'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            <a href="#" className="flex items-center gap-3">
              <Scale className="w-8 h-8 text-gold-500" />
              <span className="font-serif text-xl font-semibold text-white">
                Studio Legale Corso
              </span>
            </a>

            <div className="hidden md:flex items-center gap-8">
              <a href="#chi-siamo" className="text-white/80 hover:text-gold-400 transition-colors">
                Chi Siamo
              </a>
              <a href="#avvocato" className="text-white/80 hover:text-gold-400 transition-colors">
                L'Avvocato
              </a>
              <a href="#perche-noi" className="text-white/80 hover:text-gold-400 transition-colors">
                Perché Noi
              </a>
              <a href="#contatti" className="btn-primary text-sm py-2 px-6">
                Contattaci
              </a>
            </div>

            <button
              className="md:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-navy-900 border-t border-navy-800">
            <div className="container-custom py-4 flex flex-col gap-4">
              <a href="#chi-siamo" className="text-white/80 hover:text-gold-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Chi Siamo
              </a>
              <a href="#avvocato" className="text-white/80 hover:text-gold-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                L'Avvocato
              </a>
              <a href="#perche-noi" className="text-white/80 hover:text-gold-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Perché Noi
              </a>
              <a href="#contatti" className="btn-primary text-center" onClick={() => setMobileMenuOpen(false)}>
                Contattaci
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/607780/pexels-photo-607780.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center">
          <div className="absolute inset-0 gradient-overlay"></div>
        </div>

        <div className="relative z-10 container-custom text-center py-32 lg:py-40">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-gold-400 text-sm font-medium mb-8 animate-fade-in">
              <Award className="w-4 h-4" />
              <span>Oltre 25 anni di esperienza legale</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
              Da oltre 25 anni
              <span className="block text-gold-400">al fianco di chi cerca giustizia</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              Studio Legale Corso offre assistenza legale professionale e personalizzata per aiutare
              privati e imprese ad affrontare ogni controversia con competenza, trasparenza e determinazione.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a
                href="#contatti"
                className="btn-primary text-lg"
              >
                <Phone className="w-5 h-5" />
                Prenota un Consulto Gratuito
              </a>
              <a
                href="tel:+393287037875"
                className="btn-secondary"
              >
                +39 328 7037875
              </a>
            </div>

            <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
              <MapPin className="w-4 h-4" />
              <span>Sede a Villaricca (NA)</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-gold-400 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-navy-950 py-16 lg:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center p-8 rounded-2xl bg-navy-900/50 border border-navy-800 transform hover:scale-105 transition-transform duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-500/20 mb-6">
                <Award className="w-8 h-8 text-gold-500" />
              </div>
              <div className="font-serif text-4xl lg:text-5xl font-bold text-white mb-2">25+</div>
              <div className="text-gold-400 font-medium mb-2">Anni di Esperienza</div>
              <p className="text-gray-400 text-sm">
                Da più di due decenni assistiamo i nostri clienti con professionalità e dedizione.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-navy-900/50 border border-navy-800 transform hover:scale-105 transition-transform duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-500/20 mb-6">
                <Users className="w-8 h-8 text-gold-500" />
              </div>
              <div className="font-serif text-4xl lg:text-5xl font-bold text-white mb-2">1.000+</div>
              <div className="text-gold-400 font-medium mb-2">Clienti Assistiti</div>
              <p className="text-gray-400 text-sm">
                Abbiamo aiutato oltre mille persone a trovare la soluzione migliore per il proprio caso.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-navy-900/50 border border-navy-800 transform hover:scale-105 transition-transform duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-500/20 mb-6">
                <Gavel className="w-8 h-8 text-gold-500" />
              </div>
              <div className="font-serif text-4xl lg:text-5xl font-bold text-white mb-2">75%</div>
              <div className="text-gold-400 font-medium mb-2">Esiti Favorevoli</div>
              <p className="text-gray-400 text-sm">
                Percentuale media di esiti favorevoli nei procedimenti seguiti dallo studio.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-400 text-sm max-w-2xl mx-auto bg-navy-900/30 p-4 rounded-lg border border-navy-800">
              <Shield className="w-4 h-4 inline-block mr-2 text-gold-500" />
              Quasi il 50% delle persone affronta almeno una controversia legale nel corso della vita.
              Per questo è importante poter contare su un avvocato preparato e affidabile fin dal primo momento.
            </p>
          </div>
        </div>
      </section>

      {/* Chi Siamo Section */}
      <section id="chi-siamo" className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold-100 rounded-full text-gold-700 text-sm font-medium mb-6">
                <Scale className="w-4 h-4" />
                Il Nostro Approccio
              </div>

              <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl font-bold text-navy-900 mb-6">
                Affronta il tuo caso con il giusto supporto
              </h2>

              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Il nostro obiettivo è offrirti la migliore strategia possibile. Ogni pratica viene
                analizzata attentamente per individuare il percorso più efficace, valutando ogni
                dettaglio e mantenendo il cliente costantemente informato.
              </p>

              <p className="text-gray-600 mb-8 leading-relaxed">
                L'esperienza maturata negli anni ci permette di affrontare ogni caso con metodo,
                preparazione e attenzione. Crediamo che dietro ogni pratica ci sia una persona
                che merita di essere ascoltata e compresaa.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-navy-700">
                  <CheckCircle className="w-5 h-5 text-gold-600" />
                  <span>Analisi dettagliata</span>
                </div>
                <div className="flex items-center gap-2 text-navy-700">
                  <CheckCircle className="w-5 h-5 text-gold-600" />
                  <span>Strategia personalizzata</span>
                </div>
                <div className="flex items-center gap-2 text-navy-700">
                  <CheckCircle className="w-5 h-5 text-gold-600" />
                  <span>Comunicazione costante</span>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/5669612/pexels-photo-5669612.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Studio legale professionale"
                  className="w-full h-80 lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gold-600 text-white p-6 rounded-xl shadow-xl">
                <div className="font-serif text-3xl font-bold">25+</div>
                <div className="text-sm opacity-90">Anni di esperienza</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* L'Avvocato Section */}
      <section id="avvocato" className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/5669323/pexels-photo-5669323.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Avvocato Mattia Corso"
                  className="w-full h-80 lg:h-[500px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-navy-950/90 to-transparent pt-16">
                  <div className="font-serif text-2xl font-semibold text-white">Avv. Mattia Corso</div>
                  <div className="text-gold-400 font-medium">Fondatore</div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 hidden lg:block">
                <div className="bg-navy-900 text-white p-6 rounded-xl shadow-xl max-w-xs">
                  <Heart className="w-8 h-8 text-gold-500 mb-3" />
                  <p className="text-sm text-gray-300 leading-relaxed">
                    "Ogni cliente merita attenzione, ascolto e una strategia su misura."
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-navy-100 rounded-full text-navy-700 text-sm font-medium mb-6">
                <Users className="w-4 h-4" />
                Chi Siamo
              </div>

              <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl font-bold text-navy-900 mb-6">
                L'Avvocato Mattia Corso
              </h2>

              <p className="text-lg text-gray-800 font-medium mb-4">
                Dietro ogni pratica c'è una persona che ascolta, comprende e costruisce una strategia su misura.
              </p>

              <p className="text-gray-600 mb-6 leading-relaxed">
                L'Avvocato Mattia Corso guida lo Studio Legale Corso con l'obiettivo di offrire assistenza
                legale qualificata, instaurando con ogni cliente un rapporto basato su fiducia, trasparenza
                e disponibilità.
              </p>

              <p className="text-gray-600 mb-8 leading-relaxed">
                Ogni situazione viene affrontata con serietà, professionalità e attenzione ai dettagli,
                accompagnando il cliente in ogni fase del percorso legale.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center">
                    <Award className="w-5 h-5 text-gold-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-navy-900">Esperienza</div>
                    <div className="text-sm text-gray-500">Oltre 25 anni nel settore</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-gold-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-navy-900">Affidabilità</div>
                    <div className="text-sm text-gray-500">Massima riservatezza</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Perché Noi Section */}
      <section id="perche-noi" className="section-padding bg-navy-950">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800 rounded-full text-gold-400 text-sm font-medium mb-6">
              <CheckCircle className="w-4 h-4" />
              I Nostri Punti di Forza
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4">
              Perché Scegliere lo Studio Legale Corso
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Un approccio basato sull'esperienza, la trasparenza e l'attenzione ai dettagli
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Award, title: 'Oltre 25 anni di esperienza', desc: 'Un percorso ventennale al servizio dei clienti' },
              { icon: Users, title: 'Più di 1.000 clienti assistiti', desc: 'La fiducia di centinaia di persone' },
              { icon: Heart, title: 'Assistenza personalizzata', desc: 'Ogni caso è unico e merita attenzione' },
              { icon: Shield, title: 'Massima riservatezza', desc: 'Privacy e segreto professionale garantiti' },
              { icon: Scale, title: 'Consulenza chiara e trasparente', desc: 'Nessun costo nascosto, tutto chiaro' },
              { icon: MapPin, title: 'Sede a Villaricca (NA)', desc: 'Un punto di riferimento locale' },
            ].map((item, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-navy-900/50 border border-navy-800 hover:border-gold-600/50 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gold-500/20 text-gold-500 mb-6 group-hover:bg-gold-500 group-hover:text-white transition-colors duration-300">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contatti" className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="bg-navy-950 rounded-3xl overflow-hidden shadow-2xl">
              <div className="grid lg:grid-cols-2">
                {/* Left Content */}
                <div className="p-10 lg:p-16">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/20 rounded-full text-gold-400 text-sm font-medium mb-6">
                    <Phone className="w-4 h-4" />
                    Consulto Gratuito
                  </div>

                  <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white mb-4">
                    Prenota il Tuo Consulto Gratuito
                  </h2>

                  <p className="text-gray-400 mb-8 leading-relaxed">
                    Non aspettare che il problema diventi più grande. Parlare con un professionista
                    può aiutarti a comprendere subito quali sono i tuoi diritti e quale sia la strada
                    migliore da intraprendere. Il primo consulto è completamente gratuito e senza impegno.
                  </p>

                  <div className="space-y-4">
                    <a
                      href="tel:+393287037875"
                      className="flex items-center gap-4 p-4 rounded-xl bg-navy-900/50 hover:bg-navy-800 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gold-500/20 flex items-center justify-center group-hover:bg-gold-500 transition-colors">
                        <Phone className="w-5 h-5 text-gold-400 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-400">Telefono</div>
                        <div className="text-white font-semibold">+39 328 7037875</div>
                      </div>
                    </a>

                    <a
                      href="mailto:corsomattianiki@inwind.it"
                      className="flex items-center gap-4 p-4 rounded-xl bg-navy-900/50 hover:bg-navy-800 transition-colors group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gold-500/20 flex items-center justify-center group-hover:bg-gold-500 transition-colors">
                        <Mail className="w-5 h-5 text-gold-400 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-400">Email</div>
                        <div className="text-white font-semibold">corsomattianiki@inwind.it</div>
                      </div>
                    </a>

                    <div className="flex items-center gap-4 p-4 rounded-xl bg-navy-900/50">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gold-500/20 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-gold-400" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-400">Studio Legale Corso</div>
                        <div className="text-white font-semibold">Villaricca (NA)</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Content */}
                <div className="relative bg-[url('https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800')] bg-cover bg-center">
                  <div className="absolute inset-0 bg-navy-950/70"></div>
                  <div className="relative p-10 lg:p-16 flex flex-col justify-between h-full min-h-[400px]">
                    <div>
                      <Clock className="w-10 h-10 text-gold-500 mb-6" />
                      <h3 className="font-serif text-2xl font-bold text-white mb-2">Orari di Apertura</h3>
                      <p className="text-gray-300">Disponibili per appuntamenti</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                        <span className="text-white font-medium">Giorni di apertura</span>
                        <span className="text-gold-400 font-semibold">Martedì e Giovedì</span>
                      </div>
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                        <span className="text-white font-medium">Su appuntamento</span>
                        <span className="text-gold-400 font-semibold">Flessibile</span>
                      </div>
                    </div>

                    <a
                      href="tel:+393287037875"
                      className="btn-primary w-full justify-center"
                    >
                      <Phone className="w-5 h-5" />
                      Richiedi Ora un Appuntamento
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-950 border-t border-navy-800">
        <div className="container-custom py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Scale className="w-6 h-6 text-gold-500" />
              <span className="font-serif text-lg font-semibold text-white">
                Studio Legale Corso
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
              <a href="#chi-siamo" className="hover:text-gold-400 transition-colors">Chi Siamo</a>
              <a href="#avvocato" className="hover:text-gold-400 transition-colors">L'Avvocato</a>
              <a href="#perche-noi" className="hover:text-gold-400 transition-colors">Perché Noi</a>
              <a href="#contatti" className="hover:text-gold-400 transition-colors">Contatti</a>
            </div>

            <div className="flex items-center gap-4 text-gray-400">
              <a href="tel:+393287037875" className="hover:text-gold-400 transition-colors">
                <Phone className="w-5 h-5" />
              </a>
              <a href="mailto:corsomattianiki@inwind.it" className="hover:text-gold-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-navy-800 text-center text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Studio Legale Corso. Tutti i diritti riservati.</p>
            <p className="mt-2">Via indicativa - Villaricca (NA)</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-4 bg-gold-600 text-white rounded-full shadow-lg hover:bg-gold-700 transition-all duration-300 transform hover:scale-110"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

export default App;
