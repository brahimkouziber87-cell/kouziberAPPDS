/**
 * مسارات الرائز التشخيصي المتخصصة (الآداب والعلوم الإنسانية · الاقتصاد والتدبير · الجذع المشترك العلمي)
 * Specialized Diagnostic Tracks for Lettres, Économie-Gestion, and Tronc Commun Scientifique
 *
 * يُكمل هذا الملف محرك diagnosticGenerator.ts لتوفير 5 مسارات تشخيصية حقيقية ومتمايزة
 * بدل تعميم الأسئلة العلمية على جميع الشعب.
 */

import type { MoroccanDiagnosticPaper } from "./diagnosticGenerator";

export function buildLettresDiagnosticPaper(
  trackCode: string,
  duration: string,
  model: "A" | "B"
): MoroccanDiagnosticPaper {
  const isModelA = model === "A";
  const levelLabelAr = trackCode.startsWith("2BAC")
    ? "السنة الثانية بكالوريا آداب وعلوم إنسانية وتعليم أصيل"
    : trackCode.startsWith("1BAC")
    ? "السنة الأولى بكالوريا آداب وعلوم إنسانية وتعليم أصيل"
    : "الجذع المشترك للآداب والعلوم الإنسانية والتعليم الأصيل";
  const levelLabelFr = trackCode.startsWith("2BAC")
    ? "2ème Bac Lettres et Sciences Humaines"
    : trackCode.startsWith("1BAC")
    ? "1ère Bac Lettres et Sciences Humaines"
    : "Tronc Commun Lettres et Sciences Humaines";

  return {
    titleAr: "الرائز التشخيصي الرسمي لتقويم المستلزمات — مسلك الآداب والعلوم الإنسانية",
    titleFr: "Test Diagnostique Officiel des Prérequis — Filière Lettres & Sciences Humaines",
    subtitleAr: `المستوى: ${levelLabelAr} (${isModelA ? "النموذج أ" : "النموذج ب"}) · المدة: ${duration}`,
    subtitleFr: `Niveau : ${levelLabelFr} (${isModelA ? "Sujet A" : "Sujet B"}) · Durée : ${duration}`,
    duration,
    masteryThresholdPercent: 70,
    instructionsAr: [
      "يرصد هذا الرائز المكتسبات الأساسية الضرورية لمسلك الآداب والعلوم الإنسانية (الحساب العددي، النسب المئوية، المعادلات البسيطة، المتتاليات، والإحصاء).",
      "ضع علامة (X) في الخانة المقابلة للجواب الصحيح في الجزء الأول.",
      "اعرض مراحل الحساب بوضوح في التمارين التطبيقية والوضعية المسألة.",
    ],
    instructionsFr: [
      "Ce test évalue les prérequis essentiels de la filière Lettres (calcul numérique, pourcentages, équations, suites et statistiques).",
      "Cochez d'une croix (X) la bonne réponse dans le QCM.",
      "Justifiez brièvement chaque calcul dans les exercices et le problème.",
    ],
    domains: [
      { code: "D1", labelAr: "الحساب العددي والنسب المئوية", labelFr: "Calcul numérique & Pourcentages", weightPercent: 30 },
      { code: "D2", labelAr: "المعادلات والمتراجحات والنظمات", labelFr: "Équations, Inéquations & Systèmes", weightPercent: 30 },
      { code: "D3", labelAr: "المتتاليات العددية والدوال البسيطة", labelFr: "Suites & Fonctions élémentaires", weightPercent: 20 },
      { code: "D4", labelAr: "الإحصاء الوصفي والتعداد", labelFr: "Statistiques & Dénombrement", weightPercent: 20 },
    ],
    qcmItems: [
      {
        id: "let_q1",
        questionAr: `ارتفع ثمن كتاب قيمته ${isModelA ? "120" : "150"} درهماً بنسبة 20%. ما هو ثمنه الجديد؟`,
        questionFr: `Un livre coûte ${isModelA ? "120" : "150"} DH et augmente de 20%. Quel est son nouveau prix ?`,
        domainAr: "النسب المئوية",
        domainFr: "Pourcentages",
        points: "1.5",
        optionsAr: [
          { code: "A", text: isModelA ? "140 درهماً" : "170 درهماً", isCorrect: false },
          { code: "B", text: isModelA ? "144 درهماً" : "180 درهماً", isCorrect: true },
          { code: "C", text: isModelA ? "132 درهماً" : "165 درهماً", isCorrect: false },
          { code: "D", text: isModelA ? "96 درهماً" : "120 درهماً", isCorrect: false },
        ],
        optionsFr: [
          { code: "A", text: isModelA ? "140 DH" : "170 DH", isCorrect: false },
          { code: "B", text: isModelA ? "144 DH" : "180 DH", isCorrect: true },
          { code: "C", text: isModelA ? "132 DH" : "165 DH", isCorrect: false },
          { code: "D", text: isModelA ? "96 DH" : "120 DH", isCorrect: false },
        ],
        correctCode: "B",
        justificationAr: isModelA ? "120 × 1,2 = 144 درهماً." : "150 × 1,2 = 180 درهماً.",
        justificationFr: isModelA ? "120 × 1,2 = 144 DH." : "150 × 1,2 = 180 DH.",
        commonErrorAr: "إضافة 20 درهماً مباشرة بدل حساب 20% من الثمن الأصلي.",
        commonErrorFr: "Ajouter 20 DH directement au lieu de multiplier par 1,20.",
        didacticalOriginAr: "الخلط بين الزيادة المطلقة والزيادة النسبية.",
        didacticalOriginFr: "Confusion entre variation absolue et variation relative.",
        remediationPlanAr: "التدريب على المعامل الضربي للزيادة (1 + t/100) وللتخفيض (1 - t/100).",
        remediationPlanFr: "Travailler le coefficient multiplicateur (1 ± t/100).",
      },
      {
        id: "let_q2",
        questionAr: `ما هو حل المعادلة $2x - ${isModelA ? "6" : "8"} = ${isModelA ? "10" : "12"}$ في $\\mathbb{R}$؟`,
        questionFr: `Quelle est la solution dans $\\mathbb{R}$ de $2x - ${isModelA ? "6" : "8"} = ${isModelA ? "10" : "12"}$ ?`,
        domainAr: "المعادلات",
        domainFr: "Équations",
        points: "1.5",
        optionsAr: [
          { code: "A", text: isModelA ? "$x = 2$" : "$x = 2$", isCorrect: false },
          { code: "B", text: isModelA ? "$x = 8$" : "$x = 10$", isCorrect: true },
          { code: "C", text: isModelA ? "$x = 16$" : "$x = 20$", isCorrect: false },
          { code: "D", text: isModelA ? "$x = -8$" : "$x = -10$", isCorrect: false },
        ],
        optionsFr: [
          { code: "A", text: "$x = 2$", isCorrect: false },
          { code: "B", text: isModelA ? "$x = 8$" : "$x = 10$", isCorrect: true },
          { code: "C", text: isModelA ? "$x = 16$" : "$x = 20$", isCorrect: false },
          { code: "D", text: isModelA ? "$x = -8$" : "$x = -10$", isCorrect: false },
        ],
        correctCode: "B",
        justificationAr: isModelA ? "$2x = 16 \\implies x = 8$." : "$2x = 20 \\implies x = 10$.",
        justificationFr: isModelA ? "$2x = 16 \\implies x = 8$." : "$2x = 20 \\implies x = 10$.",
        commonErrorAr: "نسيان تغيير إشارة الحد عند نقله للطرف الآخر.",
        commonErrorFr: "Oubli du changement de signe lors de la transposition.",
        didacticalOriginAr: "ضعف التمكن من قواعد التكافؤ الجبري.",
        didacticalOriginFr: "Fragilité sur les opérations conservant l'égalité.",
        remediationPlanAr: "إنجاز تمارين متدرجة حول المعادلات من الدرجة الأولى.",
        remediationPlanFr: "Série d'entraînement sur les équations du premier degré.",
      },
      {
        id: "let_q3",
        questionAr: `المتوسط الحسابي للنقط: ${isModelA ? "10 و 12 و 14 و 16" : "8 و 12 و 14 و 18"} هو:`,
        questionFr: `La moyenne arithmétique des notes ${isModelA ? "10, 12, 14, 16" : "8, 12, 14, 18"} est :`,
        domainAr: "الإحصاء الوصفي",
        domainFr: "Statistiques",
        points: "1.5",
        optionsAr: [
          { code: "A", text: "13", isCorrect: true },
          { code: "B", text: "12", isCorrect: false },
          { code: "C", text: "14", isCorrect: false },
          { code: "D", text: "15", isCorrect: false },
        ],
        optionsFr: [
          { code: "A", text: "13", isCorrect: true },
          { code: "B", text: "12", isCorrect: false },
          { code: "C", text: "14", isCorrect: false },
          { code: "D", text: "15", isCorrect: false },
        ],
        correctCode: "A",
        justificationAr: "مجموع النقط هو 52 مقسوم على 4 يساوي 13.",
        justificationFr: "Somme = 52 divisée par 4 égale 13.",
        commonErrorAr: "القسمة على 2 أو الخلط مع القيمة الوسطية دون جمع.",
        commonErrorFr: "Division erronée ou oubli d'une valeur.",
        didacticalOriginAr: "عدم استحضار صيغة المتوسط الحسابي $\\bar{x} = \\frac{\\sum x_i}{N}$.",
        didacticalOriginFr: "Méconnaissance de la formule $\\bar{x} = \\frac{\\sum x_i}{N}$.",
        remediationPlanAr: "تطبيقات إحصائية على نقط القسم وحساب المعدل والمتوسط المرجح.",
        remediationPlanFr: "Exercices de calcul de moyennes simples et pondérées.",
      },
      {
        id: "let_q4",
        questionAr: `لتكن $(u_n)$ متتالية حسابية حدها الأول $u_0 = ${isModelA ? "3" : "5"}$ وأساسها $r = 2$. ما قيمة $u_4$؟`,
        questionFr: `Soit $(u_n)$ une suite arithmétique de premier terme $u_0 = ${isModelA ? "3" : "5"}$ et de raison $r=2$. Que vaut $u_4$ ?`,
        domainAr: "المتتاليات العددية",
        domainFr: "Suites numériques",
        points: "1.5",
        optionsAr: [
          { code: "A", text: isModelA ? "9" : "11", isCorrect: false },
          { code: "B", text: isModelA ? "11" : "13", isCorrect: true },
          { code: "C", text: isModelA ? "13" : "15", isCorrect: false },
          { code: "D", text: isModelA ? "24" : "40", isCorrect: false },
        ],
        optionsFr: [
          { code: "A", text: isModelA ? "9" : "11", isCorrect: false },
          { code: "B", text: isModelA ? "11" : "13", isCorrect: true },
          { code: "C", text: isModelA ? "13" : "15", isCorrect: false },
          { code: "D", text: isModelA ? "24" : "40", isCorrect: false },
        ],
        correctCode: "B",
        justificationAr: isModelA ? "$u_4 = u_0 + 4r = 3 + 8 = 11$." : "$u_4 = u_0 + 4r = 5 + 8 = 13$.",
        justificationFr: isModelA ? "$u_4 = u_0 + 4r = 3 + 8 = 11$." : "$u_4 = u_0 + 4r = 5 + 8 = 13$.",
        commonErrorAr: "استعمال $(n-1)r$ بدل $nr$ عندما يكون الحد الأول $u_0$.",
        commonErrorFr: "Confondre $u_0 + nr$ et $u_1 + (n-1)r$.",
        didacticalOriginAr: "عدم الانتباه لرتبة الحد الأول.",
        didacticalOriginFr: "Confusion sur l'indice initial de la suite.",
        remediationPlanAr: "مراجعة صيغة الحد العام لمتتالية حسابية وهندسية.",
        remediationPlanFr: "Révision des formules explicites des suites arithmétiques et géométriques.",
      },
    ],
    directExercises: [
      {
        id: "let_ex1",
        number: 1,
        titleAr: "المعادلات من الدرجة الثانية والنظمات",
        titleFr: "Équations du second degré et systèmes",
        domainAr: "الجبر والمعادلات",
        domainFr: "Algèbre et équations",
        totalPoints: "7.0",
        prerequisiteAr: "حساب المميز $\\Delta$ وحل نظمة معادلتين من الدرجة الأولى.",
        prerequisiteFr: "Discriminant $\\Delta$ et résolution d'un système $2\\times 2$.",
        questionsAr: [
          { label: "1)", text: `حل في $\\mathbb{R}$ المعادلة: $x^2 - ${isModelA ? "5x + 6" : "7x + 12"} = 0$.`, points: "3.5" },
          { label: "2)", text: `حل في $\\mathbb{R}^2$ النظمة: $\\begin{cases} x + y = ${isModelA ? "10" : "12"} \\\\ 2x - y = ${isModelA ? "5" : "6"} \\end{cases}$.`, points: "3.5" },
        ],
        questionsFr: [
          { label: "1)", text: `Résoudre dans $\\mathbb{R}$ : $x^2 - ${isModelA ? "5x + 6" : "7x + 12"} = 0$.`, points: "3.5" },
          { label: "2)", text: `Résoudre dans $\\mathbb{R}^2$ : $\\begin{cases} x + y = ${isModelA ? "10" : "12"} \\\\ 2x - y = ${isModelA ? "5" : "6"} \\end{cases}$.`, points: "3.5" },
        ],
        solutionsAr: [
          isModelA ? "$\\Delta = 25 - 24 = 1$, الحلان هما $x_1 = 2$ و $x_2 = 3$." : "$\\Delta = 49 - 48 = 1$, الحلان هما $x_1 = 3$ و $x_2 = 4$.",
          isModelA ? "بجمع المعادلتين $3x = 15 \\implies x = 5$ و $y = 5$." : "بجمع المعادلتين $3x = 18 \\implies x = 6$ و $y = 6$.",
        ],
        solutionsFr: [
          isModelA ? "$\\Delta = 1$, $S = \\{2 ; 3\\}$." : "$\\Delta = 1$, $S = \\{3 ; 4\\}$.",
          isModelA ? "Par addition, $3x = 15 \\implies x=5$ et $y=5$." : "Par addition, $3x = 18 \\implies x=6$ et $y=6$.",
        ],
        errorAnalysisAr: "أخطاء شائعة في إشارة $-b$ داخل صيغة الجذور أو في التعويض.",
        errorAnalysisFr: "Erreurs de signe sur $-b$ dans les racines ou dans la substitution.",
        remediationAr: "بطاقة منهجية مبسطة لخطوات المميز $\\Delta$ والتحقق بالتعويض.",
        remediationFr: "Fiche méthode pas à pas sur le discriminant et la vérification.",
      },
    ],
    synthesisProblem: {
      titleAr: "وضعية مسألة: تدبير مكتبة مدرسية (النسب والتعداد)",
      titleFr: "Situation problème : gestion d'une bibliothèque scolaire",
      contextAr: `تضم مكتبة ثقافية ${isModelA ? "400" : "500"} كتاب منها 60% كتب أدبية و40% كتب تاريخية.`,
      contextFr: `Une bibliothèque compte ${isModelA ? "400" : "500"} ouvrages : 60% de littérature et 40% d'histoire.`,
      totalPoints: "7.0",
      partsAr: [
        {
          partTitle: "توزيع الكتب والتطور السنوي",
          points: "7.0",
          questions: [
            "احسب عدد الكتب الأدبية وعدد الكتب التاريخية في المكتبة.",
            "قررت إدارة المكتبة اقتناء 50 كتاباً جديداً في الأدب كل سنة. عبر عن عدد الكتب الأدبية $u_n$ بعد $n$ سنة ثم احسبه بعد 4 سنوات.",
          ],
          solutions: [
            isModelA ? "الكتب الأدبية: $240$ كتاباً، والتاريخية: $160$ كتاباً." : "الكتب الأدبية: $300$ كتاب، والتاريخية: $200$ كتاب.",
            isModelA ? "$u_n = 240 + 50n$، وبعد 4 سنوات $u_4 = 440$ كتاباً." : "$u_n = 300 + 50n$، وبعد 4 سنوات $u_4 = 500$ كتاب.",
          ],
        },
      ],
      partsFr: [
        {
          partTitle: "Répartition et évolution annuelle",
          points: "7.0",
          questions: [
            "Calculer le nombre d'ouvrages de littérature et d'histoire.",
            "On ajoute 50 ouvrages littéraires par an. Exprimer $u_n$ après $n$ années puis calculer $u_4$.",
          ],
          solutions: [
            isModelA ? "Littérature : 240, Histoire : 160." : "Littérature : 300, Histoire : 200.",
            isModelA ? "$u_n = 240 + 50n$, donc $u_4 = 440$." : "$u_n = 300 + 50n$, donc $u_4 = 500$.",
          ],
        },
      ],
      remediationAr: "توظيف وضعيات من الحياة الثقافية واليومية لترسيخ التناسبية والمتتاليات الحسابية.",
      remediationFr: "Ancrer la proportionnalité et les suites arithmétiques dans des situations concrètes.",
    },
  };
}

export function buildEconomieDiagnosticPaper(
  trackCode: string,
  duration: string,
  model: "A" | "B"
): MoroccanDiagnosticPaper {
  const isModelA = model === "A";
  const is2Bac = trackCode.startsWith("2BAC");
  return {
    titleAr: "الرائز التشخيصي الرسمي لتقويم المستلزمات — شعبة العلوم الاقتصادية والتدبير",
    titleFr: "Test Diagnostique Officiel des Prérequis — Sciences Économiques & Gestion",
    subtitleAr: `المستوى: ${is2Bac ? "الثانية بكالوريا علوم اقتصادية وتدبير محاسباتي" : "الأولى بكالوريا علوم الاقتصاد والتدبير"} (${isModelA ? "النموذج أ" : "النموذج ب"}) · المدة: ${duration}`,
    subtitleFr: `Niveau : ${is2Bac ? "2ème Bac SE / TGC" : "1ère Bac SEG"} (${isModelA ? "Sujet A" : "Sujet B"}) · Durée : ${duration}`,
    duration,
    masteryThresholdPercent: 75,
    instructionsAr: [
      "يقيس هذا الرائز المستلزمات الرياضياتية المطبقة في الاقتصاد والتدبير: معدلات التطور، المتتاليات المالية، الدوال التكلفية والاشتقاق، والنظمات الخطية.",
      "ضع علامة (X) أمام الجواب الصحيح في الجزء الأول، وحرر خطوات الاستدلال بدقة في التمارين.",
    ],
    instructionsFr: [
      "Ce test évalue les prérequis mathématiques appliqués à l'économie : taux d'évolution, suites financières, fonctions de coût et systèmes linéaires.",
      "Cochez la bonne réponse en Partie I puis rédigez les étapes de calcul en Parties II et III.",
    ],
    domains: [
      { code: "D1", labelAr: "التناسبية ومعدلات التطور والمالية", labelFr: "Taux d'évolution & Suites financières", weightPercent: 30 },
      { code: "D2", labelAr: "المعادلات والنظمات والبرمجة الخطية", labelFr: "Systèmes & Programmation linéaire", weightPercent: 25 },
      { code: "D3", labelAr: "الدوال الاقتصادية والاشتقاق والربح الحدي", labelFr: "Fonctions économiques & Dérivation", weightPercent: 30 },
      { code: "D4", labelAr: "الإحصاء والاحتمالات", labelFr: "Statistiques & Probabilités", weightPercent: 15 },
    ],
    qcmItems: [
      {
        id: "eco_q1",
        questionAr: `ارتفع رقم معاملات مقاولة بنسبة ${isModelA ? "10%" : "20%"} في السنة الأولى ثم انخفض بنسبة ${isModelA ? "10%" : "20%"} في السنة الثانية. التغير الإجمالي هو:`,
        questionFr: `Un chiffre d'affaires augmente de ${isModelA ? "10%" : "20%"} puis baisse de ${isModelA ? "10%" : "20%"}. L'évolution globale est :`,
        domainAr: "معدلات التطور",
        domainFr: "Taux d'évolution",
        points: "1.5",
        optionsAr: [
          { code: "A", text: "0% (دون تغيير)", isCorrect: false },
          { code: "B", text: isModelA ? "انخفاض بنسبة 1%" : "انخفاض بنسبة 4%", isCorrect: true },
          { code: "C", text: isModelA ? "ارتفاع بنسبة 1%" : "ارتفاع بنسبة 4%", isCorrect: false },
          { code: "D", text: isModelA ? "انخفاض بنسبة 2%" : "انخفاض بنسبة 8%", isCorrect: false },
        ],
        optionsFr: [
          { code: "A", text: "0% (stable)", isCorrect: false },
          { code: "B", text: isModelA ? "Baisse de 1%" : "Baisse de 4%", isCorrect: true },
          { code: "C", text: isModelA ? "Hausse de 1%" : "Hausse de 4%", isCorrect: false },
          { code: "D", text: isModelA ? "Baisse de 2%" : "Baisse de 8%", isCorrect: false },
        ],
        correctCode: "B",
        justificationAr: isModelA ? "$1{,}1 \\times 0{,}9 = 0{,}99 = 1 - 0{,}01$، إذن انخفاض بنسبة 1%." : "$1{,}2 \\times 0{,}8 = 0{,}96 = 1 - 0{,}04$، إذن انخفاض بنسبة 4%.",
        justificationFr: isModelA ? "$1{,}1 \\times 0{,}9 = 0{,}99$ soit $-1\\%$." : "$1{,}2 \\times 0{,}8 = 0{,}96$ soit $-4\\%$.",
        commonErrorAr: "جمع النسب المئوية المتتابعة (+10% - 10% = 0%).",
        commonErrorFr: "Additionner les taux successifs au lieu de multiplier les coefficients.",
        didacticalOriginAr: "عائق جمعي في النسب المتتابعة.",
        didacticalOriginFr: "Obstacle additif sur les évolutions successives.",
        remediationPlanAr: "ترسيخ قاعدة جداء المعاملات الضربية $C = C_1 \\times C_2$.",
        remediationPlanFr: "Consolidation du produit des coefficients multiplicateurs.",
      },
      {
        id: "eco_q2",
        questionAr: `دالة الكلفة الكلية هي $C(q) = q^2 + ${isModelA ? "4q + 100" : "6q + 80"}$. ما هي الكلفة الحدية $C'(q)$؟`,
        questionFr: `Le coût total est $C(q) = q^2 + ${isModelA ? "4q + 100" : "6q + 80"}$. Quel est le coût marginal $C'(q)$ ?`,
        domainAr: "الدوال الاقتصادية",
        domainFr: "Fonctions économiques",
        points: "1.5",
        optionsAr: [
          { code: "A", text: isModelA ? "$2q + 4$" : "$2q + 6$", isCorrect: true },
          { code: "B", text: isModelA ? "$q + 4$" : "$q + 6$", isCorrect: false },
          { code: "C", text: isModelA ? "$2q + 104$" : "$2q + 86$", isCorrect: false },
          { code: "D", text: "$2q$", isCorrect: false },
        ],
        optionsFr: [
          { code: "A", text: isModelA ? "$2q + 4$" : "$2q + 6$", isCorrect: true },
          { code: "B", text: isModelA ? "$q + 4$" : "$q + 6$", isCorrect: false },
          { code: "C", text: isModelA ? "$2q + 104$" : "$2q + 86$", isCorrect: false },
          { code: "D", text: "$2q$", isCorrect: false },
        ],
        correctCode: "A",
        justificationAr: isModelA ? "مشتقة الثابتة 100 هي 0، إذن $C'(q) = 2q + 4$." : "مشتقة الثابتة 80 هي 0، إذن $C'(q) = 2q + 6$.",
        justificationFr: isModelA ? "La dérivée de 100 est 0, donc $C'(q) = 2q + 4$." : "La dérivée de 80 est 0, donc $C'(q) = 2q + 6$.",
        commonErrorAr: "الاحتفاظ بالكلفة الثابتة بعد الاشتقاق.",
        commonErrorFr: "Conserver le coût fixe dans la dérivée.",
        didacticalOriginAr: "عدم التمييز بين مشتقة الثابتة ومشتقة الحد الخطي.",
        didacticalOriginFr: "Confusion sur la dérivée d'une constante.",
        remediationPlanAr: "تمارين تطبيقية حول الكلفة الكلية والمتوسطة والحدية.",
        remediationPlanFr: "Applications sur coût total, coût moyen et coût marginal.",
      },
      {
        id: "eco_q3",
        questionAr: `أُودِع رأسمال قدره 10000 درهم بفائدة مركبة سنوية قدرها 5%. قيمته بعد $n$ سنة هي:`,
        questionFr: `Un capital de 10000 DH est placé à intérêts composés de 5%/an. Sa valeur après $n$ ans est :`,
        domainAr: "المتتاليات المالية",
        domainFr: "Suites financières",
        points: "1.5",
        optionsAr: [
          { code: "A", text: "$10000 + 500n$", isCorrect: false },
          { code: "B", text: "$10000 \\times (1{,}05)^n$", isCorrect: true },
          { code: "C", text: "$10000 \\times (0{,}05)^n$", isCorrect: false },
          { code: "D", text: "$10000 \\times 1{,}05 \\times n$", isCorrect: false },
        ],
        optionsFr: [
          { code: "A", text: "$10000 + 500n$", isCorrect: false },
          { code: "B", text: "$10000 \\times (1{,}05)^n$", isCorrect: true },
          { code: "C", text: "$10000 \\times (0{,}05)^n$", isCorrect: false },
          { code: "D", text: "$10000 \\times 1{,}05 \\times n$", isCorrect: false },
        ],
        correctCode: "B",
        justificationAr: "الفائدة المركبة تُنمذج بمتتالية هندسية أساسها $q = 1 + 0{,}05 = 1{,}05$.",
        justificationFr: "Les intérêts composés forment une suite géométrique de raison $q = 1{,}05$.",
        commonErrorAr: "الخلط بين الفائدة البسيطة (حسابية) والفائدة المركبة (هندسية).",
        commonErrorFr: "Confondre intérêts simples et intérêts composés.",
        didacticalOriginAr: "عدم ربط النمو النسبي السنوي بالمتتالية الهندسية.",
        didacticalOriginFr: "Modélisation linéaire au lieu d'exponentielle/géométrique.",
        remediationPlanAr: "مقارنة الفائدة البسيطة بالمركبة عبر جدول زمني.",
        remediationPlanFr: "Tableau comparatif intérêts simples vs composés.",
      },
    ],
    directExercises: [
      {
        id: "eco_ex1",
        number: 1,
        titleAr: "تعظيم الربح لمقاولة إنتاجية",
        titleFr: "Maximisation du bénéfice d'une entreprise",
        domainAr: "الدوال الاقتصادية",
        domainFr: "Analyse économique",
        totalPoints: "7.5",
        prerequisiteAr: "الاشتقاق، دراسة إشارة دالة تآلفية، وتحديد القيمة القصوى.",
        prerequisiteFr: "Dérivation et recherche d'extremum.",
        questionsAr: [
          { label: "1)", text: `تنتج مقاولة $q \\in [0;50]$ وحدة بكلفة $C(q) = q^2 + 10q + 200$ وتبيع كل وحدة بـ ${isModelA ? "70" : "90"} درهماً. بين أن دالة الربح هي $B(q) = -q^2 + ${isModelA ? "60" : "80"}q - 200$.`, points: "3.5" },
          { label: "2)", text: "احسب $B'(q)$ وحدد الكمية $q_0$ التي تحقق أقصى ربح ممكن وقيمة هذا الربح.", points: "4.0" },
        ],
        questionsFr: [
          { label: "1)", text: `Une entreprise produit $q \\in [0;50]$ unités au coût $C(q)=q^2+10q+200$ vendues à ${isModelA ? "70" : "90"} DH l'unité. Montrer que $B(q) = -q^2 + ${isModelA ? "60" : "80"}q - 200$.`, points: "3.5" },
          { label: "2)", text: "Calculer $B'(q)$ et déterminer la quantité $q_0$ maximisant le bénéfice ainsi que ce bénéfice maximal.", points: "4.0" },
        ],
        solutionsAr: [
          isModelA ? "$B(q) = R(q) - C(q) = 70q - (q^2 + 10q + 200) = -q^2 + 60q - 200$." : "$B(q) = 90q - (q^2+10q+200) = -q^2 + 80q - 200$.",
          isModelA ? "$B'(q) = -2q + 60 = 0 \\iff q_0 = 30$، وأقصى ربح $B(30) = 700$ درهم." : "$B'(q) = -2q + 80 = 0 \\iff q_0 = 40$، وأقصى ربح $B(40) = 1400$ درهم.",
        ],
        solutionsFr: [
          isModelA ? "$B(q) = 70q - (q^2+10q+200) = -q^2 + 60q - 200$." : "$B(q) = 90q - (q^2+10q+200) = -q^2 + 80q - 200$.",
          isModelA ? "$B'(q) = -2q + 60 = 0 \\implies q_0 = 30$, $B(30) = 700\\,\\text{DH}$." : "$B'(q) = -2q + 80 = 0 \\implies q_0 = 40$, $B(40) = 1400\\,\\text{DH}$.",
        ],
        errorAnalysisAr: "نسيان توزيع الإشارة السالبة على جميع حدود $C(q)$ عند حساب $R(q) - C(q)$.",
        errorAnalysisFr: "Oubli de distribuer le signe moins sur tous les termes de $C(q)$.",
        remediationAr: "تأطير الأقواس دائماً عند طرح دالة الكلفة: $B(q) = R(q) - (C(q))$.",
        remediationFr: "Systématiser les parenthèses dans $B(q) = R(q) - (C(q))$.",
      },
    ],
    synthesisProblem: {
      titleAr: "وضعية توليفية: التوازن الاقتصادي (العرض والطلب)",
      titleFr: "Problème de synthèse : équilibre offre / demande",
      contextAr: `ننمذج العرض بـ $O(p) = 2p - 10$ والطلب بـ $D(p) = -p + ${isModelA ? "80" : "110"}$ بدلالة السعر $p$ بالدرهم.`,
      contextFr: `L'offre est $O(p)=2p-10$ et la demande $D(p)=-p+${isModelA ? "80" : "110"}$ en fonction du prix $p$ (en DH).`,
      totalPoints: "8.0",
      partsAr: [
        {
          partTitle: "تحديد سعر وكمية التوازن",
          points: "8.0",
          questions: [
            "حدد سعر التوازن $p^*$ الذي يحقق $O(p^*) = D(p^*)$ ثم استنتج كمية التوازن $q^*$.",
            "احسب رقم المعاملات عند التوازن $R^* = p^* \\times q^*$.",
          ],
          solutions: [
            isModelA ? "$2p - 10 = -p + 80 \\iff 3p = 90 \\iff p^* = 30$ درهماً، و$q^* = 50$ وحدة." : "$2p - 10 = -p + 110 \\iff 3p = 120 \\iff p^* = 40$ درهماً، و$q^* = 70$ وحدة.",
            isModelA ? "$R^* = 30 \\times 50 = 1500$ درهم." : "$R^* = 40 \\times 70 = 2800$ درهم.",
          ],
        },
      ],
      partsFr: [
        {
          partTitle: "Prix et quantité d'équilibre",
          points: "8.0",
          questions: [
            "Déterminer le prix d'équilibre $p^*$ tel que $O(p^*)=D(p^*)$ puis la quantité $q^*$.",
            "Calculer le chiffre d'affaires à l'équilibre $R^* = p^* \\times q^*$.",
          ],
          solutions: [
            isModelA ? "$p^* = 30\\,\\text{DH}$ et $q^* = 50$." : "$p^* = 40\\,\\text{DH}$ et $q^* = 70$.",
            isModelA ? "$R^* = 1500\\,\\text{DH}$." : "$R^* = 2800\\,\\text{DH}$.",
          ],
        },
      ],
      remediationAr: "ربط حل المعادلات والنظمات بالتأويل الاقتصادي لسوق التوازن.",
      remediationFr: "Relier la résolution d'équations linéaires à l'équilibre de marché.",
    },
  };
}

export function buildTroncCommunDiagnosticPaper(
  trackCode: string,
  duration: string,
  model: "A" | "B",
  isMissionTrack: boolean
): MoroccanDiagnosticPaper {
  const isModelA = model === "A";
  return {
    titleAr: "الرائز التشخيصي الرسمي لمكتسبات السلك الإعدادي — الجذع المشترك العلمي والتكنولوجي",
    titleFr: isMissionTrack
      ? "Test de Positionnement d'Entrée en Seconde (Collège → Lycée — AEFE)"
      : "Test Diagnostique Officiel d'Entrée au Tronc Commun Scientifique et Technologique",
    subtitleAr: `المستوى: الجذع المشترك العلمي والتكنولوجي (${isModelA ? "النموذج أ" : "النموذج ب"}) · المدة: ${duration}`,
    subtitleFr: isMissionTrack
      ? `Niveau : Seconde Générale (${isModelA ? "Sujet A" : "Sujet B"}) · Durée : ${duration}`
      : `Niveau : Tronc Commun Scientifique / Technologique (${isModelA ? "Sujet A" : "Sujet B"}) · Durée : ${duration}`,
    duration,
    masteryThresholdPercent: 75,
    instructionsAr: [
      "يرصد هذا الرائز مكتسبات السنة الثالثة إعدادي الأساسية للانطلاق السليم في الجذع المشترك: النشر والتعميل والجذور، المعادلات والمتراجحات، مبرهنتا طاليس وفيتاغورس، الهندسة التحليلية، والدوال التآلفية.",
      "ضع علامة (X) في الخانة الصحيحة بالجزء الأول، وعلل إجاباتك بوضوح في التمارين.",
    ],
    instructionsFr: [
      "Ce test diagnostique les acquis du collège indispensables au Tronc Commun / Seconde : calcul littéral, racines carrées, équations, Thalès/Pythagore, repérage et fonctions affines.",
      "Cochez la bonne réponse en Partie I et rédigez soigneusement les démonstrations en Parties II et III.",
    ],
    domains: [
      { code: "D1", labelAr: "النشر والتعميل والجذور والقوى", labelFr: "Calcul littéral, Racines & Puissances", weightPercent: 30 },
      { code: "D2", labelAr: "المعادلات والمتراجحات والنظمات", labelFr: "Équations, Inéquations & Systèmes", weightPercent: 25 },
      { code: "D3", labelAr: "الهندسة الإقليدية (فيتاغورس/طاليس) والمعلم", labelFr: "Géométrie (Pythagore/Thalès) & Repère", weightPercent: 25 },
      { code: "D4", labelAr: "الدوال الخطية والتآلفية والإحصاء", labelFr: "Fonctions linéaires/affines & Statistiques", weightPercent: 20 },
    ],
    qcmItems: [
      {
        id: "tc_q1",
        questionAr: `تبسيط العدد $A = \\sqrt{${isModelA ? "18" : "32"}} + \\sqrt{8} - \\sqrt{2}$ هو:`,
        questionFr: `La forme simplifiée de $A = \\sqrt{${isModelA ? "18" : "32"}} + \\sqrt{8} - \\sqrt{2}$ est :`,
        domainAr: "الجذور المربعة",
        domainFr: "Racines carrées",
        points: "1.5",
        optionsAr: [
          { code: "A", text: isModelA ? "$4\\sqrt{2}$" : "$5\\sqrt{2}$", isCorrect: true },
          { code: "B", text: isModelA ? "$\\sqrt{24}$" : "$\\sqrt{38}$", isCorrect: false },
          { code: "C", text: isModelA ? "$5\\sqrt{2}$" : "$6\\sqrt{2}$", isCorrect: false },
          { code: "D", text: "$3\\sqrt{2}$", isCorrect: false },
        ],
        optionsFr: [
          { code: "A", text: isModelA ? "$4\\sqrt{2}$" : "$5\\sqrt{2}$", isCorrect: true },
          { code: "B", text: isModelA ? "$\\sqrt{24}$" : "$\\sqrt{38}$", isCorrect: false },
          { code: "C", text: isModelA ? "$5\\sqrt{2}$" : "$6\\sqrt{2}$", isCorrect: false },
          { code: "D", text: "$3\\sqrt{2}$", isCorrect: false },
        ],
        correctCode: "A",
        justificationAr: isModelA ? "$3\\sqrt{2} + 2\\sqrt{2} - \\sqrt{2} = 4\\sqrt{2}$." : "$4\\sqrt{2} + 2\\sqrt{2} - \\sqrt{2} = 5\\sqrt{2}$.",
        justificationFr: isModelA ? "$3\\sqrt{2} + 2\\sqrt{2} - \\sqrt{2} = 4\\sqrt{2}$." : "$4\\sqrt{2} + 2\\sqrt{2} - \\sqrt{2} = 5\\sqrt{2}$.",
        commonErrorAr: "جمع الأعداد داخل الجذر المربع ($\\sqrt{a}+\\sqrt{b} = \\sqrt{a+b}$).",
        commonErrorFr: "Écrire $\\sqrt{a}+\\sqrt{b} = \\sqrt{a+b}$.",
        didacticalOriginAr: "تعميم خاطئ لخطية الجذر المربع.",
        didacticalOriginFr: "Fausse linéarité de la racine carrée.",
        remediationPlanAr: "التدرب على تفكيك المربعات الكاملة تحت الجذر ($\\sqrt{a^2 b} = a\\sqrt{b}$).",
        remediationPlanFr: "Extraction des carrés parfaits sous le radical.",
      },
      {
        id: "tc_q2",
        questionAr: `تعميل التعبير $E = x^2 - ${isModelA ? "9" : "16"} + (x - ${isModelA ? "3" : "4"})(2x + 1)$ هو:`,
        questionFr: `La factorisation de $E = x^2 - ${isModelA ? "9" : "16"} + (x - ${isModelA ? "3" : "4"})(2x + 1)$ est :`,
        domainAr: "التعميل والمتطابقات الهامة",
        domainFr: "Factorisation",
        points: "1.5",
        optionsAr: [
          { code: "A", text: isModelA ? "$(x-3)(3x+4)$" : "$(x-4)(3x+5)$", isCorrect: true },
          { code: "B", text: isModelA ? "$(x+3)(3x+4)$" : "$(x+4)(3x+5)$", isCorrect: false },
          { code: "C", text: isModelA ? "$(x-3)(3x-2)$" : "$(x-4)(3x-3)$", isCorrect: false },
          { code: "D", text: isModelA ? "$(x-3)(2x+4)$" : "$(x-4)(2x+5)$", isCorrect: false },
        ],
        optionsFr: [
          { code: "A", text: isModelA ? "$(x-3)(3x+4)$" : "$(x-4)(3x+5)$", isCorrect: true },
          { code: "B", text: isModelA ? "$(x+3)(3x+4)$" : "$(x+4)(3x+5)$", isCorrect: false },
          { code: "C", text: isModelA ? "$(x-3)(3x-2)$" : "$(x-4)(3x-3)$", isCorrect: false },
          { code: "D", text: isModelA ? "$(x-3)(2x+4)$" : "$(x-4)(2x+5)$", isCorrect: false },
        ],
        correctCode: "A",
        justificationAr: isModelA ? "$(x-3)(x+3) + (x-3)(2x+1) = (x-3)(3x+4)$." : "$(x-4)(x+4) + (x-4)(2x+1) = (x-4)(3x+5)$.",
        justificationFr: isModelA ? "$(x-3)[(x+3)+(2x+1)] = (x-3)(3x+4)$." : "$(x-4)[(x+4)+(2x+1)] = (x-4)(3x+5)$.",
        commonErrorAr: "نشر التعبير بدل استخراج العامل المشترك الظاهر بعد المتطابقة الثالثة.",
        commonErrorFr: "Développer au lieu d'identifier le facteur commun via $a^2-b^2$.",
        didacticalOriginAr: "صعوبة رصد المتطابقة الهامة كمرحلة وسيطة للتعميل.",
        didacticalOriginFr: "Difficulté à reconnaître $a^2-b^2$ pour faire apparaître un facteur commun.",
        remediationPlanAr: "تمارين موجهة حول استخراج العامل المشترك المركب.",
        remediationPlanFr: "Série d'entraînement sur la factorisation en deux étapes.",
      },
      {
        id: "tc_q3",
        questionAr: `في معلم متعامد ممنظم نعتبر $A(1;2)$ و $B(${isModelA ? "4;6" : "5;5"})$. المسافة $AB$ تساوي:`,
        questionFr: `Dans un repère orthonormé, $A(1;2)$ et $B(${isModelA ? "4;6" : "5;5"})$. La distance $AB$ vaut :`,
        domainAr: "الهندسة التحليلية",
        domainFr: "Repérage dans le plan",
        points: "1.5",
        optionsAr: [
          { code: "A", text: "5", isCorrect: true },
          { code: "B", text: "7", isCorrect: false },
          { code: "C", text: "25", isCorrect: false },
          { code: "D", text: "$\\sqrt{7}$", isCorrect: false },
        ],
        optionsFr: [
          { code: "A", text: "5", isCorrect: true },
          { code: "B", text: "7", isCorrect: false },
          { code: "C", text: "25", isCorrect: false },
          { code: "D", text: "$\\sqrt{7}$", isCorrect: false },
        ],
        correctCode: "A",
        justificationAr: isModelA ? "$AB = \\sqrt{(4-1)^2 + (6-2)^2} = \\sqrt{9+16} = 5$." : "$AB = \\sqrt{(5-1)^2 + (5-2)^2} = \\sqrt{16+9} = 5$.",
        justificationFr: isModelA ? "$AB = \\sqrt{3^2+4^2} = 5$." : "$AB = \\sqrt{4^2+3^2} = 5$.",
        commonErrorAr: "نسيان الجذر المربع (الإجابة 25) أو جمع الفروق بدون تربيع.",
        commonErrorFr: "Oubli de la racine carrée ($AB^2=25$ au lieu de $AB=5$).",
        didacticalOriginAr: "الخلط بين $AB^2$ و $AB$.",
        didacticalOriginFr: "Confusion entre carré de la distance et distance.",
        remediationPlanAr: "مراجعة صيغة المسافة وإحداثيتي المنتصف ومعادلة مستقيم.",
        remediationPlanFr: "Révision distance, milieu et équation réduite de droite.",
      },
    ],
    directExercises: [
      {
        id: "tc_ex1",
        number: 1,
        titleAr: "المعادلات والمتراجحات والدالة التآلفية",
        titleFr: "Équations, inéquations et fonction affine",
        domainAr: "الجبر والدوال",
        domainFr: "Algèbre et fonctions",
        totalPoints: "7.5",
        prerequisiteAr: "حل معادلة جداء منعدم ومتراجحة من الدرجة الأولى وتحديد دالة تآلفية.",
        prerequisiteFr: "Équation produit nul, inéquation du 1er degré et fonction affine.",
        questionsAr: [
          { label: "1)", text: `حل في $\\mathbb{R}$ المتراجحة: $-3x + ${isModelA ? "6" : "9"} \\ge 0$ ومثل الحلول على مستقيم عددي.`, points: "3.5" },
          { label: "2)", text: `حدد الدالة التآلفية $f(x) = ax + b$ بحيث $f(1) = ${isModelA ? "4" : "5"}$ و $f(3) = ${isModelA ? "10" : "13"}$.`, points: "4.0" },
        ],
        questionsFr: [
          { label: "1)", text: `Résoudre dans $\\mathbb{R}$ : $-3x + ${isModelA ? "6" : "9"} \\ge 0$ et représenter les solutions.`, points: "3.5" },
          { label: "2)", text: `Déterminer la fonction affine $f(x)=ax+b$ telle que $f(1)=${isModelA ? "4" : "5"}$ et $f(3)=${isModelA ? "10" : "13"}$.`, points: "4.0" },
        ],
        solutionsAr: [
          isModelA ? "$-3x \\ge -6 \\iff x \\le 2$ (تغيير اتجاه المتفاوتة عند القسمة على $-3 < 0$)، ومنه $S=]-\\infty; 2]$." : "$-3x \\ge -9 \\iff x \\le 3$، ومنه $S=]-\\infty; 3]$.",
          isModelA ? "$a = \\dfrac{10-4}{3-1} = 3$ و $b = 4 - 3(1) = 1$، إذن $f(x) = 3x + 1$." : "$a = \\dfrac{13-5}{3-1} = 4$ و $b = 5 - 4(1) = 1$، إذن $f(x) = 4x + 1$.",
        ],
        solutionsFr: [
          isModelA ? "$-3x \\ge -6 \\iff x \\le 2$, soit $S = ]-\\infty;2]$." : "$-3x \\ge -9 \\iff x \\le 3$, soit $S = ]-\\infty;3]$.",
          isModelA ? "$a=3$ et $b=1$, donc $f(x)=3x+1$." : "$a=4$ et $b=1$, donc $f(x)=4x+1$.",
        ],
        errorAnalysisAr: "عدم قلب رمز الترتيب عند القسمة على عدد سالب $-3$.",
        errorAnalysisFr: "Oubli d'inverser le sens de l'inégalité lors de la division par $-3 < 0$.",
        remediationAr: "تذكير مكثف بقاعدة الترتيب والضرب في عدد سالب قبل فصل الترتيب في $\\mathbb{R}$.",
        remediationFr: "Remédiation ciblée sur ordre et multiplication par un réel négatif.",
      },
    ],
    synthesisProblem: {
      titleAr: "وضعية هندسية: مبرهنة فيتاغورس وطاليس في المثلث القائم",
      titleFr: "Problème de géométrie : Pythagore et Thalès",
      contextAr: `نعتبر مثلثاً $ABC$ قائم الزاوية في $A$ بحيث $AB = ${isModelA ? "6" : "9"}\\,\\text{cm}$ و $AC = ${isModelA ? "8" : "12"}\\,\\text{cm}$. لتكن $M \\in [AB]$ بحيث $AM = ${isModelA ? "3" : "3"}\\,\\text{cm}$ والمستقيم الموازي لـ $(BC)$ المار من $M$ يقطع $[AC]$ في $N$.`,
      contextFr: `Soit $ABC$ rectangle en $A$ avec $AB=${isModelA ? "6" : "9"}\\,\\text{cm}$ et $AC=${isModelA ? "8" : "12"}\\,\\text{cm}$. Soit $M \\in [AB]$ tel que $AM=3\\,\\text{cm}$ ; la parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$.`,
      totalPoints: "8.0",
      partsAr: [
        {
          partTitle: "حساب الأطوال والنسب المثلثية",
          points: "8.0",
          questions: [
            "احسب الطول $BC$ ثم احسب $\\cos(\\widehat{ABC})$.",
            "احسب الطولين $AN$ و $MN$ باستعمال مبرهنة طاليس المباشرة.",
          ],
          solutions: [
            isModelA ? "$BC = \\sqrt{6^2+8^2} = 10\\,\\text{cm}$ و $\\cos(\\widehat{ABC}) = \\dfrac{6}{10} = 0{,}6$." : "$BC = \\sqrt{9^2+12^2} = 15\\,\\text{cm}$ و $\\cos(\\widehat{ABC}) = \\dfrac{9}{15} = 0{,}6$.",
            isModelA ? "$\\dfrac{AM}{AB} = \\dfrac{1}{2} \\implies AN = 4\\,\\text{cm}$ و $MN = 5\\,\\text{cm}$." : "$\\dfrac{AM}{AB} = \\dfrac{1}{3} \\implies AN = 4\\,\\text{cm}$ و $MN = 5\\,\\text{cm}$.",
          ],
        },
      ],
      partsFr: [
        {
          partTitle: "Calculs de longueurs et trigonométrie",
          points: "8.0",
          questions: [
            "Calculer $BC$ puis $\\cos(\\widehat{ABC})$.",
            "Calculer $AN$ et $MN$ à l'aide du théorème de Thalès.",
          ],
          solutions: [
            isModelA ? "$BC=10\\,\\text{cm}$, $\\cos(\\widehat{ABC})=0{,}6$." : "$BC=15\\,\\text{cm}$, $\\cos(\\widehat{ABC})=0{,}6$.",
            isModelA ? "$AN=4\\,\\text{cm}$ et $MN=5\\,\\text{cm}$." : "$AN=4\\,\\text{cm}$ et $MN=5\\,\\text{cm}$.",
          ],
        },
      ],
      remediationAr: "توظيف البرهان الهندسي المنظم (المعطيات، شروط المبرهنة، ثم النتيجة).",
      remediationFr: "Structurer la rédaction géométrique (hypothèses, théorème, conclusion).",
    },
  };
}
