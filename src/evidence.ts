import type { Lang } from './i18n'

/**
 * Words for the dot scene and the live receipt. Sources of the numbers:
 * 500 / 0 / 8 → Daliil's benchmark notes (see routes/daliil.tsx), 685 = 446 vulnerable + 239 clean → mcp-vulnbench README.
 */
type Copy = {
  steps: { title: string; text: string; link: string }[]
  receipt: {
    eyebrow: string; a: string; b: string; intro: string; title: string
    shown: string; size: string; outside: string; jump: string; smooth: string
    good: string; slow: string; unknown: string; again: string; measuring: string
  }
  settings: { open: string; language: string; motion: string; play: string }
}

export const evidence: Record<Lang, Copy> = {
  en: {
    steps: [
      { title: 'made-up months of payments', text: 'My money tool Daliil was tested on these first. One dot is one month.', link: 'Read the test' },
      { title: 'wrong matches on the standard tests', text: 'On the harder, realistic tests it still got 8 wrong. I publish those too.', link: 'See what went wrong' },
      { title: 'public security test cases', text: 'One dot is one case. Blue dots have a known hole, lime dots are clean. A good scanner can tell them apart.', link: 'Open the tests' },
      { title: 'That is how I work.', text: 'Build it, try to break it, then show the proof.', link: 'Now check this page' },
    ],
    receipt: {
      eyebrow: 'Check this page', a: 'Don’t trust me. ', b: 'Measure it.',
      intro: 'This receipt was just made on your own device. Nothing is sent anywhere.', title: 'Receipt for this visit',
      shown: 'Main content appeared after', size: 'Downloaded so far', outside: 'Requests to other companies', jump: 'Layout jump score', smooth: 'Smoothness right now',
      good: 'Fast and steady. Measured, not claimed.', slow: 'Not my best result. I show it anyway.', unknown: 'not shared', again: 'Measure again', measuring: 'Measuring…',
    },
    settings: { open: 'Settings', language: 'Language', motion: 'Animation', play: 'Bring it to life' },
  },
  ar: {
    steps: [
      { title: 'شهر مُختلَق من المدفوعات', text: 'اختبرت أداتي المالية دليل على هذه البيانات أولاً. كل نقطة تمثّل شهراً.', link: 'اقرأ الاختبار' },
      { title: 'مطابقات خاطئة في الاختبارات القياسية', text: 'في الاختبارات الأصعب والأقرب إلى الواقع أخطأت 8 مرات. وأنشر هذا أيضاً.', link: 'شاهد أين أخطأت' },
      { title: 'حالة اختبار أمنية علنية', text: 'كل نقطة تمثّل حالة. الزرقاء فيها ثغرة معروفة، والليمونية سليمة. الفاحص الجيد يفرّق بينها.', link: 'افتح الاختبارات' },
      { title: 'هكذا أعمل.', text: 'أبني، ثم أحاول أن أكسر ما بنيت، ثم أعرض الدليل.', link: 'افحص هذه الصفحة الآن' },
    ],
    receipt: {
      eyebrow: 'افحص هذه الصفحة', a: 'لا تصدّقني. ', b: 'قِس بنفسك.',
      intro: 'صدر هذا الإيصال الآن من جهازك أنت. لا يُرسل أي شيء إلى أي مكان.', title: 'إيصال هذه الزيارة',
      shown: 'ظهر المحتوى الرئيسي بعد', size: 'حجم ما تم تنزيله', outside: 'طلبات إلى شركات أخرى', jump: 'درجة اهتزاز الصفحة', smooth: 'السلاسة الآن',
      good: 'سريعة وثابتة. مقاسة لا مُدّعاة.', slow: 'ليست أفضل نتائجي، وأعرضها كما هي.', unknown: 'غير متاح', again: 'قِس مرة أخرى', measuring: 'جارٍ القياس…',
    },
    settings: { open: 'الإعدادات', language: 'اللغة', motion: 'الحركة', play: 'شغّل الحركة' },
  },
  tr: {
    steps: [
      { title: 'aylık uydurma ödeme verisi', text: 'Para aracım Daliil önce bunlarla test edildi. Her nokta bir ay.', link: 'Testi oku' },
      { title: 'yanlış eşleşme, standart testlerde', text: 'Daha zor ve gerçekçi testlerde ise 8 kez yanıldı. Onları da yayımlıyorum.', link: 'Nerede yanıldığını gör' },
      { title: 'herkese açık güvenlik testi', text: 'Her nokta bir test. Mavi noktalarda bilinen bir açık var, limon renkliler temiz. İyi bir tarayıcı farkı görür.', link: 'Testleri aç' },
      { title: 'Ben böyle çalışırım.', text: 'Yaparım, bozmaya çalışırım, sonra kanıtını gösteririm.', link: 'Şimdi bu sayfayı test et' },
    ],
    receipt: {
      eyebrow: 'Bu sayfayı test et', a: 'Bana güvenme. ', b: 'Kendin ölç.',
      intro: 'Bu fiş az önce senin cihazında oluşturuldu. Hiçbir yere veri gönderilmez.', title: 'Bu ziyaretin fişi',
      shown: 'Ana içeriğin görünme süresi', size: 'Şu ana kadar indirilen', outside: 'Başka şirketlere giden istek', jump: 'Sayfa kayma puanı', smooth: 'Şu anki akıcılık',
      good: 'Hızlı ve sabit. İddia değil, ölçüm.', slow: 'En iyi sonucum değil. Yine de gösteriyorum.', unknown: 'paylaşılmıyor', again: 'Yeniden ölç', measuring: 'Ölçülüyor…',
    },
    settings: { open: 'Ayarlar', language: 'Dil', motion: 'Animasyon', play: 'Canlandır' },
  },
  so: {
    steps: [
      { title: 'bilood oo lacag-bixin la sameeyay', text: 'Qalabkayga lacagta ee Daliil marka hore kuwan ayaa lagu tijaabiyay. Dhibic kastaa waa hal bil.', link: 'Akhri tijaabada' },
      { title: 'isku-aadin khaldan, tijaabooyinka caadiga ah', text: 'Tijaabooyinka ka adag ee xaqiiqada u dhow 8 jeer ayuu khaldamay. Kuwaasna waan daabacaa.', link: 'Eeg meesha uu ku khaldamay' },
      { title: 'kiis oo tijaabo amni oo furan', text: 'Dhibic kastaa waa hal kiis. Buluuggu wuxuu leeyahay dalool la yaqaan, liinta-midabka ahi waa nadiif.', link: 'Fur tijaabooyinka' },
      { title: 'Sidaas ayaan u shaqeeyaa.', text: 'Waan dhisaa, waan isku dayaa inaan jebiyo, kadib caddaynta ayaan tusaa.', link: 'Hadda hubi boggan' },
    ],
    receipt: {
      eyebrow: 'Hubi boggan', a: 'Ha i aaminin. ', b: 'Adigu cabbir.',
      intro: 'Rasiidkan hadda ayaa lagu sameeyay qalabkaaga. Waxba meelna looma dirin.', title: 'Rasiidka booqashadan',
      shown: 'Nuxurka weyni wuxuu soo muuqday kadib', size: 'Inta la soo dejiyay', outside: 'Codsiyo loo diray shirkado kale', jump: 'Dhibcaha dhaqaaqa bogga', smooth: 'Jilicsanaanta hadda',
      good: 'Degdeg iyo xasilloon. Waa la cabbiray.', slow: 'Ma aha natiijadaydii ugu fiicnayd. Haddana waan tusayaa.', unknown: 'lama wadaagin', again: 'Mar kale cabbir', measuring: 'Waa la cabbirayaa…',
    },
    settings: { open: 'Dejinta', language: 'Luqadda', motion: 'Dhaqaaqa', play: 'Dhaqaaji' },
  },
}
