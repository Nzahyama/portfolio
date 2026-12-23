import { ArrowDownRight, FileDown, Sparkles } from "lucide-react";
import profilePhoto from "../assets/images/profile.jpg";
import LaunchHourglass from "../components/ui/LaunchHourglass";
import ThemeToggle from "../components/ui/ThemeToggle";

export default function Hero() {
  return (
    <section id="hero" className="py-8 md:py-16 overflow-x-clip">
      <div className="flex items-center justify-between gap-4 mb-8">
        <span className="badge badge-primary badge-outline gap-1.5 py-3 px-3.5">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          Édition provisoire
        </span>
        <ThemeToggle />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 min-w-0 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 min-w-0">
            <div className="relative shrink-0 mx-auto sm:mx-0">
              <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-3xl p-1.5 bg-gradient-to-br from-primary via-accent to-secondary shadow-xl">
                <img
                  src={profilePhoto}
                  alt="Portrait de Nzahyama Hamadou"
                  className="w-full h-full object-cover object-top rounded-[20px] bg-base-200"
                />
              </div>
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left space-y-2">
              <h1 className="text-3xl sm:text-4xl font-bold leading-tight break-words">
                Nzahyama Hamadou
              </h1>
              <p className="text-sm sm:text-base text-accent font-medium break-words">
                DUT Génie informatique · Aspirant DevSecOps Cloud · Développeur FullStack+IA
              </p>
            </div>
          </div>

          <p className="text-base sm:text-lg text-base-content/85">
            Je conçois des applications web, mobiles et des architectures cloud/IA pragmatiques pensées pour rester
            fiables même avec une connectivité limitée.
          </p>
          <p className="text-sm sm:text-base text-base-content/75">
            Cette première page présente l&apos;essentiel en attendant le déploiement complet de mes projets, retours
            d&apos;expérience et études de cas.
          </p>

          <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-2">
            <a href="#contact" className="btn btn-primary gap-2">
              Me contacter
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a href="/cv.pdf" download="CV_Nzahyama_Hamadou.pdf" className="btn btn-outline gap-2">
              <FileDown className="w-4 h-4" aria-hidden="true" />
              Télécharger mon CV
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 w-full">
          <LaunchHourglass targetIso="2027-03-01T00:00:00+01:00" />
        </div>
      </div>
    </section>
  );
}