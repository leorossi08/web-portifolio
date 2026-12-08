import { ArrowDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { BrazilFlag, EUFlag } from "./Flags";

export const HeroSection = () => {
  const { t, i18n } = useTranslation();
  const isPt = i18n.language && i18n.language.startsWith("pt");
  const cvFile = isPt ? "/LeonardoRossi.pdf" : "/LeonardoRossi_english.pdf";
  const cvDownloadName = isPt ? "LeonardoRossi.pdf" : "LeonardoRossi_English.pdf";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">{t('greeting')}</span>
            <span className="text-primary opacity-0 animate-fade-in-delay-1">
              {" "}
              {t('name')}
            </span>
            <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">
              {" "}
              {t('lastName')}
            </span>
          </h1>

          <p className="text-xl md:text-2xl font-semibold opacity-0 animate-fade-in-delay-3">
            {t('role')} <span className="text-primary">| {t('stackLine')}</span>
          </p>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
            {t('description')}
          </p>

          <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground opacity-0 animate-fade-in-delay-3">
            <p>{t('openToWork')}</p>
            <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3 py-1 rounded-full bg-secondary/50 border border-border/60 text-xs text-muted-foreground">
              <span>{t('citizenshipLabel')}</span>
              <span className="inline-flex items-center gap-1.5">
                <BrazilFlag />
                <span>{t('citizenshipBr')}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <EUFlag />
                <span>{t('citizenshipEu')}</span>
              </span>
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-delay-4">
            <a href="#projects" className="cosmic-button">
              {t('viewWork')}
            </a>
            <a
              href={cvFile}
              download={cvDownloadName}
              className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
            >
              {t('downloadCv')}
            </a>
            <a
              href="https://www.linkedin.com/in/leo-rossi-dourado/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce hidden sm:flex">
        <span className="text-sm text-muted-foreground mb-2"> {t('scroll')} </span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};