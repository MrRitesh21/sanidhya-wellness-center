import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Language = "en" | "hi";

const STORAGE_KEY = "sanidhya_lang";

interface LanguageContextValue {
  lang: Language;
  isHindi: boolean;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  pick: <T>(en: T, hi: T) => T;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  isHindi: false,
  setLang: () => {},
  toggleLang: () => {},
  pick: (en) => en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start in English for deterministic SSR/client hydration, then sync preference on mount.
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      if (param === "hi" || param === "en") {
        setLangState(param);
        window.localStorage.setItem(STORAGE_KEY, param);
        document.documentElement.lang = param === "hi" ? "hi-IN" : "en-IN";
        return;
      }
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "hi") {
        setLangState("hi");
        document.documentElement.lang = "hi-IN";
      }
    } catch {
      // Ignore storage failures in restricted browser modes
    }
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next === "hi" ? "hi-IN" : "en-IN";
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "hi" : "en");
  }, [lang, setLang]);

  const pick = useCallback(<T,>(en: T, hi: T): T => (lang === "hi" ? hi : en), [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, isHindi: lang === "hi", setLang, toggleLang, pick }),
    [lang, setLang, toggleLang, pick],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export const NAV_LABELS_HI: Record<string, string> = {
  "/": "होम",
  "/about": "हमारे बारे में",
  "/doctor": "डॉ. कमल किशोर",
  "/services": "थैरेपी व सेवाएं",
  "/results": "क्लिनिकल परिणाम",
  "/contact": "संपर्क व पता",
};

export const DAYS_HI: Record<string, string> = {
  Monday: "सोमवार",
  Tuesday: "मंगलवार",
  Wednesday: "बुधवार",
  Thursday: "गुरुवार",
  Friday: "शुक्रवार",
  Saturday: "शनिवार",
  Sunday: "रविवार",
};

export const SERVICES_HI: Record<string, { title: string; description: string }> = {
  consultation: {
    title: "प्राकृतिक चिकित्सा परामर्श (OPD)",
    description:
      "नींद, पाचन, तनाव और पुरानी मेडिकल रिपोर्ट की 45–60 मिनट की गहन समीक्षा कर समस्या की जड़ समझना।",
  },
  "wellness-guidance": {
    title: "प्राकृतिक जीवनशैली मार्गदर्शन",
    description:
      "दिनचर्या, पानी पीने के सही समय, धूप सेवन और प्राकृतिक आहार-विहार पर व्यावहारिक मार्गदर्शन।",
  },
  "lifestyle-counselling": {
    title: "जीवनशैली व स्वास्थ्य परामर्श",
    description:
      "काम के तनाव और अनियमित दिनचर्या से शरीर पर पड़ने वाले प्रभाव को समझकर सरल सुधार अपनाना।",
  },
  "yoga-relaxation": {
    title: "योग व विश्राम अभ्यास",
    description:
      "जोड़ों की जकड़न, गर्दन व कमर दर्द और तनाव कम करने के लिए सुरक्षित योगासन व प्राणायाम।",
  },
  "diet-nutrition": {
    title: "सात्विक आहार व पोषण सलाह",
    description:
      "मौसमी व घर के सुपाच्य भोजन पर आधारित संतुलित आहार योजना जो रोज़मर्रा में आसानी से अपनाई जा सके।",
  },
  "stress-mindfulness": {
    title: "तनाव प्रबंधन व माइंडफुलनेस",
    description:
      "नर्वस सिस्टम को शांत करने और नींद की गुणवत्ता सुधारने के लिए केंद्रित श्वसन व ध्यान अभ्यास।",
  },
  "holistic-planning": {
    title: "समग्र स्वास्थ्य योजना",
    description:
      "आहार, दिनचर्या, व्यायाम और थैरेपी को मिलाकर तैयार की गई स्पष्ट साप्ताहिक व मासिक देखभाल योजना।",
  },
  followups: {
    title: "फॉलो-अप परामर्श",
    description:
      "लक्षणों में सुधार की समीक्षा और आवश्यकतानुसार थैरेपी व आहार योजना में समयबद्ध बदलाव।",
  },
  hydrotherapy: {
    title: "जल चिकित्सा (हाइड्रोथैरेपी)",
    description:
      "कटि स्नान (हिप बाथ), मेरुदंड स्नान, एनीमा व ठंडी-गर्म पट्टियों द्वारा रक्त संचार व पाचन सुधार।",
  },
  "mud-therapy": {
    title: "मिट्टी चिकित्सा (मड थैरेपी)",
    description:
      "शरीर की अतिरिक्त गर्मी, एसिडिटी, त्वचा व पेट की तकलीफ शांत करने के लिए शोधित मिट्टी लेप व पट्टी।",
  },
  "steam-bath": {
    title: "हर्बल वाष्प स्नान (स्टीम बाथ)",
    description:
      "मांसपेशियों की जकड़न, विषाक्त तत्वों (टॉक्सिन) और जकड़े जोड़ों से राहत के लिए हर्बल स्टीम चैंबर।",
  },
  acupressure: {
    title: "एक्यूप्रेशर चिकित्सा",
    description:
      "सर्वाइकल, कमर दर्द, साइटिका व मांसपेशियों के तनाव को कम करने के लिए मर्म बिंदुओं पर सटीक दबाव।",
  },
  sujok: {
    title: "सुजोक थैरेपी",
    description:
      "हाथ व पैर के रिफ्लेक्स बिंदुओं पर मैग्नेट, बीज व प्रोब द्वारा नसों व जोड़ों के दर्द में प्राकृतिक सहायता।",
  },
  "yoga-classes": {
    title: "नियमित योग कक्षाएं",
    description:
      "जोड़ों की लचक, रीढ़ की मजबूती और सही श्वसन के लिए प्रशिक्षित देखरेख में दैनिक योग सत्र।",
  },
  "yoga-nidra": {
    title: "योग निद्रा",
    description:
      "गहरे मानसिक और शारीरिक तनाव को दूर कर अच्छी नींद लाने वाली निर्देशित विश्राम पद्धति।",
  },
  meditation: {
    title: "ध्यान व प्राणायाम",
    description:
      "श्वसन संतुलन, एकाग्रता और मानसिक थकान दूर करने के लिए शास्त्रीय प्राणायाम व ध्यान सत्र।",
  },
  "reiki-healing": {
    title: "रेकी हीलिंग सत्र",
    description:
      "मानसिक तनाव शांत करने और शरीर की प्राकृतिक संतुलन क्षमता बढ़ाने वाली सौम्य ऊर्जा थैरेपी।",
  },
  "reiki-training": {
    title: "उसुई रेकी प्रशिक्षण (लेवल 1 व 2)",
    description:
      "प्रथम व द्वितीय डिग्री प्रमाणित उसुई रेकी कार्यशाला—अट्यूनमेंट, हैंड पोज़ीशन व अभ्यास विधि सहित।",
  },
  "past-life-regression": {
    title: "पास्ट लाइफ रिग्रेशन (PLR)",
    description:
      "अवचेतन मन के गहरे तनाव व पुराने भय को समझने के लिए निर्देशित ध्यानात्मक परामर्श सत्र।",
  },
  srt: {
    title: "स्पिरिचुअल रिस्पॉन्स थैरेपी (S.R.T.)",
    description:
      "भावनात्मक बाधाओं को पहचानकर मानसिक स्पष्टता पाने के लिए चार्ट-आधारित परामर्श सत्र।",
  },
  "spiritual-therapy": {
    title: "आध्यात्मिक परामर्श थैरेपी",
    description:
      "भावनात्मक स्थिरता, मानसिक शांति और जीवन के प्रति सकारात्मक दृष्टिकोण के लिए संवाद आधारित परामर्श।",
  },
  "mental-wellbeing": {
    title: "मानसिक स्वास्थ्य परामर्श",
    description:
      "चिंता, थकान और अनिद्रा से उबरने के लिए जीवनशैली, नींद और प्राकृतिक उपायों पर गोपनीय सलाह।",
  },
  "stress-management": {
    title: "तनाव प्रबंधन मार्गदर्शन",
    description:
      "कार्यस्थल तनाव, शाम की दिनचर्या और नींद की स्वच्छता सुधारने हेतु आसान दैनिक प्रोटोकॉल।",
  },
};

export const CASES_HI: Record<
  string,
  { categoryLabel: string; summary: string; timeline: string; resultsKey: string[] }
> = {
  "scoliosis-spine-correction": {
    categoryLabel: "रीढ़ व मुद्रा सुधार",
    summary:
      "गंभीर साइटिक स्कोलियोसिस और कमर के टेढ़ेपन से पीड़ित युवा रोगी का बिना सर्जरी प्राकृतिक स्पाइन एडजस्टमेंट, एक्यूप्रेशर और सुधारात्मक योग द्वारा उपचार।",
    timeline: "नियमित क्लिनिक सत्र",
    resultsKey: [
      "बिना सर्जरी सीधी और संतुलित शारीरिक मुद्रा की वापसी",
      "साइटिका नस के दबाव व तेज़ दर्द में स्पष्ट राहत",
      "रीढ़ की गतिशीलता और आगे झुकने की क्षमता में सुधार",
    ],
  },
  "varicose-spider-veins": {
    categoryLabel: "रक्त संचार व नसें",
    summary:
      "पैरों की उभरी नीली स्पाइडर वेन्स और भारीपन में जल चिकित्सा, मड पैक व प्राकृतिक परिसंचरण थैरेपी से 15 दिनों में उल्लेखनीय सुधार।",
    timeline: "15 दिनों में त्वरित सुधार",
    resultsKey: [
      "15 दिनों के भीतर नीली नसों के उभार में स्पष्ट कमी",
      "पैरों के भारीपन, ऐंठन और दर्द से राहत",
      "बिना लेज़र या ऑपरेशन के 100% प्राकृतिक देखभाल",
    ],
  },
  "pediatric-clubfoot-ctev": {
    categoryLabel: "बाल अस्थि देखभाल",
    summary:
      "बच्चों में जन्मजात पैरों के अंदर मुड़ने (Clubfoot / CTEV) की समस्या में सौम्य न्यूरोमस्कुलर अलाइनमेंट व सुजोक रिफ्लेक्सोलॉजी द्वारा प्राकृतिक सुधार।",
    timeline: "क्रमिक पुनर्वास सत्र",
    resultsKey: [
      "पैर के कोण और लचीलेपन में क्रमिक प्राकृतिक सुधार",
      "बच्चों के लिए पूर्णतः सौम्य व दर्द-रहित तकनीक",
      "कठिन सर्जरी से बचाव में सहायक प्राकृतिक अभ्यास",
    ],
  },
  "subconjunctival-hematoma-recovery": {
    categoryLabel: "चोट व सूजन रिकवरी",
    summary:
      "चेहरे पर चोट के बाद आंख की सफेदी में खून जमने और गाल की सूजन में ठंडी हर्बल पट्टी, जल चिकित्सा व प्राकृतिक देखभाल से तीव्र सुधार।",
    timeline: "तीव्र ऊतक रिकवरी",
    resultsKey: [
      "बिना किसी दाग के जमे रक्त का प्राकृतिक अवशोषण",
      "चेहरे की सूजन व नीले निशान में पूर्ण सुधार",
      "आंख की रोशनी सुरक्षित रखते हुए कोमल उपचार",
    ],
  },
  "pediatric-strabismus-squint": {
    categoryLabel: "नेत्र व स्नायु देखभाल",
    summary:
      "बच्चों में भेंगापन (Squint) की समस्या में आंखों के आसपास एक्यूप्रेशर, सुजोक व त्राटक नेत्र व्यायाम से मांसपेशियों के समन्वय में सुधार।",
    timeline: "गैर-सर्जिकल नेत्र देखभाल",
    resultsKey: [
      "आंखों की मांसपेशियों की प्राकृतिक मजबूती",
      "दोनों आंखों के फोकस व समन्वय में सुधार",
      "बच्चों के अनुकूल सुरक्षित व सहज पद्धति",
    ],
  },
};
