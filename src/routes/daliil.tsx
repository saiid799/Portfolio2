import { createFileRoute } from '@tanstack/react-router'
import { Shards } from '../components/Shards'
import { useI18n, type Lang } from '../i18n'

export const Route = createFileRoute('/daliil')({
  head: () => ({ meta: [{ title: 'Daliil case study — Ali Mahmoud Ali' }] }),
  component: Daliil,
})

// Numbers and causes come from Daliil's benchmark notes (bench/README.md in the Daliil repository).
type Copy = { back: string; title: string; lead: string; sections: [string, string][]; table: string[]; rows: string[]; try: string }

const copy: Record<Lang, Copy> = {
  en: {
    back: '← Back to the portfolio',
    title: 'Why did Daliil still get some matches wrong?',
    lead: 'Daliil answers one question for every payment: which invoice was it for? A wrong answer is worse than no answer, so I measured exactly that.',
    sections: [
      ['The problem', 'Merchants match bank, mobile-money and invoice records by hand. Names are spelled several ways, fees change the amount, and some money pays no invoice at all.'],
      ['The decision', 'No proof, no match. Daliil proposes a link, a strict checker re-tests the amounts and evidence, and anything uncertain goes to a person. It uses no AI API, so the data stays on the device.'],
      ['The test I did not trust', 'The first benchmark was too kind: random delays, random fees and no unrelated money coming in. I built a realistic version, and the system I had then made 7 wrong matches.'],
      ['The fixes', 'Learn each bank’s fee rule and the month’s exchange rate from links already proven, treat a different invoice number as evidence against a match, and recognise the same payer across the month.'],
      ['What is still wrong', 'Across both realistic sets 8 wrong matches remain: 4 customer advances that look like an invoice amount, 1 currency payment read as a fee, and 3 swaps between identical invoices of one customer, where no money changes.'],
      ['What I refused to do', 'Detecting the word “advance” would have improved the score. I wrote that word into the test data myself, so it would only be teaching to the test.'],
    ],
    table: ['Test (500 months each)', 'Found', 'Wrong'],
    rows: ['Standard', 'Standard, unseen', 'Realistic', 'Realistic, unseen'],
    try: 'Try Daliil ↗',
  },
  ar: {
    back: '→ العودة إلى الموقع',
    title: 'لماذا ما زال Daliil يخطئ في بعض المطابقات؟',
    lead: 'يجيب Daliil عن سؤال واحد لكل دفعة: لأي فاتورة كانت؟ الجواب الخاطئ أسوأ من عدم الجواب، لذلك قست هذا تحديداً.',
    sections: [
      ['المشكلة', 'يطابق التجار كشوف البنك والمحافظ والفواتير يدوياً. الأسماء تُكتب بعدة طرق، والرسوم تغيّر المبلغ، وبعض المال لا يسدد أي فاتورة.'],
      ['القرار', 'لا مطابقة بلا دليل. يقترح Daliil ربطاً، ثم يعيد مدقّق صارم فحص المبالغ والأدلة، وما فيه شك يذهب إلى إنسان. ولا يستخدم أي واجهة ذكاء اصطناعي، فتبقى البيانات على الجهاز.'],
      ['اختبار لم أثق به', 'كان المعيار الأول متساهلاً: تأخير ورسوم عشوائية ولا أموال دخيلة. بنيت نسخة واقعية، فأخطأ النظام وقتها 7 مرات.'],
      ['الإصلاحات', 'تعلّم قاعدة رسوم البنك وسعر صرف الشهر من الروابط المثبتة، واعتبار رقم فاتورة مختلف دليلاً ضد المطابقة، والتعرف على الدافع نفسه خلال الشهر.'],
      ['ما زال خاطئاً', 'بقيت 8 أخطاء في المجموعتين الواقعيتين: 4 دفعات مقدمة تشبه مبلغ فاتورة، ودفعة بعملة أخرى قُرئت رسوماً، و3 تبديلات بين فواتير متطابقة لعميل واحد لا يتغير فيها المال.'],
      ['ما رفضت فعله', 'رصد كلمة "دفعة مقدمة" كان سيرفع النتيجة، لكني أنا من كتب الكلمة في بيانات الاختبار، فسيكون ذلك تدريباً على الامتحان نفسه.'],
    ],
    table: ['الاختبار (500 شهر لكل منها)', 'المطابق', 'الخطأ'],
    rows: ['القياسي', 'القياسي غير المرئي', 'الواقعي', 'الواقعي غير المرئي'],
    try: 'جرّب Daliil ↗',
  },
  tr: {
    back: '← Portfolyoya dön',
    title: 'Daliil neden hâlâ bazı eşleştirmelerde yanılıyor?',
    lead: 'Daliil her ödeme için tek soruyu yanıtlar: hangi faturaya aitti? Yanlış cevap, cevapsızlıktan kötüdür; bu yüzden tam olarak bunu ölçtüm.',
    sections: [
      ['Sorun', 'Esnaf banka, mobil para ve fatura kayıtlarını elle eşleştiriyor. İsimler farklı yazılıyor, masraflar tutarı değiştiriyor, bazı paralar hiçbir faturayı ödemiyor.'],
      ['Karar', 'Kanıt yoksa eşleşme yok. Daliil bir bağ önerir, katı bir denetleyici tutarları ve kanıtı yeniden sınar, şüpheli olan insana gider. Yapay zekâ API’si yok; veri cihazda kalır.'],
      ['Güvenmediğim test', 'İlk kıyaslama fazla kolaydı: rastgele gecikme ve masraf, ilgisiz para yok. Gerçekçi bir sürüm kurdum ve o günkü sistem 7 yanlış eşleşme yaptı.'],
      ['Düzeltmeler', 'Banka masraf kuralını ve ayın kurunu kanıtlanmış bağlardan öğrenmek, farklı fatura numarasını karşı kanıt saymak, aynı ödeyeni ay boyunca tanımak.'],
      ['Hâlâ yanlış olan', 'İki gerçekçi sette 8 yanlış kaldı: fatura tutarına benzeyen 4 avans, masraf sanılan 1 döviz ödemesi ve aynı müşterinin özdeş faturaları arasında para değiştirmeyen 3 yer değiştirme.'],
      ['Yapmayı reddettiğim', '“Avans” kelimesini yakalamak skoru yükseltirdi. O kelimeyi test verisine ben yazdım; bu sınava çalışmak olurdu.'],
    ],
    table: ['Test (her biri 500 ay)', 'Bulunan', 'Yanlış'],
    rows: ['Standart', 'Standart, görülmemiş', 'Gerçekçi', 'Gerçekçi, görülmemiş'],
    try: 'Daliil’i dene ↗',
  },
  so: {
    back: '← Ku noqo bogga',
    title: 'Maxaa Daliil weli u khaldaa isu-aadinta qaarkood?',
    lead: 'Daliil wuxuu ka jawaabaa hal su’aal: lacagtani qaansheegtee ayay ahayd? Jawaab khaldan way ka daran tahay jawaab la’aan, sidaa darteed taas ayaan cabbiray.',
    sections: [
      ['Dhibaatada', 'Ganacsatadu gacanta ayay isugu aadiyaan diiwaannada bangiga, lacagta mobilka iyo qaansheegta. Magacyada siyaabo badan ayaa loo qoraa, khidmaduna way beddeshaa qaddarka.'],
      ['Go’aanka', 'Caddayn la’aan, isu-aadin ma jirto. Baare adag ayaa dib u hubiya, wixii shaki lehna qof ayaa go’aamiya. AI API ma jiro, xogtuna qalabka ayay ku hartaa.'],
      ['Tijaabadii aanan aaminin', 'Halbeegii hore aad buu u fududaa. Waxaan dhisay mid xaqiiqada u dhow, nidaamkiina 7 jeer ayuu khaldamay.'],
      ['Hagaajinta', 'In laga barto khidmadda bangiga iyo sarifka bisha xiriirrada la caddeeyay, lambar qaansheeg oo kale oo loo qaato caddayn ka soo horjeedda, iyo in la aqoonsado isla bixiyaha.'],
      ['Waxa weli khaldan', '8 khalad ayaa haray labada qaybood: 4 lacag hormaris ah, 1 lacag shisheeye oo loo qaatay khidmad, iyo 3 isweydaarsi qaansheegyo isku mid ah oo aan lacag beddelin.'],
      ['Waxaan diiday', 'In la raadiyo erayga “hormaris” natiijada way kordhin lahayd, laakiin anigaa erayga ku qoray xogta tijaabada.'],
    ],
    table: ['Tijaabo (500 bilood mid kasta)', 'La helay', 'Khalad'],
    rows: ['Caadi', 'Caadi, aan la arag', 'Xaqiiqo', 'Xaqiiqo, aan la arag'],
    try: 'Tijaabi Daliil ↗',
  },
}

const numbers = [['87.9%', '0'], ['87.6%', '0'], ['89.5%', '3'], ['88.5%', '5']]

function Daliil() {
  const { lang } = useI18n()
  const c = copy[lang]
  return (
    <main className="grain section-pad mx-auto max-w-3xl py-12 sm:py-20">
      <div aria-hidden className="backdrop">
        <Shards />
      </div>
      <a href="/#work" className="glass inline-block rounded-full px-5 py-2 text-sm text-acid no-underline">{c.back}</a>
      <h1 className="display mt-8 text-[clamp(2rem,6vw,3.6rem)] leading-[1.1]">{c.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-paper/85">{c.lead}</p>
      <div className="facet facet-still mt-10 rounded-3xl border border-white/10 bg-ink-2/50 p-4 sm:p-6">
      <table className="w-full border-collapse text-sm sm:text-base">
        <thead>
          <tr className="text-mute">
            {c.table.map((h) => (
              <th key={h} className="border-b border-white/20 py-2 text-start font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {numbers.map(([found, wrong], i) => (
            <tr key={i}>
              <td className="border-b border-white/10 py-3">{c.rows[i]}</td>
              <td className="border-b border-white/10 py-3" dir="ltr">{found}</td>
              <td className="border-b border-white/10 py-3 font-semibold text-acid">{wrong}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      {c.sections.map(([h, p]) => (
        <section key={h} className="facet mt-5 rounded-3xl border border-white/10 bg-ink-2/40 p-5 sm:p-7">
          <h2 className="display text-2xl text-acid">{h}</h2>
          <p className="mt-3 text-lg leading-relaxed text-paper/85">{p}</p>
        </section>
      ))}
      <a href="https://daliil.mahmet5ahmet55.workers.dev/" target="_blank" rel="noopener noreferrer" className="mt-12 inline-block rounded-full bg-acid px-7 py-3.5 font-semibold text-ink no-underline">
        {c.try}
      </a>
    </main>
  )
}
