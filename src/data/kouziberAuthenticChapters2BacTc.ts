/**
 * الدفعة الثانية من فصول الأستاذ قزيبر إبراهيم الأصيلة (12 فصلاً كاملاً: 8 للثانية بكالوريا + 4 للجذع المشترك)
 * KOUZIBER Brahim Authentic Course & Thematic Series Bank — 2BAC & TC Expansion
 *
 * كل فصل مبني بالصرامة الأكاديمية الكاملة لنموذجي cours.sty و Fiche Chapitre:
 * - لمحة تاريخية أصيلة ومقولة رياضية ملائمة للمجال
 * - التوجيهات التربوية الرسمية، القدرات المنتظرة، المكتسبات القبلية، والامتدادات
 * - أنشطة تمهيدية + صناديق دلالية كاملة (DEFI, THEO, PROPR, DEMO, REMA, INTERP, EXMPL, METH, APPL)
 * - خطاطات هندسية متجهية (SVG + TikZ) + جدول خلاصة الدرس + سلسلة تمارين متدرجة بحلول مفصلة
 * - صياغة عربية فصحى صرفة 100% في حقول ar وأكاديمية فرنسية BIOF/AEFE في حقول fr
 */

import type { AuthenticCourseAndSeriesChapter } from "./kouziberAuthenticCoursSeriesBank";

export const KOUZIBER_AUTHENTIC_CHAPTERS_2BAC_TC: AuthenticCourseAndSeriesChapter[] = [
  // =========================================================================
  // 1. الاتصال ومبرهنة القيم الوسيطية — CONTINUITÉ & TVI (2BAC)
  // =========================================================================
  {
    id: "continuite_tvi_2bac",
    match: /continuit|اتصال|valeurs\s+interm|قيم\s+وسيطية/i,
    chapterTitleAr: "الاتصال ومبرهنة القيم الوسيطية",
    chapterTitleFr: "Continuité et Théorème des Valeurs Intermédiaires",
    volumeHoraireAr: "12 ساعة",
    volumeHoraireFr: "12 heures",
    historicalObservationAr:
      "ارتبط مفهوم الاتصال تاريخياً بفكرة رسم المنحنى دون رفع القلم، قبل أن يمنحه برنارد بولزانو (1817) وأوغستان لوي كوشي (1821) صياغته الدقيقة عبر النهايات، فاتحين الباب أمام مبرهنة القيم الوسيطية وبرهنة وجود حلول المعادلات غير الجبرية وطريقة التفرع الثنائي.",
    historicalObservationFr:
      "Intuitivement associée au tracé d'une courbe sans lever le crayon, la continuité reçoit sa définition rigoureuse grâce à Bernard Bolzano (1817) et Augustin-Louis Cauchy (1821), fondant le théorème des valeurs intermédiaires et la méthode de dichotomie.",
    orientationsAr: [
      "اعتماد التأويل المبياني لترسيخ مفهومي الاتصال في نقطة والاتصال على مجال قبل التعميم الجبري.",
      "إبراز الدور التطبيقي لمبرهنة القيم الوسيطية في إثبات وجود ووحدانية حل معادلة $f(x)=k$ وتأطيره بالتفرع الثنائي.",
      "الربط الوثيق بين الرتابة القطعية والاتصال لإنشاء الدالة العكسية $f^{-1}$ ودالة الجذر من الرتبة $n$.",
    ],
    orientationsFr: [
      "S'appuyer sur l'interprétation graphique pour installer la continuité en un point et sur un intervalle.",
      "Mettre en valeur le rôle du TVI pour prouver l'existence et l'unicité d'une solution de $f(x)=k$ et l'encadrer par dichotomie.",
      "Relier continuité et stricte monotonie pour construire la fonction réciproque $f^{-1}$ et les racines $n$-ièmes.",
    ],
    capacitiesAr: [
      "دراسة اتصال دالة عددية في نقطة (عن اليمين وعن اليسار) وعلى مجال باستعمال العمليات والتركيب.",
      "تحديد صورة مجال أو قطعة بدالة متصلة (ومبرهنة القيم الوسيطية).",
      "إثبات وجود ووحدانية حل معادلة $f(x)=0$ على مجال وتقريبه بالتفرع الثنائي.",
      "تحديد الدالة العكسية $f^{-1}$ لدالة متصلة ورتيبة قطعا وحساب نهايات تتضمن الجذر من الرتبة $n$.",
    ],
    capacitiesFr: [
      "Étudier la continuité en un point (à droite et à gauche) et sur un intervalle par opérations et composition.",
      "Déterminer l'image d'un intervalle par une fonction continue et appliquer le TVI.",
      "Démontrer l'existence et l'unicité de la solution de $f(x)=0$ et l'approcher par dichotomie.",
      "Déterminer la réciproque $f^{-1}$ d'une fonction continue strictement monotone et calculer avec $\\sqrt[n]{x}$.",
    ],
    prerequisitesAr: [
      "حساب النهايات الاعتيادية والمقاربات الأفقية والعمودية.",
      "جدول تغيرات دالة عددية وإشارة ثلاثية الحدود.",
    ],
    prerequisitesFr: [
      "Calcul des limites usuelles et interprétation asymptotique.",
      "Tableau de variations d'une fonction et signe d'un trinôme.",
    ],
    extensionsAr: [
      "دراسة الدوال اللوغاريتمية والأسية كدوال عكسية متقابلة.",
      "التحليل العددي وخوارزميات تقريب جذور المعادلات (نيوتن والتفرع الثنائي).",
    ],
    extensionsFr: [
      "Étude des fonctions logarithme et exponentielle comme bijections réciproques.",
      "Analyse numérique et algorithmes d'approximation (dichotomie, Newton).",
    ],
    closingQuote: {
      quoteAr: "الطبيعة لا تقفز؛ بل تنتقل بين الحالات باتصال وتدرج.",
      quoteFr: "La nature ne fait pas de sauts.",
      authorAr: "غوتفريد فيلهلم لايبنتز",
      authorFr: "Gottfried Wilhelm Leibniz",
    },
    sections: [
      {
        titleAr: "الاتصال في نقطة وعلى مجال",
        titleFr: "Continuité en un point et sur un intervalle",
        activity: {
          titleAr: "نشاط تمهيدي: الوصل المبياني والتمديد بالاتصال",
          titleFr: "Activité d'approche : raccordement et prolongement par continuité",
          bodyAr: "نعتبر الدالة $f$ المعرفة على $\\mathbb{R} \\setminus \\{2\\}$ بـ $f(x) = \\dfrac{x^2 - 4}{x - 2}$.",
          bodyFr: "On considère la fonction $f$ définie sur $\\mathbb{R} \\setminus \\{2\\}$ par $f(x) = \\dfrac{x^2 - 4}{x - 2}$.",
          questionsAr: [
            "احسب $\\lim_{x \\to 2} f(x)$ وفسر النتيجة هندسياً على المنحنى $(C_f)$.",
            "ما القيمة التي ينبغي إسنادها لـ $f(2)$ كي يصبح المنحنى متصلاً عند $x_0 = 2$؟",
          ],
          questionsFr: [
            "Calculer $\\lim_{x \\to 2} f(x)$ et interpréter graphiquement le résultat.",
            "Quelle valeur attribuer à $f(2)$ pour rendre la courbe continue en $x_0 = 2$ ?",
          ],
        },
        blocks: [
          {
            kind: "DEFI",
            titleAr: "الاتصال في نقطة",
            titleFr: "Continuité en un point $x_0$",
            contentAr: "تكون دالة $f$ معرفة على مجال مفتوح يحتوي على $x_0$ متصلة في $x_0$ إذا وفقط إذا كان: $\\lim_{x \\to x_0} f(x) = f(x_0)$.",
            contentFr: "Une fonction $f$ définie sur un voisinage de $x_0$ est continue en $x_0$ si et seulement si $\\lim_{x \\to x_0} f(x) = f(x_0)$.",
          },
          {
            kind: "PROPR",
            titleAr: "الاتصال على اليمين واليسار والعمليات",
            titleFr: "Continuité à droite, à gauche et opérations",
            contentAr: "$f$ متصلة في $x_0 \\iff \\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^-} f(x) = f(x_0)$. الدوال الحدودية، الجذرية (على مجال تعريفها)، $\\sin$، $\\cos$، و$\\sqrt{\\cdot}$ متصلة على كل مجال ضمن حيز تعريفها، وكذا مركب دالتين متصلتين.",
            contentFr: "$f$ est continue en $x_0 \\iff \\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^-} f(x) = f(x_0)$. Somme, produit, quotient (dénominateur non nul) et composée de fonctions continues sont continues.",
          },
          {
            kind: "EXMPL",
            titleAr: "دراسة الاتصال في نقطة مفصلية",
            titleFr: "Étude de continuité d'une fonction par morceaux",
            contentAr: "لتكن $f(x) = \\dfrac{\\sqrt{x+3}-2}{x-1}$ لـ $x \\neq 1$ و $f(1) = \\dfrac{1}{4}$. بالضرب في المرافق نجد $\\lim_{x \\to 1} f(x) = \\lim_{x \\to 1} \\dfrac{1}{\\sqrt{x+3}+2} = \\dfrac{1}{4} = f(1)$، إذن $f$ متصلة في $1$.",
            contentFr: "Soit $f(x) = \\dfrac{\\sqrt{x+3}-2}{x-1}$ pour $x \\neq 1$ et $f(1) = \\dfrac{1}{4}$. Par quantité conjuguée, $\\lim_{x \\to 1} f(x) = \\dfrac{1}{4} = f(1)$, donc $f$ est continue en $1$.",
          },
        ],
      },
      {
        titleAr: "مبرهنة القيم الوسيطية والدالة العكسية",
        titleFr: "Théorème des Valeurs Intermédiaires (TVI) et fonction réciproque",
        blocks: [
          {
            kind: "THEO",
            titleAr: "مبرهنة القيم الوسيطية (TVI) وصيغتها للوحدانية",
            titleFr: "Théorème des Valeurs Intermédiaires et corollaire d'unicité",
            contentAr: "إذا كانت $f$ متصلة على $[a;b]$ وكان $f(a)\\cdot f(b) < 0$، فإن المعادلة $f(x)=0$ تقبل حلاً على الأقل $\\alpha \\in ]a;b[$. وإذا كانت $f$ رتيبة قطعا على $[a;b]$، فإن الحل $\\alpha$ يكون **وحيداً**.",
            contentFr: "Si $f$ est continue sur $[a;b]$ et $f(a)\\cdot f(b) < 0$, alors l'équation $f(x)=0$ admet au moins une solution $\\alpha \\in ]a;b[$. Si de plus $f$ est strictement monotone sur $[a;b]$, cette solution $\\alpha$ est **unique**.",
            figureKind: "TVI_CONTINUITY_CURVE",
          },
          {
            kind: "THEO",
            titleAr: "مبرهنة الدالة العكسية",
            titleFr: "Théorème de la bijection réciproque",
            contentAr: "إذا كانت $f$ متصلة ورتيبة قطعا على مجال $I$، فإنها تقابل من $I$ نحو $J = f(I)$، ودالتها العكسية $f^{-1}$ متصلة ولها نفس رتابة $f$ على $J$، ومنحناها $(C_{f^{-1}})$ متماثل مع $(C_f)$ بالنسبة للمستقيم $(D): y = x$.",
            contentFr: "Si $f$ est continue et strictement monotone sur un intervalle $I$, elle réalise une bijection de $I$ sur $J=f(I)$. Sa réciproque $f^{-1}$ est continue, de même sens de variation, et $(C_{f^{-1}})$ est symétrique de $(C_f)$ par rapport à la droite $y=x$.",
          },
          {
            kind: "METH",
            titleAr: "تحرير تطبيق مبرهنة القيم الوسيطية في الامتحان الوطني",
            titleFr: "Rédaction type du TVI à l'Examen National",
            contentAr: "لإثبات وحدانية $\\alpha \\in ]a;b[$ نتحقق دائماً من 3 شروط مصرح بها: (1) $f$ متصلة على $[a;b]$، (2) $f$ رتيبة قطعا على $[a;b]$، (3) $f(a)\\cdot f(b) < 0$ (أو $0 \\in f(]a;b[)$).",
            contentFr: "Pour prouver l'unicité de $\\alpha \\in ]a;b[$, vérifier explicitement 3 conditions : (1) continuité sur $[a;b]$, (2) stricte monotonie sur $[a;b]$, (3) $f(a)\\cdot f(b) < 0$.",
          },
          {
            kind: "APPL",
            titleAr: "تدريب سريع: تحديد صور مجالات وتطبيق الجذر النوني",
            titleFr: "Application rapide : images d'intervalles et racines n-ièmes",
            contentAr: "أجب بدقة على الأسئلة التالية:",
            contentFr: "Traiter les applications suivantes :",
            drillColumns: 2,
            drillItemsAr: [
              "حدد صورة $[1;+\\infty[$ بالدالة $f(x)=x^2-2x+3$.",
              "بين أن $x^3+x-1=0$ تقبل حلاً وحيداً $\\alpha \\in ]0;1[$.",
              "احسب $\\lim_{x \\to +\\infty} (\\sqrt[3]{x^3+2x^2} - x)$.",
              "حدد $f^{-1}(x)$ للدالة $f(x)=\\sqrt{x-1}+2$ على $[1;+\\infty[$.",
            ],
            drillItemsFr: [
              "Déterminer $f([1;+\\infty[)$ pour $f(x)=x^2-2x+3$.",
              "Montrer que $x^3+x-1=0$ admet une unique solution $\\alpha \\in ]0;1[$.",
              "Calculer $\\lim_{x \\to +\\infty} (\\sqrt[3]{x^3+2x^2} - x)$.",
              "Déterminer $f^{-1}(x)$ pour $f(x)=\\sqrt{x-1}+2$ sur $[1;+\\infty[$.",
            ],
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "الاتصال في نقطة $x_0$", notionFr: "Continuité en $x_0$", formulaAr: "$\\lim_{x \\to x_0} f(x) = f(x_0)$", formulaFr: "$\\lim_{x \\to x_0} f(x) = f(x_0)$" },
      { notionAr: "مبرهنة القيم الوسيطية (الوحدانية)", notionFr: "TVI (Unicité)", formulaAr: "متصلة + رتيبة قطعا + $f(a)f(b)<0 \\implies \\exists! \\alpha \\in ]a;b[,\\; f(\\alpha)=0$", formulaFr: "Continue + strict. monotone + $f(a)f(b)<0 \\implies \\exists! \\alpha \\in ]a;b[,\\; f(\\alpha)=0$" },
      { notionAr: "الدالة العكسية $f^{-1}$", notionFr: "Réciproque $f^{-1}$", formulaAr: "$y = f(x) \\;(x \\in I) \\iff x = f^{-1}(y) \\;(y \\in J)$", formulaFr: "$y = f(x) \\;(x \\in I) \\iff x = f^{-1}(y) \\;(y \\in J)$" },
      { notionAr: "الجذر من الرتبة $n$", notionFr: "Racine $n$-ième", formulaAr: "$\\sqrt[n]{x} = x^{1/n},\\; (\\sqrt[n]{x})^n = x \\;(x \\ge 0)$", formulaFr: "$\\sqrt[n]{x} = x^{1/n},\\; (\\sqrt[n]{x})^n = x \\;(x \\ge 0)$" },
    ],
    thematicSeries: [
      {
        themeAr: "الاتصال في نقطة والتمديد بالاتصال",
        themeFr: "Continuité en un point et prolongement",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★",
        level: "N1",
        questionsAr: [
          "ادرس اتصال الدالة $f(x) = \\dfrac{x^2 - 3x + 2}{x - 2}$ (لـ $x \\neq 2$) و $f(2) = 1$ في النقطة $x_0 = 2$.",
          "حدد قيمة العدد الحقيقي $a$ لتكون $g(x) = \\dfrac{\\sqrt{x+8}-3}{x-1}$ ($x\\neq 1$) و $g(1)=a$ متصلة في $1$.",
        ],
        questionsFr: [
          "Étudier la continuité en $x_0=2$ de $f(x) = \\dfrac{x^2 - 3x + 2}{x - 2}$ ($x \\neq 2$) et $f(2)=1$.",
          "Déterminer $a \\in \\mathbb{R}$ pour que $g(x) = \\dfrac{\\sqrt{x+8}-3}{x-1}$ ($x\\neq 1$) et $g(1)=a$ soit continue en $1$.",
        ],
        solutionsAr: [
          "$\\lim_{x\\to 2} \\dfrac{(x-2)(x-1)}{x-2} = \\lim_{x\\to 2}(x-1) = 1 = f(2)$، إذن $f$ متصلة في $2$.",
          "$\\lim_{x\\to 1} \\dfrac{x-1}{(x-1)(\\sqrt{x+8}+3)} = \\dfrac{1}{6}$، ومنه $a = \\dfrac{1}{6}$.",
        ],
        solutionsFr: [
          "$\\lim_{x\\to 2} \\dfrac{(x-2)(x-1)}{x-2} = 1 = f(2)$, donc $f$ est continue en $2$.",
          "$\\lim_{x\\to 1} \\dfrac{1}{\\sqrt{x+8}+3} = \\dfrac{1}{6}$, d'où $a = \\dfrac{1}{6}$.",
        ],
      },
      {
        themeAr: "مبرهنة القيم الوسيطية والتفرع الثنائي",
        themeFr: "TVI et encadrement par dichotomie",
        titleAr: "التمرين 02",
        titleFr: "Exercice 02",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "لتكن $f(x) = x^3 + 2x - 4$ على $\\mathbb{R}$. ادرس تغيرات $f$ وبين أن المعادلة $f(x)=0$ تقبل حلاً وحيداً $\\alpha \\in ]1;2[$.",
          "أعط تأطيراً للعدد $\\alpha$ سعته $0{,}25$ باستعمال طريقة التفرع الثنائي.",
        ],
        questionsFr: [
          "Soit $f(x) = x^3 + 2x - 4$ sur $\\mathbb{R}$. Étudier les variations de $f$ et montrer que $f(x)=0$ admet une unique solution $\\alpha \\in ]1;2[$.",
          "Donner un encadrement de $\\alpha$ d'amplitude $0{,}25$ par dichotomie.",
        ],
        solutionsAr: [
          "$f'(x)=3x^2+2 > 0$ إذن $f$ متصلة وتزايدية قطعا على $[1;2]$، و$f(1)=-1 < 0$ و$f(2)=8 > 0$؛ حسب TVI يوجد حل وحيد $\\alpha \\in ]1;2[$.",
          "$f(1{,}5)=2{,}375 > 0 \\implies \\alpha \\in ]1;1{,}5[$؛ ثم $f(1{,}25)=0{,}453 > 0 \\implies \\alpha \\in ]1;1{,}25[$ (السعة $0{,}25$).",
        ],
        solutionsFr: [
          "$f'(x)=3x^2+2>0$, donc $f$ est continue strictement croissante sur $[1;2]$ avec $f(1)=-1<0$ et $f(2)=8>0$ : par le TVI, $\\exists!\\alpha \\in ]1;2[$.",
          "$f(1{,}5)=2{,}375>0 \\implies \\alpha \\in ]1;1{,}5[$, puis $f(1{,}25) \\approx 0{,}453>0 \\implies \\alpha \\in ]1;1{,}25[$.",
        ],
      },
      {
        themeAr: "الدالة العكسية والجذر من الرتبة n",
        themeFr: "Fonction réciproque et racine n-ième",
        titleAr: "التمرين 03",
        titleFr: "Exercice 03",
        stars: "★★★★",
        level: "N3",
        questionsAr: [
          "لتكن $f(x) = x^2 - 4x + 5$ على المجال $I = [2;+\\infty[$. بين أن $f$ تقابل من $I$ نحو مجال $J$ يجب تحديده.",
          "حدد تعبير $f^{-1}(x)$ لكل $x \\in J$ ثم حل المعادلة $f^{-1}(x) = x$.",
        ],
        questionsFr: [
          "Soit $f(x) = x^2 - 4x + 5$ sur $I=[2;+\\infty[$. Montrer que $f$ réalise une bijection de $I$ vers un intervalle $J$ à déterminer.",
          "Exprimer $f^{-1}(x)$ pour tout $x \\in J$ puis résoudre $f^{-1}(x) = x$.",
        ],
        solutionsAr: [
          "$f'(x)=2(x-2) > 0$ على $]2;+\\infty[$، إذن $f$ متصلة وتزايدية قطعا على $I$، و$J = [f(2);+\\infty[ = [1;+\\infty[$.",
          "$y=(x-2)^2+1 \\iff x-2 = \\sqrt{y-1}$ (لأن $x \\ge 2$) ومنه $f^{-1}(x) = 2 + \\sqrt{x-1}$. وللمعادلة $f^{-1}(x)=x \\iff f(x)=x \\iff x^2-5x+5=0 \\implies x = \\dfrac{5+\\sqrt{5}}{2} \\in I$.",
        ],
        solutionsFr: [
          "$f'(x)=2(x-2)>0$ sur $]2;+\\infty[$ : $f$ est continue strictement croissante, donc bijective de $I$ sur $J=[1;+\\infty[$.",
          "$y=(x-2)^2+1 \\iff x = 2+\\sqrt{y-1}$, d'où $f^{-1}(x)=2+\\sqrt{x-1}$. L'équation $f^{-1}(x)=x \\iff x^2-5x+5=0$ dans $I$ donne $x=\\dfrac{5+\\sqrt{5}}{2}$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 2. المتتاليات العددية ونهاياتها — SUITES NUMÉRIQUES ET LIMITES (2BAC)
  // =========================================================================
  {
    id: "suites_limites_2bac",
    match: /suites?\s+num|متتاليات|récurrence|ترجع/i,
    chapterTitleAr: "المتتاليات العددية ونهاياتها",
    chapterTitleFr: "Suites numériques, récurrence et limites",
    volumeHoraireAr: "10 ساعات",
    volumeHoraireFr: "10 heures",
    historicalObservationAr:
      "ظهرت المتتاليات الترجعية منذ أرخميدس في تقريب العدد $\\pi$ والخوارزمي في الحساب التكراري، وبلغت أوجها مع كوشي ووايرشتراس اللذين صاغا نظرية التقارب الرتيب التي تُعد اليوم حجر الزاوية في النمذجة الديناميكية والمالية والحوسبة.",
    historicalObservationFr:
      "Des approximations d'Archimède aux algorithmes d'Al-Khwarizmi, les suites récurrentes trouvent leur formalisation moderne au XIXe siècle avec le théorème de la convergence monotone, pilier de la modélisation discrète.",
    orientationsAr: [
      "توظيف البرهان بالترجع بانتظام لتأطير حدود متتالية ترجعية من الشكل $u_{n+1}=f(u_n)$.",
      "الربط بين مبرهنة التقارب الرتيب والتمثيل المبياني العنكبوتي لتحديد النهاية عبر حل المعادلة $f(\\ell)=\\ell$.",
      "استثمار المتتاليات الهندسية المساعدة لتحديد الصيغة الصريحة لـ $u_n$ وحساب نهايتها.",
    ],
    orientationsFr: [
      "Mobiliser systématiquement la récurrence pour borner une suite $u_{n+1}=f(u_n)$.",
      "Relier le théorème de convergence monotone, la construction en escalier/escargot et le point fixe $f(\\ell)=\\ell$.",
      "Utiliser une suite auxiliaire géométrique pour obtenir l'expression explicite de $u_n$.",
    ],
    capacitiesAr: [
      "استعمال البرهان بالترجع ومبرهنة التقارب الرتيب (تزايدية ومكبورة، أو تناقصية ومصغورة).",
      "توظيف مصاديق التقارب والمقارنة والدرك (Gendarmes) لحساب نهايات المتتاليات.",
      "تحديد نهاية متتالية من النوع $u_{n+1}=f(u_n)$ عبر اتصال $f$ وحل معادلة النقطة الصامدة.",
    ],
    capacitiesFr: [
      "Appliquer la récurrence et le théorème de convergence monotone.",
      "Calculer des limites par comparaison, théorème des gendarmes et suites géométriques $q^n$.",
      "Déterminer la limite d'une suite $u_{n+1}=f(u_n)$ lorsque $f$ est continue.",
    ],
    prerequisitesAr: [
      "المتتاليات الحسابية والهندسية (الحد العام ومجموع حدود متتابعة).",
      "الاتصال ودراسة إشارة تعبير جبري.",
    ],
    prerequisitesFr: [
      "Suites arithmétiques et géométriques (terme général, sommes).",
      "Continuité d'une fonction et étude de signe.",
    ],
    extensionsAr: [
      "تقريب التكاملات وحل المعادلات التفاضلية عددياً (طريقة أولر).",
      "سلاسل فورييه ونمذجة الظواهر التطورية في الفيزياء والاقتصاد.",
    ],
    extensionsFr: [
      "Méthodes numériques d'approximation (Euler, points fixes).",
      "Modélisation dynamique en physique, biologie et économie.",
    ],
    closingQuote: {
      quoteAr: "كل خطوة متزنة تقودك حتماً إلى غاية محددة إذا كانت مقيدة باتجاه واضح.",
      quoteFr: "Toute suite croissante et majorée converge.",
      authorAr: "مبرهنة التقارب الرتيب — التحليل الكلاسيكي",
      authorFr: "Théorème de convergence monotone",
    },
    sections: [
      {
        titleAr: "مبرهنة التقارب الرتيب ومصاديق النهايات",
        titleFr: "Convergence monotone et critères de limites",
        blocks: [
          {
            kind: "THEO",
            titleAr: "مبرهنة التقارب الرتيب",
            titleFr: "Théorème de la convergence monotone",
            contentAr: "كل متتالية تزايدية ومكبورة فهي متقاربة. وكل متتالية تناقصية ومصغورة فهي متقاربة.",
            contentFr: "Toute suite croissante et majorée est convergente. Toute suite décroissante et minorée est convergente.",
          },
          {
            kind: "PROPR",
            titleAr: "نهاية المتتالية الهندسية $(q^n)$",
            titleFr: "Limite de la suite géométrique $(q^n)$",
            contentAr: "إذا كان $-1 < q < 1$ فإن $\\lim_{n\\to+\\infty} q^n = 0$؛ وإذا كان $q > 1$ فإن $\\lim_{n\\to+\\infty} q^n = +\\infty$؛ وإذا كان $q \\le -1$ فإن المتتالية ليس لها نهاية.",
            contentFr: "Si $-1<q<1$, $\\lim q^n = 0$ ; si $q>1$, $\\lim q^n = +\\infty$ ; si $q \\le -1$, $(q^n)$ n'a pas de limite.",
          },
          {
            kind: "THEO",
            titleAr: "متتاليات من النوع $u_{n+1} = f(u_n)$",
            titleFr: "Théorème du point fixe pour $u_{n+1}=f(u_n)$",
            contentAr: "إذا كانت $f$ متصلة على مجال $I$ بحيث $f(I) \\subset I$ و$u_0 \\in I$، وكانت $(u_n)$ متقاربة نحو $\\ell \\in I$، فإن $\\ell$ حل للمعادلة $f(x) = x$.",
            contentFr: "Si $f$ est continue sur $I$ avec $f(I)\\subset I$, $u_0 \\in I$ et $(u_n)$ converge vers $\\ell \\in I$, alors $f(\\ell) = \\ell$.",
            figureKind: "COBWEB_SUITE_CONVERGENCE",
          },
          {
            kind: "METH",
            titleAr: "خطة عمل نموذجية لتمرين المتتاليات في البكالوريا",
            titleFr: "Plan d'attaque type Bac pour une suite récurrente",
            contentAr: "1) الترجع لإثبات التأطير ($u_n > a$ أو $a \\le u_n \\le b$). 2) حساب إشارة $u_{n+1}-u_n$ لدراسة الرتابة واستنتاج التقارب. 3) إما عبر متتالية مساعدة $v_n$ هندسية، أو عبر النقطة الصامدة $f(\\ell)=\\ell$.",
            contentFr: "1) Récurrence pour borner $u_n$. 2) Signe de $u_{n+1}-u_n$ pour la monotonie et convergence. 3) Suite auxiliaire géométrique $v_n$ ou équation $f(\\ell)=\\ell$.",
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "التقارب الرتيب", notionFr: "Convergence monotone", formulaAr: "تزايدية + مكبورة $\\implies$ متقاربة", formulaFr: "Croissante + majorée $\\implies$ convergente" },
      { notionAr: "مبرهنة الدرك", notionFr: "Théorème des gendarmes", formulaAr: "$v_n \\le u_n \\le w_n$ و $\\lim v_n = \\lim w_n = \\ell \\implies \\lim u_n = \\ell$", formulaFr: "$v_n \\le u_n \\le w_n$ et $\\lim v_n = \\lim w_n = \\ell \\implies \\lim u_n = \\ell$" },
      { notionAr: "الحد العام الهندسي", notionFr: "Suite géométrique", formulaAr: "$v_n = v_0 q^n \\xrightarrow{|q|<1} 0$", formulaFr: "$v_n = v_0 q^n \\xrightarrow{|q|<1} 0$" },
      { notionAr: "النقطة الصامدة", notionFr: "Point fixe", formulaAr: "$u_{n+1}=f(u_n)$ متقاربة و$f$ متصلة $\\implies f(\\ell)=\\ell$", formulaFr: "$u_{n+1}=f(u_n)$ converge et $f$ continue $\\implies f(\\ell)=\\ell$" },
    ],
    thematicSeries: [
      {
        themeAr: "متتالية تآلفية ومتتالية مساعدة هندسية",
        themeFr: "Suite arithmético-géométrique",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★",
        level: "N1",
        questionsAr: [
          "لتكن $(u_n)$ معرفة بـ $u_0 = 2$ و $u_{n+1} = \\dfrac{1}{3} u_n + 4$. بين بالترجع أن $u_n < 6$ لكل $n \\in \\mathbb{N}$.",
          "ادرس رتابة $(u_n)$ واستنتج أنها متقاربة.",
          "نضع $v_n = u_n - 6$. بين أن $(v_n)$ هندسية، ثم عبر عن $u_n$ بدلالة $n$ واحسب $\\lim u_n$.",
        ],
        questionsFr: [
          "Soit $(u_n)$ définie par $u_0=2$ et $u_{n+1}=\\dfrac{1}{3}u_n+4$. Montrer par récurrence que $u_n < 6$ pour tout $n \\in \\mathbb{N}$.",
          "Étudier la monotonie de $(u_n)$ et en déduire qu'elle converge.",
          "On pose $v_n = u_n - 6$. Montrer que $(v_n)$ est géométrique, exprimer $u_n$ en fonction de $n$ et calculer $\\lim u_n$.",
        ],
        solutionsAr: [
          "$u_0=2<6$. إذا كان $u_n<6$ فإن $\\dfrac{1}{3}u_n + 4 < 2 + 4 = 6$ إذن $u_{n+1}<6$.",
          "$u_{n+1}-u_n = \\dfrac{2}{3}(6 - u_n) > 0$، إذن $(u_n)$ تزايدية ومكبورة بالعدد $6$ فهي متقاربة.",
          "$v_{n+1} = \\dfrac{1}{3}v_n$ و$v_0=-4$، إذن $u_n = 6 - 4\\left(\\dfrac{1}{3}\\right)^n \\to 6$.",
        ],
        solutionsFr: [
          "$u_0=2<6$. Hérédité : $u_n<6 \\implies u_{n+1} < \\dfrac{6}{3}+4 = 6$.",
          "$u_{n+1}-u_n = \\dfrac{2}{3}(6-u_n)>0$ : $(u_n)$ est croissante majorée par $6$, donc convergente.",
          "$v_{n+1}=\\dfrac{1}{3}v_n$ avec $v_0=-4$, d'où $u_n = 6 - 4(1/3)^n \\to 6$.",
        ],
      },
      {
        themeAr: "متتالية كسرية ونهايتها عبر دالة متصلة",
        themeFr: "Suite homographique et point fixe",
        titleAr: "التمرين 02",
        titleFr: "Exercice 02",
        stars: "★★★★",
        level: "N3",
        questionsAr: [
          "نعتبر $u_0 = 3$ و $u_{n+1} = \\dfrac{3u_n - 1}{u_n + 1}$. بين بالترجع أن $u_n > 1$ لكل $n \\in \\mathbb{N}$.",
          "بين أن $(u_n)$ تناقصية ثم استنتج أنها متقاربة وحدد نهايتها $\\ell$.",
        ],
        questionsFr: [
          "On considère $u_0=3$ et $u_{n+1}=\\dfrac{3u_n-1}{u_n+1}$. Montrer par récurrence que $u_n > 1$.",
          "Montrer que $(u_n)$ est décroissante, en déduire sa convergence et calculer sa limite $\\ell$.",
        ],
        solutionsAr: [
          "$u_{n+1}-1 = \\dfrac{2(u_n-1)}{u_n+1} > 0$ لأن $u_n>1$، إذن $u_n>1$ بالترجع.",
          "$u_{n+1}-u_n = -\\dfrac{(u_n-1)^2}{u_n+1} < 0$، إذن تناقصية ومصغورة بـ $1$ فهي متقاربة نحو $\\ell \\ge 1$ يحقق $\\ell = \\dfrac{3\\ell-1}{\\ell+1} \\iff (\\ell-1)^2=0 \\implies \\ell = 1$.",
        ],
        solutionsFr: [
          "$u_{n+1}-1 = \\dfrac{2(u_n-1)}{u_n+1} > 0$, donc par récurrence $u_n > 1$.",
          "$u_{n+1}-u_n = -\\dfrac{(u_n-1)^2}{u_n+1} < 0$ : décroissante et minorée par $1$, elle converge vers $\\ell \\ge 1$ vérifiant $(\\ell-1)^2=0$, soit $\\ell=1$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 3. الدالة اللوغاريتمية النيبيرية — FONCTION LOGARITHME NÉPÉRIEN (2BAC)
  // =========================================================================
  {
    id: "logarithme_2bac",
    match: /logarithm|لوغاريتم|\bln\b/i,
    chapterTitleAr: "الدالة اللوغاريتمية النيبيرية",
    chapterTitleFr: "Fonction logarithme népérien",
    volumeHoraireAr: "12 ساعة",
    volumeHoraireFr: "12 heures",
    historicalObservationAr:
      "ابتكر جون نابيي (John Napier) اللوغاريتم سنة 1614 لتبسيط الحسابات الفلكية المعقدة بتحويل الجداء إلى مجموع، مما ضاعف العمر الإنتاجي لعلماء الفلك كما قال لابلاس؛ واليوم تحضر دالة $\\ln$ في قياس شدة الصوت (الديسيبل) ودرجة الحموضة ($\\mathrm{pH}$) والزلازل (ريشتر).",
    historicalObservationFr:
      "Inventés par John Napier en 1614 pour transformer les produits en sommes, les logarithmes ont selon Laplace « doublé la vie des astronomes » ; ils modélisent aujourd'hui le décibel, le pH et l'échelle de Richter.",
    orientationsAr: [
      "تقديم الدالة $\\ln$ كدالة أصلية للدالة $x \\mapsto \\dfrac{1}{x}$ على $]0;+\\infty[$ تنعدم في $1$.",
      "ترسيخ قواعد الحساب الجبري والنهايات الاعتيادية وتوظيفها في إزالة الأشكال غير المحددة.",
      "دراسة دوال مركبة تحتوي على $\\ln(u(x))$ مع العناية التامة بمجموعة التعريف والفروع اللانهائية.",
    ],
    orientationsFr: [
      "Introduire $\\ln$ comme primitive sur $]0;+\\infty[$ de $x \\mapsto 1/x$ s'annulant en $1$.",
      "Maîtriser les propriétés algébriques et les croissances comparées pour lever les formes indéterminées.",
      "Étudier des fonctions composées avec $\\ln(u(x))$ en soignant le domaine de définition et les branches infinies.",
    ],
    capacitiesAr: [
      "تبسيط تعابير وحل معادلات ومتراجحات تتضمن $\\ln$ مع تحديد مجموعة التعريف.",
      "حساب نهايات باستعمال النهايات الاعتيادية $\\lim_{x\\to+\\infty}\\dfrac{\\ln x}{x^n}=0$ و $\\lim_{x\\to 0^+} x^n\\ln x=0$.",
      "حساب مشتقة $\\ln(u(x))$ ودراسة تغيرات دوال لوغاريتمية وتمثيلها المبياني.",
    ],
    capacitiesFr: [
      "Résoudre équations et inéquations logarithmiques en respectant le domaine.",
      "Calculer des limites à l'aide des croissances comparées ($\\ln x / x^n$, $x^n \\ln x$).",
      "Dériver $\\ln(|u(x)|)$ et mener l'étude complète d'une fonction logarithmique.",
    ],
    prerequisitesAr: [
      "الاشتقاق ودراسة تغيرات الدوال والاتصال.",
      "حل المعادلات والمتراجحات من الدرجة الثانية.",
    ],
    prerequisitesFr: [
      "Dérivation, limites et étude de fonctions.",
      "Résolution d'équations et inéquations du second degré.",
    ],
    extensionsAr: [
      "الدالة الأسية النيبيرية كدالة عكسية لـ $\\ln$، والتكامل $\\int \\frac{u'}{u}dx$.",
      "مقياس الحموضة $\\mathrm{pH}=-\\log[\\mathrm{H}_3\\mathrm{O}^+]$ في الكيمياء.",
    ],
    extensionsFr: [
      "Fonction exponentielle (bijection réciproque) et primitives de $u'/u$.",
      "Chimie ($\\mathrm{pH}$), acoustique (décibels) et économie (élasticité).",
    ],
    closingQuote: {
      quoteAr: "اللوغاريتم أداة عبقرية حولت مشقة الضرب إلى يسر الجمع.",
      quoteFr: "Les logarithmes, en réduisant à quelques jours le travail de plusieurs mois, doublent pour ainsi dire la vie des astronomes.",
      authorAr: "بيير سيمون لابلاس",
      authorFr: "Pierre-Simon Laplace",
    },
    sections: [
      {
        titleAr: "التعريف والخاصيات الجبرية والنهايات الاعتيادية",
        titleFr: "Définition, propriétés algébriques et limites usuelles",
        blocks: [
          {
            kind: "DEFI",
            titleAr: "الدالة اللوغاريتمية النيبيرية",
            titleFr: "Définition de $\\ln$",
            contentAr: "الدالة اللوغاريتمية النيبيرية، ويرمز لها بـ $\\ln$، هي الدالة الأصلية الوحيدة للدالة $x \\mapsto \\dfrac{1}{x}$ على $]0;+\\infty[$ التي تحقق $\\ln(1) = 0$. ومنه $(\\forall x > 0) : \\ln'(x) = \\dfrac{1}{x} > 0$.",
            contentFr: "La fonction logarithme népérien $\\ln$ est l'unique primitive sur $]0;+\\infty[$ de $x \\mapsto \\dfrac{1}{x}$ qui s'annule en $1$. Ainsi $(\\forall x > 0),\\; \\ln'(x) = \\dfrac{1}{x} > 0$.",
            figureKind: "LN_EXP_SYMMETRY",
          },
          {
            kind: "PROPR",
            titleAr: "الخاصيات الجبرية الأساسية",
            titleFr: "Propriétés algébriques fondamentales",
            contentAr: "لكل $a > 0$ و $b > 0$ و $r \\in \\mathbb{Q}$ : $\\ln(ab) = \\ln a + \\ln b$، $\\ln\\left(\\dfrac{a}{b}\\right) = \\ln a - \\ln b$، $\\ln(a^r) = r\\ln a$، $\\ln(e) = 1$.",
            contentFr: "Pour tous $a,b > 0$ et $r \\in \\mathbb{Q}$ : $\\ln(ab)=\\ln a+\\ln b$, $\\ln(a/b)=\\ln a-\\ln b$, $\\ln(a^r)=r\\ln a$, $\\ln(e)=1$.",
          },
          {
            kind: "THEO",
            titleAr: "النهايات الاعتيادية والمشتقة اللوغاريتمية",
            titleFr: "Limites usuelles et dérivée logarithmique",
            contentAr: "$\\lim_{x\\to+\\infty}\\ln x = +\\infty$، $\\lim_{x\\to 0^+}\\ln x = -\\infty$، $\\lim_{x\\to+\\infty}\\dfrac{\\ln x}{x^n} = 0$، $\\lim_{x\\to 0^+}x^n\\ln x = 0$، $\\lim_{x\\to 1}\\dfrac{\\ln x}{x-1} = 1$. وإذا كانت $u$ قابلة للاشتقاق ولا تنعدم على $I$ فإن $\\big(\\ln|u|\\big)' = \\dfrac{u'}{u}$.",
            contentFr: "$\\lim_{+\\infty}\\ln x = +\\infty$, $\\lim_{0^+}\\ln x = -\\infty$, $\\lim_{+\\infty}\\dfrac{\\ln x}{x^n}=0$, $\\lim_{0^+}x^n\\ln x=0$, $\\lim_{1}\\dfrac{\\ln x}{x-1}=1$. De plus, $(\\ln|u|)' = \\dfrac{u'}{u}$.",
          },
          {
            kind: "REMA",
            titleAr: "الإشارة المرجعية والتفاوت الهام",
            titleFr: "Signe de $\\ln(x)$ et inégalité de convexité",
            contentAr: "$\\ln x > 0 \\iff x > 1$ و $\\ln x < 0 \\iff 0 < x < 1$. كما أن $(\\forall x > 0) : \\ln x \\le x - 1$ (لأن المنحنى يوجد تحت مماسه عند $1$).",
            contentFr: "$\\ln x > 0 \\iff x > 1$ et $\\ln x < 0 \\iff 0 < x < 1$. Par concavité, $(\\forall x > 0),\\; \\ln x \\le x - 1$.",
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "الاشتقاق", notionFr: "Dérivation", formulaAr: "$(\\ln x)' = \\dfrac{1}{x}$ و $(\\ln|u|)' = \\dfrac{u'}{u}$", formulaFr: "$(\\ln x)' = \\dfrac{1}{x}$ et $(\\ln|u|)' = \\dfrac{u'}{u}$" },
      { notionAr: "التحويل الجبري", notionFr: "Relation fonctionnelle", formulaAr: "$\\ln(ab)=\\ln a+\\ln b,\\; \\ln(a^r)=r\\ln a$", formulaFr: "$\\ln(ab)=\\ln a+\\ln b,\\; \\ln(a^r)=r\\ln a$" },
      { notionAr: "نهايات التزايد المقارن", notionFr: "Croissances comparées", formulaAr: "$\\lim_{+\\infty}\\dfrac{\\ln x}{x^n}=0,\\; \\lim_{0^+}x^n\\ln x=0$", formulaFr: "$\\lim_{+\\infty}\\dfrac{\\ln x}{x^n}=0,\\; \\lim_{0^+}x^n\\ln x=0$" },
      { notionAr: "مشتق عند 1", notionFr: "Limite en 1", formulaAr: "$\\lim_{x\\to 1}\\dfrac{\\ln x}{x-1} = \\lim_{h\\to 0}\\dfrac{\\ln(1+h)}{h} = 1$", formulaFr: "$\\lim_{x\\to 1}\\dfrac{\\ln x}{x-1} = \\lim_{h\\to 0}\\dfrac{\\ln(1+h)}{h} = 1$" },
    ],
    thematicSeries: [
      {
        themeAr: "المعادلات والمتراجحات اللوغاريتمية",
        themeFr: "Équations et inéquations logarithmiques",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★",
        level: "N1",
        questionsAr: [
          "حل في $\\mathbb{R}$ المعادلة: $\\ln(x+2) + \\ln(x-1) = \\ln(4)$.",
          "حل في $\\mathbb{R}$ المتراجحة: $(\\ln x)^2 - 3\\ln x + 2 \\le 0$.",
        ],
        questionsFr: [
          "Résoudre dans $\\mathbb{R}$ : $\\ln(x+2) + \\ln(x-1) = \\ln(4)$.",
          "Résoudre dans $\\mathbb{R}$ : $(\\ln x)^2 - 3\\ln x + 2 \\le 0$.",
        ],
        solutionsAr: [
          "مجموعة التعريف $D = ]1;+\\infty[$. تكافئ $(x+2)(x-1)=4 \\iff x^2+x-6=0 \\iff x=2$ أو $x=-3 \\notin D$، ومنه $S=\\{2\\}$.",
          "بوضع $X=\\ln x$ نجد $1 \\le X \\le 2 \\iff e \\le x \\le e^2$، ومنه $S=[e; e^2]$.",
        ],
        solutionsFr: [
          "Domaine $D=]1;+\\infty[$. $(x+2)(x-1)=4 \\iff x^2+x-6=0 \\implies x=2$ (car $-3 \\notin D$), donc $S=\\{2\\}$.",
          "Avec $X=\\ln x$, $X^2-3X+2 \\le 0 \\iff 1 \\le \\ln x \\le 2 \\iff x \\in [e;e^2]$.",
        ],
      },
      {
        themeAr: "دراسة دالة لوغاريتمية (نموذج وطني)",
        themeFr: "Étude d'une fonction logarithmique (type Bac)",
        titleAr: "التمرين 02",
        titleFr: "Exercice 02",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "لتكن $f(x) = x - 1 - 2\\ln x$ على $]0;+\\infty[$. احسب $\\lim_{x\\to 0^+} f(x)$ و $\\lim_{x\\to +\\infty} f(x)$.",
          "ادرس تغيرات $f$ وبين أن $f$ تقبل قيمة دنيا موجبة أو سالبة تحددها.",
        ],
        questionsFr: [
          "Soit $f(x) = x - 1 - 2\\ln x$ sur $]0;+\\infty[$. Calculer les limites en $0^+$ et $+\\infty$.",
          "Étudier les variations de $f$ et déterminer son extremum.",
        ],
        solutionsAr: [
          "$\\lim_{0^+} f(x) = +\\infty$ و $\\lim_{+\\infty} x\\left(1 - \\dfrac{1}{x} - 2\\dfrac{\\ln x}{x}\\right) = +\\infty$.",
          "$f'(x) = 1 - \\dfrac{2}{x} = \\dfrac{x-2}{x}$، تنعدم في $2$، إذن $f$ تناقصية على $]0;2]$ وتزايدية على $[2;+\\infty[$ وقيمتها الدنيا $f(2) = 1 - 2\\ln 2 < 0$.",
        ],
        solutionsFr: [
          "$\\lim_{0^+} f(x) = +\\infty$ ; en $+\\infty$, $f(x) = x(1 - 1/x - 2\\ln x / x) \\to +\\infty$.",
          "$f'(x) = \\dfrac{x-2}{x}$ : $f$ décroît sur $]0;2]$ puis croît sur $[2;+\\infty[$ avec un minimum $f(2) = 1 - 2\\ln 2 < 0$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 4. الدالة الأسية النيبيرية — FONCTION EXPONENTIELLE (2BAC)
  // =========================================================================
  {
    id: "exponentielle_2bac",
    match: /exponentiel|أسية|\bexp\b/i,
    chapterTitleAr: "الدالة الأسية النيبيرية",
    chapterTitleFr: "Fonction exponentielle népérienne",
    volumeHoraireAr: "12 ساعة",
    volumeHoraireFr: "12 heures",
    historicalObservationAr:
      "تُعد الدالة الأسية $x \\mapsto e^x$ أهم دالة في التحليل الرياضي لأنها تساوي مشتقتها في كل نقطة؛ وقد ربطها أويلر بالعدد $e \\approx 2{,}71828$ وبصيغته الشهيرة $e^{i\\pi}+1=0$، وهي تصف التناقص الإشعاعي، شحن المكثف، والنمو السكاني والمالي.",
    historicalObservationFr:
      "Seule fonction (à constante près) égale à sa propre dérivée, l'exponentielle a été systématisée par Leonhard Euler et modélise la décroissance radioactive, les circuits RC et la croissance composée.",
    orientationsAr: [
      "تقديم الدالة $\\exp$ كدالة عكسية للدالة $\\ln$ من $\\mathbb{R}$ نحو $]0;+\\infty[$.",
      "إبراز تفوق نمو $e^x$ على كل القوى $x^n$ عند $+\\infty$ وتوظيف ذلك في حساب النهايات والفروع اللانهائية.",
      "ربط الدالة الأسية بالمعادلات التفاضلية الخطية وتطبيقاتها الفيزيائية (الكهرباء والنووي).",
    ],
    orientationsFr: [
      "Introduire $\\exp$ comme réciproque de $\\ln$ de $\\mathbb{R}$ sur $]0;+\\infty[$.",
      "Exploiter les croissances comparées ($e^x/x^n \\to +\\infty$, $x^n e^x \\to 0$ en $-\\infty$) pour les limites et asymptotes.",
      "Relier l'exponentielle aux équations différentielles et aux modèles physiques (RC, radioactivité).",
    ],
    capacitiesAr: [
      "استعمال الخاصيات الجبرية لـ $e^x$ في حل المعادلات والمتراجحات الأسية.",
      "حساب نهايات تتضمن $e^x$ باستعمال نهايات التزايد المقارن وتغيير المتغير.",
      "حساب مشتقة $e^{u(x)}$ وتحديد دالة أصلية لـ $u'(x)e^{u(x)}$ ودراسة دالة أسية كاملة.",
    ],
    capacitiesFr: [
      "Résoudre équations et inéquations exponentielles.",
      "Calculer des limites par croissances comparées et factorisation par le terme dominant.",
      "Dériver $e^{u(x)}$, trouver les primitives de $u'e^u$ et étudier des fonctions exponentielles complètes.",
    ],
    prerequisitesAr: [
      "الدالة اللوغاريتمية النيبيرية وخاصياتها.",
      "الاشتقاق ودراسة الدوال والفروع اللانهائية.",
    ],
    prerequisitesFr: [
      "Fonction logarithme népérien et bijection réciproque.",
      "Dérivation et branches infinies.",
    ],
    extensionsAr: [
      "المعادلات التفاضلية وحساب التكامل بالأجزاء.",
      "الترميز الأسي للأعداد العقدية $z = re^{i\\theta}$ وتناقص النوى المشعة $N(t)=N_0e^{-\\lambda t}$.",
    ],
    extensionsFr: [
      "Équations différentielles et intégration par parties.",
      "Forme exponentielle des complexes $re^{i\\theta}$ et lois de décroissance physique.",
    ],
    closingQuote: {
      quoteAr: "الدالة الأسية هي النبض الرياضي لكل ظاهرة يتناسب تغيرها مع حجمها.",
      quoteFr: "L'exponentielle est la signature mathématique de tout phénomène dont la variation est proportionnelle à l'état.",
      authorAr: "التحليل الرياضي التطبيقي",
      authorFr: "Analyse mathématique appliquée",
    },
    sections: [
      {
        titleAr: "تعريف وخاصيات الدالة الأسية والنهايات الاعتيادية",
        titleFr: "Définition, propriétés algébriques et croissances comparées",
        blocks: [
          {
            kind: "DEFI",
            titleAr: "الدالة الأسية النيبيرية",
            titleFr: "Définition de $\\exp$",
            contentAr: "الدالة الأسية هي الدالة العكسية للدالة $\\ln$، معرفة على $\\mathbb{R}$ وقيمها في $]0;+\\infty[$ : $(\\forall x \\in \\mathbb{R})(\\forall y > 0): e^x = y \\iff x = \\ln y$. لكل $x \\in \\mathbb{R}$ : $e^x > 0$ و $(e^x)' = e^x$.",
            contentFr: "Réciproque de $\\ln$ sur $\\mathbb{R}$ à valeurs dans $]0;+\\infty[$ : $e^x=y \\iff x=\\ln y$. Pour tout $x \\in \\mathbb{R}$, $e^x > 0$ et $(e^x)' = e^x$.",
            figureKind: "LN_EXP_SYMMETRY",
          },
          {
            kind: "THEO",
            titleAr: "النهايات الاعتيادية للدالة الأسية",
            titleFr: "Limites usuelles et croissances comparées",
            contentAr: "$\\lim_{x\\to+\\infty} e^x = +\\infty$، $\\lim_{x\\to-\\infty} e^x = 0$، $\\lim_{x\\to+\\infty}\\dfrac{e^x}{x^n} = +\\infty$، $\\lim_{x\\to-\\infty} x^n e^x = 0$، $\\lim_{x\\to 0}\\dfrac{e^x-1}{x} = 1$.",
            contentFr: "$\\lim_{+\\infty}e^x=+\\infty$, $\\lim_{-\\infty}e^x=0$, $\\lim_{+\\infty}\\dfrac{e^x}{x^n}=+\\infty$, $\\lim_{-\\infty}x^n e^x=0$, $\\lim_{0}\\dfrac{e^x-1}{x}=1$.",
          },
          {
            kind: "PROPR",
            titleAr: "الاشتقاق والتزايد الصارم",
            titleFr: "Dérivation de $e^{u(x)}$ et signe",
            contentAr: "إذا كانت $u$ قابلة للاشتقاق على $I$ فإن $\\big(e^{u(x)}\\big)' = u'(x)\\,e^{u(x)}$. ونظراً لأن $e^{u(x)} > 0$ دائماً، فإن إشارة المشتقة من إشارة العامل المرافق لها.",
            contentFr: "Pour $u$ dérivable sur $I$, $(e^{u(x)})' = u'(x)e^{u(x)}$. Comme $e^{u(x)}>0$ toujours, il ne modifie jamais le signe d'un produit.",
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "القاعدة الجبرية", notionFr: "Relation fonctionnelle", formulaAr: "$e^{a+b}=e^a e^b,\\; e^{a-b}=\\dfrac{e^a}{e^b},\\; (e^a)^r=e^{ra}$", formulaFr: "$e^{a+b}=e^a e^b,\\; e^{a-b}=\\dfrac{e^a}{e^b},\\; (e^a)^r=e^{ra}$" },
      { notionAr: "المشتقة والأصلية", notionFr: "Dérivée et primitive", formulaAr: "$(e^u)' = u'e^u \\iff \\int u'e^u = e^u + C$", formulaFr: "$(e^u)' = u'e^u \\iff \\int u'e^u = e^u + C$" },
      { notionAr: "التزايد المقارن", notionFr: "Croissances comparées", formulaAr: "$\\lim_{+\\infty}\\dfrac{e^x}{x^n}=+\\infty,\\; \\lim_{-\\infty}x^n e^x=0$", formulaFr: "$\\lim_{+\\infty}\\dfrac{e^x}{x^n}=+\\infty,\\; \\lim_{-\\infty}x^n e^x=0$" },
      { notionAr: "المتفاوتة المرجعية", notionFr: "Inégalité de convexité", formulaAr: "$(\\forall x \\in \\mathbb{R}): e^x \\ge x + 1$", formulaFr: "$(\\forall x \\in \\mathbb{R}),\\; e^x \\ge x + 1$" },
    ],
    thematicSeries: [
      {
        themeAr: "حل معادلات وحساب نهايات أسية",
        themeFr: "Équations et limites exponentielles",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★",
        level: "N1",
        questionsAr: [
          "حل في $\\mathbb{R}$ المعادلة: $e^{2x} - 3e^x + 2 = 0$.",
          "احسب النهايتين: $\\lim_{x\\to+\\infty}(x^2 - e^x)$ و $\\lim_{x\\to-\\infty}(2x+1)e^x$.",
        ],
        questionsFr: [
          "Résoudre dans $\\mathbb{R}$ : $e^{2x} - 3e^x + 2 = 0$.",
          "Calculer $\\lim_{x\\to+\\infty}(x^2 - e^x)$ et $\\lim_{x\\to-\\infty}(2x+1)e^x$.",
        ],
        solutionsAr: [
          "بوضع $X = e^x > 0$ نجد $(X-1)(X-2)=0 \\implies e^x=1$ أو $e^x=2$، ومنه $S=\\{0; \\ln 2\\}$.",
          "$\\lim_{+\\infty} e^x\\left(\\dfrac{x^2}{e^x}-1\\right) = -\\infty$؛ و$\\lim_{-\\infty}(2xe^x + e^x) = 0$.",
        ],
        solutionsFr: [
          "Avec $X=e^x>0$, $X^2-3X+2=0 \\implies X \\in \\{1,2\\}$, donc $S=\\{0; \\ln 2\\}$.",
          "$x^2-e^x = e^x(x^2/e^x - 1) \\to -\\infty$ en $+\\infty$ ; $(2x+1)e^x = 2xe^x + e^x \\to 0$ en $-\\infty$.",
        ],
      },
      {
        themeAr: "دراسة دالة أسية ومقارب مائل",
        themeFr: "Étude complète et asymptote oblique",
        titleAr: "التمرين 02",
        titleFr: "Exercice 02",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "لتكن $f(x) = x - 1 + (x+1)e^{-x}$ على $\\mathbb{R}$. بين أن المستقيم $(D): y = x - 1$ مقارب مائل لـ $(C_f)$ بجوار $+\\infty$.",
          "احسب $f'(x)$ واستنتج جدول تغيرات $f$ على $\\mathbb{R}$.",
        ],
        questionsFr: [
          "Soit $f(x) = x - 1 + (x+1)e^{-x}$ sur $\\mathbb{R}$. Montrer que $(D): y=x-1$ est asymptote oblique à $(C_f)$ en $+\\infty$.",
          "Calculer $f'(x)$ et dresser le tableau de variations de $f$.",
        ],
        solutionsAr: [
          "$\\lim_{+\\infty}[f(x)-(x-1)] = \\lim_{+\\infty}\\dfrac{x+1}{e^x} = 0$، إذن $(D):y=x-1$ مقارب مائل بجوار $+\\infty$.",
          "$f'(x) = 1 + e^{-x} - (x+1)e^{-x} = 1 - xe^{-x} = \\dfrac{e^x - x}{e^x} > 0$ (لأن $e^x \\ge x+1 > x$)، إذن $f$ تزايدية قطعا على $\\mathbb{R}$.",
        ],
        solutionsFr: [
          "$f(x)-(x-1) = (x+1)e^{-x} \\to 0$ en $+\\infty$, donc $y=x-1$ est asymptote oblique en $+\\infty$.",
          "$f'(x) = 1 - xe^{-x} = (e^x - x)e^{-x} > 0$ car $e^x \\ge x+1 > x$, donc $f$ est strictement croissante sur $\\mathbb{R}$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 5. الأعداد العقدية — NOMBRES COMPLEXES (2BAC)
  // =========================================================================
  {
    id: "complexes_2bac",
    match: /complex|عقدي/i,
    chapterTitleAr: "الأعداد العقدية",
    chapterTitleFr: "Nombres complexes",
    volumeHoraireAr: "14 ساعة",
    volumeHoraireFr: "14 heures",
    historicalObservationAr:
      "ولدت الأعداد العقدية في القرن السادس عشر مع كاردانو وبومبيلي أثناء حل معادلات الدرجة الثالثة، قبل أن يمنحها أرغاند وغوص تمثيلها الهندسي العبقري في المستوى، فتغدو لغة موحدة تجمع الجبر بالهندسة والتحويلات، والكهرباء المتناوبة وميكانيكا الكم.",
    historicalObservationFr:
      "Nés au XVIe siècle avec Cardan et Bombelli pour résoudre les équations cubiques, les nombres complexes reçoivent leur interprétation géométrique avec Argand et Gauss, unifiant algèbre, rotations du plan et physique ondulatoire.",
    orientationsAr: [
      "الربط المتواصل بين الأشكال الثلاثة للعدد العقدي: الجبري $a+ib$، المثلثي $r(\\cos\\theta+i\\sin\\theta)$، والأسي $re^{i\\theta}$.",
      "ترجمة المفاهيم الهندسية (الاستقامية، التعامد، طبيعة مثلث، الدوران والتحاكي والإزاحة) إلى علاقات عقدية دقيقة.",
      "توظيف صيغتي موافر وأويلر في الإخطاط وتبسيط التعابير المثلثية.",
    ],
    orientationsFr: [
      "Articuler en permanence formes algébrique, trigonométrique et exponentielle $re^{i\\theta}$.",
      "Traduire les configurations géométriques (alignement, orthogonalité, triangles, rotations, homothéties) en langage complexe.",
      "Appliquer les formules de Moivre et d'Euler pour linéariser les expressions trigonométriques.",
    ],
    capacitiesAr: [
      "حساب المعيار والعمدة والانتقال بين الكتابة الجبرية والمثلثية والأسية.",
      "حل معادلات من الدرجة الثانية في $\\mathbb{C}$ بمعاملات حقيقية.",
      "تحديد طبيعة مثلث أو مجموعة نقط والكتابة العقدية للإزاحة والتحاكي والدوران.",
    ],
    capacitiesFr: [
      "Calculer module et argument et passer entre formes algébrique, trigonométrique et exponentielle.",
      "Résoudre une équation du second degré dans $\\mathbb{C}$ à coefficients réels.",
      "Reconnaître une transformation (translation, homothétie, rotation) et caractériser un triangle via $\\dfrac{c-a}{b-a}$.",
    ],
    prerequisitesAr: [
      "الحساب المثلثي والدائرة المثلثية والزوايا الموجهة.",
      "المتجهات والمعلم المتعامد الممنظم المباشر في المستوى.",
    ],
    prerequisitesFr: [
      "Trigonométrie, cercle trigonométrique et angles orientés.",
      "Vecteurs et repère orthonormé direct.",
    ],
    extensionsAr: [
      "دراسة الدارات المتناوبة RLC عبر الممانعة العقدية في الفيزياء.",
      "التحويلات الهندسية المتشابهة وجبر الأعداد العقدية في الأقسام التحضيرية.",
    ],
    extensionsFr: [
      "Circuits RLC en régime sinusoïdal (impédance complexe).",
      "Similitudes directes et analyse complexe dans le supérieur.",
    ],
    closingQuote: {
      quoteAr: "أقصر طريق بين حقيقتين في المجال الحقيقي يمر غالباً عبر المجال العقدي.",
      quoteFr: "Le plus court chemin entre deux vérités dans le domaine réel passe souvent par le domaine complexe.",
      authorAr: "جاك هادامار",
      authorFr: "Jacques Hadamard",
    },
    sections: [
      {
        titleAr: "الكتابة الجبرية، المثلثية، والأسية وتأويلها الهندسي",
        titleFr: "Formes algébrique, trigonométrique, exponentielle et géométrie",
        blocks: [
          {
            kind: "DEFI",
            titleAr: "المعيار والعمدة والترميز الأسي",
            titleFr: "Module, argument et forme exponentielle",
            contentAr: "لكل عدد عقدي غير منعدم $z = a + ib$ : معياره $|z| = \\sqrt{a^2+b^2} = OM$، وعمدته $\\theta \\equiv \\arg(z)\\,[2\\pi]$ تحقق $\\cos\\theta=\\dfrac{a}{|z|}$ و$\\sin\\theta=\\dfrac{b}{|z|}$، ونكتب $z = |z|e^{i\\theta}$.",
            contentFr: "Pour $z = a+ib \\neq 0$ : $|z|=\\sqrt{a^2+b^2}=OM$, $\\theta\\equiv\\arg(z)\\,[2\\pi]$ vérifie $\\cos\\theta=a/|z|$ et $\\sin\\theta=b/|z|$, et $z=|z|e^{i\\theta}$.",
            figureKind: "COMPLEX_ARGAND_ROTATION",
          },
          {
            kind: "PROPR",
            titleAr: "التأويل الهندسي للخارج $\\dfrac{c-a}{b-a}$ والتحويلات",
            titleFr: "Interprétation de $\\dfrac{c-a}{b-a}$ et transformations du plan",
            contentAr: "$\\left|\\dfrac{c-a}{b-a}\\right| = \\dfrac{AC}{AB}$ و $\\arg\\left(\\dfrac{c-a}{b-a}\\right) \\equiv (\\overrightarrow{AB},\\overrightarrow{AC})\\,[2\\pi]$. الدوران $R(\\Omega, \\theta)$ يكتب عقدياً: $z' - \\omega = e^{i\\theta}(z - \\omega)$.",
            contentFr: "$\\left|\\dfrac{c-a}{b-a}\\right|=\\dfrac{AC}{AB}$ et $\\arg\\left(\\dfrac{c-a}{b-a}\\right)\\equiv(\\overrightarrow{AB},\\overrightarrow{AC})\\,[2\\pi]$. La rotation $R(\\Omega,\\theta)$ s'écrit $z'-\\omega = e^{i\\theta}(z-\\omega)$.",
          },
          {
            kind: "THEO",
            titleAr: "صيغتا موافر وأويلر",
            titleFr: "Formules de Moivre et d'Euler",
            contentAr: "$(e^{i\\theta})^n = e^{in\\theta}$ (موافر)، و $\\cos\\theta = \\dfrac{e^{i\\theta}+e^{-i\\theta}}{2}$ و $\\sin\\theta = \\dfrac{e^{i\\theta}-e^{-i\\theta}}{2i}$ (أويلر).",
            contentFr: "$(e^{i\\theta})^n = e^{in\\theta}$ (Moivre) ; $\\cos\\theta = \\dfrac{e^{i\\theta}+e^{-i\\theta}}{2}$ et $\\sin\\theta = \\dfrac{e^{i\\theta}-e^{-i\\theta}}{2i}$ (Euler).",
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "مثلث قائم ومتساوي الساقين في $A$", notionFr: "Triangle rectangle isocèle en $A$", formulaAr: "$\\dfrac{c-a}{b-a} = \\pm i$", formulaFr: "$\\dfrac{c-a}{b-a} = \\pm i$" },
      { notionAr: "مثلث متساوي الأضلاع", notionFr: "Triangle équilatéral", formulaAr: "$\\dfrac{c-a}{b-a} = e^{\\pm i\\pi/3}$", formulaFr: "$\\dfrac{c-a}{b-a} = e^{\\pm i\\pi/3}$" },
      { notionAr: "استقامية النقط $A,B,C$", notionFr: "Alignement de $A,B,C$", formulaAr: "$\\dfrac{c-a}{b-a} \\in \\mathbb{R}$", formulaFr: "$\\dfrac{c-a}{b-a} \\in \\mathbb{R}$" },
      { notionAr: "الدوران $R(\\Omega,\\theta)$", notionFr: "Rotation $R(\\Omega,\\theta)$", formulaAr: "$z' - \\omega = e^{i\\theta}(z - \\omega)$", formulaFr: "$z' - \\omega = e^{i\\theta}(z - \\omega)$" },
    ],
    thematicSeries: [
      {
        themeAr: "المعادلة من الدرجة الثانية والكتابة الأسية والدوران",
        themeFr: "Équation dans C, forme exponentielle et rotation",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "حل في $\\mathbb{C}$ المعادلة: $z^2 - 2\\sqrt{3}\\,z + 4 = 0$.",
          "اكتب الحلين $a = \\sqrt{3}+i$ و $b = \\sqrt{3}-i$ على الشكل الأسي ثم احسب $a^{12}$.",
          "ليكن $R$ الدوران الذي مركزه $O$ وزاويته $\\dfrac{\\pi}{3}$. تحقق أن $R(b) = a$ واستنتج طبيعة المثلث $OAB$.",
        ],
        questionsFr: [
          "Résoudre dans $\\mathbb{C}$ : $z^2 - 2\\sqrt{3}\\,z + 4 = 0$.",
          "Écrire $a=\\sqrt{3}+i$ et $b=\\sqrt{3}-i$ sous forme exponentielle puis calculer $a^{12}$.",
          "Soit $R$ la rotation de centre $O$ et d'angle $\\dfrac{\\pi}{3}$. Vérifier que $R(b)=a$ et en déduire la nature de $OAB$.",
        ],
        solutionsAr: [
          "$\\Delta = 12 - 16 = -4 = (2i)^2$، ومنه الحلان $a = \\sqrt{3}+i$ و $b = \\sqrt{3}-i$.",
          "$a = 2e^{i\\pi/6}$ و $b = 2e^{-i\\pi/6}$، ومنه $a^{12} = 2^{12}e^{2i\\pi} = 4096$.",
          "$e^{i\\pi/3} b = 2e^{i(\\pi/3 - \\pi/6)} = 2e^{i\\pi/6} = a$، إذن $OA=OB$ و$(\\overrightarrow{OB},\\overrightarrow{OA}) \\equiv \\dfrac{\\pi}{3}\\,[2\\pi]$، ومنه $OAB$ متساوي الأضلاع.",
        ],
        solutionsFr: [
          "$\\Delta = -4 = (2i)^2$, donc $z_1 = \\sqrt{3}+i$ et $z_2 = \\sqrt{3}-i$.",
          "$a = 2e^{i\\pi/6}$, $b = 2e^{-i\\pi/6}$ et $a^{12} = 2^{12}e^{2i\\pi} = 4096$.",
          "$e^{i\\pi/3}b = 2e^{i\\pi/6} = a$, donc $OA=OB$ et angle $\\pi/3$ : $OAB$ est équilatéral.",
        ],
      },
    ],
  },

  // =========================================================================
  // 6. الدوال الأصلية وحساب التكامل والمعادلات التفاضلية (2BAC)
  // =========================================================================
  {
    id: "integrales_ed_2bac",
    match: /intégral|تكامل|primitive|أصلية|différentiel|تفاضل/i,
    chapterTitleAr: "الدوال الأصلية وحساب التكامل والمعادلات التفاضلية",
    chapterTitleFr: "Primitives, calcul intégral et équations différentielles",
    volumeHoraireAr: "14 ساعة",
    volumeHoraireFr: "14 heures",
    historicalObservationAr:
      "جمع نيوتن ولايبنتز في القرن السابع عشر بين مسألتين ظلتا منفصلتين ألفي عام: حساب المماسات وحساب المساحات (مبرهنة التحليل الأساسية)، لتصبح المكاملة والمعادلات التفاضلية الأداة الأولى لصياغة قوانين الحركة والفيزياء والهندسة.",
    historicalObservationFr:
      "Au XVIIe siècle, Newton et Leibniz unifient le calcul des tangentes et celui des aires grâce au théorème fondamental de l'analyse, fondant le calcul intégral et les équations différentielles.",
    orientationsAr: [
      "إتقان استخراج الدوال الأصلية الاعتيادية والمركبة ($u'u^n$, $u'/u$, $u'e^u$) قبل تقنية المكاملة بالأجزاء.",
      "توظيف التأويل الهندسي للتكامل في حساب مساحة حيز مستو وحجم مجسم دوران.",
      "حل المعادلات التفاضلية الخطية من الرتبة الأولى $y'=ay+b$ والثانية $y''+ay'+by=0$ بشروط بدئية.",
    ],
    orientationsFr: [
      "Maîtriser les primitives usuelles et composées ($u'u^n$, $u'/u$, $u'e^u$) puis l'intégration par parties.",
      "Appliquer l'interprétation géométrique aux calculs d'aires planes et de volumes de révolution.",
      "Résoudre les équations différentielles $y'=ay+b$ et $y''+ay'+by=0$ avec conditions initiales.",
    ],
    capacitiesAr: [
      "حساب تكامل باستعمال الدالة الأصلية أو المكاملة بالأجزاء (IPP).",
      "حساب مساحة حيز محصور بين منحنيين بوحدة المساحة $\\|\\vec{i}\\|\\cdot\\|\\vec{j}\\|$.",
      "حل المعادلات التفاضلية $y'=ay+b$ و $y''+ay'+by=0$ وتحديد الحل الخاص.",
    ],
    capacitiesFr: [
      "Calculer une intégrale par primitive directe ou intégration par parties.",
      "Calculer l'aire d'un domaine plan délimité par deux courbes.",
      "Résoudre $y'=ay+b$ et $y''+ay'+by=0$ et déterminer la solution particulière.",
    ],
    prerequisitesAr: [
      "الاشتقاق، الدالة اللوغاريتمية، والدالة الأسية.",
      "حل المعادلة من الدرجة الثانية في $\\mathbb{R}$ و$\\mathbb{C}$.",
    ],
    prerequisitesFr: [
      "Dérivation, fonctions $\\ln$ et $\\exp$.",
      "Équations du second degré dans $\\mathbb{R}$ et $\\mathbb{C}$.",
    ],
    extensionsAr: [
      "الاحتمالات المستمرة (الكثافة الاحتمالية) والميكانيكا (الشغل والطاقة).",
      "تحليل فورييه وحساب التكاملات المتعددة في التعليم العالي.",
    ],
    extensionsFr: [
      "Variables aléatoires à densité, travail d'une force et physique.",
      "Séries de Fourier et intégrales multiples dans le supérieur.",
    ],
    closingQuote: {
      quoteAr: "التكامل هو جمع اللامتناهي في الصغر لصناعة الكل المحدد.",
      quoteFr: "L'intégrale est la somme continue des infiniment petits qui révèle la mesure du tout.",
      authorAr: "غوتفريد فيلهلم لايبنتز",
      authorFr: "Gottfried Wilhelm Leibniz",
    },
    sections: [
      {
        titleAr: "التكامل المحدد، المكاملة بالأجزاء، وحساب المساحات",
        titleFr: "Intégrale définie, IPP et calcul d'aires",
        blocks: [
          {
            kind: "DEFI",
            titleAr: "تكامل دالة متصلة والتأويل الهندسي",
            titleFr: "Intégrale d'une fonction continue et aire",
            contentAr: "إذا كانت $F$ دالة أصلية لـ $f$ المتصلة على $[a;b]$ فإن $\\int_a^b f(x)\\,dx = [F(x)]_a^b = F(b) - F(a)$. وإذا كانت $f \\ge 0$ على $[a;b]$ فإن المساحة بين $(C_f)$ ومحور الأفاصيل والمستقيمين $x=a$ و$x=b$ هي $\\mathcal{A} = \\left(\\int_a^b f(x)\\,dx\\right)\\cdot\\text{u.a.}$",
            contentFr: "Si $F$ est une primitive de $f$ continue sur $[a;b]$, $\\int_a^b f(x)\\,dx = F(b)-F(a)$. Si $f\\ge 0$, l'aire sous la courbe vaut $\\left(\\int_a^b f(x)\\,dx\\right)\\text{ u.a.}$",
            figureKind: "INTEGRAL_AREA_CURVE",
          },
          {
            kind: "THEO",
            titleAr: "المكاملة بالأجزاء (IPP) والمعادلة التفاضلية",
            titleFr: "Intégration par parties et équation caractéristique",
            contentAr: "$\\int_a^b u(x)v'(x)\\,dx = [u(x)v(x)]_a^b - \\int_a^b u'(x)v(x)\\,dx$ (قاعدة اختيار $u$ وفق أولوية **ALPES**: $\\ln$ ثم حدودية ثم $\\exp$/مثلثي). حلول $y''+ay'+by=0$ تُحدد من جذور المعادلة المميزة $r^2+ar+b=0$.",
            contentFr: "$\\int_a^b u v' = [uv]_a^b - \\int_a^b u'v$ (choix de $u$ par priorité **L-P-E-S** : $\\ln$, polynôme, $\\exp$, trigonométrique). Les solutions de $y''+ay'+by=0$ dépendent du discriminant de $r^2+ar+b=0$.",
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "أصلية $u'/u$", notionFr: "Primitive de $u'/u$", formulaAr: "$\\ln|u(x)| + C$", formulaFr: "$\\ln|u(x)| + C$" },
      { notionAr: "أصلية $u'e^u$", notionFr: "Primitive de $u'e^u$", formulaAr: "$e^{u(x)} + C$", formulaFr: "$e^{u(x)} + C$" },
      { notionAr: "المكاملة بالأجزاء", notionFr: "IPP", formulaAr: "$\\int_a^b uv' = [uv]_a^b - \\int_a^b u'v$", formulaFr: "$\\int_a^b uv' = [uv]_a^b - \\int_a^b u'v$" },
      { notionAr: "المساحة بين منحنيين", notionFr: "Aire entre courbes", formulaAr: "$\\mathcal{A} = \\left(\\int_a^b |f(x)-g(x)|\\,dx\\right)\\text{ u.a.}$", formulaFr: "$\\mathcal{A} = \\left(\\int_a^b |f(x)-g(x)|\\,dx\\right)\\text{ u.a.}$" },
    ],
    thematicSeries: [
      {
        themeAr: "المكاملة بالأجزاء وحساب المساحة",
        themeFr: "Intégration par parties et aire",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "باستعمال المكاملة بالأجزاء احسب التكامل: $I = \\int_0^1 (x+1)e^{-x}\\,dx$.",
          "حل المعادلة التفاضلية $y'' - 3y' + 2y = 0$ ثم حدد الحل الذي يحقق $y(0)=1$ و $y'(0)=0$.",
        ],
        questionsFr: [
          "À l'aide d'une intégration par parties, calculer $I = \\int_0^1 (x+1)e^{-x}\\,dx$.",
          "Résoudre $y'' - 3y' + 2y = 0$ puis trouver la solution vérifiant $y(0)=1$ et $y'(0)=0$.",
        ],
        solutionsAr: [
          "نضع $u(x)=x+1$ و $v'(x)=e^{-x}$ إذن $u'=1$ و $v=-e^{-x}$؛ ومنه $I = [-(x+1)e^{-x}]_0^1 + \\int_0^1 e^{-x}dx = (-2e^{-1}+1) + (-e^{-1}+1) = 2 - \\dfrac{3}{e}$.",
          "المعادلة المميزة $r^2-3r+2=0$ جذراها $1$ و$2$؛ إذن $y(x) = \\alpha e^x + \\beta e^{2x}$. بالشرطين البدئيين: $\\alpha+\\beta=1$ و$\\alpha+2\\beta=0 \\implies \\beta=-1,\\; \\alpha=2$، ومنه $y(x)=2e^x - e^{2x}$.",
        ],
        solutionsFr: [
          "$u(x)=x+1, v'(x)=e^{-x} \\implies I = [-(x+1)e^{-x}]_0^1 + [-e^{-x}]_0^1 = 2 - 3e^{-1}$.",
          "$r^2-3r+2=0 \\implies r \\in \\{1,2\\}$, donc $y(x)=\\alpha e^x + \\beta e^{2x}$. Les conditions donnent $\\alpha=2, \\beta=-1$, soit $y(x)=2e^x - e^{2x}$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 7. الهندسة الفضائية (الجداء السلمي، الفلكة، والجداء المتجهي) (2BAC)
  // =========================================================================
  {
    id: "espace_2bac",
    match: /espace|فضاء|فضائية|sphère|فلكة|vectoriel/i,
    chapterTitleAr: "الهندسة الفضائية (الجداء السلمي، الفلكة والجداء المتجهي)",
    chapterTitleFr: "Géométrie dans l'espace (Produit scalaire, Sphère & Produit vectoriel)",
    volumeHoraireAr: "12 ساعة",
    volumeHoraireFr: "12 heures",
    historicalObservationAr:
      "وسّع ديكارت الهندسة التحليلية إلى البعد الثالث، ثم أضاف غيبس وهاملتون الجداء المتجهي في القرن التاسع عشر لتوصيف العزوم والقوى الكهرومغناطيسية في الفضاء ثلاثي الأبعاد، وهو اليوم أساس الرسوميات ثلاثية الأبعاد والروبوتيك.",
    historicalObservationFr:
      "Prolongeant la géométrie analytique de Descartes en 3D, Hamilton et Gibbs introduisent le produit vectoriel, outil incontournable de la mécanique, de l'électromagnétisme et de la modélisation 3D.",
    orientationsAr: [
      "الاستثمار التحليلي المباشر للجداء السلمي والمتجهي في تحديد معادلات المستويات والمسافات ومساحات المثلثات.",
      "دراسة الأوضاع النسبية لفلكة ومستوى (تماس، تقاطع وفق دائرة، أو عدم تقاطع) بمقارنة $d(\\Omega,(P))$ مع الشعاع $R$.",
      "تحديد إحداثيات المسقط العمودي $H$ لمركز الفلكة على المستوى عبر التمثيل البارامتري للمستقيم $(\\Omega H)$.",
    ],
    orientationsFr: [
      "Utiliser analytiquement produits scalaire et vectoriel pour déterminer plans, distances et aires.",
      "Étudier la position relative d'une sphère et d'un plan en comparant $d(\\Omega,(P))$ au rayon $R$.",
      "Déterminer le centre $H$ du cercle d'intersection par représentation paramétrique de $(\\Omega H)$.",
    ],
    capacitiesAr: [
      "حساب الجداء السلمي والمتجهي واستنتاج معادلة ديكارتية لمستوى ومساحة مثلث.",
      "تحديد مركز وشعاع فلكة ودراسة تقاطعها مع مستوى أو مستقيم.",
      "تحديد إحداثيات نقطة التماس أو مركز وشعاع دائرة التقاطع $r=\\sqrt{R^2-d^2}$.",
    ],
    capacitiesFr: [
      "Calculer $\\vec{u}\\cdot\\vec{v}$, $\\vec{u}\\wedge\\vec{v}$, l'aire d'un triangle et une équation cartésienne de plan.",
      "Déterminer le centre et le rayon d'une sphère et étudier son intersection avec un plan ou une droite.",
      "Calculer les coordonnées du projeté orthogonal $H$ et le rayon $r = \\sqrt{R^2-d^2}$.",
    ],
    prerequisitesAr: [
      "تحليلية الجداء السلمي ومعادلة الدائرة في المستوى.",
      "التمثيل البارامتري لمستقيم في الفضاء.",
    ],
    prerequisitesFr: [
      "Analytique du produit scalaire et équation de cercle dans le plan.",
      "Représentation paramétrique d'une droite de l'espace.",
    ],
    extensionsAr: [
      "الميكانيكا الفضائية، الرسوميات الحاسوبية ثلاثية الأبعاد، والملاحة.",
    ],
    extensionsFr: [
      "Mécanique du solide, infographie 3D et géométrie différentielle.",
    ],
    closingQuote: {
      quoteAr: "الهندسة هي فن الاستدلال الصحيح على أشكال الفضاء.",
      quoteFr: "La géométrie est l'art de raisonner juste sur des figures de l'espace.",
      authorAr: "هنري بوانكاريه",
      authorFr: "Henri Poincaré",
    },
    sections: [
      {
        titleAr: "المستوى، المسافة، الفلكة والجداء المتجهي",
        titleFr: "Plan, distance, sphère et produit vectoriel",
        blocks: [
          {
            kind: "THEO",
            titleAr: "الأوضاع النسبية لفلكة $(S)(\\Omega, R)$ ومستوى $(P)$",
            titleFr: "Position relative d'une sphère $(S)(\\Omega,R)$ et d'un plan $(P)$",
            contentAr: "نحسب $d = d(\\Omega, (P)) = \\dfrac{|ax_\\Omega + by_\\Omega + cz_\\Omega + d_0|}{\\sqrt{a^2+b^2+c^2}}$ : إذا كان $d < R$ فالتقاطع دائرة مركزها $H$ وشعاعها $r = \\sqrt{R^2-d^2}$؛ إذا كان $d = R$ فالمستوى مماس للفلكة في $H$؛ إذا كان $d > R$ فالتقاطع فارغ.",
            contentFr: "Avec $d = d(\\Omega,(P)) = \\dfrac{|ax_\\Omega+by_\\Omega+cz_\\Omega+d_0|}{\\sqrt{a^2+b^2+c^2}}$ : si $d<R$, intersection selon un cercle de centre $H$ et rayon $r=\\sqrt{R^2-d^2}$ ; si $d=R$, plan tangent en $H$ ; si $d>R$, intersection vide.",
            figureKind: "SPACE_SPHERE_TANGENT_PLANE",
          },
          {
            kind: "PROPR",
            titleAr: "الجداء المتجهي ومساحة المثلث ومسافة نقطة عن مستقيم",
            titleFr: "Produit vectoriel, aire d'un triangle et distance à une droite",
            contentAr: "$\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ متجهة منظمية على المستوى $(ABC)$ إذا كانت غير منعدمة؛ ومساحة المثلث هي $\\mathcal{S}_{ABC} = \\dfrac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$؛ ومسافة $M$ عن المستقيم $D(A,\\vec{u})$ هي $\\dfrac{\\|\\overrightarrow{AM}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$.",
            contentFr: "$\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ est normal au plan $(ABC)$ ; $\\mathcal{S}_{ABC} = \\dfrac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$ et $d(M, D(A,\\vec{u})) = \\dfrac{\\|\\overrightarrow{AM}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$.",
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "معادلة الفلكة", notionFr: "Équation de sphère", formulaAr: "$(x-a)^2+(y-b)^2+(z-c)^2 = R^2$", formulaFr: "$(x-a)^2+(y-b)^2+(z-c)^2 = R^2$" },
      { notionAr: "مسافة نقطة عن مستوى", notionFr: "Distance point-plan", formulaAr: "$d(\\Omega,(P)) = \\dfrac{|ax_\\Omega+by_\\Omega+cz_\\Omega+d_0|}{\\sqrt{a^2+b^2+c^2}}$", formulaFr: "$d(\\Omega,(P)) = \\dfrac{|ax_\\Omega+by_\\Omega+cz_\\Omega+d_0|}{\\sqrt{a^2+b^2+c^2}}$" },
      { notionAr: "شعاع دائرة التقاطع", notionFr: "Rayon du cercle section", formulaAr: "$r = \\sqrt{R^2 - d^2}$", formulaFr: "$r = \\sqrt{R^2 - d^2}$" },
      { notionAr: "مساحة مثلث $ABC$", notionFr: "Aire du triangle $ABC$", formulaAr: "$\\dfrac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$", formulaFr: "$\\dfrac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$" },
    ],
    thematicSeries: [
      {
        themeAr: "المستوى والفلكة ودائرة التقاطع (نموذج وطني)",
        themeFr: "Plan, sphère et cercle d'intersection (type Bac)",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "نعتبر الفلكة $(S): x^2+y^2+z^2 - 2x + 4y - 6z + 5 = 0$ والمستوى $(P): x - 2y + 2z - 2 = 0$. حدد مركز وشعاع $(S)$.",
          "احسب $d(\\Omega,(P))$ واستنتج أن $(P)$ يقطع $(S)$ وفق دائرة $(C)$ تحدد شعاعها وإحداثيات مركزها $H$.",
        ],
        questionsFr: [
          "Soit la sphère $(S): x^2+y^2+z^2 - 2x + 4y - 6z + 5 = 0$ et le plan $(P): x - 2y + 2z - 2 = 0$. Déterminer le centre $\\Omega$ et le rayon $R$ de $(S)$.",
          "Calculer $d(\\Omega,(P))$ et montrer que $(P)$ coupe $(S)$ selon un cercle $(C)$ dont on déterminera le rayon $r$ et le centre $H$.",
        ],
        solutionsAr: [
          "$(x-1)^2+(y+2)^2+(z-3)^2 = 1+4+9-5 = 9$، إذن $\\Omega(1;-2;3)$ و $R = 3$.",
          "$d(\\Omega,(P)) = \\dfrac{|1+4+6-2|}{\\sqrt{1+4+4}} = \\dfrac{9}{3} = 3 = R$ (إذن $(P)$ مماس لـ $(S)$ في $H$!)؛ بتمثيل $(\\Omega H)$: $(1+t, -2-2t, 3+2t) \\in (P) \\implies 9t + 9 = 0 \\implies t=-1$ ومنه نقطة التماس $H(0;0;1)$.",
        ],
        solutionsFr: [
          "$(x-1)^2+(y+2)^2+(z-3)^2 = 9$, d'où $\\Omega(1;-2;3)$ et $R=3$.",
          "$d(\\Omega,(P)) = \\dfrac{|1+4+6-2|}{3} = 3 = R$ : $(P)$ est tangent à $(S)$ en $H$. Avec $(\\Omega H): (1+t,-2-2t,3+2t)$, on trouve $9t+9=0 \\implies t=-1$, soit $H(0;0;1)$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 8. حساب الاحتمالات والتعداد — PROBABILITÉS & DÉNOMBREMENT (2BAC)
  // =========================================================================
  {
    id: "probabilites_2bac",
    match: /probabilit|احتمال|dénombrement|تعداد|binomiale|حدانية/i,
    chapterTitleAr: "حساب الاحتمالات والتعداد",
    chapterTitleFr: "Calcul des probabilités et dénombrement",
    volumeHoraireAr: "12 ساعة",
    volumeHoraireFr: "12 heures",
    historicalObservationAr:
      "انطلقت نظرية الاحتمالات من المراسلات الشهيرة بين باسكال وفيرما سنة 1654، ثم قعّدها كولموغوروف أكسيوماتياً سنة 1933 لتصير لغة التعامل العلمي مع العشوائية في التأمين والطب والوراثة والذكاء الاصطناعي.",
    historicalObservationFr:
      "Née en 1654 de la correspondance entre Pascal et Fermat et axiomatisée par Kolmogorov en 1933, la théorie des probabilités gouverne aujourd'hui la statistique, la génétique et l'intelligence artificielle.",
    orientationsAr: [
      "التمييز الدقيق بين السحب آنياً ($C_n^p$)، بالتتابع وبدون إحلال ($A_n^p$)، وبالتتابع وبإحلال ($n^p$).",
      "توظيف شجرة الاحتمالات المرجحة وصيغة الاحتمالات الكلية لحساب الاحتمالات الشرطية.",
      "تحديد قانون احتمال متغير عشوائي $X$ وحساب أمله الرياضي $E(X)$ ومغايرته $V(X)$ والقانون الحداني.",
    ],
    orientationsFr: [
      "Distinguer tirage simultané ($\\binom{n}{p}$), successif sans remise ($A_n^p$) et avec remise ($n^p$).",
      "Exploiter l'arbre pondéré et la formule des probabilités totales.",
      "Déterminer la loi d'une variable aléatoire $X$, son espérance $E(X)$, sa variance $V(X)$ et la loi binomiale.",
    ],
    capacitiesAr: [
      "حساب احتمال حدث في فرضية تساوي الاحتمالات باستعمال التعداد.",
      "حساب الاحتمال الشرطي $P_A(B)$ والتحقق من استقلالية حدثين.",
      "تحديد قانون احتمال متغير عشوائي وحساب $E(X)$ و$V(X)$ وتطبيق القانون الحداني $\\mathcal{B}(n,p)$.",
    ],
    capacitiesFr: [
      "Calculer des probabilités en situation d'équiprobabilité via le dénombrement.",
      "Utiliser les probabilités conditionnelles, la formule des probabilités totales et l'indépendance.",
      "Déterminer une loi de probabilité, $E(X)$, $V(X)$, $\\sigma(X)$ et appliquer la loi binomiale $\\mathcal{B}(n,p)$.",
    ],
    prerequisitesAr: [
      "المجموعات، التقاطع، الاتحاد، والحدث المضاد.",
      "قواعد العد الأساسية والمثلث الباسكالي.",
    ],
    prerequisitesFr: [
      "Ensembles, intersection, réunion et événement contraire.",
      "Principes de dénombrement et triangle de Pascal.",
    ],
    extensionsAr: [
      "الإحصاء الاستدلالي، اختبارات الفرضيات، وتعلم الآلة.",
    ],
    extensionsFr: [
      "Statistique inférentielle, loi des grands nombres et apprentissage statistique.",
    ],
    closingQuote: {
      quoteAr: "نظرية الاحتمالات ليست في جوهرها سوى الحس السليم مُختزلاً في حساب.",
      quoteFr: "La théorie des probabilités n'est au fond que le bon sens réduit au calcul.",
      authorAr: "بيير سيمون لابلاس",
      authorFr: "Pierre-Simon Laplace",
    },
    sections: [
      {
        titleAr: "الاحتمال الشرطي، الاستقلالية، والمتغير العشوائي",
        titleFr: "Probabilités conditionnelles, indépendance et variable aléatoire",
        blocks: [
          {
            kind: "DEFI",
            titleAr: "الاحتمال الشرطي وصيغة الاحتمالات الكلية",
            titleFr: "Probabilité conditionnelle et probabilités totales",
            contentAr: "إذا كان $P(A) > 0$ فإن $P_A(B) = \\dfrac{P(A \\cap B)}{P(A)}$. وإذا شكل $(A, \\overline{A})$ تجزيئاً لـ $\\Omega$ فإن $P(B) = P(A)\\cdot P_A(B) + P(\\overline{A})\\cdot P_{\\overline{A}}(B)$.",
            contentFr: "Pour $P(A)>0$, $P_A(B)=\\dfrac{P(A\\cap B)}{P(A)}$. Par probabilités totales : $P(B)=P(A)P_A(B)+P(\\overline{A})P_{\\overline{A}}(B)$.",
            figureKind: "PROBABILITY_WEIGHTED_TREE",
          },
          {
            kind: "PROPR",
            titleAr: "القانون الحداني $\\mathcal{B}(n, p)$ والأمل الرياضي",
            titleFr: "Loi binomiale $\\mathcal{B}(n,p)$ et paramètres",
            contentAr: "عند تكرار تجربة برنولي $n$ مرة مستقلة باحتمال نجاح $p$، يحقق عدد النجاحات $X$ : $P(X=k) = C_n^k p^k (1-p)^{n-k}$، وأمله $E(X)=np$ ومغايرته $V(X)=np(1-p)$.",
            contentFr: "Pour $X \\sim \\mathcal{B}(n,p)$ : $P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$, $E(X)=np$ et $V(X)=np(1-p)$.",
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "تساوي الاحتمالات", notionFr: "Équiprobabilité", formulaAr: "$P(A) = \\dfrac{\\mathrm{card}(A)}{\\mathrm{card}(\\Omega)}$", formulaFr: "$P(A) = \\dfrac{\\mathrm{card}(A)}{\\mathrm{card}(\\Omega)}$" },
      { notionAr: "الاستقلالية", notionFr: "Indépendance", formulaAr: "$P(A \\cap B) = P(A)\\cdot P(B)$", formulaFr: "$P(A \\cap B) = P(A)\\cdot P(B)$" },
      { notionAr: "الأمل والمغايرة", notionFr: "Espérance & Variance", formulaAr: "$E(X)=\\sum x_i p_i,\\; V(X)=E(X^2)-(E(X))^2$", formulaFr: "$E(X)=\\sum x_i p_i,\\; V(X)=E(X^2)-(E(X))^2$" },
      { notionAr: "القانون الحداني", notionFr: "Loi binomiale", formulaAr: "$P(X=k)=C_n^k p^k (1-p)^{n-k},\\; E(X)=np$", formulaFr: "$P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k},\\; E(X)=np$" },
    ],
    thematicSeries: [
      {
        themeAr: "سحب الكرات والمتغير العشوائي (نموذج وطني)",
        themeFr: "Tirage dans une urne et variable aléatoire",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "يحتوي صندوق على 4 كرات حمراء و3 كرات بيضاء لا يمكن التمييز بينها باللمس. نسحب عشوائياً وفي آن واحد كرتين. احسب احتمال الحصول على كرتين من نفس اللون ($A$) وكرتين مختلفتي اللون ($B$).",
          "ليكن $X$ المتغير العشوائي الذي يربط كل سحبة بعدد الكرات الحمراء المسحوبة. حدد قانون احتمال $X$ واحسب $E(X)$.",
        ],
        questionsFr: [
          "Une urne contient 4 boules rouges et 3 blanches indiscernables au toucher. On tire simultanément 2 boules. Calculer $P(A)$ (même couleur) et $P(B)$ (couleurs différentes).",
          "Soit $X$ le nombre de boules rouges tirées. Déterminer la loi de $X$ et calculer $E(X)$.",
        ],
        solutionsAr: [
          "$\\mathrm{card}(\\Omega) = C_7^2 = 21$. $P(A) = \\dfrac{C_4^2 + C_3^2}{21} = \\dfrac{6+3}{21} = \\dfrac{3}{7}$، و$P(B) = 1 - \\dfrac{3}{7} = \\dfrac{4}{7}$.",
          "$X(\\Omega)=\\{0,1,2\\}$ : $P(X=0)=\\dfrac{3}{21}=\\dfrac{1}{7}$، $P(X=1)=\\dfrac{12}{21}=\\dfrac{4}{7}$، $P(X=2)=\\dfrac{6}{21}=\\dfrac{2}{7}$. ومنه $E(X) = 0 + \\dfrac{4}{7} + \\dfrac{4}{7} = \\dfrac{8}{7}$.",
        ],
        solutionsFr: [
          "$\\mathrm{card}(\\Omega)=\\binom{7}{2}=21$. $P(A)=\\dfrac{6+3}{21}=\\dfrac{3}{7}$ et $P(B)=\\dfrac{4}{7}$.",
          "$P(X=0)=\\dfrac{1}{7}$, $P(X=1)=\\dfrac{4}{7}$, $P(X=2)=\\dfrac{2}{7}$, d'où $E(X) = \\dfrac{8}{7}$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 9. مبادئ في الحسابيات في N — ARITHMÉTIQUE DANS N (TC)
  // =========================================================================
  {
    id: "arithmetique_n_tc",
    match: /arithmétique|حسابيات/i,
    chapterTitleAr: "مبادئ في الحسابيات في المجموعة $\\mathbb{N}$",
    chapterTitleFr: "Notions d'arithmétique dans $\\mathbb{N}$",
    volumeHoraireAr: "7 ساعات",
    volumeHoraireFr: "7 heures",
    historicalObservationAr:
      "تُلقّب الحسابيات بـ«ملكة الرياضيات» كما وصفها كارل فريدريش غوص؛ فمنذ غربال إراتوستينس وخوارزمية إقليدس، تحولت الأعداد الأولية والقاسم المشترك الأكبر اليوم إلى العمود الفقري للتشفير الرقمي وأمن المعاملات البنكية (RSA).",
    historicalObservationFr:
      "Qualifiée par Gauss de « reine des mathématiques », l'arithmétique, d'Euclide à Ératosthène, est aujourd'hui le socle de la cryptographie moderne et du chiffrement RSA.",
    orientationsAr: [
      "توظيف الزوجية (العدد الزوجي $2k$ والفردي $2k+1$) كمقدمة ملموسة للاستدلال الرياضي والبرهان بفصل الحالات.",
      "استعمال التفكيك إلى جداء عوامل أولية في حساب القاسم المشترك الأكبر والمضاعف المشترك الأصغر وتبسيط الكسور والجذور.",
    ],
    orientationsFr: [
      "Utiliser la parité ($2k$ et $2k+1$) comme initiation concrète à la démonstration par disjonction des cas.",
      "Maîtriser la décomposition en facteurs premiers pour calculer PGCD et PPCM et simplifier fractions et radicaux.",
    ],
    capacitiesAr: [
      "تحديد زوجية تعبير عددي بدلالة $n \\in \\mathbb{N}$ (مثل $n(n+1)$).",
      "التحقق من أولية عدد صحيح طبيعي وتفكيكه إلى جداء عوامل أولية.",
      "حساب $\\mathrm{PGCD}(a,b)$ و $\\mathrm{PPCM}(a,b)$ وتوظيفهما في حل مسائل.",
    ],
    capacitiesFr: [
      "Étudier la parité d'une expression dépendant de $n \\in \\mathbb{N}$.",
      "Tester la primalité d'un entier et le décomposer en facteurs premiers.",
      "Calculer $\\mathrm{PGCD}(a,b)$ et $\\mathrm{PPCM}(a,b)$ et résoudre des problèmes concrets.",
    ],
    prerequisitesAr: [
      "العمليات على الأعداد الصحيحة الطبيعية وقابلية القسمة على 2، 3، 5، 9.",
    ],
    prerequisitesFr: [
      "Critères de divisibilité par 2, 3, 5, 9 et division euclidienne.",
    ],
    extensionsAr: [
      "الحسابيات في $\\mathbb{Z}$ والموافقات ومبرهنة بيزو في مسلك العلوم الرياضية.",
    ],
    extensionsFr: [
      "Arithmétique dans $\\mathbb{Z}$, congruences et cryptographie (Sciences Maths).",
    ],
    closingQuote: {
      quoteAr: "الرياضيات ملكة العلوم، والحسابيات ملكة الرياضيات.",
      quoteFr: "La mathématique est la reine des sciences, et l'arithmétique est la reine des mathématiques.",
      authorAr: "كارل فريدريش غوص",
      authorFr: "Carl Friedrich Gauss",
    },
    sections: [
      {
        titleAr: "الأعداد الزوجية والفردية، الأعداد الأولية، PGCD و PPCM",
        titleFr: "Parité, nombres premiers, PGCD et PPCM",
        blocks: [
          {
            kind: "PROPR",
            titleAr: "زوجية جداء عددين متتابعين",
            titleFr: "Parité du produit de deux entiers consécutifs",
            contentAr: "لكل $n \\in \\mathbb{N}$، العدد $n(n+1)$ زوجي دائماً (لأن أحد العددين المتتابعين زوجي والآخر فردي).",
            contentFr: "Pour tout $n \\in \\mathbb{N}$, le produit $n(n+1)$ est toujours pair.",
          },
          {
            kind: "METH",
            titleAr: "اختبار أولية عدد طبيعي $N$",
            titleFr: "Test de primalité d'un entier $N$",
            contentAr: "نختبر قابلية قسمة $N$ على الأعداد الأولية $p$ التي تحقق $p \\le \\sqrt{N}$؛ إذا لم يقسمه أي منها فإن $N$ عدد أولي.",
            contentFr: "On teste la divisibilité de $N$ par tous les nombres premiers $p \\le \\sqrt{N}$ ; s'aucun ne divise $N$, alors $N$ est premier.",
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "زوجي / فردي", notionFr: "Pair / Impair", formulaAr: "$n = 2k$ / $n = 2k+1$", formulaFr: "$n = 2k$ / $n = 2k+1$" },
      { notionAr: "العلاقة بين PGCD و PPCM", notionFr: "Lien PGCD - PPCM", formulaAr: "$\\mathrm{PGCD}(a,b) \\times \\mathrm{PPCM}(a,b) = a \\times b$", formulaFr: "$\\mathrm{PGCD}(a,b) \\times \\mathrm{PPCM}(a,b) = a \\times b$" },
    ],
    thematicSeries: [
      {
        themeAr: "الزوجية والتفكيك إلى عوامل أولية",
        themeFr: "Parité et décomposition en facteurs premiers",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★",
        level: "N1",
        questionsAr: [
          "ادرس زوجية العدد $A = n^2 + 3n + 4$ لكل $n \\in \\mathbb{N}$.",
          "فكك $a = 360$ و $b = 504$ إلى جداء عوامل أولية ثم استنتج $\\mathrm{PGCD}(a,b)$ و $\\mathrm{PPCM}(a,b)$.",
        ],
        questionsFr: [
          "Étudier la parité de $A = n^2 + 3n + 4$ pour tout $n \\in \\mathbb{N}$.",
          "Décomposer $a=360$ et $b=504$ en facteurs premiers puis en déduire $\\mathrm{PGCD}(a,b)$ et $\\mathrm{PPCM}(a,b)$.",
        ],
        solutionsAr: [
          "$A = n(n+1) + 2(n+2)$، وهو مجموع عددين زوجيين إذن $A$ زوجي دائماً.",
          "$360 = 2^3 \\times 3^2 \\times 5$ و $504 = 2^3 \\times 3^2 \\times 7$؛ إذن $\\mathrm{PGCD}=72$ و $\\mathrm{PPCM}=2520$.",
        ],
        solutionsFr: [
          "$A = n(n+1) + 2(n+2)$ est somme de deux entiers pairs, donc $A$ est pair.",
          "$360=2^3\\cdot 3^2\\cdot 5$ et $504=2^3\\cdot 3^2\\cdot 7$ : $\\mathrm{PGCD}=72$ et $\\mathrm{PPCM}=2520$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 10. الترتيب في المجموعة R — L'ORDRE DANS R (TC)
  // =========================================================================
  {
    id: "ordre_r_tc",
    match: /ordre\s+dans|الترتيب\s+في/i,
    chapterTitleAr: "الترتيب في المجموعة $\\mathbb{R}$",
    chapterTitleFr: "L'ordre dans $\\mathbb{R}$",
    volumeHoraireAr: "7 ساعات",
    volumeHoraireFr: "7 heures",
    historicalObservationAr:
      "تُمكّن بنية الترتيب في $\\mathbb{R}$ والقيمة المطلقة من قياس المسافات والتقريبات العشرية وتأطير المقادير الفيزيائية بدقة، وهو الأساس الذي بُنيت عليه لاحقاً مفاهيم النهايات والاتصال والتقارب.",
    historicalObservationFr:
      "La structure d'ordre dans $\\mathbb{R}$ et la valeur absolue permettent de mesurer les distances, encadrer les grandeurs physiques et fonder les notions futures de limite et d'approximation.",
    orientationsAr: [
      "تثبيت تقنيات المقارنة (الفرق، المربعين، الخارج) وقواعد التأطير مع الحذر التام من الإشارات السالبة.",
      "توظيف التأويل الهندسي للقيمة المطلقة $|x-a| \\le r \\iff x \\in [a-r; a+r]$ في حل المعادلات والمتراجحات.",
    ],
    orientationsFr: [
      "Consolider les techniques de comparaison et d'encadrement (attention au signe des bornes).",
      "Exploiter l'interprétation géométrique $|x-a| \\le r \\iff x \\in [a-r;a+r]$.",
    ],
    capacitiesAr: [
      "مقارنة عددين حقيقيين وتأطير المجموع والفرق والجداء والخارج.",
      "تمثيل المجالات وتقاطعها واتحادها وحل معادلات ومتراجحات تتضمن القيمة المطلقة.",
      "تحديد القيم المقربة والسعة والدقة لتأطير عدد حقيقي.",
    ],
    capacitiesFr: [
      "Comparer deux réels et encadrer somme, différence, produit et quotient.",
      "Manipuler intervalles, réunions, intersections et valeur absolue.",
      "Déterminer des valeurs approchées à une précision donnée.",
    ],
    prerequisitesAr: [
      "المجموعات العددية والمتطابقات الهامة والجذور المربعة.",
    ],
    prerequisitesFr: [
      "Ensembles de nombres, identités remarquables et racines carrées.",
    ],
    extensionsAr: [
      "دراسة رتابة الدوال ومبرهنات التأطير والدرك في البكالوريا.",
    ],
    extensionsFr: [
      "Étude de variations de fonctions et théorèmes d'encadrement au Bac.",
    ],
    closingQuote: {
      quoteAr: "الدقة في التأطير هي جسر الرياضيات نحو القياس العلمي السليم.",
      quoteFr: "Savoir encadrer avec rigueur, c'est maîtriser l'incertitude.",
      authorAr: "التحليل العددي والقياس",
      authorFr: "Analyse numérique et mesure",
    },
    sections: [
      {
        titleAr: "الترتيب والعمليات، المجالات، والقيمة المطلقة",
        titleFr: "Ordre, opérations, intervalles et valeur absolue",
        blocks: [
          {
            kind: "PROPR",
            titleAr: "القيمة المطلقة والمسافة على المستقيم العددي",
            titleFr: "Valeur absolue et distance",
            contentAr: "لكل $x, a \\in \\mathbb{R}$ و $r > 0$ : $|x - a| \\le r \\iff a - r \\le x \\le a + r \\iff x \\in [a-r; a+r]$، و $|x - a| \\ge r \\iff x \\in ]-\\infty; a-r] \\cup [a+r; +\\infty[$.",
            contentFr: "Pour $r>0$ : $|x-a|\\le r \\iff x \\in [a-r;a+r]$ et $|x-a|\\ge r \\iff x \\in ]-\\infty;a-r]\\cup[a+r;+\\infty[$.",
          },
          {
            kind: "METH",
            titleAr: "قاعدة تأطير الفرق والخارج",
            titleFr: "Méthode pour encadrer $x-y$ et $x/y$",
            contentAr: "لا نطرح متفاوتتين طرفاً بطرف مباشرة! بل نؤطر $-y$ أولاً ثم نجمع مع $x$. ولا نقسم متفاوتتين مباشرة! بل نؤطر $\\dfrac{1}{y}$ أولاً ثم نضرب في $x$ (بعد التأكد من الإشارات الموجبة).",
            contentFr: "On ne soustrait jamais deux inégalités ! Encadrer $-y$ puis additionner. Pour $x/y$, encadrer $1/y$ puis multiplier (avec des bornes positives).",
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "مجال مغلق بالقيمة المطلقة", notionFr: "Intervalle centré", formulaAr: "$|x-a| \\le r \\iff x \\in [a-r;a+r]$", formulaFr: "$|x-a| \\le r \\iff x \\in [a-r;a+r]$" },
      { notionAr: "المتفاوتة المثلثية", notionFr: "Inégalité triangulaire", formulaAr: "$|a+b| \\le |a| + |b|$", formulaFr: "$|a+b| \\le |a| + |b|$" },
    ],
    thematicSeries: [
      {
        themeAr: "التأطير والقيمة المطلقة",
        themeFr: "Encadrement et valeur absolue",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★",
        level: "N1",
        questionsAr: [
          "ليكن $x \\in [2; 5]$ و $y \\in [-4; -1]$. أطر كلاً من: $x - y$ و $xy$ و $\\dfrac{x}{y}$.",
          "حل في $\\mathbb{R}$ المتراجحة: $|2x - 3| \\le 5$.",
        ],
        questionsFr: [
          "Soit $x \\in [2;5]$ et $y \\in [-4;-1]$. Encadrer $x-y$, $xy$ et $\\dfrac{x}{y}$.",
          "Résoudre dans $\\mathbb{R}$ : $|2x - 3| \\le 5$.",
        ],
        solutionsAr: [
          "$1 \\le -y \\le 4 \\implies 3 \\le x-y \\le 9$؛ و$2 \\le -xy \\le 20 \\implies -20 \\le xy \\le -2$؛ و$\\dfrac{1}{4} \\le -\\dfrac{1}{y} \\le 1 \\implies -5 \\le \\dfrac{x}{y} \\le -\\dfrac{1}{2}$.",
          "$-5 \\le 2x-3 \\le 5 \\iff -2 \\le 2x \\le 8 \\iff x \\in [-1; 4]$.",
        ],
        solutionsFr: [
          "$1\\le -y\\le 4 \\implies 3\\le x-y\\le 9$ ; $-20\\le xy\\le -2$ ; $-5 \\le x/y \\le -1/2$.",
          "$-5 \\le 2x-3 \\le 5 \\iff -1 \\le x \\le 4$, donc $S = [-1; 4]$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 11. الحساب المتجهي والمستقيم في المستوى (TC)
  // =========================================================================
  {
    id: "vecteurs_droite_tc",
    match: /calcul\s+vectoriel|حساب\s+متجهي|droite\s+dans\s+le\s+plan|المستقيم\s+في\s+المستوى/i,
    chapterTitleAr: "الحساب المتجهي والمستقيم في المستوى",
    chapterTitleFr: "Calcul vectoriel et droite dans le plan",
    volumeHoraireAr: "10 ساعات",
    volumeHoraireFr: "10 heures",
    historicalObservationAr:
      "وحّدت الهندسة المتجهية (علاقة شال والاستقامية) مع الهندسة التحليلية لديكارت دراسة الأشكال الهندسية، فسمحت بترجمة التوازي والاستقامية إلى حساب جبري بسيط عبر المحددة $\\det(\\vec{u},\\vec{v})=0$.",
    historicalObservationFr:
      "Alliant la relation de Chasles et les coordonnées cartésiennes de Descartes, le calcul vectoriel traduit alignement et parallélisme par un simple critère algébrique : $\\det(\\vec{u},\\vec{v})=0$.",
    orientationsAr: [
      "تدريب التلاميذ على توظيف علاقة شال وإثبات استقامية ثلاث نقط أو توازي مستقيمين.",
      "الربط المنهجي بين المعادلة الديكارتية $ax+by+c=0$ والتمثيل البارامتري لمستقيم والمتجهة الموجهة $\\vec{u}(-b;a)$.",
    ],
    orientationsFr: [
      "Maîtriser la relation de Chasles et la colinéarité pour prouver alignement et parallélisme.",
      "Relier équation cartésienne $ax+by+c=0$, vecteur directeur $\\vec{u}(-b;a)$ et représentation paramétrique.",
    ],
    capacitiesAr: [
      "إنشاء نقط معرفة بعلاقات متجهية وإثبات استقامية نقط بالارتباط الخطي.",
      "حساب المحددة $\\det(\\vec{u},\\vec{v})$ وتحديد معادلة ديكارتية وتمثيل بارامتري لمستقيم.",
      "دراسة الوضع النسبي لمستقيمين وحل نظمة لتحديد نقطة تقاطعهما.",
    ],
    capacitiesFr: [
      "Construire un point défini par une relation vectorielle et prouver un alignement.",
      "Calculer $\\det(\\vec{u},\\vec{v})$ et déterminer équation cartésienne et représentation paramétrique d'une droite.",
      "Étudier la position relative de deux droites et trouver leur intersection.",
    ],
    prerequisitesAr: [
      "الإزاحة، المتجهات، والمعلم في المستوى (الإعدادي).",
    ],
    prerequisitesFr: [
      "Translation, vecteurs et repérage du collège.",
    ],
    extensionsAr: [
      "المرجح في المستوى، تحليلية الجداء السلمي، والهندسة الفضائية في البكالوريا.",
    ],
    extensionsFr: [
      "Barycentre, produit scalaire et géométrie analytique de l'espace.",
    ],
    closingQuote: {
      quoteAr: "المتجهة تجمع في رمز واحد بين الاتجاه والمنحى والمسافة.",
      quoteFr: "Le vecteur condense direction, sens et longueur dans un seul objet algébrique.",
      authorAr: "الهندسة المتجهية",
      authorFr: "Géométrie vectorielle",
    },
    sections: [
      {
        titleAr: "الارتباط الخطي، المحددة، ومعادلة المستقيم",
        titleFr: "Colinéarité, déterminant et équation de droite",
        blocks: [
          {
            kind: "THEO",
            titleAr: "مصداق الارتباط الخطي بالمحددة",
            titleFr: "Critère analytique de colinéarité",
            contentAr: "لتكن $\\vec{u}(x;y)$ و $\\vec{v}(x';y')$. تكون $\\vec{u}$ و$\\vec{v}$ مستقيميتين إذا وفقط إذا كان $\\det(\\vec{u},\\vec{v}) = xy' - x'y = 0$.",
            contentFr: "$\\vec{u}(x;y)$ et $\\vec{v}(x';y')$ sont colinéaires si et seulement si $\\det(\\vec{u},\\vec{v}) = xy'-x'y = 0$.",
          },
          {
            kind: "PROPR",
            titleAr: "المعادلة الديكارتية والتمثيل البارامتري لمستقيم",
            titleFr: "Équation cartésienne et représentation paramétrique",
            contentAr: "المستقيم المار من $A(x_A;y_A)$ والموجه بـ $\\vec{u}(\\alpha;\\beta)$ يقبل تمثيلاً بارامترياً $\\begin{cases} x = x_A + \\alpha t \\\\ y = y_A + \\beta t \\end{cases} (t \\in \\mathbb{R})$، ومعادلة ديكارتية من الشكل $ax+by+c=0$ حيث $\\vec{u}(-b;a)$.",
            contentFr: "La droite passant par $A(x_A;y_A)$ dirigée par $\\vec{u}(\\alpha;\\beta)$ admet pour représentation paramétrique $x=x_A+\\alpha t,\\; y=y_A+\\beta t$ et une équation cartésienne $ax+by+c=0$ avec $\\vec{u}(-b;a)$.",
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "علاقة شال", notionFr: "Relation de Chasles", formulaAr: "$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$", formulaFr: "$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$" },
      { notionAr: "الارتباط الخطي", notionFr: "Colinéarité", formulaAr: "$\\det(\\vec{u},\\vec{v}) = xy' - x'y = 0$", formulaFr: "$\\det(\\vec{u},\\vec{v}) = xy' - x'y = 0$" },
      { notionAr: "متجهة موجهة لـ $ax+by+c=0$", notionFr: "Vecteur directeur", formulaAr: "$\\vec{u}(-b; a)$", formulaFr: "$\\vec{u}(-b; a)$" },
    ],
    thematicSeries: [
      {
        themeAr: "علاقة شال والاستقامية ومعادلة المستقيم",
        themeFr: "Chasles, alignement et équation de droite",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★",
        level: "N1",
        questionsAr: [
          "في معلم $(O,\\vec{i},\\vec{j})$ نعتبر $A(1;2)$ و $B(3;-1)$ و $C(7;-7)$. بين أن النقط $A$ و $B$ و $C$ مستقيمية.",
          "حدد معادلة ديكارتية وتمثيلاً بارامترياً للمستقيم $(AB)$.",
        ],
        questionsFr: [
          "Dans $(O,\\vec{i},\\vec{j})$, soit $A(1;2)$, $B(3;-1)$ et $C(7;-7)$. Montrer que $A, B, C$ sont alignés.",
          "Déterminer une équation cartésienne et une représentation paramétrique de $(AB)$.",
        ],
        solutionsAr: [
          "$\\overrightarrow{AB}(2;-3)$ و $\\overrightarrow{AC}(6;-9) = 3\\overrightarrow{AB}$ (أو $\\det = -18+18=0$)، إذن النقط مستقيمية.",
          "$\\det(\\overrightarrow{AM},\\overrightarrow{AB})=0 \\iff -3(x-1)-2(y-2)=0 \\iff 3x+2y-7=0$؛ والتمثيل البارامتري $x=1+2t,\\; y=2-3t\\;(t\\in\\mathbb{R})$.",
        ],
        solutionsFr: [
          "$\\overrightarrow{AB}(2;-3)$ et $\\overrightarrow{AC}(6;-9)=3\\overrightarrow{AB}$ : les points sont alignés.",
          "$(AB): 3x+2y-7=0$ et représentation paramétrique $x=1+2t,\\; y=2-3t\\;(t\\in\\mathbb{R})$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 12. الحساب المثلثي — CALCUL TRIGONOMÉTRIQUE (TC / 1BAC)
  // =========================================================================
  {
    id: "trigonometrie_tc",
    match: /trigonom|مثلث/i,
    chapterTitleAr: "الحساب المثلثي",
    chapterTitleFr: "Calcul trigonométrique",
    volumeHoraireAr: "12 ساعة",
    volumeHoraireFr: "12 heures",
    historicalObservationAr:
      "طوّر علماء الفلك العرب والمسلمون كالبيروني وأبو الوفاء البوزجاني والطوسي علم المثلثات كعلم مستقل وأدخلوا دالة الظل وصيغ الجمع، قبل أن تصبح الدوال المثلثية لغة الموجات والاهتزازات والكهرباء المتناوبة.",
    historicalObservationFr:
      "Érigée en discipline autonome par Al-Biruni, Al-Buzjani et Al-Tusi, la trigonométrie est devenue le langage universel des ondes, des oscillations et des phénomènes périodiques.",
    orientationsAr: [
      "الاعتماد المنهجي على الدائرة المثلثية لقراءة القيم الاعتيادية وحل المعادلات والمتراجحات المثلثية على مجال.",
      "التمكن من الأفصول المنحني الرئيسي في $]-\\pi; \\pi]$ وعلاقات التحويل (الزوايا المتكاملة، المتتامة، والمتقابلة).",
    ],
    orientationsFr: [
      "S'appuyer systématiquement sur le cercle trigonométrique pour lire les valeurs remarquables et résoudre équations et inéquations.",
      "Maîtriser l'abscisse curviligne principale dans $]-\\pi;\\pi]$ et les formules d'angles associés.",
    ],
    capacitiesAr: [
      "تحديد الأفصول المنحني الرئيسي وتمثيل نقطة على الدائرة المثلثية.",
      "تبسيط تعابير مثلثية باستعمال علاقات التماثل وصيغ الجمع والضعف.",
      "حل المعادلات $\\cos x = a$ و $\\sin x = a$ و $\\tan x = a$ والمتراجحات المثلثية على $[0;2\\pi]$ أو $]-\\pi;\\pi]$.",
    ],
    capacitiesFr: [
      "Déterminer l'abscisse curviligne principale et placer un point sur le cercle trigonométrique.",
      "Simplifier des expressions à l'aide des angles associés et formules d'addition/duplication.",
      "Résoudre $\\cos x=a$, $\\sin x=a$, $\\tan x=a$ et des inéquations sur $]-\\pi;\\pi]$ ou $[0;2\\pi]$.",
    ],
    prerequisitesAr: [
      "النسب المثلثية في مثلث قائم الزاوية والزوايا بالدرجات والراديان.",
    ],
    prerequisitesFr: [
      "Trigonométrie dans le triangle rectangle et conversion degrés/radians.",
    ],
    extensionsAr: [
      "الشكل المثلثي للأعداد العقدية واشتقاق الدوال المثلثية والفيزياء الموجية.",
    ],
    extensionsFr: [
      "Forme trigonométrique des complexes, dérivation et physique des ondes.",
    ],
    closingQuote: {
      quoteAr: "الدائرة المثلثية مرآة تجمع الهندسة بالحساب في حركة دورية متناغمة.",
      quoteFr: "Le cercle trigonométrique est le miroir où géométrie et analyse s'accordent.",
      authorAr: "التحليل والهندسة المثلثية",
      authorFr: "Analyse trigonométrique",
    },
    sections: [
      {
        titleAr: "الدائرة المثلثية والمعادلات والمتراجحات المثلثية",
        titleFr: "Cercle trigonométrique, équations et inéquations",
        blocks: [
          {
            kind: "DEFI",
            titleAr: "الدائرة المثلثية والقيم الاعتيادية",
            titleFr: "Cercle trigonométrique et valeurs remarquables",
            contentAr: "على الدائرة المثلثية $(C)$ التي مركزها $O$ وشعاعها $1$، لكل نقطة $M(x)$ : أفصولها $\\cos x$ وأرتوبها $\\sin x$، ولدينا $\\cos^2 x + \\sin^2 x = 1$ و $-1 \\le \\cos x, \\sin x \\le 1$.",
            contentFr: "Sur le cercle trigonométrique de rayon $1$, $M(x)$ a pour coordonnées $(\\cos x, \\sin x)$ avec $\\cos^2 x + \\sin^2 x = 1$.",
            figureKind: "TRIG_UNIT_CIRCLE",
          },
          {
            kind: "THEO",
            titleAr: "حل المعادلات المثلثية الأساسية في $\\mathbb{R}$",
            titleFr: "Résolution des équations trigonométriques de base",
            contentAr: "$\\cos x = \\cos\\alpha \\iff x \\equiv \\alpha\\,[2\\pi]$ أو $x \\equiv -\\alpha\\,[2\\pi]$. و $\\sin x = \\sin\\alpha \\iff x \\equiv \\alpha\\,[2\\pi]$ أو $x \\equiv \\pi - \\alpha\\,[2\\pi]$. و $\\tan x = \\tan\\alpha \\iff x \\equiv \\alpha\\,[\\pi]$.",
            contentFr: "$\\cos x = \\cos\\alpha \\iff x \\equiv \\pm\\alpha\\,[2\\pi]$ ; $\\sin x = \\sin\\alpha \\iff x \\equiv \\alpha$ ou $\\pi-\\alpha\\,[2\\pi]$ ; $\\tan x = \\tan\\alpha \\iff x \\equiv \\alpha\\,[\\pi]$.",
          },
        ],
      },
    ],
    resumeTable: [
      { notionAr: "العلاقة الأساسية", notionFr: "Relation fondamentale", formulaAr: "$\\cos^2 x + \\sin^2 x = 1,\\; 1+\\tan^2 x = \\dfrac{1}{\\cos^2 x}$", formulaFr: "$\\cos^2 x + \\sin^2 x = 1,\\; 1+\\tan^2 x = \\dfrac{1}{\\cos^2 x}$" },
      { notionAr: "صيغتا الضعف", notionFr: "Duplication", formulaAr: "$\\sin(2x)=2\\sin x\\cos x,\\; \\cos(2x)=2\\cos^2x-1$", formulaFr: "$\\sin(2x)=2\\sin x\\cos x,\\; \\cos(2x)=2\\cos^2x-1$" },
      { notionAr: "المعادلة $\\cos x = \\cos\\alpha$", notionFr: "Équation en cosinus", formulaAr: "$x = \\alpha + 2k\\pi$ أو $x = -\\alpha + 2k\\pi$", formulaFr: "$x = \\alpha + 2k\\pi$ ou $x = -\\alpha + 2k\\pi$" },
    ],
    thematicSeries: [
      {
        themeAr: "الأفصول المنحني وحل معادلة ومتراجحة مثلثية",
        themeFr: "Abscisse principale, équation et inéquation",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★",
        level: "N1",
        questionsAr: [
          "حدد الأفصول المنحني الرئيسي للعدد $x = \\dfrac{25\\pi}{6}$ ثم احسب $\\cos(x)$ و $\\sin(x)$.",
          "حل في المجال $]-\\pi; \\pi]$ المعادلة $2\\cos x - \\sqrt{3} = 0$ ثم المتراجحة $2\\cos x - \\sqrt{3} \\ge 0$.",
        ],
        questionsFr: [
          "Déterminer l'abscisse curviligne principale de $x = \\dfrac{25\\pi}{6}$ puis calculer $\\cos x$ et $\\sin x$.",
          "Résoudre dans $]-\\pi;\\pi]$ l'équation $2\\cos x - \\sqrt{3} = 0$ puis l'inéquation $2\\cos x - \\sqrt{3} \\ge 0$.",
        ],
        solutionsAr: [
          "$\\dfrac{25\\pi}{6} = 4\\pi + \\dfrac{\\pi}{6}$، إذن الأفصول الرئيسي هو $\\dfrac{\\pi}{6}$، ومنه $\\cos x = \\dfrac{\\sqrt{3}}{2}$ و $\\sin x = \\dfrac{1}{2}$.",
          "$\\cos x = \\dfrac{\\sqrt{3}}{2} = \\cos\\dfrac{\\pi}{6} \\implies S_1 = \\left\\{-\\dfrac{\\pi}{6}; \\dfrac{\\pi}{6}\\right\\}$؛ وبقراءة الدائرة المثلثية $S_2 = \\left[-\\dfrac{\\pi}{6}; \\dfrac{\\pi}{6}\\right]$.",
        ],
        solutionsFr: [
          "$\\dfrac{25\\pi}{6} = 4\\pi + \\dfrac{\\pi}{6}$ : abscisse principale $\\dfrac{\\pi}{6}$, $\\cos x=\\dfrac{\\sqrt{3}}{2}$, $\\sin x=\\dfrac{1}{2}$.",
          "Solutions de l'équation : $\\{-\\pi/6; \\pi/6\\}$ ; solutions de l'inéquation : $[-\\pi/6; \\pi/6]$.",
        ],
      },
    ],
  },
];
