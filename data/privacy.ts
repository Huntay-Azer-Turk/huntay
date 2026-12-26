import { siteConfig } from "@/lib/site";
import type { LegalSection } from "./types";

/**
 * Gizlilik politikası (/privacy). ChatGPT uygulama dizini gibi platformlar MCP sunucusu için
 * herkese açık bir gizlilik politikası ister. Metin, sitenin ve MCP sunucusunun gerçekte
 * ne yaptığını anlatır; bir şey değişirse (ör. analitik eklenirse) burayı güncelleyin.
 */
export const privacyUpdatedAt = "2026-12-26";

export const privacySections: LegalSection[] = [
  {
    id: "who",
    title: { en: "Who is responsible", tr: "Sorumlu kişi" },
    body: [
      {
        en: `This website (huntayazerturk.com) and its AI assistant integration are run by Huntay AzerTürk (${siteConfig.brandName}), Istanbul, Turkey. For any privacy question or request, email ${siteConfig.contactEmail}.`,
        tr: `Bu web sitesi (huntayazerturk.com) ve yapay zekâ asistanı entegrasyonu Huntay AzerTürk (${siteConfig.brandName}; İstanbul, Türkiye) tarafından yürütülür. Gizlilikle ilgili her türlü soru ve talep için: ${siteConfig.contactEmail}.`,
      },
    ],
  },
  {
    id: "website",
    title: { en: "Visiting the website", tr: "Web sitesini ziyaret ettiğinizde" },
    body: [
      {
        en: "The website has no user accounts or contact forms. Your language, theme and cookie choices are stored only in your own browser. The home page opens in Turkish if you connect from Türkiye or your browser is set to Turkish; you can change the language at the top of every page. Analytics and advertising cookies are used only if you allow them (see Cookies and analytics below).",
        tr: "Sitede kullanıcı hesabı veya iletişim formu yoktur. Dil, tema ve çerez tercihleriniz yalnızca kendi tarayıcınızda saklanır. Türkiye'den bağlanıyorsanız ya da tarayıcınız Türkçeyse ana sayfa Türkçe açılır; dili her sayfanın üstünden değiştirebilirsiniz. Analitik ve reklam çerezleri yalnızca izin verirseniz kullanılır (aşağıda “Çerezler ve analiz”).",
      },
      {
        en: "The site is hosted on Cloudflare, which processes technical data such as IP address, browser type and request logs to deliver and protect the site.",
        tr: "Site Cloudflare üzerinde barındırılır; Cloudflare, siteyi sunmak ve korumak için IP adresi, tarayıcı türü ve istek kayıtları gibi teknik verileri işler.",
      },
    ],
  },
  {
    id: "cookies",
    title: { en: "Cookies and analytics", tr: "Çerezler ve analiz" },
    body: [
      {
        en: "Cloudflare Web Analytics counts page views without cookies and without identifying you; it needs no consent.",
        tr: "Cloudflare Web Analytics, sayfa görüntülemelerini çerez kullanmadan ve sizi tanımlamadan sayar; izin gerektirmez.",
      },
      {
        en: "Google Analytics 4 is loaded only after you choose “Accept” or turn on Analytics in the cookie window. It sets cookies (_ga, _ga_*, stored for up to 2 years) to measure visits, traffic sources, and which pages lead to a booked call. Google Signals and ad personalization are off; the data is kept for 14 months. Google may process this data outside Turkey (for example in the USA); your consent also covers this transfer. Google's policy: https://policies.google.com/privacy",
        tr: "Google Analytics 4, yalnızca çerez penceresinde “Kabul et”i seçtiğinizde veya Analitik seçeneğini açtığınızda yüklenir. Ziyaretleri, gelinen kaynakları ve hangi sayfaların görüşme randevusuna dönüştüğünü ölçmek için çerez kullanır (_ga, _ga_*; en fazla 2 yıl saklanır). Google Signals ve kişiselleştirilmiş reklam kapalıdır; veriler 14 ay tutulur. Google bu verileri Türkiye dışında (ör. ABD) işleyebilir; verdiğiniz açık rıza bu aktarımı da kapsar. Google'ın politikası: https://policies.google.com/privacy",
      },
      {
        en: "Microsoft Clarity is also loaded only with your Analytics consent. It records how pages are used (clicks, scrolling, mouse movement) as anonymous session replays and heatmaps so I can see where the site is unclear; text you type and sensitive content are masked and never recorded. It sets cookies (_clck for up to 1 year, _clsk for 1 day). Microsoft may process this data outside Turkey; your consent also covers this transfer. Microsoft's policy: https://privacy.microsoft.com/privacystatement",
        tr: "Microsoft Clarity de yalnızca Analitik izninizle yüklenir. Sayfaların nasıl kullanıldığını (tıklama, kaydırma, fare hareketi) anonim oturum kayıtları ve ısı haritaları olarak tutar; böylece sitede anlaşılmayan yerleri görebilirim. Yazdığınız metinler ve hassas içerik maskelenir, kaydedilmez. Çerez kullanır (_clck en fazla 1 yıl, _clsk 1 gün). Microsoft bu verileri Türkiye dışında işleyebilir; verdiğiniz açık rıza bu aktarımı da kapsar. Microsoft'un politikası: https://privacy.microsoft.com/privacystatement",
      },
      {
        en: "When advertising campaigns run, marketing tags (Google Ads, Meta Pixel, LinkedIn Insight Tag) are loaded only with your separate Marketing consent, to measure which ads lead to a booked call.",
        tr: "Reklam kampanyası yürütüldüğünde pazarlama etiketleri (Google Ads, Meta Pixel, LinkedIn Insight Tag) yalnızca ayrıca verdiğiniz Pazarlama izniyle, hangi reklamın görüşme randevusuna dönüştüğünü ölçmek için yüklenir.",
      },
      {
        en: "Without your consent, no request is sent to Google, Microsoft, Meta or LinkedIn. You can change or withdraw your choice at any time with “Cookie settings” at the bottom of every page; withdrawing deletes these cookies. Your choice is asked again after 12 months.",
        tr: "İzniniz olmadan Google, Microsoft, Meta veya LinkedIn'e hiçbir istek gönderilmez. Tercihinizi her sayfanın altındaki “Çerez ayarları” ile istediğiniz zaman değiştirebilir veya geri alabilirsiniz; geri aldığınızda bu çerezler silinir. Tercihiniz 12 ay sonra yeniden sorulur.",
      },
    ],
  },
  {
    id: "booking",
    title: { en: "Booking a call", tr: "Görüşme planladığınızda" },
    body: [
      {
        en: "Bookings are handled by Cal.com. When you book on the Book a call page or through an AI assistant, your name, email address, time zone and any notes you add are sent to Cal.com to create the booking and email you a confirmation. The meeting is added to my Google Calendar with a Google Meet link.",
        tr: "Randevular Cal.com üzerinden yönetilir. Görüşme planla sayfasından veya bir yapay zekâ asistanı üzerinden randevu aldığınızda adınız, e-posta adresiniz, saat diliminiz ve eklediğiniz notlar; randevuyu oluşturmak ve size onay e-postası göndermek için Cal.com'a iletilir. Görüşme, Google Meet linkiyle birlikte Google Takvimime eklenir.",
      },
      {
        en: "I use this information only to prepare for and hold the call and to follow up with you about it. It is never sold or shared for marketing.",
        tr: "Bu bilgileri yalnızca görüşmeye hazırlanmak, görüşmeyi yapmak ve sonrasında sizinle iletişime geçmek için kullanırım. Asla satılmaz veya pazarlama amacıyla paylaşılmaz.",
      },
    ],
  },
  {
    id: "ai-assistants",
    title: { en: "AI assistants (MCP server)", tr: "Yapay zekâ asistanları (MCP sunucusu)" },
    body: [
      {
        en: "If you connect https://huntayazerturk.com/mcp to an AI assistant such as ChatGPT, Claude or Gemini, the assistant sends requests to this server on your behalf. The server needs no account, does not store your conversations and keeps no personal data itself: profile and service information comes from this website, free times are read from Cal.com, and your name, email and notes are passed to Cal.com only when you ask to book a call.",
        tr: "https://huntayazerturk.com/mcp adresini ChatGPT, Claude veya Gemini gibi bir yapay zekâ asistanına bağlarsanız, asistan sizin adınıza bu sunucuya istek gönderir. Sunucu hesap gerektirmez, sohbetlerinizi saklamaz ve kendisi kişisel veri tutmaz: profil ve hizmet bilgileri bu siteden gelir, boş saatler Cal.com'dan okunur; adınız, e-postanız ve notlarınız yalnızca randevu almak istediğinizde Cal.com'a iletilir.",
      },
      {
        en: "Your use of the assistant itself is governed by that provider's own privacy policy.",
        tr: "Asistanın kendisini kullanımınız, ilgili sağlayıcının kendi gizlilik politikasına tabidir.",
      },
    ],
  },
  {
    id: "third-parties",
    title: { en: "Service providers", tr: "Hizmet sağlayıcılar" },
    body: [
      {
        en: "Cal.com (scheduling, https://cal.com/privacy), Google (Calendar, Meet and, with your consent, Analytics, https://policies.google.com/privacy) and Cloudflare (hosting and cookie-free Web Analytics, https://www.cloudflare.com/privacypolicy/) and, with your consent, Microsoft Clarity (https://privacy.microsoft.com/privacystatement). Each processes data under its own privacy policy.",
        tr: "Cal.com (randevu, https://cal.com/privacy), Google (Takvim, Meet ve izninizle Analytics, https://policies.google.com/privacy) ve Cloudflare (barındırma ve çerezsiz Web Analytics, https://www.cloudflare.com/privacypolicy/) ve izninizle Microsoft Clarity (https://privacy.microsoft.com/privacystatement). Her biri verileri kendi gizlilik politikasına göre işler.",
      },
    ],
  },
  {
    id: "rights",
    title: { en: "Retention and your rights", tr: "Saklama süresi ve haklarınız" },
    body: [
      {
        en: `Booking details are kept only as long as needed for our communication and any legal obligations. Under the GDPR and Turkey's KVKK you can ask to access, correct or delete your data at any time by emailing ${siteConfig.contactEmail}; you can also cancel or reschedule a booking with the links in your confirmation email.`,
        tr: `Randevu bilgileri yalnızca iletişimimiz ve olası yasal yükümlülükler için gerektiği süre boyunca saklanır. KVKK ve GDPR kapsamında verilerinize erişmeyi, düzeltilmesini veya silinmesini istediğiniz zaman ${siteConfig.contactEmail} adresine yazarak talep edebilirsiniz; randevunuzu onay e-postasındaki bağlantılarla iptal edebilir veya erteleyebilirsiniz.`,
      },
    ],
  },
  {
    id: "changes",
    title: { en: "Changes", tr: "Değişiklikler" },
    body: [
      {
        en: "If this policy changes, the updated version will be published on this page with a new date.",
        tr: "Bu politika değişirse güncel hâli yeni bir tarihle bu sayfada yayımlanır.",
      },
    ],
  },
];
