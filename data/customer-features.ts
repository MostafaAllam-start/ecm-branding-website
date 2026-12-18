// The Customer Portal's features, shown under its sign-in card (the counterpart of partner-features.ts,
// without the partner-only items). All four languages are written here.
import type { Lang } from "@/lib/site";

/** Sprite icon per feature, in the order of the lists below. */
export const CUSTOMER_FEATURE_ICONS = ["i-suite", "i-ticket", "i-spark", "i-search", "i-key", "i-building", "i-archive", "i-idea", "i-mail"];

// ECM+ is followed by a left-to-right mark (‎) in Arabic, so the + stays after the name.
export const CUSTOMER_FEATURES: Record<Lang, { title: string; imageAlt: string; imageOpen: string; items: [title: string, text: string][] }> = {
  en: {
    title: "Customer Portal features",
    imageAlt: "ECM+ Customer Portal overview: a dashboard on a laptop, with the portal\u2019s main features",
    imageOpen: "Open the overview picture full size",
    items: [
      ["Intelligent Dashboard", "One overview of your support tickets, projects, license status, pending requests, SLA status and important notifications."],
      ["Support Ticket Management", "Create, track, prioritize, escalate and reopen support tickets, with attachments, technical logs, communication history and SLA tracking."],
      ["AI-Powered Support Assistant", "Intelligent chatbot, guided troubleshooting, semantic search, suggested solutions and escalation to technical support engineers."],
      ["Knowledge & Documentation Center", "Searchable user manuals, administration guides, installation guides, FAQs and troubleshooting articles for DMS, BPM, CMS and MMS."],
      ["License & Subscription Management", "View your licensed modules, request renewals and upgrades, monitor expiration dates and check your support entitlements."],
      ["Projects & Environments", "Follow your implementation project and its milestones, and see your deployment environments, installed versions and activated modules."],
      ["Software Downloads & Release Notes", "Access system updates, security patches, hotfixes, release notes and version compatibility information."],
      ["Training & Learning Center", "Online training courses, recorded demonstrations, technical workshops and learning paths for your users and administrators."],
      ["Communication & Feedback", "Contact ECM+ teams directly, use live chat, book remote support sessions, read announcements and send suggestions, complaints and feature requests."],
    ],
  },
  ar: {
    title: "مزايا بوابة العملاء",
    imageAlt: "نظرة عامة على بوابة عملاء ECM+‎: لوحة معلومات على حاسوب محمول مع أبرز مزايا البوابة",
    imageOpen: "فتح صورة النظرة العامة بالحجم الكامل",
    items: [
      ["لوحة المعلومات الذكية", "نظرة موحّدة على تذاكر الدعم والمشاريع وحالة التراخيص والطلبات المعلّقة وحالة اتفاقيات مستوى الخدمة والإشعارات المهمة."],
      ["إدارة تذاكر الدعم", "إنشاء تذاكر الدعم ومتابعتها وتحديد أولوياتها وتصعيدها وإعادة فتحها، مع المرفقات والسجلات التقنية وسجل المراسلات وتتبّع اتفاقيات مستوى الخدمة."],
      ["مساعد الدعم بالذكاء الاصطناعي", "روبوت محادثة ذكي، وإرشاد لحل المشكلات، وبحث دلالي، وحلول مقترحة، وتصعيد إلى مهندسي الدعم الفني."],
      ["مركز المعرفة والتوثيق", "أدلة المستخدم والإدارة والتثبيت والأسئلة الشائعة ومقالات حل المشكلات لأنظمة DMS وBPM وCMS وMMS، مع إمكانية البحث فيها."],
      ["إدارة التراخيص والاشتراكات", "الاطلاع على الأنظمة المرخّصة، وطلب التجديد والترقية، ومراقبة تواريخ الانتهاء، ومعرفة استحقاقات الدعم."],
      ["المشاريع وبيئات العمل", "متابعة مشروع التنفيذ ومراحله، والاطلاع على بيئات النشر والإصدارات المثبّتة والأنظمة المفعّلة."],
      ["تنزيل التحديثات وملاحظات الإصدارات", "الوصول إلى تحديثات النظام والتحديثات الأمنية والإصلاحات العاجلة وملاحظات الإصدارات ومعلومات التوافق."],
      ["مركز التدريب والتعلّم", "دورات تدريبية عبر الإنترنت، وعروض مسجّلة، وورش عمل تقنية، ومسارات تعلّم للمستخدمين ومسؤولي النظام."],
      ["التواصل والملاحظات", "تواصل مباشر مع فرق ECM+‎، ومحادثة فورية، وحجز جلسات دعم عن بُعد، ومتابعة الإعلانات، وإرسال الاقتراحات والشكاوى وطلبات المزايا."],
    ],
  },
  fr: {
    title: "Fonctionnalités du portail clients",
    imageAlt: "Aperçu du portail client ECM+ : un tableau de bord sur un ordinateur portable et les principales fonctionnalités du portail",
    imageOpen: "Ouvrir l’image d’aperçu en taille réelle",
    items: [
      ["Tableau de bord intelligent", "Une vue d’ensemble de vos tickets, projets, licences, demandes en attente, de l’état des SLA et des notifications importantes."],
      ["Gestion des tickets d’assistance", "Créez, suivez, priorisez, escaladez et rouvrez des tickets, avec pièces jointes, journaux techniques, historique des échanges et suivi des SLA."],
      ["Assistant d’assistance basé sur l’IA", "Chatbot intelligent, dépannage guidé, recherche sémantique, solutions suggérées et escalade vers les ingénieurs du support technique."],
      ["Centre de connaissances et de documentation", "Manuels utilisateur, guides d’administration et d’installation, FAQ et articles de dépannage consultables pour DMS, BPM, CMS et MMS."],
      ["Gestion des licences et abonnements", "Consultez vos modules sous licence, demandez des renouvellements et des mises à niveau, surveillez les dates d’expiration et vos droits à l’assistance."],
      ["Projets et environnements", "Suivez votre projet de mise en œuvre et ses jalons, et consultez vos environnements, les versions installées et les modules activés."],
      ["Téléchargements et notes de version", "Accédez aux mises à jour du système, correctifs de sécurité, correctifs urgents, notes de version et informations de compatibilité."],
      ["Centre de formation", "Formations en ligne, démonstrations enregistrées, ateliers techniques et parcours d’apprentissage pour vos utilisateurs et administrateurs."],
      ["Communication et retours", "Contactez directement les équipes ECM+, utilisez le chat en direct, réservez des sessions à distance, lisez les annonces et envoyez suggestions, réclamations et demandes de fonctionnalités."],
    ],
  },
  de: {
    title: "Funktionen des Kundenportals",
    imageAlt: "Überblick über das ECM+ Kundenportal: ein Dashboard auf einem Laptop mit den wichtigsten Funktionen des Portals",
    imageOpen: "Übersichtsbild in voller Größe öffnen",
    items: [
      ["Intelligentes Dashboard", "Überblick über Ihre Support-Tickets, Projekte, den Lizenzstatus, offene Anfragen, den SLA-Status und wichtige Benachrichtigungen."],
      ["Verwaltung von Support-Tickets", "Tickets erstellen, verfolgen, priorisieren, eskalieren und wieder öffnen – mit Anhängen, technischen Protokollen, Kommunikationsverlauf und SLA-Überwachung."],
      ["KI-gestützter Support-Assistent", "Intelligenter Chatbot, geführte Fehlerbehebung, semantische Suche, Lösungsvorschläge und Eskalation an technische Support-Fachleute."],
      ["Wissens- und Dokumentationszentrum", "Durchsuchbare Benutzer-, Administrations- und Installationshandbücher, FAQs und Artikel zur Fehlerbehebung für DMS, BPM, CMS und MMS."],
      ["Lizenz- und Abonnementverwaltung", "Lizenzierte Module einsehen, Verlängerungen und Erweiterungen anfragen, Ablaufdaten überwachen und Supportansprüche prüfen."],
      ["Projekte und Umgebungen", "Verfolgen Sie Ihr Einführungsprojekt und seine Meilensteine und sehen Sie Bereitstellungsumgebungen, installierte Versionen und aktivierte Module."],
      ["Downloads und Versionshinweise", "Zugriff auf Systemupdates, Sicherheitspatches, Hotfixes, Versionshinweise und Informationen zur Versionskompatibilität."],
      ["Schulungs- und Lernzentrum", "Online-Schulungen, aufgezeichnete Demos, technische Workshops und Lernpfade für Anwender und Administratoren."],
      ["Kommunikation und Feedback", "Direkter Kontakt zu den ECM+ Teams, Live-Chat, Buchung von Remote-Support, Ankündigungen sowie Vorschläge, Beschwerden und Funktionswünsche."],
    ],
  },
};
