window.LUGHA_DATA = window.LUGHA_DATA || {};
LUGHA_DATA.de = {
  code: "de",
  title: "الألماني",
  native: "Deutsch",
  flag: "🇩🇪",
  voice: "de-DE",
  accent: "#b8860b",
  tagline: "من أول «هالو» لحد الكلام مع السواح والشكاوى",
  levels: [
    {
      id: "a1",
      title: "المستوى الأول · A1",
      sub: "البدايات: تحيات، أرقام، فلوس، مطار وتاكسي",
      units: [
        {
          id: "de-a1-u1",
          title: "التحيات والتعريف بالنفس",
          icon: "👋",
          goal: "تسلّم على السايح، تعرّف نفسك، وتسأله اسمه بأدب.",
          vocab: [
            { w: "Hallo", tr: "هالو", ar: "أهلاً (غير رسمي)", ex: "Hallo, ich bin Alaa.", exAr: "أهلاً، أنا علاء." },
            { w: "Guten Tag", tr: "جوتِن تاج", ar: "نهارك سعيد (تحية رسمية بالنهار)", ex: "Guten Tag, wie geht es Ihnen?", exAr: "نهارك سعيد، إزيك؟" },
            { w: "Guten Morgen", tr: "جوتِن مورجِن", ar: "صباح الخير", ex: "Guten Morgen, der Kaffee ist fertig.", exAr: "صباح الخير، القهوة جاهزة." },
            { w: "Guten Abend", tr: "جوتِن آبِند", ar: "مساء الخير", ex: "Guten Abend, willkommen im Hotel.", exAr: "مساء الخير، أهلاً بيك في الفندق." },
            { w: "Tschüss", tr: "تشوس", ar: "سلام (غير رسمي)", ex: "Tschüss, bis morgen!", exAr: "سلام، لبكرة!" },
            { w: "Auf Wiedersehen", tr: "أوف فيدرزيهِن", ar: "مع السلامة (رسمي)", ex: "Auf Wiedersehen und gute Fahrt!", exAr: "مع السلامة ورحلة سعيدة!" },
            { w: "bitte", tr: "بِتِه", ar: "لو سمحت / العفو", ex: "Ein Taxi, bitte.", exAr: "تاكسي لو سمحت." },
            { w: "danke", tr: "دانكِه", ar: "شكراً", ex: "Danke für den Tipp.", exAr: "شكراً على النصيحة." },
            { w: "Entschuldigung", tr: "إنتشولديجونج", ar: "آسف / لو سمحت (لجذب الانتباه)", ex: "Entschuldigung, wo ist der Ausgang?", exAr: "لو سمحت، فين الخروج؟" },
            { w: "Wie heißen Sie?", tr: "في هايسِن زي", ar: "اسمك إيه؟ (رسمي)", ex: "Wie heißen Sie? Ich heiße Alaa.", exAr: "اسمك إيه؟ أنا اسمي علاء." },
            { w: "Ich bin Fahrer", tr: "إش بين فارِر", ar: "أنا سواق", ex: "Ich bin Fahrer, ich arbeite in Hurghada.", exAr: "أنا سواق، بشتغل في الغردقة." },
            { w: "Sprechen Sie Englisch?", tr: "شبريشِن زي إنجليش", ar: "بتتكلم إنجليزي؟", ex: "Sprechen Sie Englisch? Mein Deutsch ist noch klein.", exAr: "بتتكلم إنجليزي؟ ألماني لسه صغير." }
          ],
          grammar: [
            {
              t: "فعل «sein» يعني «يكون»",
              b: "أهم فعل في الألماني، وبتحتاجه في كل تعريف بنفسك:\n• ich bin = أنا\n• du bist = انت (لصاحبك)\n• er / sie / es ist = هو / هي / هو (للحاجة)\n• wir sind = احنا\n• ihr seid = انتو\n• sie / Sie sind = هما / حضرتك\nمثال: Ich bin Fahrer. = أنا سواق.\nمثال: Sie sind mein Gast. = حضرتك ضيفي.\nلاحظ إن الفعل دايماً في المكان التاني في الجملة: Ich (1) bin (2) Fahrer (3)."
            },
            {
              t: "du ولا Sie؟",
              b: "الألماني فيه نسختين من «انت»:\n• du = مع الأصحاب والعيلة والأطفال.\n• Sie (بحرف S كبير) = مع أي حد غريب أو سايح أو رسمى.\nمع السواح استخدم Sie دايماً، وده بيبان في الفعل: Wie heißt du? (لصاحبك) / Wie heißen Sie? (للسايح).\nنفس الحكاية: Kannst du…? / Können Sie…? — خليك دايماً على Können Sie."
            }
          ],
          dialogue: {
            title: "استقبال في المطار",
            lines: [
              { who: "السواق", w: "Guten Tag! Sind Sie Frau Müller?", ar: "نهارك سعيد! حضرتك السيدة مولر؟" },
              { who: "السائحة", w: "Ja, guten Tag. Ich bin Frau Müller.", ar: "أيوه، نهارك سعيد. أنا السيدة مولر." },
              { who: "السواق", w: "Willkommen in Hurghada. Ich bin Alaa, Ihr Fahrer.", ar: "أهلاً بيكي في الغردقة. أنا علاء، سواقك." },
              { who: "السائحة", w: "Freut mich. Danke.", ar: "تشرّفت. شكراً." },
              { who: "السواق", w: "Haben Sie viel Gepäck?", ar: "معاكي شنط كتير؟" },
              { who: "السائحة", w: "Zwei Koffer, bitte.", ar: "شنطتين لو سمحت." },
              { who: "السواق", w: "Kein Problem. Das Taxi ist dort.", ar: "مفيش مشكلة. التاكسي هناك." },
              { who: "السائحة", w: "Sehr freundlich, danke!", ar: "لطيف جداً، شكراً!" }
            ]
          }
        },
        {
          id: "de-a1-u2",
          title: "الأرقام والفلوس",
          icon: "💶",
          goal: "تقول السعر، تفهم الرقم، وتتكلم عن الكاش والفيزا.",
          vocab: [
            { w: "eins", tr: "آينس", ar: "واحد", ex: "Eins, zwei, drei — los!", exAr: "واحد، اتنين، تلاتة — يلا!" },
            { w: "zwei", tr: "تسفاي", ar: "اتنين", ex: "Zwei Koffer, bitte.", exAr: "شنطتين لو سمحت." },
            { w: "drei", tr: "دراي", ar: "تلاتة", ex: "Drei Personen kommen morgen.", exAr: "تلاتة أشخاص جايين بكرة." },
            { w: "fünf", tr: "فونف", ar: "خمسة", ex: "Das kostet fünf Euro.", exAr: "ده بخمسة يورو." },
            { w: "zehn", tr: "تسين", ar: "عشرة", ex: "Zehn Minuten, bitte.", exAr: "عشر دقايق لو سمحت." },
            { w: "zwanzig", tr: "تسفانتسيش", ar: "عشرين", ex: "Zwanzig Euro pro Fahrt.", exAr: "عشرين يورو للمشوار." },
            { w: "hundert", tr: "هوندِرت", ar: "مية", ex: "Hundert Euro sind zu viel.", exAr: "مية يورو كتير." },
            { w: "Wie viel kostet das?", tr: "في فيل كوستِت داس", ar: "ده بكام؟", ex: "Wie viel kostet das Ticket?", exAr: "التذكرة دي بكام؟" },
            { w: "teuer", tr: "تويَر", ar: "غالي", ex: "Das ist zu teuer.", exAr: "ده غالي أوي." },
            { w: "günstig", tr: "جونستيش", ar: "رخيص / بسعر كويس", ex: "Der Preis ist günstig.", exAr: "السعر كويس." },
            { w: "bar", tr: "بار", ar: "كاش", ex: "Bar oder mit Karte?", exAr: "كاش ولا بالفيزا؟" },
            { w: "mit Karte", tr: "مِت كارتِه", ar: "بالفيزا", ex: "Ich bezahle mit Karte.", exAr: "أنا بدفع بالفيزا." }
          ],
          grammar: [
            {
              t: "السؤال عن السعر",
              b: "أسهل جملة تشتري بيها: Wie viel kostet das? = ده بكام؟\nولو عايز تسأل عن حاجة معينة: Wie viel kostet das Ticket? / Wie viel kostet die Fahrt?\nالرد: Das kostet 20 Euro. = ده بـ20 يورو.\nوكلمة zu قبل الصفة معناها «أوي/زيادة»: zu teuer = غالي أوي، zu viel = كتير أوي."
            },
            {
              t: "الأرقام من 1 لـ100",
              b: "1 eins · 2 zwei · 3 drei · 4 vier · 5 fünf · 6 sechs · 7 sieben · 8 acht · 9 neun · 10 zehn.\n11 elf · 12 zwölf · 13 dreizehn · 20 zwanzig · 21 einundzwanzig · 30 dreißig · 40 vierzig · 50 fünfzig · 100 hundert.\nخد بالك من الشقلبة: 21 في الألماني «واحد وعشرين» (ein-und-zwanzig) — الرقم الصغير الأول وبعده العشرات. فلما تسمع رقم طويل، اسمع الآخر الأول: vier-und-zwanzig = 24."
            }
          ],
          dialogue: {
            title: "في السوق",
            lines: [
              { who: "السواق", w: "Entschuldigung, wie viel kostet das?", ar: "لو سمحت، ده بكام؟" },
              { who: "البائع", w: "Das kostet dreißig Euro.", ar: "ده بتلاتين يورو." },
              { who: "السواق", w: "Dreißig? Das ist zu teuer.", ar: "تلاتين؟ ده غالي أوي." },
              { who: "البائع", w: "Zwanzig Euro, bar?", ar: "عشرين يورو كاش؟" },
              { who: "السواق", w: "Okay, zwanzig. Bar oder mit Karte?", ar: "طيب، عشرين. كاش ولا بالفيزا؟" },
              { who: "البائع", w: "Bar, bitte.", ar: "كاش لو سمحت." },
              { who: "السواق", w: "Hier sind zwanzig Euro. Danke!", ar: "اتفضل عشرين يورو. شكراً!" }
            ]
          }
        },
        {
          id: "de-a1-u3",
          title: "المطار والاتجاهات",
          icon: "✈️",
          goal: "توصّل السايح من المطار للفندق وتفهم الاتجاهات.",
          vocab: [
            { w: "der Flughafen", tr: "دير فلوغهافِن", ar: "المطار", ex: "Ich warte am Flughafen.", exAr: "أنا مستني في المطار." },
            { w: "das Hotel", tr: "داس هوتيل", ar: "الفندق", ex: "Welches Hotel, bitte?", exAr: "أي فندق لو سمحت؟" },
            { w: "der Koffer", tr: "دير كوفَر", ar: "الشنطة (السفر)", ex: "Ich nehme Ihren Koffer.", exAr: "أنا هشيل شنطتك." },
            { w: "das Gepäck", tr: "داس جِبيك", ar: "العفش كله", ex: "Ist das Ihr Gepäck?", exAr: "ده عفشك؟" },
            { w: "der Flug", tr: "دير فلوج", ar: "الرحلة (طيران)", ex: "Der Flug ist pünktlich.", exAr: "الرحلة في معادها." },
            { w: "wo?", tr: "فو", ar: "فين؟", ex: "Wo ist das Hotel?", exAr: "الفندق فين؟" },
            { w: "hier", tr: "هير", ar: "هنا", ex: "Bitte warten Sie hier.", exAr: "استنى هنا لو سمحت." },
            { w: "dort", tr: "دورت", ar: "هناك", ex: "Das Taxi steht dort.", exAr: "التاكسي واقف هناك." },
            { w: "links", tr: "لينكس", ar: "شمال", ex: "Nach links, bitte.", exAr: "شمال لو سمحت." },
            { w: "rechts", tr: "رِشتس", ar: "يمين", ex: "Die nächste Straße rechts.", exAr: "أول شارع يمين." },
            { w: "geradeaus", tr: "جيرادِهاوس", ar: "على طول", ex: "Immer geradeaus.", exAr: "على طول دايماً." },
            { w: "die Adresse", tr: "دي أدريسِه", ar: "العنوان", ex: "Wie ist die Adresse?", exAr: "إيه العنوان؟" }
          ],
          grammar: [
            {
              t: "أسئلة wo / wohin / woher",
              b: "تلات كلمات بيسألوا عن المكان:\n• wo = فين (مكان ثابت): Wo ist das Hotel?\n• wohin = رايح فين (حركة): Wohin fahren wir?\n• woher = جاي منين: Woher kommen Sie?\nوفي كل سؤال الألماني، الفعل بيجي بعد أداة السؤال على طول: Wo ist…? / Wo fahren…? مش «Wo das Hotel ist?»."
            },
            {
              t: "الاتجاهات: nach / zu",
              b: "لما تدّي اتجاه:\n• nach links / nach rechts = شمال / يمين\n• geradeaus = على طول\n• zum Hotel = للفندق (zu + dem = zum)\n• zur Moschee = للمسجد (zu + der = zur)\nجملة جاهزة للسايح: Zuerst geradeaus, dann die zweite Straße links. = الأول على طول، وبعدين تاني شارع شمال."
            }
          ],
          dialogue: {
            title: "من المطار للفندق",
            lines: [
              { who: "السواق", w: "Guten Abend! Wohin, bitte?", ar: "مساء الخير! رايح فين لو سمحت؟" },
              { who: "السائح", w: "Zum Hotel Sunrise, bitte.", ar: "لفندق صن رايز لو سمحت." },
              { who: "السواق", w: "Wie ist die Adresse?", ar: "إيه العنوان؟" },
              { who: "السائح", w: "Ich habe die Adresse hier.", ar: "العنوان معايا هنا." },
              { who: "السواق", w: "Danke. Der Flug war pünktlich?", ar: "شكراً. الرحلة كانت في معادها؟" },
              { who: "السائح", w: "Ja, zum Glück. Wir fahren dreißig Minuten?", ar: "أيوه الحمد لله. مشوار تلاتين دقيقة؟" },
              { who: "السواق", w: "Ungefähr zwanzig Minuten. Bitte warten Sie hier.", ar: "حوالي عشرين دقيقة. استنى هنا لو سمحت." }
            ]
          }
        }
      ]
    },
    {
      id: "a2",
      title: "المستوى التاني · A2",
      sub: "المواعيد، الخدمة، الأكل والدفع",
      units: [
        {
          id: "de-a2-u1",
          title: "الوقت والمواعيد",
          icon: "🕒",
          goal: "تحدّد ميعاد، تفهم الساعة، وتغيّر الموعد.",
          vocab: [
            { w: "der Termin", tr: "دير تِرمين", ar: "الميعاد", ex: "Ich habe einen Termin um zehn.", exAr: "عندي ميعاد الساعة عشرة." },
            { w: "heute", tr: "هويتِه", ar: "النهارده", ex: "Heute ist es voll.", exAr: "النهارده مزنوق." },
            { w: "morgen", tr: "مورجِن", ar: "بكرة", ex: "Morgen um acht, okay?", exAr: "بكرة الساعة تمانية، تمام؟" },
            { w: "gestern", tr: "جِستِرن", ar: "امبارح", ex: "Gestern war viel Verkehr.", exAr: "امبارح كان فيه زحمة كتير." },
            { w: "die Uhr", tr: "دي أور", ar: "الساعة (الوقت)", ex: "Wie viel Uhr ist es?", exAr: "الساعة كام؟" },
            { w: "halb", tr: "هالب", ar: "ونص (بس بتتقلب!)", ex: "Halb drei ist zwei Uhr dreißig.", exAr: "halb drei يعني الساعة 2:30." },
            { w: "Viertel vor", tr: "فيرتل فور", ar: "إلا ربع", ex: "Viertel vor acht.", exAr: "سبعة إلا ربع." },
            { w: "später", tr: "شبيتِر", ar: "بعدين", ex: "Können wir später fahren?", exAr: "نقدر نروح بعدين؟" },
            { w: "frei", tr: "فراي", ar: "فاضي / متاح", ex: "Der Termin um sechs ist frei.", exAr: "ميعاد الستة فاضي." },
            { w: "besetzt", tr: "بِزِتست", ar: "مشغول / محجوز", ex: "Um zwei bin ich besetzt.", exAr: "الساعة اتنين أنا مشغول." },
            { w: "wann?", tr: "فان", ar: "امتى؟", ex: "Wann passt es Ihnen?", exAr: "امتى يناسبك؟" },
            { w: "pünktlich", tr: "بُونكتليش", ar: "في المعاد", ex: "Ich bin immer pünktlich.", exAr: "أنا دايماً في المعاد." }
          ],
          grammar: [
            {
              t: "الساعة الألمانية: خد بالك من halb",
              b: "ده أشهر لغم للمصريين:\n• halb drei = 2:30 (نص للـ3)، مش 3:30!\n• Viertel nach drei = 3:15\n• Viertel vor drei = 2:45\n• zehn nach drei = 3:10 · zehn vor drei = 2:50\nولما تقول ميعاد: um + الساعة → um acht = الساعة 8. وam + اليوم → am Montag = يوم الاتنين."
            },
            {
              t: "können و müssen (أقدر / لازم)",
              b: "فعلين بيتصرفوا وبيرموا الفعل التاني لآخر الجملة:\n• ich kann / du kannst / er kann / wir können / Sie können\n• ich muss / du musst / er muss / wir müssen\nمثال: Ich kann morgen um acht kommen. = أقدر أجي بكرة الساعة 8.\nمثال: Sie müssen hier warten. = لازم تستنى هنا.\nلاحظ: الفعل التاني (kommen / warten) راح آخر الجملة."
            }
          ],
          dialogue: {
            title: "تأكيد ميعاد بالتليفون",
            lines: [
              { who: "السواق", w: "Guten Tag, hier ist Alaa. Wegen des Termins um zehn.", ar: "نهارك سعيد، أنا علاء. بخصوص ميعاد العشرة." },
              { who: "الاستقبال", w: "Guten Tag. Der Termin ist um zehn Uhr, richtig?", ar: "نهارك سعيد. الميعاد الساعة عشرة، صح؟" },
              { who: "السواق", w: "Ja. Aber heute ist viel Verkehr. Kann ich um halb elf kommen?", ar: "أيوه. بس النهارده فيه زحمة. أقدر أجي 10:30؟" },
              { who: "الاستقبال", w: "Halb elf ist besetzt. Um elf ist es frei.", ar: "10:30 مشغول. الساعة 11 فاضي." },
              { who: "السواق", w: "Elf ist gut. Ich bin pünktlich.", ar: "11 تمام. هكون في المعاد." },
              { who: "الاستقبال", w: "Danke. Bis später!", ar: "شكراً. أشوفك بعدين!" }
            ]
          }
        },
        {
          id: "de-a2-u2",
          title: "الخدمة والشغل اليومي",
          icon: "🧰",
          goal: "تتعامل مع طلبات الضيف بسرعة وبأدب.",
          vocab: [
            { w: "der Gast", tr: "دير جاست", ar: "الضيف", ex: "Der Gast wartet am Eingang.", exAr: "الضيف مستني عند المدخل." },
            { w: "warten", tr: "فارتِن", ar: "يستنى", ex: "Bitte warten Sie fünf Minuten.", exAr: "استنى خمس دقايق لو سمحت." },
            { w: "es dauert", tr: "إس داورت", ar: "بياخد وقت", ex: "Es dauert zehn Minuten.", exAr: "بياخد عشر دقايق." },
            { w: "schnell", tr: "شنيل", ar: "بسرعة", ex: "Ich komme schnell.", exAr: "أنا جاي بسرعة." },
            { w: "langsam", tr: "لانجسام", ar: "بالراحة / بطيء", ex: "Sprechen Sie bitte langsam.", exAr: "اتكلم بالراحة لو سمحت." },
            { w: "fertig", tr: "فيرتيش", ar: "خلص / جاهز", ex: "Das Auto ist fertig.", exAr: "العربية خلصت." },
            { w: "helfen", tr: "هيلفِن", ar: "يساعد", ex: "Kann ich Ihnen helfen?", exAr: "أقدر أساعدك؟" },
            { w: "natürlich", tr: "ناتورليش", ar: "طبعاً", ex: "Natürlich, kein Problem.", exAr: "طبعاً، مفيش مشكلة." },
            { w: "sofort", tr: "زوفورت", ar: "حالاً", ex: "Ich komme sofort.", exAr: "أنا جاي حالاً." },
            { w: "einen Moment", tr: "آينِن مومِنت", ar: "لحظة واحدة", ex: "Einen Moment, bitte.", exAr: "لحظة واحدة لو سمحت." },
            { w: "abholen", tr: "أبهولِن", ar: "يروح يجيب حد", ex: "Ich hole Sie um sieben ab.", exAr: "أنا هجيبك الساعة سبعة." },
            { w: "anfangen", tr: "أنفانجِن", ar: "يبدأ", ex: "Wir fangen um acht an.", exAr: "احنا بنبدأ الساعة تمانية." }
          ],
          grammar: [
            {
              t: "الفعل في المكان التاني — قاعدة الجملة الألمانية",
              b: "في الجملة الخبرية الفعل دايماً تاني عنصر:\n• Ich fahre heute nach Hurghada. (الفعل fahre في المكان 2)\n• Heute fahre ich nach Hurghada. (لو بدأت بالوقت، الفعل يفضل في المكان 2 والفاعل يجي بعده)\nيعني مش «Heute ich fahre» — ده أشهر غلط."
            },
            {
              t: "أفعال بتنفصل: abholen / anfangen",
              b: "أفعال زي abholen (يجيب حد) و anfangen (يبدأ) بيتقسمُوا:\n• Ich hole Sie um sieben ab. = هجيبك الساعة 7.\n• Wir fangen um acht an. = بنبدأ الساعة 8.\nالجزء الأول بيتصرف في المكان التاني، والبادئة (ab / an) تروح آخر الجملة. ولو استخدمت فعل مساعد، البادئة تفضل مع الفعل في الآخر:\n• Ich kann Sie um sieben abholen."
            }
          ],
          dialogue: {
            title: "تليفون مع الاستقبال",
            lines: [
              { who: "الاستقبال", w: "Hotel Sunrise, guten Tag.", ar: "فندق صن رايز، نهارك سعيد." },
              { who: "السواق", w: "Guten Tag, hier ist Alaa, der Fahrer. Zwei Gäste warten am Flughafen.", ar: "نهارك سعيد، أنا علاء السواق. ضيفين مستنيين في المطار." },
              { who: "الاستقبال", w: "Können Sie die Gäste sofort abholen?", ar: "تقدر تجيب الضيوف حالاً؟" },
              { who: "السواق", w: "Ja, natürlich. Es dauert zwanzig Minuten.", ar: "أيوه طبعاً. المشوار عشرين دقيقة." },
              { who: "الاستقبال", w: "Sehr gut. Bitte sprechen Sie langsam mit ihnen.", ar: "تمام أوي. اتكلم معاهم بالراحة لو سمحت." },
              { who: "السواق", w: "Kein Problem. Ich helfe gern.", ar: "مفيش مشكلة. بساعد بكل سرور." }
            ]
          }
        },
        {
          id: "de-a2-u3",
          title: "الأكل والشرب والحساب",
          icon: "☕",
          goal: "تطلب أكل، تسأل عن المكونات، وتطلب الحساب.",
          vocab: [
            { w: "das Frühstück", tr: "داس فروستُك", ar: "الفطار", ex: "Das Frühstück ist um sieben.", exAr: "الفطار الساعة سبعة." },
            { w: "das Wasser", tr: "داس فاسَر", ar: "المية", ex: "Ein Wasser, bitte.", exAr: "مية لو سمحت." },
            { w: "der Kaffee", tr: "دير كافِه", ar: "القهوة", ex: "Der Kaffee ist stark.", exAr: "القهوة تقيلة." },
            { w: "das Brot", tr: "داس بروت", ar: "العيش", ex: "Ohne Brot, bitte.", exAr: "من غير عيش لو سمحت." },
            { w: "das Fleisch", tr: "داس فلايش", ar: "اللحمة", ex: "Ich esse kein Fleisch.", exAr: "أنا مش باكل لحمة." },
            { w: "mit / ohne", tr: "مِت / أونِه", ar: "مع / من غير", ex: "Mit Milch, ohne Zucker.", exAr: "بلبن، من غير سكر." },
            { w: "es schmeckt", tr: "إس شمِكت", ar: "طعمه حلو", ex: "Es schmeckt sehr gut.", exAr: "طعمه حلو أوي." },
            { w: "lecker", tr: "لِكَر", ar: "لذيذ", ex: "Das Essen ist lecker.", exAr: "الأكل لذيذ." },
            { w: "satt", tr: "زات", ar: "شبعان", ex: "Danke, ich bin satt.", exAr: "شكراً، أنا شبعان." },
            { w: "die Rechnung", tr: "دي رِشنونج", ar: "الحساب", ex: "Die Rechnung, bitte.", exAr: "الحساب لو سمحت." },
            { w: "bezahlen", tr: "بِتسالِن", ar: "يدفع", ex: "Ich möchte bezahlen.", exAr: "عايز أدفع." },
            { w: "die Speisekarte", tr: "دي شبايزِكارتِه", ar: "المينيوه", ex: "Die Speisekarte, bitte.", exAr: "المينيوه لو سمحت." }
          ],
          grammar: [
            {
              t: "Akkusativ: den / die / das",
              b: "لما الحاجة تكون مفعول به (اللي بيحصل عليه الفعل)، أداة التعريف بتتغير في المذكر بس:\n• der → den: Ich nehme den Kaffee.\n• die → die (زي ما هي): Ich nehme die Rechnung.\n• das → das (زي ما هي): Ich nehme das Brot.\nالضمائر: mich / dich / ihn / sie / es.\nو«مش» بتتنفى بطريقتين: kein للاسم (Ich habe kein Geld) و nicht للفعل أو الصفة (Das ist nicht teuer)."
            },
            {
              t: "möchte = عايز",
              b: "أدب الطلب في المطعم:\n• Ich möchte einen Kaffee. = عايز قهوة.\n• Ich möchte bezahlen. = عايز أدفع.\n• Wir möchten bestellen. = عايزين نطلب.\nأدب أكتر: Ich hätte gern… = ياريت لو…\nولو حد سألك عايز إيه: Was möchten Sie? = تحب إيه؟"
            }
          ],
          dialogue: {
            title: "في المطعم",
            lines: [
              { who: "الجرسون", w: "Guten Abend. Was möchten Sie?", ar: "مساء الخير. تحب إيه؟" },
              { who: "السواق", w: "Ich möchte einen Kaffee, bitte. Mit Milch, ohne Zucker.", ar: "عايز قهوة لو سمحت. بلبن، من غير سكر." },
              { who: "الجرسون", w: "Und zu essen?", ar: "وأكل؟" },
              { who: "السواق", w: "Nur ein Brot. Ich esse kein Fleisch.", ar: "بس عيش. أنا مش باكل لحمة." },
              { who: "الجرسون", w: "Sehr gern. Einen Moment.", ar: "بكل سرور. لحظة واحدة." },
              { who: "السواق", w: "Danke, es schmeckt sehr gut.", ar: "شكراً، طعمه حلو أوي." },
              { who: "السواق", w: "Die Rechnung, bitte. Ich möchte bezahlen.", ar: "الحساب لو سمحت. عايز أدفع." }
            ]
          }
        }
      ]
    },
    {
      id: "b1",
      title: "المستوى التالت · B1",
      sub: "المشاكل، الحكاية عن نفسك، والرأي",
      units: [
        {
          id: "de-b1-u1",
          title: "المشاكل والشكاوى",
          icon: "🛠️",
          goal: "تشرح مشكلة، تعتذر، وتقول حل.",
          vocab: [
            { w: "kaputt", tr: "كابوت", ar: "بايظ", ex: "Die Klimaanlage ist kaputt.", exAr: "التكييف بايظ." },
            { w: "reparieren", tr: "ريباريِرِن", ar: "يصلّح", ex: "Wir reparieren das morgen.", exAr: "هنصلحه بكرة." },
            { w: "der Ersatz", tr: "دير إرزاتس", ar: "البديل", ex: "Wir schicken einen Ersatz.", exAr: "هنبعت بديل." },
            { w: "leider", tr: "لايدَر", ar: "للأسف", ex: "Leider ist es nicht möglich.", exAr: "للأسف مش ممكن." },
            { w: "verspätet", tr: "فِرشبيتِت", ar: "متأخر", ex: "Ich bin zehn Minuten verspätet.", exAr: "أنا متأخر عشر دقايق." },
            { w: "der Stau", tr: "دير شتاو", ar: "الزحمة", ex: "Es gibt einen Stau auf der Straße.", exAr: "فيه زحمة على الطريق." },
            { w: "deshalb", tr: "دِسهاب", ar: "عشان كده", ex: "Es regnet, deshalb fahren wir langsam.", exAr: "بتمطر، عشان كده بنسوق بالراحة." },
            { w: "die Beschwerde", tr: "دي بِشفيَردِه", ar: "الشكوى", ex: "Ich habe eine Beschwerde.", exAr: "عندي شكوى." },
            { w: "sofort", tr: "زوفورت", ar: "حالاً", ex: "Wir lösen das sofort.", exAr: "بنحل ده حالاً." },
            { w: "klären", tr: "كليرِن", ar: "يوضّح / يحل", ex: "Ich kläre das mit dem Hotel.", exAr: "هحل ده مع الفندق." },
            { w: "der Schaden", tr: "دير شادِن", ar: "الضرر", ex: "Es gibt keinen Schaden.", exAr: "مفيش ضرر." },
            { w: "sich entschuldigen", tr: "زيش إنتشولديجِن", ar: "يعتذر", ex: "Ich entschuldige mich für die Verspätung.", exAr: "أنا بعتذر عن التأخير." }
          ],
          grammar: [
            {
              t: "weil و dass — الفعل يروح الآخر",
              b: "بعد weil (لأن) و dass (إنّ) الفعل بيتصرف بيروح آخر الجملة:\n• Ich bin spät, weil der Verkehr stark ist. = أنا متأخر لأن الزحمة شديدة.\n• Ich sage, dass ich um acht komme. = بقول إني هاجي الساعة 8.\nودي أهم قاعدة عشان تشرح مشكلة بشكل محترم."
            },
            {
              t: "Perfekt: الكلام عن حاجة حصلت",
              b: "للماضي في الكلام: haben أو sein + التصريف التالت في آخر الجملة.\n• Ich habe gewartet. = أنا استنيت.\n• Ich bin gefahren. = أنا سُقت/رُحت. (الأفعال الحركية بـ sein)\n• Es hat zwanzig Minuten gedauert. = خد عشرين دقيقة.\n• Wir sind zu spät gekommen. = وصلنا متأخر."
            }
          ],
          dialogue: {
            title: "تأخير في الوصول",
            lines: [
              { who: "السواق", w: "Guten Abend. Ich entschuldige mich für die Verspätung.", ar: "مساء الخير. بعتذر عن التأخير." },
              { who: "الضيف", w: "Wir haben dreißig Minuten gewartet.", ar: "احنا استنينا تلاتين دقيقة." },
              { who: "السواق", w: "Es gab einen Stau auf der Straße, deshalb bin ich langsam gefahren.", ar: "كان فيه زحمة على الطريق، عشان كده سُقت بالراحة." },
              { who: "الضيف", w: "Das nächste Mal bitte pünktlich.", ar: "المرة الجاية في المعاد لو سمحت." },
              { who: "السواق", w: "Natürlich. Ich sage dem Hotel Bescheid, dass es heute schwierig war.", ar: "طبعاً. هبلغ الفندق إن النهارده كان صعب." },
              { who: "الضيف", w: "Okay. Danke, dass Sie es geklärt haben.", ar: "طيب. شكراً إنك وضّحت الموضوع." }
            ]
          }
        },
        {
          id: "de-b1-u2",
          title: "الحكاية عن نفسك وشغلك",
          icon: "🧑‍✈️",
          goal: "تحكي عن شغلك وخبرتك وسنواتك في السواقة.",
          vocab: [
            { w: "der Beruf", tr: "دير بِروف", ar: "المهنة", ex: "Mein Beruf ist Fahrer.", exAr: "مهنتي سواق." },
            { w: "arbeiten", tr: "أربايتِن", ar: "يشتغل", ex: "Ich arbeite seit zehn Jahren hier.", exAr: "بشتغل هنا من عشر سنين." },
            { w: "die Erfahrung", tr: "دي إرفارونج", ar: "الخبرة", ex: "Ich habe viel Erfahrung.", exAr: "عندي خبرة كبيرة." },
            { w: "seit", tr: "زايت", ar: "من (زمن بداية)", ex: "Seit 2015 fahre ich Taxi.", exAr: "من 2015 وأنا بسوق تاكسي." },
            { w: "das Jahr", tr: "داس يار", ar: "السنة", ex: "Ich bin vierzig Jahre alt.", exAr: "عندي أربعين سنة." },
            { w: "wohnen", tr: "فونِن", ar: "يسكن", ex: "Ich wohne in Hurghada.", exAr: "ساكن في الغردقة." },
            { w: "geboren", tr: "جِبورِن", ar: "اتولد", ex: "Ich bin in Giza geboren.", exAr: "أنا اتولدت في الجيزة." },
            { w: "die Sprache", tr: "دي شبراخِه", ar: "اللغة", ex: "Ich lerne drei Sprachen.", exAr: "بتعلم تلات لغات." },
            { w: "lernen", tr: "ليرنِن", ar: "يتعلم", ex: "Ich lerne jeden Tag Deutsch.", exAr: "بتعلم ألماني كل يوم." },
            { w: "die Familie", tr: "دي فاميليِه", ar: "العيلة", ex: "Meine Familie lebt in Giza.", exAr: "عيلتي عايشة في الجيزة." },
            { w: "der Führerschein", tr: "دير فورشاين", ar: "رخصة السواقة", ex: "Ich habe einen Führerschein.", exAr: "معايا رخصة سواقة." },
            { w: "zuverlässig", tr: "تسوفِرليسش", ar: "معتمد عليه", ex: "Ich bin immer zuverlässig.", exAr: "أنا دايماً معتمد عليه." }
          ],
          grammar: [
            {
              t: "seit + المضارع",
              b: "لما تقول حاجة بدأت في الماضي ولسه مستمرة، الألماني بيستخدم المضارع مع seit:\n• Ich arbeite seit zehn Jahren als Fahrer. = بشتغل سواق من عشر سنين.\n• Seit 2020 wohne ich in Hurghada.\nمش «Ich habe gearbeitet seit…» — دي أشهر غلطة."
            },
            {
              t: "الترتيب في الحكاية: أول / بعدين / في الآخر",
              b: "كلمات بترتّب الحكاية:\n• zuerst = الأول\n• dann / danach = بعدين\n• danach = بعد كده\n• zum Schluss = في الآخر\nمثال: Zuerst habe ich in Giza gewohnt, dann bin ich nach Hurghada gekommen, danach habe ich als Fahrer angefangen."
            }
          ],
          dialogue: {
            title: "تعارف مع سايح في الرحلة",
            lines: [
              { who: "السائح", w: "Wie lange arbeiten Sie schon als Fahrer?", ar: "بقالك قد إيه بتشتغل سواق؟" },
              { who: "السواق", w: "Seit zehn Jahren. Ich habe viel Erfahrung.", ar: "من عشر سنين. عندي خبرة كبيرة." },
              { who: "السائح", w: "Und wo wohnen Sie?", ar: "وساكن فين؟" },
              { who: "السواق", w: "Ich wohne in Hurghada, aber ich bin in Giza geboren.", ar: "ساكن في الغردقة، بس اتولدت في الجيزة." },
              { who: "السائح", w: "Sprechen Sie viele Sprachen?", ar: "بتتكلم لغات كتير؟" },
              { who: "السواق", w: "Ich lerne Deutsch, Englisch und Russisch. Jeden Tag ein bisschen.", ar: "بتعلم ألماني وإنجليزي وروسي. كل يوم شوية." },
              { who: "السائح", w: "Sehr gut! Sie sind sehr zuverlässig.", ar: "تمام أوي! انت معتمد عليك جداً." }
            ]
          }
        },
        {
          id: "de-b1-u3",
          title: "الرأي والخطط",
          icon: "💬",
          goal: "تقول رأيك، تقترح، وتتكلم عن المستقبل.",
          vocab: [
            { w: "die Meinung", tr: "دي ماينونج", ar: "الرأي", ex: "Meine Meinung ist anders.", exAr: "رأيي مختلف." },
            { w: "ich glaube", tr: "إش جلاوبِه", ar: "أنا أعتقد", ex: "Ich glaube, das ist besser.", exAr: "أعتقد ده أحسن." },
            { w: "ich finde", tr: "إش فيندِه", ar: "أنا شايف إن", ex: "Ich finde den Preis gut.", exAr: "أنا شايف السعر كويس." },
            { w: "besser", tr: "بِسَر", ar: "أحسن", ex: "Das ist besser für uns.", exAr: "ده أحسن لينا." },
            { w: "wichtig", tr: "فيشتيش", ar: "مهم", ex: "Pünktlichkeit ist wichtig.", exAr: "الالتزام بالمعاد مهم." },
            { w: "vielleicht", tr: "فيلايشت", ar: "يمكن", ex: "Vielleicht morgen?", exAr: "يمكن بكرة؟" },
            { w: "die Zukunft", tr: "دي تسوكونفت", ar: "المستقبل", ex: "In der Zukunft möchte ich mehr lernen.", exAr: "في المستقبل عايز أتعلم أكتر." },
            { w: "planen", tr: "بلانِن", ar: "يخطط", ex: "Wir planen eine Reise.", exAr: "بنخطط لرحلة." },
            { w: "zusammen", tr: "تسوزامِن", ar: "مع بعض", ex: "Wir arbeiten zusammen.", exAr: "بنشتغل مع بعض." },
            { w: "ich möchte", tr: "إش موشتِه", ar: "أنا عايز", ex: "Ich möchte mehr arbeiten.", exAr: "عايز أشتغل أكتر." },
            { w: "ich könnte", tr: "إش كونتِه", ar: "أقدر (بأدب)", ex: "Ich könnte morgen fahren.", exAr: "أقدر أسوق بكرة." },
            { w: "ich würde", tr: "إش فوردِه", ar: "كنت هـ (بأدب)", ex: "Ich würde das nicht machen.", exAr: "أنا مكنتش هعمل كده." }
          ],
          grammar: [
            {
              t: "الرأي بأدب: Ich finde / Ich glaube",
              b: "• Ich finde, dass… = أنا شايف إن…\n• Ich glaube, dass… = أعتقد إن…\n• Meiner Meinung nach… = في رأيي…\n• Da bin ich anderer Meinung. = أنا رأيي مختلف.\nولو عايز توافق: Da haben Sie recht. = معاك حق. / Genau. = بالظبط."
            },
            {
              t: "المستقبل والاقتراح المؤدب",
              b: "المستقبل: werden + الفعل في الآخر.\n• Ich werde mehr lernen. = هتعلم أكتر.\n• Wir werden zusammen arbeiten.\nوللاقتراح المؤدب استخدم könnte / würde:\n• Ich könnte Sie um sieben abholen. = أقدر أجيبك الساعة 7.\n• Würden Sie das möchten? = تحب ده؟"
            }
          ],
          dialogue: {
            title: "كلام عن الشغل والمستقبل",
            lines: [
              { who: "السائح", w: "Was machen Sie in der Zukunft?", ar: "هتعمل إيه في المستقبل؟" },
              { who: "السواق", w: "Ich glaube, ich werde mehr Sprachen lernen.", ar: "أعتقد إني هتعلم لغات أكتر." },
              { who: "السائح", w: "Deutsch ist schwierig, oder?", ar: "الألماني صعب، مش كده؟" },
              { who: "السواق", w: "Ich finde, es ist schwierig, aber wichtig für meine Arbeit.", ar: "أنا شايف إنه صعب، بس مهم لشغلي." },
              { who: "السائح", w: "Ich könnte Ihnen helfen, wenn Sie möchten.", ar: "أقدر أساعدك لو تحب." },
              { who: "السواق", w: "Das wäre sehr nett. Vielleicht nächste Woche?", ar: "ده هيبقى لطيف جداً. يمكن الأسبوع الجاي؟" }
            ]
          }
        }
      ]
    }
  ],
  placement: [
    { q: "عايز تقول «اسمك إيه؟» لسايح بأدب. تقول إيه؟", o: ["Wie heißt du?", "Wie heißen Sie?", "Wer bist du?", "Was ist Ihr Name bitte du?"], a: 1 },
    { q: "«halb drei» معناها الساعة كام؟", o: ["3:30", "2:30", "2:00", "3:15"], a: 1 },
    { q: "إزاي تقول «عايز أدفع»؟", o: ["Ich möchte bezahlen.", "Ich bin bezahlen.", "Ich habe bezahlt du.", "Ich will die Rechnung sein."], a: 0 },
    { q: "«Ich bin spät, ___ der Verkehr stark ist.»", o: ["dass", "weil", "aber", "wann"], a: 1 },
    { q: "«من عشر سنين بشتغل سواق» بالألماني الصح:", o: ["Ich habe gearbeitet seit zehn Jahren.", "Ich arbeite seit zehn Jahren als Fahrer.", "Ich bin seit zehn Jahren arbeiten.", "Seit zehn Jahren ich arbeite."], a: 1 },
    { q: "أدب أكتر في الطلب: «ياريت لو قهوة»", o: ["Ich hätte gern einen Kaffee.", "Ich bin Kaffee.", "Kaffee du.", "Ich habe einen Kaffee sein."], a: 0 },
    { q: "«الشنطة بايظة» تقول إيه؟", o: ["Der Koffer ist kaputt.", "Der Koffer ist fertig.", "Der Koffer ist frei.", "Der Koffer ist besetzt."], a: 0 },
    { q: "الفعل في المكان التاني: أي جملة صح؟", o: ["Heute ich fahre nach Hurghada.", "Heute fahre ich nach Hurghada.", "Heute nach Hurghada ich fahre.", "Ich heute fahre nach Hurghada."], a: 1 },
    { q: "«ممكن نتكلم بعدين؟»", o: ["Können wir später sprechen?", "Wir können sprechen später du?", "Später wir sprechen können?", "Können sprechen wir später?"], a: 0 },
    { q: "«معاك حق» بالألماني:", o: ["Da haben Sie recht.", "Sie sind recht haben.", "Das ist recht du.", "Sie haben ein Recht bitte."], a: 0 }
  ]
};
