import type { NewsPost } from "@/lib/types";

/**
 * Week of 28 Dec 2026: written from real Google searches (Search Console snapshot of 26 Dec) —
 * "50 kva diesel generator" / "50 kw diesel generator", "server room generator system" / "generator for server room",
 * "diesel generator uae" / "diesel generator dubai" / "diesel generator supplier in uae".
 * Extra, 26 Dec: "2000 kva generator" (Google was showing the Cummins 20–500 kVA and 2500 kVA pages for it).
 */
export const newsPart10: NewsPost[] = [
  {
    slug: "50-kva-diesel-generator-guide",
    title_en: "50 kVA Diesel Generator: Specifications, Models, Dimensions and Fuel Use",
    title_ar: "مولد ديزل 50 ك.ف.أ: المواصفات والموديلات والأبعاد واستهلاك الوقود",
    meta_title_en: "50 kVA Diesel Generator: Specs, Models & Fuel Use | 4U",
    meta_title_ar: "مولد ديزل 50 كيلو فولت أمبير: المواصفات والموديلات | فور يو",
    excerpt_en:
      "50 kVA diesel generator guide: kW and amps, Baudouin, Lister Petter and Cummins models, canopy size and weight, fuel use per hour and what a 50 kW load needs.",
    excerpt_ar:
      "دليل مولد ديزل 50 ك.ف.أ: الكيلوواط والأمبير، موديلات بودوان وليستر بيتر وكمنز، أبعاد الكانوبي ووزنه، استهلاك الوقود بالساعة، وما يحتاجه حمل 50 كيلوواط.",
    cover_image: "/images/products/cummins-diesel-generator-4u.webp",
    published_at: "2026-12-28T06:00:00Z",
    is_published: true,
    body_en: `A 50 kVA diesel generator is the workhorse of small commercial sites in the UAE: a supermarket, a clinic, a small office building, a workshop or a large villa with full AC. Here is what a 50 kVA set delivers, which engines we build it with and how it compares with a "50 kW" generator.

## 50 kVA diesel generator in kW and amps

At the standard **0.8 power factor**, 50 kVA gives **40 kW**. Our 50 kVA sets are **50 kVA prime / 55 kVA standby** (44 kW standby).

| Rating | Power | Full-load current at 400 V |
| --- | --- | --- |
| 50 kVA prime | 40 kW | about 72 A |
| 55 kVA standby | 44 kW | about 79 A |

That current needs a **100 A** breaker and an [ATS panel from the 63–400 A range](/en/products/ats-panel-63a-400a). In practice a 50 kVA set carries about 32 kW continuously with headroom for motor starting and Gulf heat, around thirteen 2-ton split AC units or the same load in lighting, cold rooms, pumps and equipment. Our chart of [standard generator sizes kva](/en/generators/sizes) shows the steps either side.

## 50 kW diesel generator: not the same as 50 kVA

A load list that says **50 kW** needs 50 ÷ 0.8 = **62.5 kVA**. That is a [60 kVA generator](/en/generators/60-kva) (60 kVA prime / 66 kVA standby) or the next size up, not a 50 kVA set. Mixing up kW and kVA is a common sizing mistake.

## 50 kVA generator models

All of these run at 1500 rpm with a Deep Sea DSE4520 MKII auto-start controller and a 4U · Leroy-Somer | Stamford alternator:

| Model | Prime / standby | Engine | Cylinders / size |
| --- | --- | --- | --- |
| [4U-B50](/en/models/4u-b50) | 50 / 55 kVA | Baudouin 4M06G10D0/S (turbo, charge-cooled, electronic) | 4, 2.3 L |
| [4U-L50](/en/models/4u-l50) | 50 / 55 kVA | Lister Petter SA435G1 (turbo, electronic) | 4, 3.5 L |
| [4U-L50B](/en/models/4u-l50b) | 50 / 55 kVA | Lister Petter LP443G1 (turbo, electronic) | 4, 4.3 L |
| [4U-C53](/en/models/4u-c53) | 53 / 60 kVA | Cummins 4BTAA3.3-G15 (turbo, charge-cooled) | 4, 3.3 L |
| [4U-P45](/en/models/4u-p45) | 45 / 50 kVA | Perkins 1103A-33TG1 (turbo) | 3, 3.3 L |

The Perkins 4U-P45 is a 50 kVA **standby** set. For continuous running at 50 kVA, choose a 50 kVA prime model. Both Lister Petter sets are rated for 52 °C ambient and the Cummins set for 50 °C.

## 50 kVA generator dimensions and weight

| Silent canopy | Length × width × height | Weight | Base tank |
| --- | --- | --- | --- |
| Baudouin 4U-B50 | 2,200 × 980 × 1,550 mm | 1,220 kg | 150 L |
| Lister Petter 4U-L50 | 2,307 × 1,044 × 1,415 mm | on request | 198 L |
| Cummins 4U-C53, Lister Petter 4U-L50B | 2,977 × 1,155 × 1,695 mm | on request | 269 L |

As an open set the Baudouin 4U-B50 measures 1,700 × 700 × 1,310 mm and weighs 880 kg. Its canopy is rated at 69 dB(A) at 7 m. Plan a level concrete base, space for airflow and service, and access for a forklift or small crane.

## Fuel consumption of a 50 kVA diesel generator

From our datasheets, at 75% load:

- **Baudouin 4U-B50:** about **8.9 L/h** (11.9 L/h at full prime load).
- **Lister Petter 4U-L50:** about **9.4 L/h** (12.3 L/h at full prime load).
- **Cummins 4U-C53:** about **10 L/h** (13 L/h at full prime load).

With their base tanks these sets run roughly 17 to 27 hours at 75% load before refuelling. For other sizes, see the [generator consumption per hour](/en/news/generator-fuel-consumption-chart) chart.

## Where a 50 kVA generator fits

- **Supermarkets, clinics and small offices:** lighting, IT, cold rooms and most of the cooling.
- **Large villas:** whole-house backup with full AC. If you are comparing [whole house generator cost](/en/news/generator-price-uae-cost-factors), our price guide explains each factor.
- **Workshops and sites:** compressors, welding sets and site cabins.

## Order a 50 kVA diesel generator

Every set comes with a Deep Sea controller, a 4U · Leroy-Somer | Stamford alternator and a 12-month / 1,000-hour warranty. See all [50 kva diesel generator](/en/generators/50-kva) models and request a quote, or send your load list on WhatsApp and we will confirm the right size.`,
    body_ar: `مولد الديزل 50 ك.ف.أ هو المولد العملي للمواقع التجارية الصغيرة في الإمارات: سوبرماركت، أو عيادة، أو مبنى مكاتب صغير، أو ورشة، أو فيلا كبيرة بتكييف كامل. نوضح هنا ما يعطيه مولد 50 ك.ف.أ، والمحركات التي نجهزه بها، والفرق بينه وبين مولد "50 كيلوواط".

## مولد ديزل 50 ك.ف.أ بالكيلوواط والأمبير

عند **معامل القدرة القياسي 0.8** يعطي مولد 50 ك.ف.أ **40 كيلوواط**. ومولدات 50 ك.ف.أ لدينا قدرتها **50 ك.ف.أ Prime و55 ك.ف.أ Standby** (44 كيلوواط احتياطي).

| القدرة | الكيلوواط | تيار الحمل الكامل على 400 فولت |
| --- | --- | --- |
| 50 ك.ف.أ Prime | 40 ك.و | حوالي 72 أمبير |
| 55 ك.ف.أ Standby | 44 ك.و | حوالي 79 أمبير |

هذا التيار يحتاج قاطعاً **100 أمبير** و[لوحة ATS من فئة 63–400 أمبير](/ar/products/ats-panel-63a-400a). وعملياً يحمل مولد 50 ك.ف.أ نحو 32 كيلوواط بشكل مستمر مع هامش لبدء المحركات وحرارة الخليج، أي ما يقارب ثلاث عشرة وحدة تكييف سبليت 2 طن، أو ما يعادلها من إنارة وغرف تبريد ومضخات ومعدات. ويعرض جدول [أحجام المولدات القياسية بالكيلو فولت أمبير](/ar/generators/sizes) المقاسات الأقرب.

## مولد ديزل 50 كيلوواط ليس مثل 50 ك.ف.أ

إذا كانت قائمة الأحمال **50 كيلوواط**، فأنت تحتاج 50 ÷ 0.8 = **62.5 ك.ف.أ**، أي [مولد 60 ك.ف.أ](/ar/generators/60-kva) (60 ك.ف.أ Prime و66 ك.ف.أ Standby) أو المقاس الأكبر، وليس مولد 50 ك.ف.أ. والخلط بين الكيلوواط والكيلو فولت أمبير خطأ شائع في اختيار المقاس.

## موديلات مولد 50 ك.ف.أ

كلها تعمل على 1500 لفة في الدقيقة، مع وحدة تحكم Deep Sea DSE4520 MKII للتشغيل التلقائي ومولد تيار 4U · Leroy-Somer | Stamford:

| الموديل | Prime / Standby | المحرك | الأسطوانات / السعة |
| --- | --- | --- | --- |
| [4U-B50](/ar/models/4u-b50) | 50 / 55 ك.ف.أ | بودوان 4M06G10D0/S (توربو مع تبريد هواء الشحن، إلكتروني) | 4، 2.3 لتر |
| [4U-L50](/ar/models/4u-l50) | 50 / 55 ك.ف.أ | ليستر بيتر SA435G1 (توربو، إلكتروني) | 4، 3.5 لتر |
| [4U-L50B](/ar/models/4u-l50b) | 50 / 55 ك.ف.أ | ليستر بيتر LP443G1 (توربو، إلكتروني) | 4، 4.3 لتر |
| [4U-C53](/ar/models/4u-c53) | 53 / 60 ك.ف.أ | كمنز 4BTAA3.3-G15 (توربو مع تبريد هواء الشحن) | 4، 3.3 لتر |
| [4U-P45](/ar/models/4u-p45) | 45 / 50 ك.ف.أ | بيركنز 1103A-33TG1 (توربو) | 3، 3.3 لتر |

مولد بيركنز 4U-P45 قدرته 50 ك.ف.أ **احتياطي (Standby)** فقط. وللتشغيل المستمر على 50 ك.ف.أ اختر موديلاً قدرته 50 ك.ف.أ Prime. ومولدا ليستر بيتر مصنفان للعمل في حرارة محيطة حتى 52 درجة، ومولد كمنز حتى 50 درجة.

## أبعاد ووزن مولد 50 ك.ف.أ

| الكانوبي الصامت | الطول × العرض × الارتفاع | الوزن | الخزان القاعدي |
| --- | --- | --- | --- |
| بودوان 4U-B50 | 2,200 × 980 × 1,550 مم | 1,220 كجم | 150 لتراً |
| ليستر بيتر 4U-L50 | 2,307 × 1,044 × 1,415 مم | حسب الطلب | 198 لتراً |
| كمنز 4U-C53 وليستر بيتر 4U-L50B | 2,977 × 1,155 × 1,695 مم | حسب الطلب | 269 لتراً |

وكمولد مفتوح تبلغ أبعاد بودوان 4U-B50 نحو 1,700 × 700 × 1,310 مم بوزن 880 كجم، ومستوى صوت الكانوبي 69 ديسيبل على بعد 7 أمتار. جهّز قاعدة خرسانية مستوية، ومساحة لدخول الهواء والصيانة، ومدخلاً لرافعة شوكية أو رافعة صغيرة.

## استهلاك الوقود لمولد ديزل 50 ك.ف.أ

حسب الداتاشيت لدينا، عند حمل 75%:

- **بودوان 4U-B50:** حوالي **8.9 لتر/ساعة** (11.9 لتر/ساعة عند الحمل الأساسي الكامل).
- **ليستر بيتر 4U-L50:** حوالي **9.4 لتر/ساعة** (12.3 لتر/ساعة عند الحمل الأساسي الكامل).
- **كمنز 4U-C53:** حوالي **10 لتر/ساعة** (13 لتر/ساعة عند الحمل الأساسي الكامل).

ومع خزاناتها القاعدية تعمل هذه المولدات من 17 إلى 27 ساعة تقريباً عند حمل 75% قبل إعادة التزود بالوقود. وللمقاسات الأخرى راجع [جدول استهلاك المولد في الساعة](/ar/news/generator-fuel-consumption-chart).

## أين يناسب مولد 50 ك.ف.أ

- **السوبرماركت والعيادات والمكاتب الصغيرة:** الإنارة وتقنية المعلومات وغرف التبريد وأغلب التكييف.
- **الفلل الكبيرة:** تشغيل احتياطي للمنزل كاملاً مع التكييف. وإذا كنت تقارن [تكلفة مولد للمنزل كاملاً](/ar/news/generator-price-uae-cost-factors)، فدليل الأسعار يشرح كل عامل.
- **الورش والمواقع:** الضواغط وماكينات اللحام وكبائن المواقع.

## اطلب مولد ديزل 50 ك.ف.أ

كل مولد يأتي مع وحدة تحكم Deep Sea ومولد تيار 4U · Leroy-Somer | Stamford وضمان 12 شهراً أو 1,000 ساعة. اطلع على كل موديلات [مولد ديزل 50 ك.ف.أ](/ar/generators/50-kva) واطلب عرض سعر، أو أرسل قائمة الأحمال على الواتساب وسنؤكد لك المقاس المناسب.`,
  },
  {
    slug: "generator-for-server-room",
    title_en: "Generator for Server Room: Sizing, UPS, ATS and Redundancy",
    title_ar: "مولد لغرفة الخوادم: اختيار الحجم ونظام UPS ولوحة ATS والاحتياطية",
    meta_title_en: "Generator for Server Room: Sizing, UPS & ATS | 4U Power",
    meta_title_ar: "مولد لغرفة الخوادم: الحجم ونظام UPS ولوحة ATS | فور يو",
    excerpt_en:
      "Generator for server room guide: how to size a generator for a UPS, why the alternator matters, ATS transfer, N+1 redundancy, cooling load and monthly testing.",
    excerpt_ar:
      "دليل مولد غرفة الخوادم: كيف تختار حجم المولد مع نظام UPS، ولماذا يهم مولد التيار، والتحويل بلوحة ATS، والاحتياطية N+1، وحمل التبريد والاختبار الشهري.",
    cover_image: "/images/products/synchronizing-panel-4u.webp",
    published_at: "2026-12-29T06:00:00Z",
    is_published: true,
    body_en: `A server room has two power problems: the first seconds after the grid drops, and the hours after that. The UPS covers the first; the generator covers the second. Getting the generator system right means sizing it for the UPS and the cooling, not just the IT load.

## How a server room generator system works

1. The grid fails. The **UPS** carries the IT load from its batteries instantly.
2. The generator's AMF controller starts the set, and the [ATS panel](/en/products/ats-panel-63a-400a) transfers the load. Power is back in **5–15 seconds**.
3. The generator now feeds the UPS (which recharges its batteries) and the cooling.
4. When the grid returns and is stable, the ATS transfers back and the set runs down to cool off.

The UPS only has to bridge the seconds before transfer. The generator has to carry the whole room for as long as the outage lasts.

## How to size a generator for a server room

**Rule of thumb: the generator is 1.5–2× the UPS rating**, depending on the rectifier type and the battery recharge current. UPS rectifiers draw a distorted (non-linear) current, so the alternator must be sized for harmonics, not just kW.

| UPS rating | Generator for the UPS alone |
| --- | --- |
| 10 kVA | about 15–20 kVA |
| 20 kVA | about 30–40 kVA |
| 40 kVA | about 60–80 kVA |
| 80 kVA | about 120–160 kVA |

Then **add the cooling**: the server room AC (or CRAC units) must run on the generator too, or the room overheats within minutes even if the servers stay up. Add lighting, access control and fire systems that are on the same board. Our list of [generator sizes in kva](/en/generators/sizes) shows the standard steps, and the [30 kva generator specifications](/en/generators/30-kva) page is a typical fit for a 20 kVA UPS without its cooling. Send us the UPS datasheet and we size the set exactly.

## Why the alternator matters

With non-linear UPS loads, an alternator sized only on kW runs hotter and its voltage waveform distorts. That is why server room sets often take a larger alternator frame than a building with the same kW. Every set we build has a 4U · Leroy-Somer | Stamford alternator and a Deep Sea controller, and we pick the frame for the UPS.

## Redundancy: N+1 and synchronising

For a single server room, one generator with a good ATS is common. When downtime is not acceptable:

- **N+1:** two or more sets share the load through a [generator synchronizing panel](/en/products/generator-synchronizing-panel), with one spare. If a set fails or is in service, the others carry the room.
- **Maintenance bypass:** a clear bypass so the ATS or a set can be serviced without a shutdown.

Edge data centres usually start at N+1. Critical buildings like a [generator for hospital](/en/news/generator-for-hospitals-clinics-uae) use the same logic.

## Remote and telecom sites

Unmanned rooms and telecom shelters need long fuel autonomy, remote monitoring and fewer engine hours. A [hybrid battery generator](/en/products/hybrid-battery-generator-20-200kva) runs mostly on batteries and starts the engine only to recharge, which cuts fuel and service visits.

## Testing: the step most sites skip

A standby set that never runs on load is the one that fails on the day. Run it monthly, transfer real load through the ATS at least quarterly, and test at full load once a year. Our guides to [load bank testing](/en/news/generator-load-bank-testing) and the [maintenance checklist](/en/news/generator-maintenance-checklist-gulf) cover how.

## Get a server room generator quote

Send the UPS model and rating, the cooling load, the room's board details and whether you need N+1. We will propose the set, the alternator frame, the ATS and the sync panel if needed. See our [data centre and telecom generators](/en/industries/data-centres-telecom) or message us on WhatsApp.`,
    body_ar: `غرفة الخوادم لها مشكلتان في الكهرباء: الثواني الأولى بعد انقطاع الشبكة، والساعات التي تليها. نظام UPS يغطي الأولى، والمولد يغطي الثانية. واختيار نظام المولد الصحيح يعني أن تحسب حجمه على أساس الـ UPS والتبريد، لا حمل أجهزة تقنية المعلومات فقط.

## كيف يعمل نظام المولد في غرفة الخوادم

1. تنقطع الشبكة، فيحمل **نظام UPS** أجهزة تقنية المعلومات من بطارياته فوراً.
2. تشغّل وحدة تحكم AMF المولد، وتنقل [لوحة ATS](/ar/products/ats-panel-63a-400a) الحمل إليه، فتعود الكهرباء خلال **5–15 ثانية**.
3. يغذي المولد الآن نظام UPS (الذي يعيد شحن بطارياته) والتبريد.
4. عند عودة الشبكة واستقرارها، تعيد لوحة ATS الحمل إليها ويعمل المولد قليلاً بلا حمل ليبرد.

نظام UPS يحتاج فقط إلى تغطية الثواني التي تسبق التحويل، أما المولد فيحمل الغرفة كلها طوال فترة الانقطاع.

## كيف تختار حجم مولد غرفة الخوادم

**القاعدة التقريبية: المولد من 1.5 إلى 2 ضعف قدرة نظام UPS**، حسب نوع المقوّم وتيار شحن البطاريات. فمقوّمات UPS تسحب تياراً مشوّهاً (حملاً غير خطي)، لذلك يجب اختيار مولد التيار بما يتحمل التوافقيات، لا حسب الكيلوواط فقط.

| قدرة UPS | المولد للـ UPS وحده |
| --- | --- |
| 10 ك.ف.أ | حوالي 15–20 ك.ف.أ |
| 20 ك.ف.أ | حوالي 30–40 ك.ف.أ |
| 40 ك.ف.أ | حوالي 60–80 ك.ف.أ |
| 80 ك.ف.أ | حوالي 120–160 ك.ف.أ |

ثم **أضف التبريد**: يجب أن يعمل تكييف غرفة الخوادم (أو وحدات CRAC) على المولد أيضاً، وإلا ترتفع حرارة الغرفة خلال دقائق حتى لو بقيت الخوادم تعمل. وأضف الإنارة وأنظمة التحكم بالدخول والحريق الموجودة على نفس اللوحة. وتعرض قائمة [أحجام المولدات بالكيلو فولت أمبير](/ar/generators/sizes) المقاسات القياسية، وصفحة [مواصفات مولد 30 ك.ف.أ](/ar/generators/30-kva) مثال معتاد لنظام UPS بقدرة 20 ك.ف.أ دون التبريد. أرسل لنا النشرة الفنية لنظام UPS ونحدد حجم المولد بدقة.

## لماذا يهم مولد التيار

مع أحمال UPS غير الخطية، مولد التيار المختار على أساس الكيلوواط فقط يسخن أكثر ويتشوه شكل موجة الجهد. لذلك تأخذ مولدات غرف الخوادم غالباً إطار مولد تيار أكبر من مبنى له نفس الكيلوواط. وكل مولد نجهزه يأتي بمولد تيار 4U · Leroy-Somer | Stamford ووحدة تحكم Deep Sea، ونختار الإطار حسب نظام UPS.

## الاحتياطية: N+1 والتزامن

لغرفة خوادم واحدة، الشائع مولد واحد مع لوحة ATS جيدة. وعندما لا يُقبل أي توقف:

- **N+1:** مولدان أو أكثر يتقاسمون الحمل عبر [لوحة تزامن المولدات](/ar/products/generator-synchronizing-panel) مع مولد احتياطي. فإذا تعطل مولد أو كان في الصيانة، تحمل البقية الغرفة.
- **طريق تجاوز للصيانة:** تجاوز واضح لصيانة لوحة ATS أو أحد المولدات دون فصل الكهرباء.

مراكز البيانات الطرفية تبدأ عادة من N+1، والمباني الحرجة مثل [مولدات المستشفيات](/ar/news/generator-for-hospitals-clinics-uae) تتبع نفس المنطق.

## المواقع النائية ومحطات الاتصالات

الغرف غير المأهولة ومحطات الاتصالات تحتاج إلى استقلالية وقود طويلة ومراقبة عن بُعد وساعات تشغيل أقل للمحرك. و[المولد الهجين بالبطاريات](/ar/products/hybrid-battery-generator-20-200kva) يعمل غالباً على البطاريات ويشغّل المحرك فقط لإعادة الشحن، فتنخفض زيارات التزود بالوقود والصيانة.

## الاختبار: الخطوة التي تتجاهلها أغلب المواقع

المولد الاحتياطي الذي لا يعمل على حمل أبداً هو الذي يتعطل يوم الحاجة. شغّله شهرياً، وانقل حملاً حقيقياً عبر لوحة ATS كل ثلاثة أشهر على الأقل، واختبره على الحمل الكامل مرة في السنة. ويشرح دليلا [اختبار المولد ببنك الأحمال](/ar/news/generator-load-bank-testing) و[قائمة صيانة المولد](/ar/news/generator-maintenance-checklist-gulf) كيف تفعل ذلك.

## اطلب عرض سعر لمولد غرفة الخوادم

أرسل موديل نظام UPS وقدرته، وحمل التبريد، وتفاصيل لوحة الغرفة، وهل تحتاج N+1. وسنقترح المولد وإطار مولد التيار ولوحة ATS ولوحة التزامن إن لزم. اطلع على [مولدات مراكز البيانات والاتصالات](/ar/industries/data-centres-telecom) أو راسلنا على الواتساب.`,
  },
  {
    slug: "diesel-generator-uae-choosing-a-supplier",
    title_en: "Diesel Generator UAE: How to Choose a Generator Supplier",
    title_ar: "مولدات ديزل في الإمارات: كيف تختار مورد المولدات المناسب",
    meta_title_en: "Diesel Generator UAE: How to Choose a Supplier | 4U Power",
    meta_title_ar: "مولدات ديزل في الإمارات: كيف تختار المورد | فور يو باور",
    excerpt_en:
      "Buying a diesel generator in the UAE? Ten checks before you choose a supplier: licence, prime vs standby ratings, alternator, ATS, 50 °C rating and warranty.",
    excerpt_ar:
      "تشتري مولد ديزل في الإمارات؟ عشر نقاط تتحقق منها قبل اختيار المورد: الترخيص، قدرة Prime وStandby، مولد التيار، لوحة ATS، العمل في 50 درجة، الضمان والصيانة.",
    cover_image: "/images/products/perkins-diesel-generator-4u.webp",
    published_at: "2026-12-31T06:00:00Z",
    is_published: true,
    body_en: `Search "diesel generator UAE" and you get dozens of suppliers with similar photos and similar promises. The difference shows up later: in the rating you actually get on site in August, in who answers when the set does not start, and in what the warranty really covers. Here are the checks that separate them.

## 1. A licence you can verify

A supplier should give you its trade licence number and the authority that issued it, and both should be checkable. We are **4U Power Generation (FZC)**, licensed in SAIF Zone, Sharjah, under **licence No. 23919**, trading power generation, transmission and distribution equipment.

## 2. A real datasheet with prime and standby ratings

A quote that says only "100 kVA" is not enough. Ask for the **prime** rating (continuous running) and the **standby** rating (emergency only), the engine model, fuel use at 50 / 75 / 100% load, dimensions, weight and tank size. Our model codes follow the prime rating, and every model has a datasheet on its page. If you are not sure what size you need, start with the [standard generator sizes kva](/en/generators/sizes) chart.

## 3. The engine, named

"Diesel engine" is not a specification. Ask for the make and model: we build sets on Perkins, Cummins, Baudouin, Kubota and Lister Petter engines from 10 to 2500 kVA, so you can compare them side by side. Our [engine brand comparison](/en/news/perkins-vs-cummins-vs-kubota-engine-brand-uae) explains the trade-offs.

## 4. The alternator, named

The alternator decides voltage quality and motor-starting ability. Ask for its make and frame. Ours are 4U · Leroy-Somer | Stamford, with the frame on the datasheet.

## 5. Rated for Gulf heat

A set that gives full output in a European catalogue may not in a Sharjah yard at 50 °C. Ask what ambient the radiator and canopy are rated for, and what output you will get on your site. Our sets are configured for 50 °C GCC ambient.

## 6. The controller and ATS included

Automatic start needs an AMF controller and an [ATS panel](/en/products/ats-panel-63a-400a) sized to the set's current. Ours range from 63 A to 4000 A and bring power back in 5–15 seconds. Check the ATS is in the quote, not an extra found later.

## 7. A warranty in writing

Ask for the terms, in hours and months. Ours is **12 months or 1,000 running hours**, whichever comes first.

## 8. Service, maintenance and spare parts

Ask who services the set, how quickly, and whether filters and parts are available. We offer [generator maintenance and AMC](/en/services) and supply [generator spare parts](/en/spare-parts).

## 9. Delivery and installation scope

Is the price ex-warehouse or delivered, with offloading, installation, cabling and commissioning? Get the scope listed line by line so two quotes can be compared fairly.

## 10. Someone who answers

Before you buy, call or message and see how fast you get a straight answer. We are open **Monday to Saturday, 9:00–20:00** (closed Sunday), from our warehouse in SAIF Zone, Sharjah.

## Diesel generators across the UAE

We supply diesel generators, ATS panels and switchgear across the UAE, and export to Saudi Arabia and Iraq. If you are looking for [diesel generators uae](/en/locations/dubai) or [generator suppliers in sharjah](/en/markets/uae), send your load list and site details on WhatsApp and we will quote within 24 hours. Looking for a specific brand? See our [lister petter generator dubai](/en/models/4u-l125) models or [Perkins generators](/en/perkins-diesel-generators).`,
    body_ar: `ابحث عن "مولدات ديزل في الإمارات" وستجد عشرات الموردين بصور متشابهة ووعود متشابهة. لكن الفرق يظهر لاحقاً: في القدرة التي تحصل عليها فعلاً في الموقع في شهر أغسطس، ومن يرد عليك عندما لا يعمل المولد، وما الذي يغطيه الضمان فعلاً. إليك النقاط التي تفرّق بينهم.

## 1. ترخيص يمكنك التحقق منه

يجب أن يعطيك المورد رقم رخصته التجارية والجهة التي أصدرتها، ويجب أن يكون التحقق منهما ممكناً. نحن **فور يو باور جينيريشن (ش.م.ح)**، مرخصون في المنطقة الحرة لمطار الشارقة الدولي (سيف زون) **برخصة رقم 23919**، ونشاطنا تجارة معدات توليد ونقل وتوزيع الطاقة.

## 2. داتاشيت حقيقي بقدرة Prime وStandby

عرض سعر مكتوب فيه "100 ك.ف.أ" فقط لا يكفي. اطلب قدرة **Prime** (للتشغيل المستمر) وقدرة **Standby** (للطوارئ فقط)، وموديل المحرك، واستهلاك الوقود عند 50 و75 و100% من الحمل، والأبعاد والوزن وسعة الخزان. أكواد موديلاتنا تتبع قدرة Prime، ولكل موديل داتاشيت في صفحته. وإذا لم تكن متأكداً من المقاس، فابدأ بجدول [أحجام المولدات القياسية بالكيلو فولت أمبير](/ar/generators/sizes).

## 3. المحرك باسمه

"محرك ديزل" ليست مواصفة. اطلب الماركة والموديل: نجهز مولداتنا بمحركات بيركنز وكمنز وبودوان وكوبوتا وليستر بيتر من 10 إلى 2500 ك.ف.أ، لتقارن بينها جنباً إلى جنب. وتشرح [مقارنة ماركات المحركات](/ar/news/perkins-vs-cummins-vs-kubota-engine-brand-uae) الفروق بينها.

## 4. مولد التيار باسمه

مولد التيار يحدد جودة الجهد والقدرة على تشغيل المحركات. اطلب الماركة والإطار. مولدات التيار لدينا 4U · Leroy-Somer | Stamford، والإطار مكتوب في الداتاشيت.

## 5. مصمم لحرارة الخليج

مولد يعطي قدرته الكاملة في كتالوج أوروبي قد لا يعطيها في ساحة بالشارقة على 50 درجة. اسأل عن حرارة المحيط التي صُمم لها الرادياتير والكانوبي، وما القدرة التي ستحصل عليها في موقعك. مولداتنا مهيأة لحرارة الخليج حتى 50 درجة.

## 6. وحدة التحكم ولوحة ATS ضمن العرض

التشغيل التلقائي يحتاج وحدة تحكم AMF و[لوحة ATS](/ar/products/ats-panel-63a-400a) بمقاس يناسب تيار المولد. لوحاتنا من 63 إلى 4000 أمبير، وتعيد الكهرباء خلال 5–15 ثانية. تأكد أن لوحة ATS موجودة في العرض، لا إضافة تكتشفها لاحقاً.

## 7. ضمان مكتوب

اطلب الشروط بالساعات والأشهر. ضماننا **12 شهراً أو 1,000 ساعة تشغيل**، أيهما يأتي أولاً.

## 8. الخدمة والصيانة وقطع الغيار

اسأل من يصون المولد، وبأي سرعة، وهل الفلاتر وقطع الغيار متوفرة. نقدم [صيانة المولدات وعقود الصيانة السنوية](/ar/services) ونورّد [قطع غيار المولدات](/ar/spare-parts).

## 9. نطاق التوصيل والتركيب

هل السعر من المستودع أم شامل التوصيل والتنزيل والتركيب والكابلات والتشغيل؟ اطلب النطاق بنداً بنداً حتى تقارن بين عرضين بعدل.

## 10. شخص يرد عليك

قبل الشراء، اتصل أو أرسل رسالة وانظر كم تستغرق للحصول على إجابة واضحة. نعمل **من السبت إلى الجمعة، 9:00 صباحاً – 8:00 مساءً، والأحد إجازة**، من مستودعنا في سيف زون بالشارقة.

## مولدات الديزل في كل الإمارات

نورّد مولدات الديزل ولوحات ATS ولوحات الكهرباء في كل الإمارات، ونصدّر إلى السعودية والعراق. وإذا كنت تبحث عن [مولدات ديزل في دبي](/ar/locations/dubai) أو [موردي المولدات في الشارقة](/ar/markets/uae)، فأرسل قائمة الأحمال وتفاصيل الموقع على الواتساب وسنرسل لك عرض السعر خلال 24 ساعة. وتبحث عن ماركة معينة؟ اطلع على موديلات [مولدات ليستر بيتر في دبي](/ar/models/4u-l125) أو [مولدات بيركنز](/ar/perkins-diesel-generators).`,
  },
  {
    slug: "2000-kva-generator-guide",
    title_en: "2000 kVA Generator: Specifications, Models, Fuel Use and Size",
    title_ar: "مولد 2000 ك.ف.أ: المواصفات والموديلات واستهلاك الوقود والأبعاد",
    meta_title_en: "2000 kVA Generator: Specs, Models & Fuel Use | 4U Power",
    meta_title_ar: "مولد 2000 كيلو فولت أمبير: المواصفات والموديلات | فور يو",
    excerpt_en:
      "2000 kVA generator guide: kW and amps, Perkins 4016 and Cummins QSK60 models, open and containerised size and weight, fuel use per hour and ATS sizing.",
    excerpt_ar:
      "دليل مولد 2000 ك.ف.أ: الكيلوواط والأمبير، موديلات بيركنز 4016 وكمنز QSK60، أبعاد ووزن المولد المفتوح وداخل الحاوية، استهلاك الوقود بالساعة ومقاس لوحة ATS.",
    cover_image: "/images/products/generator-container-2000kva-4u.webp",
    published_at: "2026-12-26T06:00:00Z",
    is_published: true,
    body_en: `A 2000 kVA generator is the largest single set most UAE projects install: data centres, hospitals, factories, malls and towers that need the whole building backed up. At this size the questions change from "which engine?" to "how do we move it, feed it and connect it?". Here is what a 2000 kVA generator delivers and what it takes on site.

## 2000 kVA generator in kW and amps

At the standard **0.8 power factor**, 2000 kVA gives **1600 kW**.

| Rating | Power | Full-load current at 400 V |
| --- | --- | --- |
| 2000 kVA prime | 1600 kW | about 2,890 A |
| 2250 kVA standby | 1800 kW | about 3,250 A |

That current needs an ACB sized for the standby current and an [ATS panel from our 630–4000 A range](/en/products/ats-panel-630a-4000a). If your load list says **2000 kW**, you need 2000 ÷ 0.8 = **2500 kVA**: see the [2500 kVA generators](/en/generators/2500-kva). Every step is in the chart of [standard generator sizes kva](/en/generators/sizes).

## 2000 kVA generator models

All of these are 16-cylinder V engines with electronic governing, a Deep Sea controller and a 4U · Leroy-Somer | Stamford alternator:

| Model | Prime / standby | Engine | Size | Leroy-Somer frame |
| --- | --- | --- | --- | --- |
| [4U-P2000](/en/models/4u-p2000) | 2000 / 2250 kVA | Perkins 4016-61TRG2 | 61.1 L | LSA 52.3 S6 |
| [4U-C2047](/en/models/4u-c2047) | 2047 / 2250 kVA | Cummins QSK60-G4 | 60.2 L | LSA50.2 S6 |
| [4U-P1850](/en/models/4u-p1850) | 1850 / 2000 kVA | Perkins 4016-61TRG1 | 61.1 L | LSA 52.3 S5 |

The Perkins 4U-P1850 is a 2000 kVA **standby** set. For a plant that runs for long hours at 2000 kVA, choose a 2000 kVA prime model.

## 2000 kVA generator dimensions and weight

| Version | Length × width × height | Weight |
| --- | --- | --- |
| Perkins 4U-P2000, open | 5,890 × 2,500 × 2,965 mm | 14,600 kg |
| Perkins 4U-P2000, 12 m custom container | — | 19,900 kg |
| Cummins 4U-C2047, open | 6,140 × 2,885 × 3,540 mm | — |
| Cummins 4U-C2047, container | 12,000 × 3,600 × 4,400 mm | 26,900 kg |

The datasheets give 88 dB(A) at 7 m. A set this size needs a crane and heavy transport, a reinforced foundation, a clear route for the trailer, airflow for the radiator and exhaust routed away from the building. Plan the room or yard with your consultant before ordering.

## Fuel consumption of a 2000 kVA generator

From our datasheets:

| Model | 50% load | 75% load | 100% prime load |
| --- | --- | --- | --- |
| Perkins 4U-P2000 | 210 L/h | 316 L/h | 434 L/h |
| Cummins 4U-C2047 | 200 L/h | 291 L/h | 394 L/h |
| Perkins 4U-P1850 | 155 L/h | 277 L/h | 383 L/h |

At 75% load a 2000 kVA set burns over 7,000 litres a day, so fuel storage and refuelling are planned with the set. See the [generator consumption per hour](/en/news/generator-fuel-consumption-chart) chart for other sizes.

## One 2000 kVA set or two 1000 kVA sets?

Two [1000 kVA generators](/en/news/1000-kva-generator-specifications) on a [generator synchronizing panel](/en/products/generator-synchronizing-panel) give the same capacity with redundancy: if one set is in service, the other still carries the essential load, and at light load only one runs. One 2000 kVA set is simpler and takes less space. For pricing the smaller option, see the [1000 kva diesel generator price](/en/generators/1000-kva) page.

## Order a 2000 kVA generator

Every set comes with a Deep Sea controller, a 4U · Leroy-Somer | Stamford alternator and a 12-month / 1,000-hour warranty. See all [2000 kVA generator](/en/generators/2000-kva) models and request a quote, or send your load schedule on WhatsApp and we will confirm the size and the ATS.`,
    body_ar: `مولد 2000 ك.ف.أ هو أكبر مولد منفرد تركبه أغلب المشاريع في الإمارات: مراكز البيانات والمستشفيات والمصانع والمولات والأبراج التي تحتاج دعم المبنى كاملاً. وفي هذا المقاس يتغير السؤال من "أي محرك؟" إلى "كيف ننقله ونغذيه بالوقود ونوصله؟". إليك ما يعطيه مولد 2000 ك.ف.أ وما يحتاجه في الموقع.

## مولد 2000 ك.ف.أ بالكيلوواط والأمبير

عند **معامل القدرة القياسي 0.8** يعطي مولد 2000 ك.ف.أ **1600 كيلوواط**.

| القدرة | الكيلوواط | تيار الحمل الكامل على 400 فولت |
| --- | --- | --- |
| 2000 ك.ف.أ Prime | 1600 ك.و | حوالي 2,890 أمبير |
| 2250 ك.ف.أ Standby | 1800 ك.و | حوالي 3,250 أمبير |

هذا التيار يحتاج قاطع ACB بمقاس تيار القدرة الاحتياطية و[لوحة ATS من فئة 630–4000 أمبير](/ar/products/ats-panel-630a-4000a). وإذا كانت قائمة الأحمال **2000 كيلوواط**، فأنت تحتاج 2000 ÷ 0.8 = **2500 ك.ف.أ**، أي انظر إلى [مولدات 2500 ك.ف.أ](/ar/generators/2500-kva). وتجد كل المقاسات في جدول [أحجام المولدات القياسية بالكيلو فولت أمبير](/ar/generators/sizes).

## موديلات مولد 2000 ك.ف.أ

كلها محركات V بـ 16 أسطوانة مع تنظيم إلكتروني للسرعة ووحدة تحكم Deep Sea ومولد تيار 4U · Leroy-Somer | Stamford:

| الموديل | Prime / Standby | المحرك | السعة | إطار Leroy-Somer |
| --- | --- | --- | --- | --- |
| [4U-P2000](/ar/models/4u-p2000) | 2000 / 2250 ك.ف.أ | بيركنز 4016-61TRG2 | 61.1 لتر | LSA 52.3 S6 |
| [4U-C2047](/ar/models/4u-c2047) | 2047 / 2250 ك.ف.أ | كمنز QSK60-G4 | 60.2 لتر | LSA50.2 S6 |
| [4U-P1850](/ar/models/4u-p1850) | 1850 / 2000 ك.ف.أ | بيركنز 4016-61TRG1 | 61.1 لتر | LSA 52.3 S5 |

مولد بيركنز 4U-P1850 قدرته 2000 ك.ف.أ **احتياطي (Standby)** فقط. وللمحطة التي تعمل ساعات طويلة على 2000 ك.ف.أ اختر موديلاً قدرته 2000 ك.ف.أ Prime.

## أبعاد ووزن مولد 2000 ك.ف.أ

| النوع | الطول × العرض × الارتفاع | الوزن |
| --- | --- | --- |
| بيركنز 4U-P2000، مفتوح | 5,890 × 2,500 × 2,965 مم | 14,600 كجم |
| بيركنز 4U-P2000، حاوية مخصصة 12 متراً | — | 19,900 كجم |
| كمنز 4U-C2047، مفتوح | 6,140 × 2,885 × 3,540 مم | — |
| كمنز 4U-C2047، حاوية | 12,000 × 3,600 × 4,400 مم | 26,900 كجم |

مستوى الصوت في الداتاشيت 88 ديسيبل على بعد 7 أمتار. ومولد بهذا الحجم يحتاج رافعة ونقلاً ثقيلاً، وأساساً خرسانياً مسلحاً، وطريقاً واضحاً للشاحنة، ومساحة لدخول هواء الرادياتير، وعادماً بعيداً عن المبنى. خطط للغرفة أو الساحة مع الاستشاري قبل الطلب.

## استهلاك الوقود لمولد 2000 ك.ف.أ

حسب الداتاشيت لدينا:

| الموديل | حمل 50% | حمل 75% | الحمل الأساسي الكامل |
| --- | --- | --- | --- |
| بيركنز 4U-P2000 | 210 لتر/ساعة | 316 لتر/ساعة | 434 لتر/ساعة |
| كمنز 4U-C2047 | 200 لتر/ساعة | 291 لتر/ساعة | 394 لتر/ساعة |
| بيركنز 4U-P1850 | 155 لتر/ساعة | 277 لتر/ساعة | 383 لتر/ساعة |

عند حمل 75% يستهلك مولد 2000 ك.ف.أ أكثر من 7,000 لتر في اليوم، لذلك يُخطط لتخزين الوقود وإعادة التزود مع المولد نفسه. وللمقاسات الأخرى راجع [جدول استهلاك المولد في الساعة](/ar/news/generator-fuel-consumption-chart).

## مولد واحد 2000 ك.ف.أ أم مولدان 1000 ك.ف.أ؟

مولدان [1000 ك.ف.أ](/ar/news/1000-kva-generator-specifications) على [لوحة تزامن المولدات](/ar/products/generator-synchronizing-panel) يعطيان نفس القدرة مع احتياطية: إذا كان أحدهما في الصيانة، يحمل الآخر الأحمال الأساسية، وعند الحمل الخفيف يعمل واحد فقط. أما المولد الواحد 2000 ك.ف.أ فأبسط ويأخذ مساحة أقل. ولأسعار الخيار الأصغر راجع صفحة [سعر مولد ديزل 1000 ك.ف.أ](/ar/generators/1000-kva).

## اطلب مولد 2000 ك.ف.أ

كل مولد يأتي مع وحدة تحكم Deep Sea ومولد تيار 4U · Leroy-Somer | Stamford وضمان 12 شهراً أو 1,000 ساعة. اطلع على كل موديلات [مولد 2000 ك.ف.أ](/ar/generators/2000-kva) واطلب عرض سعر، أو أرسل جدول الأحمال على الواتساب وسنؤكد لك المقاس ولوحة ATS.`,
  },
];
