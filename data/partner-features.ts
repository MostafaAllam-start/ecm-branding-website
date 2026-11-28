// The Partner Portal's ten features, shown under its sign-in card. All four languages are written here
// (not through the i18n dictionaries). Latin names in Arabic need no markers: each line is its own block.
import type { Lang } from "@/lib/site";

/** Sprite icon per feature, in the order of the lists below. */
export const PARTNER_FEATURE_ICONS = ["i-suite", "i-ticket", "i-spark", "i-search", "i-key", "i-people", "i-archive", "i-link", "i-idea", "i-mail"];

interface FeatureCopy {
  title: string;
  /** Accessible description of the overview picture, and the link that opens it full size. */
  imageAlt: string;
  imageOpen: string;
  items: [title: string, text: string][];
}

export const PARTNER_FEATURES: Record<Lang, FeatureCopy> = {
  en: {
    title: "Partner Portal features",
    imageAlt: "ECM+ Partner Portal overview: a dashboard on a laptop, with the portal's main features",
    imageOpen: "Open the overview picture full size",
    items: [
      ["Intelligent Dashboard", "Centralized overview of support tickets, KPIs, customer projects, license status, pending requests, SLA compliance and important notifications."],
      ["Support Ticket Management", "Create, track, prioritize, escalate and reopen support tickets, with attachments, technical logs, communication history, automated assignment and SLA tracking."],
      ["AI-Powered Support Assistant", "Intelligent chatbot, automated troubleshooting, semantic search, suggested solutions, ticket classification and escalation to technical support engineers."],
      ["Knowledge & Documentation Center", "Searchable repository of user manuals, administration guides, installation guides, FAQs, troubleshooting articles and configuration documentation for DMS, BPM, CMS and MMS."],
      ["License & Subscription Management", "Request, activate, renew and upgrade licenses, manage demo licenses, monitor expiration dates, track licensed modules and view support entitlements."],
      ["Customer & Project Management", "Register customers, manage implementation projects, track deployment environments, installed versions, activated modules, project milestones and customer-specific support cases."],
      ["Software Downloads & Release Management", "Access installation packages, system updates, security patches, hotfixes, release notes, product roadmaps and version compatibility information."],
      ["Developer & Integration Center", "API documentation, Swagger, SDKs, Postman collections, authentication guides, integration examples, sandbox environments and technical testing resources."],
      ["Partner Academy & Certification", "Online training courses, recorded demonstrations, technical workshops, assessments, certification exams, learning paths and partner competency tracking."],
      ["Partner Communication & Collaboration", "Direct communication with ECM+ teams, live chat, remote support sessions, meeting scheduling, partner community forums, announcements, feature requests and product feedback."],
    ],
  },
  ar: {
    title: "مزايا بوابة الشركاء",
    imageAlt: "نظرة عامة على بوابة شركاء ECM+‎: لوحة معلومات على حاسوب محمول مع أبرز مزايا البوابة",
    imageOpen: "فتح صورة النظرة العامة بالحجم الكامل",
    items: [
      ["لوحة المعلومات الذكية", "نظرة مركزية على تذاكر الدعم ومؤشرات الأداء ومشاريع العملاء وحالة التراخيص والطلبات المعلّقة والالتزام باتفاقيات مستوى الخدمة والإشعارات المهمة."],
      ["إدارة تذاكر الدعم", "إنشاء تذاكر الدعم ومتابعتها وتحديد أولوياتها وتصعيدها وإعادة فتحها، مع المرفقات والسجلات التقنية وسجل المراسلات والإسناد الآلي وتتبّع اتفاقيات مستوى الخدمة."],
      ["مساعد الدعم بالذكاء الاصطناعي", "روبوت محادثة ذكي، وتشخيص آلي للأعطال، وبحث دلالي، وحلول مقترحة، وتصنيف للتذاكر وتصعيدها إلى مهندسي الدعم الفني."],
      ["مركز المعرفة والتوثيق", "مستودع قابل للبحث يضم أدلة المستخدم وأدلة الإدارة والتثبيت والأسئلة الشائعة ومقالات حل المشكلات ووثائق الإعداد لأنظمة DMS وBPM وCMS وMMS."],
      ["إدارة التراخيص والاشتراكات", "طلب التراخيص وتفعيلها وتجديدها وترقيتها، وإدارة التراخيص التجريبية، ومراقبة تواريخ الانتهاء، وتتبّع الأنظمة المرخّصة، والاطلاع على استحقاقات الدعم."],
      ["إدارة العملاء والمشاريع", "تسجيل العملاء وإدارة مشاريع التنفيذ، وتتبّع بيئات النشر والإصدارات المثبّتة والأنظمة المفعّلة ومراحل المشاريع وحالات الدعم الخاصة بكل عميل."],
      ["تنزيل البرمجيات وإدارة الإصدارات", "الوصول إلى حزم التثبيت وتحديثات النظام والتحديثات الأمنية والإصلاحات العاجلة وملاحظات الإصدارات وخرائط طريق المنتج ومعلومات توافق الإصدارات."],
      ["مركز المطورين والتكامل", "توثيق واجهات البرمجة وSwagger وحزم التطوير ومجموعات Postman وأدلة المصادقة وأمثلة التكامل وبيئات الاختبار المعزولة وموارد الاختبار التقني."],
      ["أكاديمية الشركاء والشهادات", "دورات تدريبية عبر الإنترنت، وعروض مسجّلة، وورش عمل تقنية، وتقييمات، واختبارات للحصول على الشهادات، ومسارات تعلّم، ومتابعة كفاءات الشركاء."],
      ["التواصل والتعاون مع الشركاء", "تواصل مباشر مع فرق ECM+‎، ومحادثة فورية، وجلسات دعم عن بُعد، وجدولة الاجتماعات، ومنتديات مجتمع الشركاء، والإعلانات، وطلبات المزايا، والملاحظات على المنتج."],
    ],
  },
  fr: {
    title: "Fonctionnalités du portail partenaires",
    imageAlt: "Aperçu du portail partenaires ECM+ : un tableau de bord sur un ordinateur portable et les principales fonctionnalités du portail",
    imageOpen: "Ouvrir l’image d’aperçu en taille réelle",
    items: [
      ["Tableau de bord intelligent", "Vue centralisée des tickets d’assistance, des indicateurs clés, des projets clients, de l’état des licences, des demandes en attente, du respect des SLA et des notifications importantes."],
      ["Gestion des tickets d’assistance", "Créez, suivez, priorisez, escaladez et rouvrez des tickets, avec pièces jointes, journaux techniques, historique des échanges, affectation automatisée et suivi des SLA."],
      ["Assistant d’assistance basé sur l’IA", "Chatbot intelligent, dépannage automatisé, recherche sémantique, solutions suggérées, classification des tickets et escalade vers les ingénieurs du support technique."],
      ["Centre de connaissances et de documentation", "Base consultable de manuels utilisateur, guides d’administration et d’installation, FAQ, articles de dépannage et documentation de configuration pour DMS, BPM, CMS et MMS."],
      ["Gestion des licences et abonnements", "Demandez, activez, renouvelez et mettez à niveau des licences, gérez les licences de démonstration, surveillez les dates d’expiration, suivez les modules sous licence et consultez vos droits à l’assistance."],
      ["Gestion des clients et des projets", "Enregistrez les clients, gérez les projets de mise en œuvre, suivez les environnements de déploiement, les versions installées, les modules activés, les jalons et les dossiers d’assistance propres à chaque client."],
      ["Téléchargements et gestion des versions", "Accédez aux packages d’installation, mises à jour du système, correctifs de sécurité, correctifs urgents, notes de version, feuilles de route produit et informations de compatibilité."],
      ["Centre développeurs et intégration", "Documentation des API, Swagger, SDK, collections Postman, guides d’authentification, exemples d’intégration, environnements sandbox et ressources de test technique."],
      ["Académie et certification partenaires", "Formations en ligne, démonstrations enregistrées, ateliers techniques, évaluations, examens de certification, parcours d’apprentissage et suivi des compétences des partenaires."],
      ["Communication et collaboration partenaires", "Communication directe avec les équipes ECM+, chat en direct, sessions d’assistance à distance, planification de réunions, forums de la communauté, annonces, demandes de fonctionnalités et retours sur le produit."],
    ],
  },
  de: {
    title: "Funktionen des Partnerportals",
    imageAlt: "Überblick über das ECM+ Partnerportal: ein Dashboard auf einem Laptop mit den wichtigsten Funktionen des Portals",
    imageOpen: "Übersichtsbild in voller Größe öffnen",
    items: [
      ["Intelligentes Dashboard", "Zentrale Übersicht über Support-Tickets, KPIs, Kundenprojekte, Lizenzstatus, offene Anfragen, SLA-Einhaltung und wichtige Benachrichtigungen."],
      ["Verwaltung von Support-Tickets", "Tickets erstellen, verfolgen, priorisieren, eskalieren und wieder öffnen – mit Anhängen, technischen Protokollen, Kommunikationsverlauf, automatischer Zuweisung und SLA-Überwachung."],
      ["KI-gestützter Support-Assistent", "Intelligenter Chatbot, automatisierte Fehlerbehebung, semantische Suche, Lösungsvorschläge, Ticket-Klassifizierung und Eskalation an technische Support-Fachleute."],
      ["Wissens- und Dokumentationszentrum", "Durchsuchbare Sammlung mit Benutzer-, Administrations- und Installationshandbüchern, FAQs, Artikeln zur Fehlerbehebung und Konfigurationsdokumentation für DMS, BPM, CMS und MMS."],
      ["Lizenz- und Abonnementverwaltung", "Lizenzen anfordern, aktivieren, verlängern und erweitern, Demolizenzen verwalten, Ablaufdaten überwachen, lizenzierte Module verfolgen und Supportansprüche einsehen."],
      ["Kunden- und Projektverwaltung", "Kunden registrieren, Einführungsprojekte steuern sowie Bereitstellungsumgebungen, installierte Versionen, aktivierte Module, Meilensteine und kundenspezifische Supportfälle verfolgen."],
      ["Software-Downloads und Release-Verwaltung", "Zugriff auf Installationspakete, Systemupdates, Sicherheitspatches, Hotfixes, Versionshinweise, Produkt-Roadmaps und Informationen zur Versionskompatibilität."],
      ["Entwickler- und Integrationszentrum", "API-Dokumentation, Swagger, SDKs, Postman-Collections, Anleitungen zur Authentifizierung, Integrationsbeispiele, Sandbox-Umgebungen und Ressourcen für technische Tests."],
      ["Partnerakademie und Zertifizierung", "Online-Schulungen, aufgezeichnete Demos, technische Workshops, Bewertungen, Zertifizierungsprüfungen, Lernpfade und Nachverfolgung der Partnerkompetenzen."],
      ["Kommunikation und Zusammenarbeit", "Direkter Austausch mit den ECM+ Teams, Live-Chat, Remote-Support-Sitzungen, Terminplanung, Foren der Partner-Community, Ankündigungen, Funktionswünsche und Produktfeedback."],
    ],
  },
};
