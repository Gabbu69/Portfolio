import type { allProjects } from "./portfolio";

type ProjectPreview = {
  src: string;
  alt: string;
  format?: "phone";
  tone?: "sage" | "sand" | "rose" | "lavender";
};

export const projectPreviews: Readonly<Record<string, ProjectPreview>> = {
  saka: {
    src: "/saka/saka-preview.png",
    alt: "SAKA’s 2025 national overview with quarterly rice and corn harvests and a regional production map",
    tone: "sage",
  },
  anicrew: {
    src: "/images/projects/anicrew.webp",
    alt: "AniCrew sample harvest board showing scheduled harvests, confirmed workers, and open slots",
    tone: "sage",
  },
  "forma-trade": {
    src: "/images/projects/forma-trade.webp",
    alt: "Forma Trade marketplace showing wholesale product packs, unit prices, and supplier stock",
    tone: "sand",
  },
  lecturemind: {
    src: "/images/projects/lecturemind-notes.png",
    alt: "LectureMind on Android with sample lecture notes and playback controls",
    format: "phone",
    tone: "sage",
  },
  "thesis-defense-scheduler": {
    src: "/images/psits-thesis-scheduler.webp",
    alt: "PSITS Thesis Defense Scheduler sign-in screen",
    tone: "lavender",
  },
  pasibudget: {
    src: "/images/projects/pasibudget.webp",
    alt: "PaSiBudget overview showing a sample rice farm budget",
    tone: "sage",
  },
  halalscan: {
    src: "/images/projects/halalscan-dashboard.webp",
    alt: "HalalScan dashboard with barcode, label photo and ingredient entry options alongside the product catalog",
    tone: "sage",
  },
  "ligtas-ai": {
    src: "/images/projects/ligtas-ai.webp",
    alt: "LIGTAS-AI preparedness guidance interface",
  },
  agripresyo: {
    src: "/images/projects/agripresyo.webp",
    alt: "AgriPresyo agricultural market homepage",
    tone: "sage",
  },
  rmais: {
    src: "/images/projects/rmais.webp",
    alt: "RMAIS palay price board with sample prices, dated observations and 30-day charts",
    tone: "sage",
  },
  "mlang-go": {
    src: "/images/projects/mlang-go.webp",
    alt: "M’lang Go directory and errands home screen",
    format: "phone",
    tone: "sage",
  },
  presyogo: {
    src: "/images/projects/presyogo.webp",
    alt: "PresyoGo price notebook with sample shopping observations",
    format: "phone",
    tone: "sand",
  },
  "honesty-store": {
    src: "/images/projects/honesty-store.webp",
    alt: "Sinolinding Honesty Store mobile welcome screen",
    format: "phone",
    tone: "rose",
  },
  thesisflow: {
    src: "/images/projects/thesisflow.webp",
    alt: "ThesisFlow dashboard with a fictional thesis workspace",
    format: "phone",
    tone: "lavender",
  },
  anitala: {
    src: "/images/projects/anitala.webp",
    alt: "AniTala workspace running with synthetic teaching data",
    tone: "sage",
  },
  scopewatch: {
    src: "/images/projects/scopewatch-dashboard.webp",
    alt: "ScopeWatch dashboard with the sample CampusConnect project",
    tone: "lavender",
  },
  "yakap-consulta": {
    src: "/images/projects/yakap-consulta.webp",
    alt: "YAKAP Consulta financial monitoring sign-in screen",
  },
  "flow-ruby": {
    src: "/images/projects/flow-ruby.webp",
    alt: "Ruby cycle-care app welcome screen",
    format: "phone",
    tone: "rose",
  },
  pacs: {
    src: "/images/projects/pacs.webp",
    alt: "PACS research desk",
  },
  ugnay: {
    src: "/images/projects/ugnay.webp",
    alt: "UGNAY research atlas and alignment workspace",
    tone: "lavender",
  },
  gabay: {
    src: "/images/projects/gabay.webp",
    alt: "GABAY palay-price decision support interface",
    tone: "sage",
  },
  "loyalty-scan": {
    src: "/images/projects/loyalty-scan.webp",
    alt: "Loyalty Scan staff console in demo mode",
    tone: "sand",
  },
  "kabacan-pickleplay": {
    src: "/images/projects/kabacan-pickleplay.webp",
    alt: "Kabacan PicklePlay court discovery interface",
    tone: "sage",
  },
  siloguard: {
    src: "/images/projects/siloguard.webp",
    alt: "SiloGuard rice storage monitoring dashboard",
  },
  yaelitos: {
    src: "/images/projects/yaelitos.webp",
    alt: "Yaelitos restaurant homepage with food photography",
    tone: "sand",
  },
} satisfies Record<(typeof allProjects)[number]["slug"], ProjectPreview>;
