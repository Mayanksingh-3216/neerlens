import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export const LANGUAGES = [
  { code: 'en', label: 'English (United States)', native: 'English (US)', flag: '🇺🇸', dir: 'ltr' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી', flag: '🇮🇳', dir: 'ltr' },
  { code: 'es', label: 'Spanish', native: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr', label: 'French', native: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', native: 'العربية', flag: '🌍', dir: 'rtl' },
  { code: 'zh', label: 'Chinese (Simplified)', native: '简体中文', flag: '🇨🇳', dir: 'ltr' },
  { code: 'ms', label: 'Malay', native: 'Bahasa Melayu', flag: '🇲🇾', dir: 'ltr' },
]

// Product UI translations are bundled locally; no translation API or paid service is required.
// Scientific names such as pH, TDS, BIS and SHA-256 remain unchanged.
const D = {
  hi: {
    'WATER INTELLIGENCE':'जल गुणवत्ता इंटेलिजेंस','Ahmedabad pilot':'अहमदाबाद पायलट','Community workspace':'कम्युनिटी वर्कस्पेस','WORKSPACE':'वर्कस्पेस','Overview':'अवलोकन','Analyse a report':'रिपोर्ट का विश्लेषण','Evidence engine':'एविडेंस इंजन','No-kit home check':'बिना किट घरेलू जांच','Report history':'रिपोर्ट इतिहास','OUR FOCUS':'हमारा लक्ष्य','Clean water starts with clear evidence.':'स्वच्छ पानी की शुरुआत सही जानकारी से होती है।','Aligned with UN Sustainable Development Goal 6.':'संयुक्त राष्ट्र SDG 6 के अनुरूप।','SDG 06':'SDG 06','Clean water & sanitation':'स्वच्छ जल और स्वच्छता','NeerLens workspace':'NeerLens वर्कस्पेस','Prototype edition':'प्रोटोटाइप संस्करण','Open menu':'मेन्यू खोलें','Close menu':'मेन्यू बंद करें','Close navigation':'नेविगेशन बंद करें','Workspace':'वर्कस्पेस','LIVE PREVIEW':'लाइव प्रीव्यू','Help centre':'मदद केंद्र','Notification status':'सूचना स्थिति','Choose language':'भाषा चुनें',
    'Clarity starts':'स्पष्टता की शुरुआत','with evidence.':'सबूतों के साथ।','WATER EVIDENCE INTELLIGENCE':'वॉटर एविडेंस इंटेलिजेंस','Understand water-testing reports. See what is known, what is missing, and what to verify next.':'पानी की जांच रिपोर्ट समझें। जानें क्या पता है, क्या बाकी है और आगे क्या सत्यापित करना है।','New analysis':'नया विश्लेषण','Reports analysed':'विश्लेषित रिपोर्ट','In this browser session':'इस ब्राउज़र सत्र में','Starter parameters':'प्रारंभिक पैरामीटर','Limited reference set':'सीमित संदर्भ सेट','Evidence dimensions':'एविडेंस के आयाम','Descriptive checks, not a score':'जानकारी की जांच, कोई स्कोर नहीं','Storage mode':'स्टोरेज मोड','Cloud DB':'क्लाउड DB','Local memory':'लोकल मेमोरी','Checking':'जांच जारी','API connected':'API कनेक्टेड','API connection pending':'API कनेक्शन बाकी','SDG 6 · CLEAN WATER':'SDG 6 · स्वच्छ जल','START HERE · 01':'यहां शुरू करें · 01','Analyse a water report':'पानी की रिपोर्ट का विश्लेषण करें','Upload a text-based PDF or enter readings manually.':'टेक्स्ट PDF अपलोड करें या रीडिंग खुद दर्ज करें।','Drop your lab report here':'अपनी लैब रिपोर्ट यहां छोड़ें','PDF document · up to 8 MB · text-based PDFs in this starter':'PDF · अधिकतम 8 MB · अभी टेक्स्ट PDF सपोर्टेड है','Choose PDF':'PDF चुनें','Reading document…':'दस्तावेज पढ़ रहे हैं…','OR ENTER READINGS MANUALLY':'या रीडिंग खुद दर्ज करें','Sample information':'नमूने की जानकारी','Tell us where the sample came from':'नमूना कहां से लिया गया, बताएं','Sample location':'नमूने का स्थान','e.g. Ahmedabad, Gujarat':'जैसे अहमदाबाद, गुजरात','Sample date':'नमूने की तारीख','Water source':'पानी का स्रोत','Select source':'स्रोत चुनें','Household tap':'घर का नल','Groundwater':'भूजल','Borewell':'बोरवेल','Open well':'खुला कुआं','Surface water':'सतही जल','Other / unknown':'अन्य / अज्ञात','Laboratory / provider':'प्रयोगशाला / प्रदाता','Testing laboratory name':'जांच प्रयोगशाला का नाम','Report reference / source link':'रिपोर्ट संदर्भ / स्रोत लिंक','Optional report ID or public source URL':'वैकल्पिक रिपोर्ट ID या सार्वजनिक URL','Water parameters':'पानी के पैरामीटर','Enter the reported value and unit':'रिपोर्ट में दिया मान और इकाई दर्ज करें','pH units':'pH इकाई','6.5–8.5 stated range':'दर्ज संदर्भ सीमा 6.5–8.5','mg/L acceptable reference':'स्वीकार्य संदर्भ mg/L','500 mg/L acceptable reference':'500 mg/L स्वीकार्य संदर्भ','1.0 mg/L acceptable reference':'1.0 mg/L स्वीकार्य संदर्भ','45 mg/L stated limit':'45 mg/L दर्ज सीमा','I have reviewed the entered values and units against the original report.':'मैंने दर्ज मान और इकाइयों को मूल रिपोर्ट से मिलाकर जांच लिया है।','Analysing evidence…':'जानकारी का विश्लेषण हो रहा है…','Analyse report':'रिपोर्ट का विश्लेषण करें','Load demo data':'डेमो डेटा लोड करें','Starter reference set only: 4 parameters. Values and standard amendments must be verified before public use.':'अभी केवल 4 पैरामीटर का प्रारंभिक संदर्भ सेट है। सार्वजनिक उपयोग से पहले मान और मानक संशोधन सत्यापित करें।','THE NEERLENS DIFFERENCE':'NEERLENS की खासियत','Evidence, not assumptions.':'अनुमान नहीं, प्रमाण।','A reading alone is not the full story. We check the context behind every report.':'केवल रीडिंग पूरी कहानी नहीं बताती। हम हर रिपोर्ट का संदर्भ भी जांचते हैं।','Sample freshness':'नमूने की नवीनता','Sample date not added':'नमूने की तारीख नहीं जोड़ी','Location context':'स्थान का संदर्भ','Location not added':'स्थान नहीं जोड़ा','Source identity':'स्रोत की पहचान','Water source not selected':'पानी का स्रोत नहीं चुना','Original provider':'मूल प्रदाता','Provider not specified':'प्रदाता नहीं बताया','Source reference':'स्रोत संदर्भ','No source reference added':'स्रोत संदर्भ नहीं जोड़ा','User confirmation':'यूज़र की पुष्टि','Readings reviewed':'रीडिंग जांची गई','Review readings before analysis':'विश्लेषण से पहले रीडिंग जांचें','RECORDED':'दर्ज','REVIEW':'जांचें','PENDING':'बाकी','Evidence fields recorded':'दर्ज एविडेंस फ़ील्ड','This is a metadata checklist, not a water-safety or confidence score.':'यह मेटाडेटा चेकलिस्ट है, पानी की सुरक्षा या विश्वास स्कोर नहीं।','WHY IT MATTERS':'यह क्यों महत्वपूर्ण है','Know what the numbers don\'t tell you.':'जानें कि आंकड़े क्या नहीं बताते।','Was the sample recent? Was it tap water or groundwater? Which tests are missing? NeerLens makes those gaps visible.':'क्या नमूना नया है? नल का पानी है या भूजल? कौन-सी जांच बाकी है? NeerLens ये कमियां दिखाता है।','Evidence-first intelligence':'सबूत-आधारित जानकारी','How it works':'यह कैसे काम करता है','Read':'पढ़ें','Extract or enter report values':'रिपोर्ट से मान निकालें या दर्ज करें','Compare':'तुलना करें','Apply transparent reference rules':'स्पष्ट संदर्भ नियम लागू करें','Understand':'समझें','Review evidence gaps and context':'एविडेंस की कमी और संदर्भ देखें',
    'COMMUNITY TOOL · NO EQUIPMENT REQUIRED':'कम्युनिटी टूल · उपकरण की जरूरत नहीं','Do a quick home water observation':'घर पर पानी का शुरुआती निरीक्षण करें','A guided visual, odour and source-condition checklist — not a drinking-water test.':'दिखावट, गंध और स्रोत की स्थिति की चेकलिस्ट — यह पीने के पानी की जांच नहीं है।','FIRST-LOOK SCREENING':'प्रारंभिक निरीक्षण','Important: this cannot confirm that water is safe to drink.':'महत्वपूर्ण: इससे पानी के पीने योग्य होने की पुष्टि नहीं होती।','Germs, arsenic, fluoride, nitrate and many chemicals may be present even when water looks and smells normal. Never taste unknown water to test it.':'पानी सामान्य दिखने और महकने पर भी उसमें कीटाणु, आर्सेनिक, फ्लोराइड, नाइट्रेट या रसायन हो सकते हैं। जांचने के लिए पानी कभी न चखें।','Where does your water come from?':'आपका पानी कहां से आता है?','Select the source you want to check.':'जिस स्रोत को देखना है, उसे चुनें।','What can you observe?':'आप क्या देख पा रहे हैं?','Do not taste the water. Look only from a clean, transparent glass if safe to collect.':'पानी न चखें। सुरक्षित तरीके से नमूना लिया जा सके तो साफ पारदर्शी गिलास से देखें।','Appearance':'दिखावट','Looks clear; no visible particles':'साफ दिखता है; कण नहीं दिखते','Cloudy or unusually turbid':'धुंधला या असामान्य रूप से मटमैला','Unusual colour / staining':'असामान्य रंग / दाग','Visible particles, film or sediment':'दिखने वाले कण, परत या तलछट','Smell (do not bring the sample close to your face)':'गंध (नमूने को चेहरे के पास न लाएं)','No unusual smell noticed':'कोई असामान्य गंध नहीं','Chlorine-like smell':'क्लोरीन जैसी गंध','Sewage / rotten / drain-like smell':'सीवेज / सड़न / नाली जैसी गंध','Fuel / solvent / chemical smell':'ईंधन / सॉल्वेंट / रसायन जैसी गंध','Any source or storage concerns?':'स्रोत या भंडारण से जुड़ी कोई चिंता?','Select every condition that applies.':'जो भी स्थिति लागू हो, चुनें।','Floodwater recently reached the source, well or storage area':'हाल में बाढ़ का पानी स्रोत, कुएं या स्टोरेज तक पहुंचा','Sewage / septic overflow or drainage is near the source':'स्रोत के पास सीवेज / सेप्टिक ओवरफ्लो या नाली है','Pipe leak, break or repair has recently occurred':'हाल में पाइप में रिसाव, टूट-फूट या मरम्मत हुई','Household storage tank/container is open, dirty or uncovered':'घर की टंकी / कंटेनर खुला, गंदा या बिना ढक्कन का है','Well is uncovered or accessible to animals / runoff':'कुआं खुला है या जानवरों / बहाव के संपर्क में है','Water changed suddenly after rain, supply interruption or maintenance':'बारिश, सप्लाई रुकने या मरम्मत के बाद पानी अचानक बदल गया','Review observations':'निरीक्षण की समीक्षा करें','Reset checklist':'चेकलिस्ट रीसेट करें','WHAT THIS CAN / CANNOT DO':'यह क्या कर सकता है / नहीं कर सकता','Spot obvious warning signs, not hidden contaminants.':'दिखने वाले चेतावनी संकेत पहचानें, छिपे प्रदूषक नहीं।','This no-kit guide can help you decide when to pause and seek advice. It cannot measure bacteria, dissolved chemicals, metals or salts.':'यह गाइड बता सकती है कि कब उपयोग रोककर सलाह लेनी चाहिए। यह बैक्टीरिया, घुले रसायन, धातु या लवण नहीं मापती।','Can help notice':'इन संकेतों को पहचानने में मदद','Cloudiness, colour changes, unusual odours, flooding, damaged pipes and unsafe storage.':'धुंधलापन, रंग बदलना, असामान्य गंध, बाढ़, खराब पाइप और असुरक्षित भंडारण।','Cannot detect reliably':'इनका भरोसेमंद पता नहीं लगा सकती','E. coli and other microbes, arsenic, fluoride, nitrate, pesticides, lead and many dissolved contaminants.':'E. coli और अन्य सूक्ष्मजीव, आर्सेनिक, फ्लोराइड, नाइट्रेट, कीटनाशक, सीसा और कई घुले प्रदूषक।','WHEN A REAL TEST IS NEEDED':'वास्तविक जांच कब जरूरी है','Use a field-test kit or a water-testing laboratory.':'फील्ड टेस्ट किट या जल जांच प्रयोगशाला का उपयोग करें।','Jal Jeevan Mission describes field-test kits as initial screening; adverse results need confirmation by a laboratory.':'जल जीवन मिशन फील्ड टेस्ट किट को शुरुआती जांच मानता है; खराब परिणामों की पुष्टि प्रयोगशाला से होनी चाहिए।','Find water testing information / labs':'जल जांच जानकारी / प्रयोगशालाएं खोजें','OBSERVATION SUMMARY · NOT A LAB RESULT':'निरीक्षण सारांश · लैब परिणाम नहीं','Recommended next steps':'अगले सुझाए गए कदम','Explain in':'समझाएं','Explain with Gemini AI':'Gemini AI से समझें','Preparing explanation…':'व्याख्या तैयार हो रही है…','AI explanation':'AI व्याख्या','AI-generated explanation only. It does not test water or determine drinkability.':'यह केवल AI व्याख्या है। यह पानी की जांच या पीने योग्य होने का निर्णय नहीं करती।','No-kit observations cannot establish potability. For health decisions, rely on competent laboratory testing and official local advisories.':'बिना किट के निरीक्षण से पानी की पेय-योग्यता तय नहीं होती। स्वास्थ्य संबंधी निर्णय के लिए सक्षम प्रयोगशाला जांच और स्थानीय आधिकारिक सलाह लें।','Pause use for drinking and food preparation':'पीने और भोजन बनाने के लिए उपयोग रोकें','A warning sign needs investigation':'चेतावनी संकेत की जांच जरूरी है','No obvious warning reported — safety is still unverified':'कोई स्पष्ट चेतावनी नहीं मिली — सुरक्षा फिर भी अप्रमाणित है','Reports analysed during this browser session.':'इस ब्राउज़र सत्र में विश्लेषित रिपोर्टें।','Recent report activity':'हाल की रिपोर्ट गतिविधि','No reports analysed yet':'अभी तक कोई रिपोर्ट विश्लेषित नहीं हुई','Your completed analyses will appear here. Try the clearly labelled sample demo to explore the workflow.':'आपके पूरे किए गए विश्लेषण यहां दिखेंगे। प्रक्रिया देखने के लिए डेमो आजमाएं।','Try sample':'नमूना आजमाएं','REPORT ID':'रिपोर्ट ID','LOCATION':'स्थान','CREATED':'बनाया गया','TYPE':'प्रकार','FINGERPRINT':'फिंगरप्रिंट','Demo':'डेमो','User report':'यूज़र रिपोर्ट','Built for clearer water evidence · SDG 6':'बेहतर जल जानकारी के लिए · SDG 6','Not a laboratory or water-safety certification service.':'यह प्रयोगशाला या जल-सुरक्षा प्रमाणन सेवा नहीं है।','Your report, understood.':'आपकी रिपोर्ट, अब समझने योग्य।','Each reading is compared individually. This is not a water-safety certificate.':'हर रीडिंग की अलग तुलना की जाती है। यह जल-सुरक्षा प्रमाणपत्र नहीं है।','ANALYSIS OUTPUT':'विश्लेषण परिणाम','SIMULATED DEMO':'सिमुलेटेड डेमो','USER-ENTERED DATA':'यूज़र द्वारा दर्ज डेटा','REFERENCE':'संदर्भ','Report fingerprint generated':'रिपोर्ट फिंगरप्रिंट तैयार हुआ','SHA-256 · Use this fingerprint to identify this saved record.':'SHA-256 · इस फिंगरप्रिंट से सेव रिकॉर्ड की पहचान करें।','Copy':'कॉपी करें','Evidence limitations to review':'जांचने योग्य एविडेंस सीमाएं','Parameter review visual':'पैरामीटर समीक्षा विजुअल','Download visual card':'विजुअल कार्ड डाउनलोड करें','Parameter values shown are not a complete water-safety verdict.':'दिखाए गए पैरामीटर के मान पानी की सुरक्षा का पूरा निर्णय नहीं हैं।','Parameters flagged for attention':'ध्यान देने वाले पैरामीटर','No threshold flag in the parameters shown':'दिखाए गए पैरामीटर में सीमा संबंधी चेतावनी नहीं','Threshold attention in the displayed parameters':'दिखाए गए पैरामीटर में सीमा पर ध्यान जरूरी','Within stated range':'दर्ज सीमा के भीतर','Within acceptable limit':'स्वीकार्य सीमा के भीतर','Within stated limit':'दर्ज सीमा के भीतर','Above acceptable within permissible':'स्वीकार्य से ऊपर, अनुमेय सीमा के भीतर','Not analysed':'विश्लेषण नहीं हुआ','Analysis failed':'विश्लेषण विफल','Enter at least one reading before running analysis.':'विश्लेषण से पहले कम से कम एक रीडिंग दर्ज करें।','Check the entered values. Readings must be valid non-negative numbers.':'दर्ज मान जांचें। रीडिंग वैध और शून्य से कम नहीं होनी चाहिए।','Please upload a PDF file. For images or scanned PDFs, use manual entry in this starter.':'कृपया PDF अपलोड करें। इस संस्करण में स्कैन PDF के लिए मैनुअल एंट्री इस्तेमाल करें।','Reading PDF text…':'PDF टेक्स्ट पढ़ा जा रहा है…','Could not read this PDF. Try manual entry instead.':'PDF पढ़ी नहीं जा सकी। मैनुअल एंट्री आजमाएं।','SIMULATED SAMPLE':'सिमुलेटेड नमूना','No document is attached; this is not a real laboratory report or government sample.':'कोई दस्तावेज संलग्न नहीं है; यह वास्तविक लैब रिपोर्ट या सरकारी नमूना नहीं है।','No unusual warning reported':'कोई असामान्य चेतावनी नहीं बताई गई','This is not a water-safety or confidence score.':'यह जल-सुरक्षा या विश्वास स्कोर नहीं है।'
  },
  gu: {
    'WATER INTELLIGENCE':'પાણીની ગુણવત્તા ઇન્ટેલિજન્સ','Ahmedabad pilot':'અમદાવાદ પાઇલટ','Community workspace':'સમુદાય વર્કસ્પેસ','WORKSPACE':'વર્કસ્પેસ','Overview':'ઝાંખી','Analyse a report':'રિપોર્ટનું વિશ્લેષણ','Evidence engine':'એવિડન્સ એન્જિન','No-kit home check':'કિટ વગર ઘરેલુ તપાસ','Report history':'રિપોર્ટ ઇતિહાસ','OUR FOCUS':'અમારું લક્ષ્ય','Clean water starts with clear evidence.':'સ્વચ્છ પાણીની શરૂઆત સ્પષ્ટ પુરાવાથી થાય છે.','Aligned with UN Sustainable Development Goal 6.':'UN SDG 6 સાથે સંરેખિત.','SDG 06':'SDG 06','Clean water & sanitation':'સ્વચ્છ પાણી અને સ્વચ્છતા','NeerLens workspace':'NeerLens વર્કસ્પેસ','Prototype edition':'પ્રોટોટાઇપ આવૃત્તિ','Open menu':'મેનૂ ખોલો','Close menu':'મેનૂ બંધ કરો','Close navigation':'નેવિગેશન બંધ કરો','Workspace':'વર્કસ્પેસ','LIVE PREVIEW':'લાઇવ પ્રિવ્યૂ','Help centre':'મદદ કેન્દ્ર','Notification status':'સૂચના સ્થિતિ','Choose language':'ભાષા પસંદ કરો','Clarity starts':'સ્પષ્ટતાની શરૂઆત','with evidence.':'પુરાવાથી થાય છે.','WATER EVIDENCE INTELLIGENCE':'વોટર એવિડન્સ ઇન્ટેલિજન્સ','Understand water-testing reports. See what is known, what is missing, and what to verify next.':'પાણીના પરીક્ષણ રિપોર્ટ સમજો. શું જાણીતું છે, શું ખૂટે છે અને આગળ શું ચકાસવું તે જાણો.','New analysis':'નવું વિશ્લેષણ','Reports analysed':'વિશ્લેષિત રિપોર્ટ','In this browser session':'આ બ્રાઉઝર સત્રમાં','Starter parameters':'પ્રારંભિક પરિમાણો','Limited reference set':'મર્યાદિત સંદર્ભ સમૂહ','Evidence dimensions':'પુરાવાના પરિમાણો','Descriptive checks, not a score':'વર્ણનાત્મક તપાસ, સ્કોર નહીં','Storage mode':'સ્ટોરેજ મોડ','Cloud DB':'ક્લાઉડ DB','Local memory':'લોકલ મેમરી','Checking':'ચકાસી રહ્યું છે','API connected':'API જોડાયેલ છે','API connection pending':'API જોડાણ બાકી છે','SDG 6 · CLEAN WATER':'SDG 6 · સ્વચ્છ પાણી','START HERE · 01':'અહીંથી શરૂ કરો · 01','Analyse a water report':'પાણીના રિપોર્ટનું વિશ્લેષણ કરો','Upload a text-based PDF or enter readings manually.':'ટેક્સ્ટ PDF અપલોડ કરો અથવા રીડિંગ્સ જાતે દાખલ કરો.','Drop your lab report here':'તમારો લેબ રિપોર્ટ અહીં મૂકો','PDF document · up to 8 MB · text-based PDFs in this starter':'PDF · 8 MB સુધી · હાલમાં ટેક્સ્ટ PDF સપોર્ટેડ','Choose PDF':'PDF પસંદ કરો','Reading document…':'દસ્તાવેજ વાંચી રહ્યા છીએ…','OR ENTER READINGS MANUALLY':'અથવા રીડિંગ્સ જાતે દાખલ કરો','Sample information':'નમૂનાની માહિતી','Tell us where the sample came from':'નમૂનો ક્યાંથી લેવાયો તે જણાવો','Sample location':'નમૂનાનું સ્થળ','e.g. Ahmedabad, Gujarat':'જેમ કે અમદાવાદ, ગુજરાત','Sample date':'નમૂનાની તારીખ','Water source':'પાણીનો સ્ત્રોત','Select source':'સ્ત્રોત પસંદ કરો','Household tap':'ઘરનું નળ','Groundwater':'ભૂગર્ભજળ','Borewell':'બોરવેલ','Open well':'ખુલ્લો કૂવો','Surface water':'સપાટીનું પાણી','Other / unknown':'અન્ય / અજ્ઞાત','Laboratory / provider':'પ્રયોગશાળા / પ્રદાતા','Testing laboratory name':'પરીક્ષણ લેબનું નામ','Report reference / source link':'રિપોર્ટ સંદર્ભ / સ્ત્રોત લિંક','Optional report ID or public source URL':'વૈકલ્પિક રિપોર્ટ ID અથવા જાહેર URL','Water parameters':'પાણીના પરિમાણો','Enter the reported value and unit':'રિપોર્ટમાં આપેલ મૂલ્ય અને એકમ દાખલ કરો','pH units':'pH એકમ','6.5–8.5 stated range':'નોંધાયેલી મર્યાદા 6.5–8.5','mg/L acceptable reference':'mg/L સ્વીકાર્ય સંદર્ભ','500 mg/L acceptable reference':'500 mg/L સ્વીકાર્ય સંદર્ભ','1.0 mg/L acceptable reference':'1.0 mg/L સ્વીકાર્ય સંદર્ભ','45 mg/L stated limit':'45 mg/L નોંધાયેલી મર્યાદા','I have reviewed the entered values and units against the original report.':'મેં દાખલ કરેલા મૂલ્યો અને એકમો મૂળ રિપોર્ટ સાથે ચકાસ્યા છે.','Analysing evidence…':'પુરાવાનું વિશ્લેષણ થઈ રહ્યું છે…','Analyse report':'રિપોર્ટનું વિશ્લેષણ કરો','Load demo data':'ડેમો ડેટા લોડ કરો','Starter reference set only: 4 parameters. Values and standard amendments must be verified before public use.':'હાલમાં માત્ર 4 પરિમાણોનો પ્રારંભિક સંદર્ભ છે. જાહેર ઉપયોગ પહેલાં મૂલ્યો અને ધોરણ સુધારા ચકાસવા જરૂરી છે.','THE NEERLENS DIFFERENCE':'NEERLENS ની ખાસિયત','Evidence, not assumptions.':'અનુમાન નહીં, પુરાવા.','A reading alone is not the full story. We check the context behind every report.':'માત્ર રીડિંગ પૂરતી નથી. અમે દરેક રિપોર્ટનો સંદર્ભ પણ તપાસીએ છીએ.','Sample freshness':'નમૂનાની તાજગી','Sample date not added':'નમૂનાની તારીખ ઉમેરાઈ નથી','Location context':'સ્થળનો સંદર્ભ','Location not added':'સ્થળ ઉમેરાયું નથી','Source identity':'સ્ત્રોતની ઓળખ','Water source not selected':'પાણીનો સ્ત્રોત પસંદ કર્યો નથી','Original provider':'મૂળ પ્રદાતા','Provider not specified':'પ્રદાતા જણાવ્યો નથી','Source reference':'સ્ત્રોત સંદર્ભ','No source reference added':'સ્ત્રોત સંદર્ભ ઉમેર્યો નથી','User confirmation':'વપરાશકર્તાની પુષ્ટિ','Readings reviewed':'રીડિંગ્સ તપાસી','Review readings before analysis':'વિશ્લેષણ પહેલાં રીડિંગ્સ તપાસો','RECORDED':'નોંધાયેલ','REVIEW':'તપાસો','PENDING':'બાકી','Evidence fields recorded':'નોંધાયેલા પુરાવા ક્ષેત્રો','This is a metadata checklist, not a water-safety or confidence score.':'આ મેટાડેટા ચેકલિસ્ટ છે, પાણીની સલામતી કે વિશ્વાસનો સ્કોર નથી.','WHY IT MATTERS':'આ શા માટે મહત્વનું છે','Know what the numbers don\'t tell you.':'આંકડા શું નથી કહેતા તે જાણો.','Was the sample recent? Was it tap water or groundwater? Which tests are missing? NeerLens makes those gaps visible.':'નમૂનો નવો છે? નળનું પાણી છે કે ભૂગર્ભજળ? કયા પરીક્ષણો બાકી છે? NeerLens આ ખામીઓ બતાવે છે.','Evidence-first intelligence':'પુરાવા આધારિત માહિતી','How it works':'તે કેવી રીતે કામ કરે છે','Read':'વાંચો','Extract or enter report values':'રિપોર્ટના મૂલ્યો મેળવો અથવા દાખલ કરો','Compare':'તુલના કરો','Apply transparent reference rules':'સ્પષ્ટ સંદર્ભ નિયમો લાગુ કરો','Understand':'સમજો','Review evidence gaps and context':'પુરાવાની ખામીઓ અને સંદર્ભ તપાસો',
    'COMMUNITY TOOL · NO EQUIPMENT REQUIRED':'સમુદાય સાધન · સાધનોની જરૂર નથી','Do a quick home water observation':'ઘરે પાણીનું ઝડપી નિરીક્ષણ કરો','A guided visual, odour and source-condition checklist — not a drinking-water test.':'દેખાવ, ગંધ અને સ્ત્રોતની સ્થિતિની ચેકલિસ્ટ — આ પીવાના પાણીનું પરીક્ષણ નથી.','FIRST-LOOK SCREENING':'પ્રારંભિક નિરીક્ષણ','Important: this cannot confirm that water is safe to drink.':'મહત્વપૂર્ણ: આ પાણી પીવા માટે સુરક્ષિત છે તેની પુષ્ટિ કરતું નથી.','Germs, arsenic, fluoride, nitrate and many chemicals may be present even when water looks and smells normal. Never taste unknown water to test it.':'પાણી સામાન્ય દેખાય અને સુગંધ આવે તો પણ તેમાં જીવાણુ, આર્સેનિક, ફ્લોરાઇડ, નાઇટ્રેટ અથવા રસાયણ હોઈ શકે છે. તપાસવા માટે અજાણ્યું પાણી ક્યારેય ચાખશો નહીં.','Where does your water come from?':'તમારું પાણી ક્યાંથી આવે છે?','Select the source you want to check.':'તપાસવા માંગો તે સ્ત્રોત પસંદ કરો.','What can you observe?':'તમે શું નિરીક્ષણ કરી શકો છો?','Do not taste the water. Look only from a clean, transparent glass if safe to collect.':'પાણી ચાખશો નહીં. સુરક્ષિત રીતે નમૂનો લઈ શકાય તો સ્વચ્છ પારદર્શક ગ્લાસથી જુઓ.','Appearance':'દેખાવ','Looks clear; no visible particles':'સ્વચ્છ દેખાય છે; કણો દેખાતા નથી','Cloudy or unusually turbid':'ધૂંધળું અથવા અસામાન્ય રીતે મટમટતું','Unusual colour / staining':'અસામાન્ય રંગ / ડાઘ','Visible particles, film or sediment':'દેખાતા કણો, પડ અથવા કાંપ','Smell (do not bring the sample close to your face)':'ગંધ (નમૂનો ચહેરા નજીક ન લાવો)','No unusual smell noticed':'અસામાન્ય ગંધ નથી','Chlorine-like smell':'ક્લોરીન જેવી ગંધ','Sewage / rotten / drain-like smell':'ગટર / સડેલી / નાળાની ગંધ','Fuel / solvent / chemical smell':'ઇંધણ / દ્રાવક / રસાયણની ગંધ','Any source or storage concerns?':'સ્ત્રોત અથવા સંગ્રહ અંગે ચિંતા છે?','Select every condition that applies.':'લાગુ પડતી દરેક સ્થિતિ પસંદ કરો.','Floodwater recently reached the source, well or storage area':'તાજેતરમાં પૂરનું પાણી સ્ત્રોત, કૂવા અથવા સંગ્રહસ્થળે પહોંચ્યું','Sewage / septic overflow or drainage is near the source':'સ્ત્રોત નજીક ગટર / સેપ્ટિક ઓવરફ્લો અથવા નિકાલ છે','Pipe leak, break or repair has recently occurred':'તાજેતરમાં પાઇપ લીક, તૂટવું અથવા મરામત થઈ છે','Household storage tank/container is open, dirty or uncovered':'ઘરની ટાંકી / કન્ટેનર ખુલ્લું, ગંદુ અથવા ઢાંકણ વગરનું છે','Well is uncovered or accessible to animals / runoff':'કૂવો ખુલ્લો છે અથવા પ્રાણીઓ / વહેતા પાણીના સંપર્કમાં છે','Water changed suddenly after rain, supply interruption or maintenance':'વરસાદ, સપ્લાય બંધ થવા અથવા મરામત પછી પાણી અચાનક બદલાયું','Review observations':'નિરીક્ષણ તપાસો','Reset checklist':'ચેકલિસ્ટ રીસેટ કરો','WHAT THIS CAN / CANNOT DO':'આ શું કરી શકે / ન કરી શકે','Spot obvious warning signs, not hidden contaminants.':'સ્પષ્ટ ચેતવણી ઓળખે છે, છુપાયેલા પ્રદૂષકો નહીં.','This no-kit guide can help you decide when to pause and seek advice. It cannot measure bacteria, dissolved chemicals, metals or salts.':'આ માર્ગદર્શિકા ક્યારે ઉપયોગ રોકવો અને સલાહ લેવી તે સમજવામાં મદદ કરે છે. તે બેક્ટેરિયા, દ્રાવિત રસાયણો, ધાતુઓ અથવા ક્ષાર માપી શકતી નથી.','Can help notice':'ઓળખવામાં મદદરૂપ','Cloudiness, colour changes, unusual odours, flooding, damaged pipes and unsafe storage.':'ધૂંધળાપણું, રંગ બદલાવ, અસામાન્ય ગંધ, પૂર, ખરાબ પાઇપ અને અસુરક્ષિત સંગ્રહ.','Cannot detect reliably':'વિશ્વસનીય રીતે શોધી શકતું નથી','E. coli and other microbes, arsenic, fluoride, nitrate, pesticides, lead and many dissolved contaminants.':'E. coli અને અન્ય સૂક્ષ્મજીવો, આર્સેનિક, ફ્લોરાઇડ, નાઇટ્રેટ, જંતુનાશકો, સીસું અને અનેક દ્રાવિત પ્રદૂષકો.','WHEN A REAL TEST IS NEEDED':'વાસ્તવિક પરીક્ષણ ક્યારે જરૂરી છે','Use a field-test kit or a water-testing laboratory.':'ફીલ્ડ ટેસ્ટ કિટ અથવા પાણી પરીક્ષણ પ્રયોગશાળાનો ઉપયોગ કરો.','Jal Jeevan Mission describes field-test kits as initial screening; adverse results need confirmation by a laboratory.':'જલ જીવન મિશન ફીલ્ડ ટેસ્ટ કિટને પ્રારંભિક તપાસ માને છે; પ્રતિકૂળ પરિણામોની પ્રયોગશાળામાં પુષ્ટિ જરૂરી છે.','Find water testing information / labs':'પાણી પરીક્ષણ માહિતી / લેબ શોધો','OBSERVATION SUMMARY · NOT A LAB RESULT':'નિરીક્ષણ સારાંશ · લેબ પરિણામ નથી','Recommended next steps':'આગળના સૂચિત પગલાં','Explain in':'સમજાવો','Explain with Gemini AI':'Gemini AI વડે સમજાવો','Preparing explanation…':'સમજૂતી તૈયાર થાય છે…','AI explanation':'AI સમજૂતી','AI-generated explanation only. It does not test water or determine drinkability.':'માત્ર AI સમજૂતી. તે પાણીનું પરીક્ષણ કરતી નથી કે પીવા યોગ્યતા નક્કી કરતી નથી.','No-kit observations cannot establish potability. For health decisions, rely on competent laboratory testing and official local advisories.':'કિટ વગરના નિરીક્ષણથી પાણી પીવા યોગ્ય છે તે સાબિત થતું નથી. આરોગ્યના નિર્ણય માટે લેબ પરીક્ષણ અને સત્તાવાર સ્થાનિક સલાહ લો.','Pause use for drinking and food preparation':'પીવા અને ભોજન બનાવવા ઉપયોગ રોકો','A warning sign needs investigation':'ચેતવણીની તપાસ જરૂરી છે','No obvious warning reported — safety is still unverified':'સ્પષ્ટ ચેતવણી નથી — સલામતી હજી અચકાસેલી છે','Reports analysed during this browser session.':'આ બ્રાઉઝર સત્રમાં વિશ્લેષિત રિપોર્ટ.','Recent report activity':'તાજેતરની રિપોર્ટ પ્રવૃત્તિ','No reports analysed yet':'હજુ કોઈ રિપોર્ટ વિશ્લેષિત નથી','Your completed analyses will appear here. Try the clearly labelled sample demo to explore the workflow.':'તમારા પૂર્ણ વિશ્લેષણ અહીં દેખાશે. પ્રક્રિયા જોવા માટે સ્પષ્ટ રીતે ચિહ્નિત ડેમો અજમાવો.','Try sample':'નમૂનો અજમાવો','REPORT ID':'રિપોર્ટ ID','LOCATION':'સ્થળ','CREATED':'બનાવ્યું','TYPE':'પ્રકાર','FINGERPRINT':'ફિંગરપ્રિન્ટ','Demo':'ડેમો','User report':'વપરાશકર્તા રિપોર્ટ','Built for clearer water evidence · SDG 6':'વધુ સ્પષ્ટ જળ માહિતી માટે · SDG 6','Not a laboratory or water-safety certification service.':'આ પ્રયોગશાળા કે જળ-સલામતી પ્રમાણન સેવા નથી.','Your report, understood.':'તમારો રિપોર્ટ, સમજવા સરળ.','Each reading is compared individually. This is not a water-safety certificate.':'દરેક રીડિંગની અલગ તુલના થાય છે. આ જળ-સલામતી પ્રમાણપત્ર નથી.','ANALYSIS OUTPUT':'વિશ્લેષણ પરિણામ','SIMULATED DEMO':'સિમ્યુલેટેડ ડેમો','USER-ENTERED DATA':'વપરાશકર્તા દાખલ કરેલો ડેટા','REFERENCE':'સંદર્ભ','Report fingerprint generated':'રિપોર્ટ ફિંગરપ્રિન્ટ તૈયાર','SHA-256 · Use this fingerprint to identify this saved record.':'SHA-256 · આ ફિંગરપ્રિન્ટથી સેવ કરેલો રેકોર્ડ ઓળખો.','Copy':'કૉપી કરો','Evidence limitations to review':'તપાસવાની પુરાવાની મર્યાદાઓ','Parameter review visual':'પરિમાણ સમીક્ષા દૃશ્ય','Download visual card':'દૃશ્ય કાર્ડ ડાઉનલોડ કરો','Parameter values shown are not a complete water-safety verdict.':'દેખાડેલા પરિમાણો પાણીની સલામતીનો સંપૂર્ણ નિર્ણય નથી.','Parameters flagged for attention':'ધ્યાન માંગતા પરિમાણો','No threshold flag in the parameters shown':'દેખાડેલા પરિમાણોમાં મર્યાદા ચેતવણી નથી','Threshold attention in the displayed parameters':'દેખાડેલા પરિમાણોમાં મર્યાદા અંગે ધ્યાન જરૂરી','Within stated range':'નોંધાયેલી મર્યાદામાં','Within acceptable limit':'સ્વીકાર્ય મર્યાદામાં','Within stated limit':'નોંધાયેલી મર્યાદામાં','Above acceptable within permissible':'સ્વીકાર્યથી ઉપર, અનુમત્ય મર્યાદામાં','Not analysed':'વિશ્લેષણ થયું નથી','Enter at least one reading before running analysis.':'વિશ્લેષણ પહેલાં ઓછામાં ઓછી એક રીડિંગ દાખલ કરો.','Check the entered values. Readings must be valid non-negative numbers.':'દાખલ કરેલા મૂલ્યો તપાસો. રીડિંગ માન્ય અને શૂન્યથી ઓછી ન હોવી જોઈએ.','Please upload a PDF file. For images or scanned PDFs, use manual entry in this starter.':'કૃપા કરીને PDF અપલોડ કરો. સ્કેન PDF માટે મેન્યુઅલ એન્ટ્રી વાપરો.','Reading PDF text…':'PDF લખાણ વાંચી રહ્યું છે…','Could not read this PDF. Try manual entry instead.':'આ PDF વાંચી શકાઈ નથી. મેન્યુઅલ એન્ટ્રી અજમાવો.','This is not a water-safety or confidence score.':'આ પાણીની સલામતી કે વિશ્વાસનો સ્કોર નથી.'
  },
  es: {
    'WATER INTELLIGENCE':'INTELIGENCIA DEL AGUA','Ahmedabad pilot':'Piloto de Ahmedabad','Community workspace':'Espacio comunitario','WORKSPACE':'ESPACIO DE TRABAJO','Overview':'Resumen','Analyse a report':'Analizar un informe','Evidence engine':'Motor de evidencia','No-kit home check':'Revisión doméstica sin kit','Report history':'Historial de informes','OUR FOCUS':'NUESTRO OBJETIVO','Clean water starts with clear evidence.':'El agua limpia comienza con evidencia clara.','Aligned with UN Sustainable Development Goal 6.':'Alineado con el Objetivo de Desarrollo Sostenible 6 de la ONU.','Clean water & sanitation':'Agua limpia y saneamiento','NeerLens workspace':'Espacio de NeerLens','LIVE PREVIEW':'VISTA PREVIA EN VIVO','Help centre':'Centro de ayuda','Choose language':'Elegir idioma','Clarity starts':'La claridad comienza','with evidence.':'con evidencia.','Understand water-testing reports. See what is known, what is missing, and what to verify next.':'Comprende informes de análisis de agua. Descubre qué se sabe, qué falta y qué verificar después.','New analysis':'Nuevo análisis','Reports analysed':'Informes analizados','In this browser session':'En esta sesión del navegador','Starter parameters':'Parámetros iniciales','Limited reference set':'Conjunto de referencia limitado','Evidence dimensions':'Dimensiones de evidencia','Storage mode':'Modo de almacenamiento','Cloud DB':'Base de datos en la nube','Local memory':'Memoria local','API connected':'API conectada','API connection pending':'Conexión de API pendiente','Analyse a water report':'Analizar un informe de agua','Upload a text-based PDF or enter readings manually.':'Sube un PDF con texto o introduce las lecturas manualmente.','Drop your lab report here':'Suelta aquí tu informe de laboratorio','Choose PDF':'Elegir PDF','Sample information':'Información de la muestra','Sample location':'Ubicación de la muestra','Sample date':'Fecha de la muestra','Water source':'Fuente de agua','Select source':'Seleccionar fuente','Household tap':'Grifo doméstico','Groundwater':'Agua subterránea','Borewell':'Pozo perforado','Open well':'Pozo abierto','Surface water':'Agua superficial','Other / unknown':'Otro / desconocido','Laboratory / provider':'Laboratorio / proveedor','Water parameters':'Parámetros del agua','I have reviewed the entered values and units against the original report.':'He comprobado los valores y unidades con el informe original.','Analyse report':'Analizar informe','Load demo data':'Cargar datos de demostración','Evidence, not assumptions.':'Evidencia, no suposiciones.','Sample freshness':'Antigüedad de la muestra','Location context':'Contexto de ubicación','Source identity':'Identidad de la fuente','Original provider':'Proveedor original','Source reference':'Referencia de origen','User confirmation':'Confirmación del usuario','RECORDED':'REGISTRADO','REVIEW':'REVISAR','PENDING':'PENDIENTE','Evidence fields recorded':'Campos de evidencia registrados','How it works':'Cómo funciona','Read':'Leer','Compare':'Comparar','Understand':'Comprender','COMMUNITY TOOL · NO EQUIPMENT REQUIRED':'HERRAMIENTA COMUNITARIA · SIN EQUIPO','Do a quick home water observation':'Haz una observación rápida del agua en casa','A guided visual, odour and source-condition checklist — not a drinking-water test.':'Lista guiada de observación visual, olor y condiciones de la fuente; no es una prueba de potabilidad.','FIRST-LOOK SCREENING':'EVALUACIÓN INICIAL','Important: this cannot confirm that water is safe to drink.':'Importante: esto no confirma que el agua sea potable.','Where does your water come from?':'¿De dónde viene el agua?','What can you observe?':'¿Qué puedes observar?','Appearance':'Aspecto','Looks clear; no visible particles':'Se ve clara; sin partículas visibles','Cloudy or unusually turbid':'Turbia o inusualmente opaca','Unusual colour / staining':'Color o manchas inusuales','Visible particles, film or sediment':'Partículas, película o sedimento visibles','Smell (do not bring the sample close to your face)':'Olor (no acerques la muestra a la cara)','No unusual smell noticed':'No se percibe olor inusual','Chlorine-like smell':'Olor similar al cloro','Sewage / rotten / drain-like smell':'Olor a aguas residuales, podredumbre o desagüe','Fuel / solvent / chemical smell':'Olor a combustible, disolvente o químico','Any source or storage concerns?':'¿Hay problemas con la fuente o el almacenamiento?','Select every condition that applies.':'Selecciona todas las condiciones aplicables.','Review observations':'Revisar observaciones','Reset checklist':'Restablecer lista','WHAT THIS CAN / CANNOT DO':'QUÉ PUEDE / NO PUEDE HACER','Spot obvious warning signs, not hidden contaminants.':'Detecta señales visibles, no contaminantes ocultos.','Can help notice':'Puede ayudar a detectar','Cannot detect reliably':'No puede detectar de forma fiable','WHEN A REAL TEST IS NEEDED':'CUÁNDO SE NECESITA UNA PRUEBA REAL','Use a field-test kit or a water-testing laboratory.':'Usa un kit de campo o un laboratorio de análisis de agua.','Find water testing information / labs':'Buscar información / laboratorios de agua','OBSERVATION SUMMARY · NOT A LAB RESULT':'RESUMEN DE OBSERVACIÓN · NO ES UN RESULTADO DE LABORATORIO','Recommended next steps':'Próximos pasos recomendados','Explain in':'Explicar en','Explain with Gemini AI':'Explicar con Gemini AI','Preparing explanation…':'Preparando explicación…','AI explanation':'Explicación de IA','No-kit observations cannot establish potability. For health decisions, rely on competent laboratory testing and official local advisories.':'Las observaciones sin kit no demuestran potabilidad. Para decisiones de salud, utiliza pruebas de laboratorio competentes y avisos oficiales locales.','Pause use for drinking and food preparation':'Suspende el uso para beber y preparar alimentos','A warning sign needs investigation':'Una señal de alerta requiere investigación','No obvious warning reported — safety is still unverified':'No se informó una alerta evidente; la seguridad sigue sin verificarse','Recent report activity':'Actividad reciente de informes','No reports analysed yet':'Aún no hay informes analizados','Try sample':'Probar ejemplo','REPORT ID':'ID DEL INFORME','LOCATION':'UBICACIÓN','CREATED':'CREADO','TYPE':'TIPO','FINGERPRINT':'HUELLA','Demo':'Demo','User report':'Informe del usuario','Built for clearer water evidence · SDG 6':'Creado para evidencia más clara del agua · ODS 6','Not a laboratory or water-safety certification service.':'No es un laboratorio ni un servicio de certificación de seguridad del agua.','Your report, understood.':'Tu informe, explicado.','Each reading is compared individually. This is not a water-safety certificate.':'Cada lectura se compara por separado. Esto no es un certificado de seguridad del agua.','ANALYSIS OUTPUT':'RESULTADO DEL ANÁLISIS','SIMULATED DEMO':'DEMOSTRACIÓN SIMULADA','USER-ENTERED DATA':'DATOS INTRODUCIDOS POR EL USUARIO','REFERENCE':'REFERENCIA','Report fingerprint generated':'Huella del informe generada','Copy':'Copiar','Evidence limitations to review':'Limitaciones de evidencia que revisar','Parameter review visual':'Resumen visual de parámetros','Download visual card':'Descargar tarjeta visual','Parameter values shown are not a complete water-safety verdict.':'Los valores mostrados no son un veredicto completo de seguridad del agua.','Parameters flagged for attention':'Parámetros que requieren atención','No threshold flag in the parameters shown':'Sin alertas de umbral en los parámetros mostrados','Threshold attention in the displayed parameters':'Hay parámetros que requieren atención','Within stated range':'Dentro del rango indicado','Within acceptable limit':'Dentro del límite aceptable','Within stated limit':'Dentro del límite indicado','Above acceptable within permissible':'Sobre el límite aceptable, dentro del permitido','Not analysed':'No analizado'
  },
  fr: {
    'WATER INTELLIGENCE':'INTELLIGENCE DE L’EAU','Ahmedabad pilot':'Pilote Ahmedabad','Community workspace':'Espace communautaire','WORKSPACE':'ESPACE DE TRAVAIL','Overview':'Vue d’ensemble','Analyse a report':'Analyser un rapport','Evidence engine':'Moteur de preuves','No-kit home check':'Observation à domicile sans kit','Report history':'Historique des rapports','OUR FOCUS':'NOTRE OBJECTIF','Clean water starts with clear evidence.':'Une eau propre commence par des preuves claires.','Aligned with UN Sustainable Development Goal 6.':'Aligné sur l’Objectif de développement durable 6 de l’ONU.','Clean water & sanitation':'Eau propre et assainissement','NeerLens workspace':'Espace NeerLens','LIVE PREVIEW':'APERÇU EN DIRECT','Help centre':'Centre d’aide','Choose language':'Choisir la langue','Clarity starts':'La clarté commence','with evidence.':'avec des preuves.','Understand water-testing reports. See what is known, what is missing, and what to verify next.':'Comprenez les rapports d’analyse de l’eau. Voyez ce qui est connu, ce qui manque et ce qu’il faut vérifier ensuite.','New analysis':'Nouvelle analyse','Reports analysed':'Rapports analysés','In this browser session':'Dans cette session du navigateur','Starter parameters':'Paramètres initiaux','Limited reference set':'Jeu de référence limité','Evidence dimensions':'Dimensions des preuves','Storage mode':'Mode de stockage','Cloud DB':'Base cloud','Local memory':'Mémoire locale','API connected':'API connectée','API connection pending':'Connexion API en attente','Analyse a water report':'Analyser un rapport d’eau','Upload a text-based PDF or enter readings manually.':'Téléversez un PDF textuel ou saisissez les valeurs manuellement.','Drop your lab report here':'Déposez votre rapport de laboratoire ici','Choose PDF':'Choisir un PDF','Sample information':'Informations sur l’échantillon','Sample location':'Lieu de prélèvement','Sample date':'Date du prélèvement','Water source':'Source d’eau','Select source':'Choisir la source','Household tap':'Robinet domestique','Groundwater':'Eau souterraine','Borewell':'Forage','Open well':'Puits ouvert','Surface water':'Eau de surface','Other / unknown':'Autre / inconnue','Laboratory / provider':'Laboratoire / fournisseur','Water parameters':'Paramètres de l’eau','I have reviewed the entered values and units against the original report.':'J’ai vérifié les valeurs et unités avec le rapport original.','Analyse report':'Analyser le rapport','Load demo data':'Charger les données de démonstration','Evidence, not assumptions.':'Des preuves, pas des suppositions.','Sample freshness':'Récence de l’échantillon','Location context':'Contexte du lieu','Source identity':'Identité de la source','Original provider':'Fournisseur d’origine','Source reference':'Référence de la source','User confirmation':'Confirmation utilisateur','RECORDED':'ENREGISTRÉ','REVIEW':'À VÉRIFIER','PENDING':'EN ATTENTE','Evidence fields recorded':'Champs de preuve renseignés','How it works':'Comment ça marche','Read':'Lire','Compare':'Comparer','Understand':'Comprendre','COMMUNITY TOOL · NO EQUIPMENT REQUIRED':'OUTIL COMMUNAUTAIRE · SANS ÉQUIPEMENT','Do a quick home water observation':'Observez rapidement l’eau à domicile','A guided visual, odour and source-condition checklist — not a drinking-water test.':'Une liste guidée sur l’aspect, l’odeur et la source — pas un test d’eau potable.','FIRST-LOOK SCREENING':'OBSERVATION INITIALE','Important: this cannot confirm that water is safe to drink.':'Important : cela ne confirme pas que l’eau est potable.','Where does your water come from?':'D’où vient votre eau ?','What can you observe?':'Que pouvez-vous observer ?','Appearance':'Aspect','Looks clear; no visible particles':'Claire, sans particules visibles','Cloudy or unusually turbid':'Trouble ou anormalement turbide','Unusual colour / staining':'Couleur ou taches inhabituelles','Visible particles, film or sediment':'Particules, film ou dépôts visibles','Smell (do not bring the sample close to your face)':'Odeur (ne rapprochez pas l’échantillon du visage)','No unusual smell noticed':'Aucune odeur inhabituelle','Chlorine-like smell':'Odeur de chlore','Sewage / rotten / drain-like smell':'Odeur d’égout, de pourriture ou de canalisation','Fuel / solvent / chemical smell':'Odeur de carburant, solvant ou produit chimique','Any source or storage concerns?':'Des préoccupations concernant la source ou le stockage ?','Select every condition that applies.':'Sélectionnez toutes les conditions applicables.','Review observations':'Examiner les observations','Reset checklist':'Réinitialiser la liste','WHAT THIS CAN / CANNOT DO':'CE QUE CELA PEUT / NE PEUT PAS FAIRE','Spot obvious warning signs, not hidden contaminants.':'Repérer les signes visibles, pas les contaminants cachés.','Can help notice':'Peut aider à repérer','Cannot detect reliably':'Ne peut pas détecter de façon fiable','WHEN A REAL TEST IS NEEDED':'QUAND UN VRAI TEST EST NÉCESSAIRE','Use a field-test kit or a water-testing laboratory.':'Utilisez un kit de terrain ou un laboratoire d’analyse de l’eau.','Find water testing information / labs':'Trouver des informations / laboratoires','OBSERVATION SUMMARY · NOT A LAB RESULT':'RÉSUMÉ D’OBSERVATION · PAS UN RÉSULTAT DE LABORATOIRE','Recommended next steps':'Prochaines étapes recommandées','Explain in':'Expliquer en','Explain with Gemini AI':'Expliquer avec Gemini AI','Preparing explanation…':'Préparation de l’explication…','AI explanation':'Explication IA','No-kit observations cannot establish potability. For health decisions, rely on competent laboratory testing and official local advisories.':'Les observations sans kit ne prouvent pas la potabilité. Pour les décisions de santé, utilisez des analyses de laboratoire compétentes et les avis officiels locaux.','Pause use for drinking and food preparation':'Cessez l’utilisation pour boire et préparer les aliments','A warning sign needs investigation':'Un signe d’alerte doit être examiné','No obvious warning reported — safety is still unverified':'Aucune alerte évidente signalée — la sécurité reste non vérifiée','Recent report activity':'Activité récente des rapports','No reports analysed yet':'Aucun rapport analysé pour le moment','Try sample':'Essayer un exemple','REPORT ID':'ID DU RAPPORT','LOCATION':'LIEU','CREATED':'CRÉÉ','TYPE':'TYPE','FINGERPRINT':'EMPREINTE','Demo':'Démo','User report':'Rapport utilisateur','Built for clearer water evidence · SDG 6':'Pour des preuves plus claires sur l’eau · ODD 6','Not a laboratory or water-safety certification service.':'Ce n’est ni un laboratoire ni un service de certification de sécurité de l’eau.','Your report, understood.':'Votre rapport, expliqué.','Each reading is compared individually. This is not a water-safety certificate.':'Chaque valeur est comparée individuellement. Ceci n’est pas un certificat de sécurité de l’eau.','ANALYSIS OUTPUT':'RÉSULTAT DE L’ANALYSE','SIMULATED DEMO':'DÉMO SIMULÉE','USER-ENTERED DATA':'DONNÉES SAISIES','REFERENCE':'RÉFÉRENCE','Report fingerprint generated':'Empreinte du rapport générée','Copy':'Copier','Evidence limitations to review':'Limites des preuves à examiner','Parameter review visual':'Aperçu visuel des paramètres','Download visual card':'Télécharger la carte visuelle','Parameter values shown are not a complete water-safety verdict.':'Les valeurs affichées ne constituent pas un verdict complet sur la sécurité de l’eau.','Parameters flagged for attention':'Paramètres nécessitant une attention','No threshold flag in the parameters shown':'Aucune alerte de seuil dans les paramètres affichés','Threshold attention in the displayed parameters':'Des paramètres affichés nécessitent une attention','Within stated range':'Dans la plage indiquée','Within acceptable limit':'Dans la limite acceptable','Within stated limit':'Dans la limite indiquée','Above acceptable within permissible':'Au-dessus de la limite acceptable, dans la limite tolérée','Not analysed':'Non analysé'
  },
  ar: {
    'WATER INTELLIGENCE':'ذكاء جودة المياه','Ahmedabad pilot':'مشروع تجريبي في أحمد آباد','Community workspace':'مساحة المجتمع','WORKSPACE':'مساحة العمل','Overview':'نظرة عامة','Analyse a report':'تحليل تقرير','Evidence engine':'محرك الأدلة','No-kit home check':'فحص منزلي دون أدوات','Report history':'سجل التقارير','OUR FOCUS':'هدفنا','Clean water starts with clear evidence.':'المياه النظيفة تبدأ بأدلة واضحة.','Aligned with UN Sustainable Development Goal 6.':'متوافق مع الهدف السادس من أهداف التنمية المستدامة للأمم المتحدة.','Clean water & sanitation':'المياه النظيفة والصرف الصحي','NeerLens workspace':'مساحة NeerLens','LIVE PREVIEW':'معاينة مباشرة','Help centre':'مركز المساعدة','Choose language':'اختر اللغة','Clarity starts':'تبدأ الوضوحية','with evidence.':'بالأدلة.','Understand water-testing reports. See what is known, what is missing, and what to verify next.':'افهم تقارير فحص المياه. تعرّف على المعلومات المتاحة والناقصة وما يجب التحقق منه لاحقاً.','New analysis':'تحليل جديد','Reports analysed':'التقارير المحللة','In this browser session':'في جلسة المتصفح هذه','Starter parameters':'المعايير الأساسية','Limited reference set':'مجموعة مرجعية محدودة','Evidence dimensions':'أبعاد الأدلة','Storage mode':'وضع التخزين','Cloud DB':'قاعدة سحابية','Local memory':'ذاكرة محلية','API connected':'واجهة API متصلة','API connection pending':'اتصال API قيد الانتظار','Analyse a water report':'حلّل تقرير المياه','Upload a text-based PDF or enter readings manually.':'ارفع ملف PDF نصياً أو أدخل القراءات يدوياً.','Drop your lab report here':'أفلت تقرير المختبر هنا','Choose PDF':'اختر PDF','Sample information':'معلومات العينة','Sample location':'موقع العينة','Sample date':'تاريخ العينة','Water source':'مصدر المياه','Select source':'اختر المصدر','Household tap':'صنبور المنزل','Groundwater':'مياه جوفية','Borewell':'بئر عميق','Open well':'بئر مفتوح','Surface water':'مياه سطحية','Other / unknown':'آخر / غير معروف','Laboratory / provider':'المختبر / الجهة المقدمة','Water parameters':'معايير المياه','I have reviewed the entered values and units against the original report.':'راجعت القيم والوحدات المدخلة مقارنة بالتقرير الأصلي.','Analyse report':'تحليل التقرير','Load demo data':'تحميل بيانات تجريبية','Evidence, not assumptions.':'أدلة، لا افتراضات.','Sample freshness':'حداثة العينة','Location context':'سياق الموقع','Source identity':'هوية المصدر','Original provider':'الجهة الأصلية','Source reference':'مرجع المصدر','User confirmation':'تأكيد المستخدم','RECORDED':'مسجل','REVIEW':'مراجعة','PENDING':'قيد الانتظار','Evidence fields recorded':'حقول الأدلة المسجلة','How it works':'كيف يعمل','Read':'اقرأ','Compare':'قارن','Understand':'افهم','COMMUNITY TOOL · NO EQUIPMENT REQUIRED':'أداة مجتمعية · لا تحتاج إلى معدات','Do a quick home water observation':'أجرِ ملاحظة سريعة للمياه في المنزل','A guided visual, odour and source-condition checklist — not a drinking-water test.':'قائمة إرشادية للمظهر والرائحة وحالة المصدر؛ وليست اختباراً لمياه الشرب.','FIRST-LOOK SCREENING':'فحص أولي','Important: this cannot confirm that water is safe to drink.':'مهم: لا يمكن لهذا الفحص تأكيد أن المياه آمنة للشرب.','Where does your water come from?':'من أين تأتي المياه؟','What can you observe?':'ماذا يمكنك ملاحظته؟','Appearance':'المظهر','Looks clear; no visible particles':'تبدو صافية ولا توجد جسيمات ظاهرة','Cloudy or unusually turbid':'عكرة أو معتمة بشكل غير معتاد','Unusual colour / staining':'لون أو بقع غير معتادة','Visible particles, film or sediment':'جسيمات أو طبقة أو رواسب ظاهرة','Smell (do not bring the sample close to your face)':'الرائحة (لا تقرّب العينة من وجهك)','No unusual smell noticed':'لا توجد رائحة غير معتادة','Chlorine-like smell':'رائحة تشبه الكلور','Sewage / rotten / drain-like smell':'رائحة صرف صحي أو تعفن أو مجاري','Fuel / solvent / chemical smell':'رائحة وقود أو مذيب أو مادة كيميائية','Any source or storage concerns?':'هل توجد مخاوف بشأن المصدر أو التخزين؟','Select every condition that applies.':'اختر جميع الحالات المنطبقة.','Review observations':'راجع الملاحظات','Reset checklist':'إعادة ضبط القائمة','WHAT THIS CAN / CANNOT DO':'ما يمكنه / لا يمكنه فعله','Spot obvious warning signs, not hidden contaminants.':'يرصد علامات التحذير الظاهرة، وليس الملوثات الخفية.','Can help notice':'يمكنه ملاحظة','Cannot detect reliably':'لا يمكنه الكشف بشكل موثوق عن','WHEN A REAL TEST IS NEEDED':'متى يلزم اختبار فعلي','Use a field-test kit or a water-testing laboratory.':'استخدم عدة اختبار ميداني أو مختبراً لفحص المياه.','Find water testing information / labs':'اعثر على معلومات / مختبرات فحص المياه','OBSERVATION SUMMARY · NOT A LAB RESULT':'ملخص الملاحظات · ليس نتيجة مختبر','Recommended next steps':'الخطوات التالية الموصى بها','Explain in':'اشرح باللغة','Explain with Gemini AI':'اشرح باستخدام Gemini AI','Preparing explanation…':'جارٍ إعداد الشرح…','AI explanation':'شرح الذكاء الاصطناعي','No-kit observations cannot establish potability. For health decisions, rely on competent laboratory testing and official local advisories.':'لا تثبت الملاحظات دون أدوات صلاحية المياه للشرب. اعتمد على فحص مختبري مختص والإرشادات الرسمية المحلية للقرارات الصحية.','Pause use for drinking and food preparation':'أوقف الاستخدام للشرب وتحضير الطعام','A warning sign needs investigation':'تحتاج علامة التحذير إلى التحقيق','No obvious warning reported — safety is still unverified':'لم تُذكر علامة تحذير واضحة — السلامة لم يتم التحقق منها','Recent report activity':'نشاط التقارير الأخير','No reports analysed yet':'لم يتم تحليل أي تقارير بعد','Try sample':'جرّب عينة','REPORT ID':'معرّف التقرير','LOCATION':'الموقع','CREATED':'تاريخ الإنشاء','TYPE':'النوع','FINGERPRINT':'بصمة رقمية','Demo':'تجريبي','User report':'تقرير المستخدم','Built for clearer water evidence · SDG 6':'لأدلة أوضح حول المياه · SDG 6','Not a laboratory or water-safety certification service.':'ليست مختبراً أو خدمة اعتماد لسلامة المياه.','Your report, understood.':'تقريرك أصبح مفهوماً.','Each reading is compared individually. This is not a water-safety certificate.':'تتم مقارنة كل قراءة بشكل منفصل. هذا ليس شهادة لسلامة المياه.','ANALYSIS OUTPUT':'نتيجة التحليل','SIMULATED DEMO':'عرض تجريبي محاكى','USER-ENTERED DATA':'بيانات أدخلها المستخدم','REFERENCE':'المرجع','Report fingerprint generated':'تم إنشاء البصمة الرقمية للتقرير','Copy':'نسخ','Evidence limitations to review':'قيود الأدلة التي يجب مراجعتها','Parameter review visual':'ملخص مرئي للمعايير','Download visual card':'تنزيل البطاقة المرئية','Parameter values shown are not a complete water-safety verdict.':'القيم المعروضة ليست حكماً كاملاً على سلامة المياه.','Parameters flagged for attention':'معايير تتطلب الانتباه','No threshold flag in the parameters shown':'لا توجد إشارة حدية في المعايير المعروضة','Threshold attention in the displayed parameters':'توجد معايير معروضة تتطلب الانتباه','Within stated range':'ضمن النطاق المذكور','Within acceptable limit':'ضمن الحد المقبول','Within stated limit':'ضمن الحد المذكور','Above acceptable within permissible':'أعلى من المقبول وضمن الحد المسموح','Not analysed':'لم يتم التحليل'
  },
  zh: {
    'WATER INTELLIGENCE':'水质智能平台','Ahmedabad pilot':'艾哈迈达巴德试点','Community workspace':'社区工作区','WORKSPACE':'工作区','Overview':'概览','Analyse a report':'分析报告','Evidence engine':'证据引擎','No-kit home check':'无工具家庭观察','Report history':'报告历史','OUR FOCUS':'我们的目标','Clean water starts with clear evidence.':'清洁饮水始于清晰的证据。','Aligned with UN Sustainable Development Goal 6.':'符合联合国可持续发展目标6。','Clean water & sanitation':'清洁饮水和卫生设施','NeerLens workspace':'NeerLens 工作区','LIVE PREVIEW':'实时预览','Help centre':'帮助中心','Choose language':'选择语言','Clarity starts':'清晰始于','with evidence.':'证据。','Understand water-testing reports. See what is known, what is missing, and what to verify next.':'读懂水质检测报告，了解已知信息、缺失信息以及下一步需要核实的内容。','New analysis':'新建分析','Reports analysed':'已分析报告','In this browser session':'在本次浏览器会话中','Starter parameters':'基础参数','Limited reference set':'有限参考集','Evidence dimensions':'证据维度','Storage mode':'存储模式','Cloud DB':'云数据库','Local memory':'本地内存','API connected':'API 已连接','API connection pending':'等待 API 连接','Analyse a water report':'分析水质报告','Upload a text-based PDF or enter readings manually.':'上传文本 PDF 或手动输入检测数值。','Drop your lab report here':'将实验室报告拖放到这里','Choose PDF':'选择 PDF','Sample information':'样本信息','Sample location':'采样地点','Sample date':'采样日期','Water source':'水源','Select source':'选择水源','Household tap':'家庭水龙头','Groundwater':'地下水','Borewell':'钻井水','Open well':'敞口井','Surface water':'地表水','Other / unknown':'其他 / 未知','Laboratory / provider':'实验室 / 提供方','Water parameters':'水质参数','I have reviewed the entered values and units against the original report.':'我已对照原始报告核对输入的数值和单位。','Analyse report':'分析报告','Load demo data':'加载演示数据','Evidence, not assumptions.':'依据证据，而非猜测。','Sample freshness':'样本时效性','Location context':'地点信息','Source identity':'水源身份','Original provider':'原始提供方','Source reference':'来源引用','User confirmation':'用户确认','RECORDED':'已记录','REVIEW':'待核对','PENDING':'待处理','Evidence fields recorded':'已记录的证据字段','How it works':'工作原理','Read':'读取','Compare':'比较','Understand':'理解','COMMUNITY TOOL · NO EQUIPMENT REQUIRED':'社区工具 · 无需设备','Do a quick home water observation':'快速观察家中水质','A guided visual, odour and source-condition checklist — not a drinking-water test.':'通过外观、气味和水源状况进行引导式观察；这不是饮用水检测。','FIRST-LOOK SCREENING':'初步观察','Important: this cannot confirm that water is safe to drink.':'重要提示：这不能确认水是否适合饮用。','Where does your water come from?':'您的水来自哪里？','What can you observe?':'您能观察到什么？','Appearance':'外观','Looks clear; no visible particles':'看起来清澈，没有可见颗粒','Cloudy or unusually turbid':'浑浊或异常不透明','Unusual colour / staining':'颜色异常或有污渍','Visible particles, film or sediment':'可见颗粒、薄膜或沉淀物','Smell (do not bring the sample close to your face)':'气味（不要将样本靠近面部）','No unusual smell noticed':'未发现异常气味','Chlorine-like smell':'类似氯的气味','Sewage / rotten / drain-like smell':'污水、腐败或下水道气味','Fuel / solvent / chemical smell':'燃料、溶剂或化学品气味','Any source or storage concerns?':'水源或储存是否存在问题？','Select every condition that applies.':'选择所有适用情况。','Review observations':'查看观察结果','Reset checklist':'重置清单','WHAT THIS CAN / CANNOT DO':'此工具能做 / 不能做什么','Spot obvious warning signs, not hidden contaminants.':'识别明显警示迹象，而非隐蔽污染物。','Can help notice':'可以帮助发现','Cannot detect reliably':'无法可靠检测','WHEN A REAL TEST IS NEEDED':'何时需要正式检测','Use a field-test kit or a water-testing laboratory.':'使用现场检测套件或水质检测实验室。','Find water testing information / labs':'查找水质检测信息 / 实验室','OBSERVATION SUMMARY · NOT A LAB RESULT':'观察摘要 · 非实验室结果','Recommended next steps':'建议的后续步骤','Explain in':'解释语言','Explain with Gemini AI':'使用 Gemini AI 解释','Preparing explanation…':'正在准备解释…','AI explanation':'AI 解释','No-kit observations cannot establish potability. For health decisions, rely on competent laboratory testing and official local advisories.':'无工具观察无法证明水是否可饮用。健康相关决定应依据专业实验室检测和当地官方通知。','Pause use for drinking and food preparation':'暂停用于饮用和食物制备','A warning sign needs investigation':'需要调查警示迹象','No obvious warning reported — safety is still unverified':'未报告明显警示——安全性仍未经验证','Recent report activity':'近期报告活动','No reports analysed yet':'尚未分析报告','Try sample':'试用样例','REPORT ID':'报告编号','LOCATION':'地点','CREATED':'创建时间','TYPE':'类型','FINGERPRINT':'数字指纹','Demo':'演示','User report':'用户报告','Built for clearer water evidence · SDG 6':'让水质证据更清晰 · SDG 6','Not a laboratory or water-safety certification service.':'这不是实验室或水安全认证服务。','Your report, understood.':'读懂您的报告。','Each reading is compared individually. This is not a water-safety certificate.':'每项读数分别进行比较。这不是水安全证书。','ANALYSIS OUTPUT':'分析结果','SIMULATED DEMO':'模拟演示','USER-ENTERED DATA':'用户输入的数据','REFERENCE':'参考标准','Report fingerprint generated':'已生成报告数字指纹','Copy':'复制','Evidence limitations to review':'需要查看的证据限制','Parameter review visual':'参数审查可视化','Download visual card':'下载可视化卡片','Parameter values shown are not a complete water-safety verdict.':'显示的参数值并非完整的水安全结论。','Parameters flagged for attention':'需要关注的参数','No threshold flag in the parameters shown':'所示参数没有阈值警示','Threshold attention in the displayed parameters':'所示参数中有需要关注的阈值','Within stated range':'在标注范围内','Within acceptable limit':'在可接受限值内','Within stated limit':'在标注限值内','Above acceptable within permissible':'高于可接受值但在允许范围内','Not analysed':'未分析'
  },
  ms: {
    'WATER INTELLIGENCE':'KECERDASAN KUALITI AIR','Ahmedabad pilot':'Rintis Ahmedabad','Community workspace':'Ruang kerja komuniti','WORKSPACE':'RUANG KERJA','Overview':'Gambaran keseluruhan','Analyse a report':'Analisis laporan','Evidence engine':'Enjin bukti','No-kit home check':'Pemerhatian rumah tanpa kit','Report history':'Sejarah laporan','OUR FOCUS':'FOKUS KAMI','Clean water starts with clear evidence.':'Air bersih bermula dengan bukti yang jelas.','Aligned with UN Sustainable Development Goal 6.':'Selaras dengan Matlamat Pembangunan Mampan PBB 6.','Clean water & sanitation':'Air bersih dan sanitasi','NeerLens workspace':'Ruang kerja NeerLens','LIVE PREVIEW':'PRATONTON LANGSUNG','Help centre':'Pusat bantuan','Choose language':'Pilih bahasa','Clarity starts':'Kejelasan bermula','with evidence.':'dengan bukti.','Understand water-testing reports. See what is known, what is missing, and what to verify next.':'Fahami laporan ujian air. Lihat perkara yang diketahui, maklumat yang tiada dan perkara yang perlu disahkan seterusnya.','New analysis':'Analisis baharu','Reports analysed':'Laporan dianalisis','In this browser session':'Dalam sesi pelayar ini','Starter parameters':'Parameter permulaan','Limited reference set':'Set rujukan terhad','Evidence dimensions':'Dimensi bukti','Storage mode':'Mod storan','Cloud DB':'Pangkalan data awan','Local memory':'Memori setempat','API connected':'API disambungkan','API connection pending':'Sambungan API belum selesai','Analyse a water report':'Analisis laporan air','Upload a text-based PDF or enter readings manually.':'Muat naik PDF berteks atau masukkan bacaan secara manual.','Drop your lab report here':'Letakkan laporan makmal anda di sini','Choose PDF':'Pilih PDF','Sample information':'Maklumat sampel','Sample location':'Lokasi sampel','Sample date':'Tarikh sampel','Water source':'Sumber air','Select source':'Pilih sumber','Household tap':'Paip rumah','Groundwater':'Air bawah tanah','Borewell':'Telaga gerudi','Open well':'Telaga terbuka','Surface water':'Air permukaan','Other / unknown':'Lain-lain / tidak diketahui','Laboratory / provider':'Makmal / penyedia','Water parameters':'Parameter air','I have reviewed the entered values and units against the original report.':'Saya telah menyemak nilai dan unit yang dimasukkan dengan laporan asal.','Analyse report':'Analisis laporan','Load demo data':'Muatkan data demo','Evidence, not assumptions.':'Bukti, bukan andaian.','Sample freshness':'Kesegaran sampel','Location context':'Konteks lokasi','Source identity':'Identiti sumber','Original provider':'Penyedia asal','Source reference':'Rujukan sumber','User confirmation':'Pengesahan pengguna','RECORDED':'DIREKODKAN','REVIEW':'SEMAK','PENDING':'MENUNGGU','Evidence fields recorded':'Medan bukti direkodkan','How it works':'Cara ia berfungsi','Read':'Baca','Compare':'Bandingkan','Understand':'Fahami','COMMUNITY TOOL · NO EQUIPMENT REQUIRED':'ALAT KOMUNITI · TANPA PERALATAN','Do a quick home water observation':'Lakukan pemerhatian air di rumah','A guided visual, odour and source-condition checklist — not a drinking-water test.':'Senarai panduan visual, bau dan keadaan sumber — bukan ujian air minuman.','FIRST-LOOK SCREENING':'SARINGAN AWAL','Important: this cannot confirm that water is safe to drink.':'Penting: ini tidak dapat mengesahkan air selamat diminum.','Where does your water come from?':'Dari manakah sumber air anda?','What can you observe?':'Apakah yang boleh anda perhatikan?','Appearance':'Rupa','Looks clear; no visible particles':'Kelihatan jernih; tiada zarah yang kelihatan','Cloudy or unusually turbid':'Keruh atau sangat tidak jernih','Unusual colour / staining':'Warna atau kesan kotoran luar biasa','Visible particles, film or sediment':'Zarah, lapisan atau mendapan yang kelihatan','Smell (do not bring the sample close to your face)':'Bau (jangan dekatkan sampel ke muka)','No unusual smell noticed':'Tiada bau luar biasa','Chlorine-like smell':'Bau seperti klorin','Sewage / rotten / drain-like smell':'Bau kumbahan, reput atau longkang','Fuel / solvent / chemical smell':'Bau bahan api, pelarut atau bahan kimia','Any source or storage concerns?':'Ada kebimbangan tentang sumber atau simpanan?','Select every condition that applies.':'Pilih semua keadaan yang berkaitan.','Review observations':'Semak pemerhatian','Reset checklist':'Tetapkan semula senarai','WHAT THIS CAN / CANNOT DO':'APA YANG BOLEH / TIDAK BOLEH DILAKUKAN','Spot obvious warning signs, not hidden contaminants.':'Kenal pasti tanda amaran yang jelas, bukan bahan cemar tersembunyi.','Can help notice':'Boleh membantu mengenal pasti','Cannot detect reliably':'Tidak dapat mengesan dengan tepat','WHEN A REAL TEST IS NEEDED':'BILA UJIAN SEBENAR DIPERLUKAN','Use a field-test kit or a water-testing laboratory.':'Gunakan kit ujian lapangan atau makmal ujian air.','Find water testing information / labs':'Cari maklumat ujian air / makmal','OBSERVATION SUMMARY · NOT A LAB RESULT':'RINGKASAN PEMERHATIAN · BUKAN KEPUTUSAN MAKMAL','Recommended next steps':'Langkah seterusnya yang disyorkan','Explain in':'Terangkan dalam','Explain with Gemini AI':'Terangkan dengan Gemini AI','Preparing explanation…':'Menyediakan penerangan…','AI explanation':'Penerangan AI','No-kit observations cannot establish potability. For health decisions, rely on competent laboratory testing and official local advisories.':'Pemerhatian tanpa kit tidak membuktikan air selamat diminum. Untuk keputusan kesihatan, rujuk ujian makmal yang kompeten dan nasihat rasmi tempatan.','Pause use for drinking and food preparation':'Hentikan penggunaan untuk minum dan penyediaan makanan','A warning sign needs investigation':'Tanda amaran perlu disiasat','No obvious warning reported — safety is still unverified':'Tiada amaran jelas dilaporkan — keselamatan masih belum disahkan','Recent report activity':'Aktiviti laporan terkini','No reports analysed yet':'Belum ada laporan dianalisis','Try sample':'Cuba sampel','REPORT ID':'ID LAPORAN','LOCATION':'LOKASI','CREATED':'DICIPTA','TYPE':'JENIS','FINGERPRINT':'CAP JARI DIGITAL','Demo':'Demo','User report':'Laporan pengguna','Built for clearer water evidence · SDG 6':'Dibina untuk bukti air yang lebih jelas · SDG 6','Not a laboratory or water-safety certification service.':'Bukan makmal atau perkhidmatan pensijilan keselamatan air.','Your report, understood.':'Laporan anda, difahami.','Each reading is compared individually. This is not a water-safety certificate.':'Setiap bacaan dibandingkan secara berasingan. Ini bukan sijil keselamatan air.','ANALYSIS OUTPUT':'HASIL ANALISIS','SIMULATED DEMO':'DEMO SIMULASI','USER-ENTERED DATA':'DATA DIMASUKKAN PENGGUNA','REFERENCE':'RUJUKAN','Report fingerprint generated':'Cap jari laporan dijana','Copy':'Salin','Evidence limitations to review':'Had bukti untuk disemak','Parameter review visual':'Paparan visual parameter','Download visual card':'Muat turun kad visual','Parameter values shown are not a complete water-safety verdict.':'Nilai parameter yang dipaparkan bukan keputusan keselamatan air yang lengkap.','Parameters flagged for attention':'Parameter yang perlu diberi perhatian','No threshold flag in the parameters shown':'Tiada amaran had bagi parameter yang dipaparkan','Threshold attention in the displayed parameters':'Parameter yang dipaparkan memerlukan perhatian had','Within stated range':'Dalam julat yang dinyatakan','Within acceptable limit':'Dalam had yang boleh diterima','Within stated limit':'Dalam had yang dinyatakan','Above acceptable within permissible':'Melebihi had boleh diterima tetapi dalam had dibenarkan','Not analysed':'Belum dianalisis'
  }
}


// Supplemental strings for validation feedback, result explanations and the complete demo flow.
Object.assign(D.hi, {
  'Main navigation':'मुख्य नेविगेशन','Clear selected file':'चुनी हुई फ़ाइल हटाएं','Not specified':'निर्दिष्ट नहीं','RECORDS':'रिकॉर्ड','YOUR WORKSPACE':'आपका वर्कस्पेस','Checking':'जांच जारी','Analysing evidence…':'जानकारी का विश्लेषण हो रहा है…','Reading document…':'दस्तावेज पढ़ रहे हैं…','Reading PDF text…':'PDF टेक्स्ट पढ़ा जा रहा है…','PDF extraction could not be completed.':'PDF से जानकारी नहीं निकाली जा सकी।','Could not read this PDF. Try manual entry instead.':'यह PDF पढ़ी नहीं जा सकी। मैनुअल एंट्री आजमाएं।','Please upload a PDF file. For images or scanned PDFs, use manual entry in this starter.':'कृपया PDF अपलोड करें। स्कैन PDF के लिए मैनुअल एंट्री इस्तेमाल करें।','Enter at least one reading before running analysis.':'विश्लेषण से पहले कम से कम एक रीडिंग दर्ज करें।','Check the entered values. Readings must be valid non-negative numbers.':'दर्ज मान जांचें। रीडिंग वैध और शून्य से कम नहीं होनी चाहिए।','Check that the FastAPI backend is running at the configured API URL.':'जांचें कि FastAPI backend दिए गए API URL पर चल रहा है।','AI explanation is not configured yet. Add a Gemini API key to the backend .env file.':'AI व्याख्या अभी कॉन्फ़िगर नहीं है। Backend की .env फ़ाइल में Gemini API key जोड़ें।','Simulated readings loaded. No document is attached; this is not a real laboratory report or government sample.':'सिमुलेटेड रीडिंग लोड हुईं। कोई दस्तावेज़ संलग्न नहीं है; यह वास्तविक लैब रिपोर्ट या सरकारी नमूना नहीं है।','Know what the numbers don\'t tell you.':'जानें कि आंकड़े क्या नहीं बताते।','Cloudiness, colour changes, unusual odours, flooding, damaged pipes and unsafe storage.':'धुंधलापन, रंग बदलना, असामान्य गंध, बाढ़, खराब पाइप और असुरक्षित भंडारण।','E. coli and other microbes, arsenic, fluoride, nitrate, pesticides, lead and many dissolved contaminants.':'E. coli और अन्य सूक्ष्मजीव, आर्सेनिक, फ्लोराइड, नाइट्रेट, कीटनाशक, सीसा और कई घुले प्रदूषक।','A chlorine-like smell alone cannot confirm whether the water is safe or unsafe. Do not estimate disinfectant levels by smell.':'केवल क्लोरीन जैसी गंध से पानी की सुरक्षा तय नहीं होती। गंध से कीटाणुनाशक का स्तर न आंकें।','Use a known-safe alternative source for drinking, cooking, ice and brushing teeth until the water supplier, local authority or competent laboratory advises you.':'जल प्रदाता, स्थानीय प्राधिकरण या सक्षम प्रयोगशाला की सलाह मिलने तक पीने, खाना बनाने, बर्फ और दांत साफ करने के लिए ज्ञात सुरक्षित पानी इस्तेमाल करें।','Contact your water supplier / local authority and arrange prompt laboratory testing of a correctly collected sample.':'जल प्रदाता / स्थानीय प्राधिकरण से संपर्क करें और सही तरीके से लिए गए नमूने की जल्द प्रयोगशाला जांच कराएं।','If fuel, solvent or chemical contamination is suspected, do not boil the water. Boiling does not remove chemicals or metals.':'ईंधन, सॉल्वेंट या रासायनिक प्रदूषण का शक हो तो पानी न उबालें। उबालने से रसायन या धातुएं नहीं हटतीं।','If the change is sudden or unexplained, use a known-safe alternative for drinking and cooking while you contact the supplier or arrange testing.':'यदि पानी अचानक या बिना कारण बदला है, तो प्रदाता से संपर्क या जांच कराने तक पीने और खाना बनाने के लिए ज्ञात सुरक्षित पानी लें।','Check the storage tank, tap, pipework and source protection; do not try to fix a suspected sewage or chemical issue by simply boiling the water.':'टंकी, नल, पाइप और स्रोत की सुरक्षा जांचें। सीवेज या रसायन के शक को केवल पानी उबालकर ठीक करने की कोशिश न करें।','Request laboratory testing appropriate to the source and local risks. A field-test kit is only an initial screening tool.':'स्रोत और स्थानीय जोखिम के अनुसार प्रयोगशाला जांच कराएं। फील्ड टेस्ट किट केवल शुरुआती जांच का साधन है।','Do not use appearance or smell as proof that water is drinkable. Never taste water to test whether it is safe.':'दिखावट या गंध को पानी के पीने योग्य होने का प्रमाण न मानें। सुरक्षा जांचने के लिए पानी कभी न चखें।','For a drinking-water decision, use recent testing from a competent water-testing laboratory or follow official local water-supply advice.':'पीने के पानी का निर्णय करने के लिए सक्षम प्रयोगशाला की हाल की जांच या स्थानीय आधिकारिक सलाह पर भरोसा करें।','If your area has a boil-water or do-not-use advisory, follow that advisory even when the water looks normal.':'यदि आपके क्षेत्र में पानी उबालने या उपयोग न करने की सलाह जारी है, तो पानी सामान्य दिखने पर भी उसका पालन करें।','Your answers include a serious warning sign. This checklist cannot identify the contaminant, but the source needs prompt attention.':'आपके जवाबों में गंभीर चेतावनी संकेत है। यह सूची प्रदूषक की पहचान नहीं कर सकती, लेकिन स्रोत पर तुरंत ध्यान देना जरूरी है।','You reported a visible change, source-protection issue or supply concern. These observations do not tell us which contaminant may be present.':'आपने दिखावट में बदलाव, स्रोत सुरक्षा की समस्या या सप्लाई की चिंता बताई। ये निरीक्षण यह नहीं बताते कि कौन-सा प्रदूषक मौजूद है।','Your answers did not identify an obvious visual or smell warning. Clear-looking, neutral-smelling water can still contain germs or harmful chemicals.':'आपके जवाबों में कोई स्पष्ट दृश्य या गंध चेतावनी नहीं मिली। साफ और बिना गंध वाले पानी में भी कीटाणु या हानिकारक रसायन हो सकते हैं।','OUTSIDE STATED RANGE':'दर्ज सीमा से बाहर','ABOVE DISPLAYED PERMISSIBLE LIMIT':'दिखाई गई अनुमेय सीमा से ऊपर','ABOVE STATED LIMIT':'दर्ज सीमा से ऊपर','Total dissolved solids (TDS)':'कुल घुलित ठोस (TDS)','Fluoride':'फ्लोराइड','Nitrate (as NO₃)':'नाइट्रेट (NO₃ के रूप में)','The entered value is within the displayed range (6.5–8.5).':'दर्ज मान दिखाई गई सीमा (6.5–8.5) के भीतर है।','The entered value is outside the displayed range (6.5–8.5).':'दर्ज मान दिखाई गई सीमा (6.5–8.5) से बाहर है।','The entered value is at or below 500 mg/L.':'दर्ज मान 500 mg/L या उससे कम है।','The entered value is above the acceptable value but at or below 2,000 mg/L; check the applicable standard conditions.':'दर्ज मान स्वीकार्य मान से ऊपर लेकिन 2,000 mg/L या उससे कम है; लागू मानक शर्तें जांचें।','The entered value is above the displayed permissible value of 2,000 mg/L.':'दर्ज मान दिखाई गई 2,000 mg/L अनुमेय सीमा से ऊपर है।','The entered value is at or below 1 mg/L.':'दर्ज मान 1 mg/L या उससे कम है।','The entered value is above the acceptable value but at or below 1.5 mg/L; check the applicable standard conditions.':'दर्ज मान स्वीकार्य मान से ऊपर लेकिन 1.5 mg/L या उससे कम है; लागू मानक शर्तें जांचें।','The entered value is above the displayed permissible value of 1.5 mg/L.':'दर्ज मान दिखाई गई 1.5 mg/L अनुमेय सीमा से ऊपर है।','The entered value is at or below 45 mg/L.':'दर्ज मान 45 mg/L या उससे कम है।','The entered value is above the displayed limit of 45 mg/L.':'दर्ज मान दिखाई गई 45 mg/L सीमा से ऊपर है।','This limited comparison is not a water-safety certificate. It does not replace complete laboratory testing or official advice.':'यह सीमित तुलना जल-सुरक्षा प्रमाणपत्र नहीं है। यह पूर्ण प्रयोगशाला जांच या आधिकारिक सलाह का विकल्प नहीं है।','Total dissolved solids (TDS)':'कुल घुलित ठोस (TDS)','pH units':'pH इकाई','Main navigation':'मुख्य नेविगेशन','YOUR WORKSPACE':'आपका वर्कस्पेस'
})

Object.assign(D.gu, {
  'Main navigation':'મુખ્ય નેવિગેશન','Clear selected file':'પસંદ કરેલી ફાઇલ દૂર કરો','Not specified':'ઉલ્લેખ નથી','RECORDS':'રેકોર્ડ','YOUR WORKSPACE':'તમારું વર્કસ્પેસ','Analysing evidence…':'પુરાવાનું વિશ્લેષણ થઈ રહ્યું છે…','Reading document…':'દસ્તાવેજ વાંચી રહ્યા છીએ…','Reading PDF text…':'PDF લખાણ વાંચી રહ્યા છીએ…','PDF extraction could not be completed.':'PDF માંથી માહિતી મેળવી શકાઈ નથી.','Could not read this PDF. Try manual entry instead.':'આ PDF વાંચી શકાઈ નથી. મેન્યુઅલ એન્ટ્રી અજમાવો.','Please upload a PDF file. For images or scanned PDFs, use manual entry in this starter.':'કૃપા કરીને PDF અપલોડ કરો. સ્કેન PDF માટે મેન્યુઅલ એન્ટ્રી વાપરો.','Enter at least one reading before running analysis.':'વિશ્લેષણ પહેલાં ઓછામાં ઓછી એક રીડિંગ દાખલ કરો.','Check the entered values. Readings must be valid non-negative numbers.':'દાખલ કરેલા મૂલ્યો તપાસો. રીડિંગ માન્ય અને શૂન્યથી ઓછી ન હોવી જોઈએ.','Check that the FastAPI backend is running at the configured API URL.':'FastAPI backend નિર્ધારિત API URL પર ચાલુ છે તેની ખાતરી કરો.','AI explanation is not configured yet. Add a Gemini API key to the backend .env file.':'AI સમજૂતી હજી ગોઠવાઈ નથી. Backend ની .env ફાઇલમાં Gemini API key ઉમેરો.','Simulated readings loaded. No document is attached; this is not a real laboratory report or government sample.':'સિમ્યુલેટેડ રીડિંગ્સ લોડ થઈ. કોઈ દસ્તાવેજ જોડાયેલો નથી; આ વાસ્તવિક લેબ રિપોર્ટ કે સરકારી નમૂનો નથી.','Know what the numbers don\'t tell you.':'આંકડા શું નથી કહેતા તે જાણો.','Cloudiness, colour changes, unusual odours, flooding, damaged pipes and unsafe storage.':'ધૂંધળાપણું, રંગ બદલાવ, અસામાન્ય ગંધ, પૂર, ખરાબ પાઇપ અને અસુરક્ષિત સંગ્રહ.','E. coli and other microbes, arsenic, fluoride, nitrate, pesticides, lead and many dissolved contaminants.':'E. coli અને અન્ય સૂક્ષ્મજીવો, આર્સેનિક, ફ્લોરાઇડ, નાઇટ્રેટ, જંતુનાશકો, સીસું અને અનેક દ્રાવિત પ્રદૂષકો.','A chlorine-like smell alone cannot confirm whether the water is safe or unsafe. Do not estimate disinfectant levels by smell.':'માત્ર ક્લોરીન જેવી ગંધથી પાણી સુરક્ષિત છે કે નહીં તે નક્કી થતું નથી. ગંધ પરથી જંતુનાશકનું સ્તર ન માપો.','Use a known-safe alternative source for drinking, cooking, ice and brushing teeth until the water supplier, local authority or competent laboratory advises you.':'પાણી સપ્લાયર, સ્થાનિક સત્તા અથવા સક્ષમ લેબની સલાહ મળે ત્યાં સુધી પીવા, રસોઈ, બરફ અને દાંત સાફ કરવા માટે જાણીતો સુરક્ષિત સ્ત્રોત વાપરો.','Contact your water supplier / local authority and arrange prompt laboratory testing of a correctly collected sample.':'પાણી સપ્લાયર / સ્થાનિક સત્તાનો સંપર્ક કરો અને યોગ્ય રીતે લીધેલા નમૂનાનું વહેલું લેબ પરીક્ષણ કરાવો.','If fuel, solvent or chemical contamination is suspected, do not boil the water. Boiling does not remove chemicals or metals.':'ઇંધણ, દ્રાવક અથવા રસાયણનું પ્રદૂષણ શંકાસ્પદ હોય તો પાણી ઉકાળશો નહીં. ઉકાળવાથી રસાયણો કે ધાતુઓ દૂર થતી નથી.','If the change is sudden or unexplained, use a known-safe alternative for drinking and cooking while you contact the supplier or arrange testing.':'પાણીમાં અચાનક અથવા અજાણ્યો ફેરફાર હોય તો સપ્લાયરનો સંપર્ક કે પરીક્ષણ થાય ત્યાં સુધી પીવા અને રસોઈ માટે જાણીતું સુરક્ષિત પાણી વાપરો.','Check the storage tank, tap, pipework and source protection; do not try to fix a suspected sewage or chemical issue by simply boiling the water.':'ટાંકી, નળ, પાઇપ અને સ્ત્રોતની સુરક્ષા તપાસો. ગટર અથવા રસાયણની શંકા હોય તો માત્ર પાણી ઉકાળીને ઉકેલવાનો પ્રયત્ન ન કરો.','Request laboratory testing appropriate to the source and local risks. A field-test kit is only an initial screening tool.':'સ્ત્રોત અને સ્થાનિક જોખમ અનુસાર લેબ પરીક્ષણ કરાવો. ફિલ્ડ ટેસ્ટ કિટ માત્ર પ્રારંભિક તપાસનું સાધન છે.','Do not use appearance or smell as proof that water is drinkable. Never taste water to test whether it is safe.':'દેખાવ કે ગંધને પાણી પીવા યોગ્ય હોવાનો પુરાવો ન માનો. સુરક્ષા તપાસવા પાણી ક્યારેય ચાખશો નહીં.','For a drinking-water decision, use recent testing from a competent water-testing laboratory or follow official local water-supply advice.':'પીવાના પાણી અંગે નિર્ણય માટે સક્ષમ જળ પરીક્ષણ લેબની તાજેતરની તપાસ અથવા સ્થાનિક સત્તાવાર સલાહ અનુસરો.','If your area has a boil-water or do-not-use advisory, follow that advisory even when the water looks normal.':'તમારા વિસ્તારમાં પાણી ઉકાળવાની અથવા ઉપયોગ ન કરવાની સૂચના હોય તો પાણી સામાન્ય દેખાતું હોવા છતાં તેનું પાલન કરો.','Your answers include a serious warning sign. This checklist cannot identify the contaminant, but the source needs prompt attention.':'તમારા જવાબોમાં ગંભીર ચેતવણીનો સંકેત છે. આ ચેકલિસ્ટ પ્રદૂષક ઓળખી શકતું નથી, પરંતુ સ્ત્રોત પર તરત ધ્યાન આપવું જરૂરી છે.','You reported a visible change, source-protection issue or supply concern. These observations do not tell us which contaminant may be present.':'તમે દેખાવમાં ફેરફાર, સ્ત્રોત સુરક્ષા અથવા સપ્લાય અંગે ચિંતા બતાવી છે. આ નિરીક્ષણથી કયો પ્રદૂષક છે તે જાણી શકાતું નથી.','Your answers did not identify an obvious visual or smell warning. Clear-looking, neutral-smelling water can still contain germs or harmful chemicals.':'તમારા જવાબોમાં સ્પષ્ટ દેખાવ કે ગંધની ચેતવણી નથી. સ્વચ્છ દેખાતું અને ગંધ વગરનું પાણી પણ જીવાણુઓ અથવા હાનિકારક રસાયણો ધરાવી શકે છે.','OUTSIDE STATED RANGE':'નોંધાયેલી મર્યાદા બહાર','ABOVE DISPLAYED PERMISSIBLE LIMIT':'દર્શાવેલી અનુમત્ય મર્યાદાથી ઉપર','ABOVE STATED LIMIT':'નોંધાયેલી મર્યાદાથી ઉપર','Total dissolved solids (TDS)':'કુલ દ્રાવિત ઘન પદાર્થો (TDS)','Nitrate (as NO₃)':'નાઇટ્રેટ (NO₃ તરીકે)','The entered value is within the displayed range (6.5–8.5).':'દાખલ કરેલું મૂલ્ય દર્શાવેલી મર્યાદા (6.5–8.5)માં છે.','The entered value is outside the displayed range (6.5–8.5).':'દાખલ કરેલું મૂલ્ય દર્શાવેલી મર્યાદા (6.5–8.5)ની બહાર છે.','The entered value is at or below 500 mg/L.':'દાખલ કરેલું મૂલ્ય 500 mg/L અથવા તેનાથી ઓછું છે.','The entered value is above the acceptable value but at or below 2,000 mg/L; check the applicable standard conditions.':'દાખલ કરેલું મૂલ્ય સ્વીકાર્ય મૂલ્યથી વધારે પરંતુ 2,000 mg/L અથવા તેનાથી ઓછું છે; લાગુ ધોરણની શરતો તપાસો.','The entered value is above the displayed permissible value of 2,000 mg/L.':'દાખલ કરેલું મૂલ્ય દર્શાવેલી 2,000 mg/L અનુમત્ય મર્યાદાથી ઉપર છે.','The entered value is at or below 1 mg/L.':'દાખલ કરેલું મૂલ્ય 1 mg/L અથવા તેનાથી ઓછું છે.','The entered value is above the acceptable value but at or below 1.5 mg/L; check the applicable standard conditions.':'દાખલ કરેલું મૂલ્ય સ્વીકાર્ય મૂલ્યથી વધારે પરંતુ 1.5 mg/L અથવા તેનાથી ઓછું છે; લાગુ શરતો તપાસો.','The entered value is above the displayed permissible value of 1.5 mg/L.':'દાખલ કરેલું મૂલ્ય દર્શાવેલી 1.5 mg/L અનુમત્ય મર્યાદાથી ઉપર છે.','The entered value is at or below 45 mg/L.':'દાખલ કરેલું મૂલ્ય 45 mg/L અથવા તેનાથી ઓછું છે.','The entered value is above the displayed limit of 45 mg/L.':'દાખલ કરેલું મૂલ્ય દર્શાવેલી 45 mg/L મર્યાદાથી ઉપર છે.','This limited comparison is not a water-safety certificate. It does not replace complete laboratory testing or official advice.':'આ મર્યાદિત સરખામણી પાણીની સલામતીનું પ્રમાણપત્ર નથી. તે સંપૂર્ણ લેબ પરીક્ષણ અથવા સત્તાવાર સલાહનો વિકલ્પ નથી.'
})

Object.assign(D.es, {
  'Main navigation':'Navegación principal','Close menu':'Cerrar menú','Close navigation':'Cerrar navegación','Open menu':'Abrir menú','Notification status':'Estado de notificaciones','Workspace':'Espacio de trabajo','YOUR WORKSPACE':'TU ESPACIO','RECORDS':'REGISTROS','Clear selected file':'Quitar archivo seleccionado','Not specified':'No especificado','Checking':'Comprobando','Analysing evidence…':'Analizando evidencia…','Reading document…':'Leyendo documento…','Reading PDF text…':'Leyendo texto del PDF…','PDF extraction could not be completed.':'No se pudo extraer el texto del PDF.','Could not read this PDF. Try manual entry instead.':'No se pudo leer este PDF. Prueba la entrada manual.','Please upload a PDF file. For images or scanned PDFs, use manual entry in this starter.':'Sube un archivo PDF. Para imágenes o PDF escaneados, usa la entrada manual.','Enter at least one reading before running analysis.':'Introduce al menos una lectura antes de iniciar el análisis.','Check the entered values. Readings must be valid non-negative numbers.':'Comprueba los valores. Las lecturas deben ser números válidos no negativos.','Check that the FastAPI backend is running at the configured API URL.':'Comprueba que el backend FastAPI esté activo en la URL configurada.','AI explanation is not configured yet. Add a Gemini API key to the backend .env file.':'La explicación de IA aún no está configurada. Añade una clave API de Gemini al archivo .env del backend.','Simulated readings loaded. No document is attached; this is not a real laboratory report or government sample.':'Se cargaron lecturas simuladas. No hay documento adjunto; no es un informe real de laboratorio ni una muestra gubernamental.','A reading alone is not the full story. We check the context behind every report.':'Una lectura no cuenta toda la historia. Revisamos el contexto de cada informe.','In this browser session':'En esta sesión del navegador','Descriptive checks, not a score':'Comprobaciones descriptivas, no una puntuación','Extract or enter report values':'Extrae o introduce los valores del informe','Apply transparent reference rules':'Aplica reglas de referencia transparentes','Review evidence gaps and context':'Revisa las lagunas de evidencia y el contexto','Do not taste the water. Look only from a clean, transparent glass if safe to collect.':'No pruebes el agua. Obsérvala en un vaso limpio y transparente solo si es seguro recogerla.','Cloudiness, colour changes, unusual odours, flooding, damaged pipes and unsafe storage.':'Turbidez, cambios de color, olores inusuales, inundaciones, tuberías dañadas y almacenamiento inseguro.','E. coli and other microbes, arsenic, fluoride, nitrate, pesticides, lead and many dissolved contaminants.':'E. coli y otros microbios, arsénico, fluoruro, nitrato, pesticidas, plomo y muchos contaminantes disueltos.','A chlorine-like smell alone cannot confirm whether the water is safe or unsafe. Do not estimate disinfectant levels by smell.':'El olor a cloro por sí solo no confirma si el agua es segura. No estimes los niveles de desinfectante por el olor.','Use a known-safe alternative source for drinking, cooking, ice and brushing teeth until the water supplier, local authority or competent laboratory advises you.':'Usa una fuente alternativa conocida como segura para beber, cocinar, hacer hielo y cepillarte los dientes hasta recibir indicaciones del proveedor, la autoridad local o un laboratorio competente.','Contact your water supplier / local authority and arrange prompt laboratory testing of a correctly collected sample.':'Contacta con el proveedor de agua o la autoridad local y organiza pronto un análisis de laboratorio de una muestra recogida correctamente.','If fuel, solvent or chemical contamination is suspected, do not boil the water. Boiling does not remove chemicals or metals.':'Si sospechas contaminación por combustible, disolventes o productos químicos, no hiervas el agua. Hervir no elimina químicos ni metales.','If the change is sudden or unexplained, use a known-safe alternative for drinking and cooking while you contact the supplier or arrange testing.':'Si el cambio es repentino o inexplicable, usa una fuente conocida como segura para beber y cocinar mientras contactas al proveedor o solicitas pruebas.','Check the storage tank, tap, pipework and source protection; do not try to fix a suspected sewage or chemical issue by simply boiling the water.':'Revisa el tanque, el grifo, las tuberías y la protección de la fuente; no intentes resolver una sospecha de aguas residuales o químicos simplemente hirviendo el agua.','Request laboratory testing appropriate to the source and local risks. A field-test kit is only an initial screening tool.':'Solicita pruebas de laboratorio adecuadas a la fuente y los riesgos locales. Un kit de campo solo sirve para una evaluación inicial.','Do not use appearance or smell as proof that water is drinkable. Never taste water to test whether it is safe.':'No uses el aspecto ni el olor como prueba de potabilidad. Nunca pruebes el agua para comprobar si es segura.','For a drinking-water decision, use recent testing from a competent water-testing laboratory or follow official local water-supply advice.':'Para decidir sobre el agua potable, utiliza pruebas recientes de un laboratorio competente o sigue las recomendaciones oficiales locales.','If your area has a boil-water or do-not-use advisory, follow that advisory even when the water looks normal.':'Si en tu zona hay un aviso de hervir el agua o no utilizarla, síguelo aunque el agua parezca normal.','Your answers include a serious warning sign. This checklist cannot identify the contaminant, but the source needs prompt attention.':'Tus respuestas incluyen una señal de alerta grave. Esta lista no identifica el contaminante, pero la fuente requiere atención inmediata.','You reported a visible change, source-protection issue or supply concern. These observations do not tell us which contaminant may be present.':'Has informado de un cambio visible, un problema de protección de la fuente o una incidencia del suministro. Estas observaciones no identifican el contaminante.','Your answers did not identify an obvious visual or smell warning. Clear-looking, neutral-smelling water can still contain germs or harmful chemicals.':'Tus respuestas no detectaron una alerta visual u olor evidente. El agua clara y sin olor también puede contener gérmenes o sustancias químicas dañinas.','The entered value is within the displayed range (6.5–8.5).':'El valor introducido está dentro del rango mostrado (6.5–8.5).','The entered value is outside the displayed range (6.5–8.5).':'El valor introducido está fuera del rango mostrado (6.5–8.5).','The entered value is at or below 500 mg/L.':'El valor introducido es igual o inferior a 500 mg/L.','The entered value is at or below 1 mg/L.':'El valor introducido es igual o inferior a 1 mg/L.','The entered value is at or below 45 mg/L.':'El valor introducido es igual o inferior a 45 mg/L.','Total dissolved solids (TDS)':'Sólidos disueltos totales (TDS)','Nitrate (as NO₃)':'Nitrato (como NO₃)','OUTSIDE STATED RANGE':'FUERA DEL RANGO INDICADO','ABOVE DISPLAYED PERMISSIBLE LIMIT':'POR ENCIMA DEL LÍMITE PERMITIDO MOSTRADO','ABOVE STATED LIMIT':'POR ENCIMA DEL LÍMITE INDICADO'
})

Object.assign(D.fr, {
  'Main navigation':'Navigation principale','Close menu':'Fermer le menu','Close navigation':'Fermer la navigation','Open menu':'Ouvrir le menu','Notification status':'État des notifications','Workspace':'Espace de travail','YOUR WORKSPACE':'VOTRE ESPACE','RECORDS':'ENREGISTREMENTS','Clear selected file':'Retirer le fichier sélectionné','Not specified':'Non précisé','Checking':'Vérification','Analysing evidence…':'Analyse des preuves…','Reading document…':'Lecture du document…','Reading PDF text…':'Lecture du texte PDF…','PDF extraction could not be completed.':'L’extraction du PDF a échoué.','Could not read this PDF. Try manual entry instead.':'Impossible de lire ce PDF. Essayez la saisie manuelle.','Please upload a PDF file. For images or scanned PDFs, use manual entry in this starter.':'Veuillez téléverser un PDF. Pour les images ou PDF numérisés, utilisez la saisie manuelle.','Enter at least one reading before running analysis.':'Saisissez au moins une valeur avant de lancer l’analyse.','Check the entered values. Readings must be valid non-negative numbers.':'Vérifiez les valeurs. Les mesures doivent être des nombres valides positifs ou nuls.','Check that the FastAPI backend is running at the configured API URL.':'Vérifiez que le backend FastAPI fonctionne à l’URL configurée.','AI explanation is not configured yet. Add a Gemini API key to the backend .env file.':'L’explication IA n’est pas encore configurée. Ajoutez une clé API Gemini au fichier .env du backend.','Simulated readings loaded. No document is attached; this is not a real laboratory report or government sample.':'Valeurs simulées chargées. Aucun document n’est joint ; il ne s’agit pas d’un rapport de laboratoire ni d’un échantillon gouvernemental réel.','A reading alone is not the full story. We check the context behind every report.':'Une mesure ne raconte pas toute l’histoire. Nous vérifions le contexte de chaque rapport.','In this browser session':'Dans cette session du navigateur','Descriptive checks, not a score':'Vérifications descriptives, pas un score','Extract or enter report values':'Extraire ou saisir les valeurs du rapport','Apply transparent reference rules':'Appliquer des règles de référence transparentes','Review evidence gaps and context':'Examiner les lacunes de preuve et le contexte','Do not taste the water. Look only from a clean, transparent glass if safe to collect.':'Ne goûtez pas l’eau. Observez-la dans un verre propre et transparent uniquement si le prélèvement est sûr.','Cloudiness, colour changes, unusual odours, flooding, damaged pipes and unsafe storage.':'Turbidité, changements de couleur, odeurs inhabituelles, inondations, canalisations endommagées et stockage non sûr.','E. coli and other microbes, arsenic, fluoride, nitrate, pesticides, lead and many dissolved contaminants.':'E. coli et autres microbes, arsenic, fluorure, nitrate, pesticides, plomb et nombreux contaminants dissous.','A chlorine-like smell alone cannot confirm whether the water is safe or unsafe. Do not estimate disinfectant levels by smell.':'Une odeur de chlore seule ne confirme pas que l’eau est sûre ou non. N’estimez pas le désinfectant à l’odeur.','Use a known-safe alternative source for drinking, cooking, ice and brushing teeth until the water supplier, local authority or competent laboratory advises you.':'Utilisez une source alternative connue comme sûre pour boire, cuisiner, préparer des glaçons et vous brosser les dents jusqu’à l’avis du fournisseur, des autorités ou d’un laboratoire compétent.','Contact your water supplier / local authority and arrange prompt laboratory testing of a correctly collected sample.':'Contactez votre fournisseur d’eau ou les autorités locales et faites analyser rapidement un échantillon correctement prélevé.','If fuel, solvent or chemical contamination is suspected, do not boil the water. Boiling does not remove chemicals or metals.':'En cas de suspicion de carburant, solvant ou produit chimique, ne faites pas bouillir l’eau. L’ébullition n’élimine ni les produits chimiques ni les métaux.','If the change is sudden or unexplained, use a known-safe alternative for drinking and cooking while you contact the supplier or arrange testing.':'Si le changement est soudain ou inexpliqué, utilisez une source connue comme sûre pour boire et cuisiner pendant que vous contactez le fournisseur ou organisez une analyse.','Check the storage tank, tap, pipework and source protection; do not try to fix a suspected sewage or chemical issue by simply boiling the water.':'Vérifiez le réservoir, le robinet, les canalisations et la protection de la source ; ne tentez pas de résoudre une suspicion d’eaux usées ou de produits chimiques en faisant simplement bouillir l’eau.','Request laboratory testing appropriate to the source and local risks. A field-test kit is only an initial screening tool.':'Demandez une analyse de laboratoire adaptée à la source et aux risques locaux. Un kit de terrain ne sert qu’au dépistage initial.','Do not use appearance or smell as proof that water is drinkable. Never taste water to test whether it is safe.':'N’utilisez pas l’apparence ou l’odeur comme preuve de potabilité. Ne goûtez jamais l’eau pour vérifier sa sécurité.','For a drinking-water decision, use recent testing from a competent water-testing laboratory or follow official local water-supply advice.':'Pour décider si l’eau peut être bue, utilisez une analyse récente d’un laboratoire compétent ou suivez les avis officiels locaux.','If your area has a boil-water or do-not-use advisory, follow that advisory even when the water looks normal.':'Si votre région fait l’objet d’un avis de faire bouillir l’eau ou de ne pas l’utiliser, respectez-le même si l’eau paraît normale.','Your answers include a serious warning sign. This checklist cannot identify the contaminant, but the source needs prompt attention.':'Vos réponses indiquent un signe d’alerte sérieux. Cette liste ne peut pas identifier le contaminant, mais la source nécessite une attention rapide.','You reported a visible change, source-protection issue or supply concern. These observations do not tell us which contaminant may be present.':'Vous avez signalé un changement visible, un problème de protection de la source ou d’approvisionnement. Ces observations ne permettent pas d’identifier le contaminant.','Your answers did not identify an obvious visual or smell warning. Clear-looking, neutral-smelling water can still contain germs or harmful chemicals.':'Vos réponses ne révèlent aucun signe visuel ou olfactif évident. Une eau claire et sans odeur peut tout de même contenir des microbes ou produits chimiques nocifs.','The entered value is within the displayed range (6.5–8.5).':'La valeur saisie se situe dans la plage affichée (6,5–8,5).','The entered value is outside the displayed range (6.5–8.5).':'La valeur saisie est hors de la plage affichée (6,5–8,5).','The entered value is at or below 500 mg/L.':'La valeur saisie est inférieure ou égale à 500 mg/L.','The entered value is at or below 1 mg/L.':'La valeur saisie est inférieure ou égale à 1 mg/L.','The entered value is at or below 45 mg/L.':'La valeur saisie est inférieure ou égale à 45 mg/L.','Total dissolved solids (TDS)':'Solides dissous totaux (TDS)','Nitrate (as NO₃)':'Nitrate (en NO₃)','OUTSIDE STATED RANGE':'HORS DE LA PLAGE INDIQUÉE','ABOVE DISPLAYED PERMISSIBLE LIMIT':'AU-DESSUS DE LA LIMITE ADMISSIBLE AFFICHÉE','ABOVE STATED LIMIT':'AU-DESSUS DE LA LIMITE INDIQUÉE'
})

Object.assign(D.ar, {
  'Main navigation':'التنقل الرئيسي','Close menu':'إغلاق القائمة','Close navigation':'إغلاق التنقل','Open menu':'فتح القائمة','Notification status':'حالة الإشعارات','Workspace':'مساحة العمل','YOUR WORKSPACE':'مساحة عملك','RECORDS':'السجلات','Clear selected file':'إزالة الملف المحدد','Not specified':'غير محدد','Checking':'جارٍ التحقق','Analysing evidence…':'جارٍ تحليل الأدلة…','Reading document…':'جارٍ قراءة المستند…','Reading PDF text…':'جارٍ قراءة نص PDF…','PDF extraction could not be completed.':'تعذّر استخراج محتوى PDF.','Could not read this PDF. Try manual entry instead.':'تعذّرت قراءة هذا الملف. جرّب الإدخال اليدوي.','Please upload a PDF file. For images or scanned PDFs, use manual entry in this starter.':'يرجى رفع ملف PDF. للصور والملفات الممسوحة ضوئياً استخدم الإدخال اليدوي.','Enter at least one reading before running analysis.':'أدخل قراءة واحدة على الأقل قبل التحليل.','Check the entered values. Readings must be valid non-negative numbers.':'تحقق من القيم المدخلة. يجب أن تكون القراءات أرقاماً صحيحة غير سالبة.','Check that the FastAPI backend is running at the configured API URL.':'تحقق من أن خادم FastAPI يعمل على عنوان API المحدد.','AI explanation is not configured yet. Add a Gemini API key to the backend .env file.':'شرح الذكاء الاصطناعي غير مُعد بعد. أضف مفتاح Gemini إلى ملف .env في الخادم.','Simulated readings loaded. No document is attached; this is not a real laboratory report or government sample.':'تم تحميل قراءات محاكاة. لا يوجد مستند مرفق؛ هذا ليس تقرير مختبر أو عينة حكومية حقيقية.','A reading alone is not the full story. We check the context behind every report.':'القراءة وحدها لا تروي القصة كاملة. نتحقق من سياق كل تقرير.','In this browser session':'في جلسة المتصفح هذه','Descriptive checks, not a score':'فحوص وصفية وليست درجة','Extract or enter report values':'استخرج قيم التقرير أو أدخلها','Apply transparent reference rules':'طبّق قواعد مرجعية واضحة','Review evidence gaps and context':'راجع فجوات الأدلة والسياق','Do not taste the water. Look only from a clean, transparent glass if safe to collect.':'لا تتذوق الماء. افحصه بصرياً في كأس شفاف ونظيف فقط إذا كان جمع العينة آمناً.','Cloudiness, colour changes, unusual odours, flooding, damaged pipes and unsafe storage.':'العكارة وتغير اللون والروائح غير المعتادة والفيضانات والأنابيب التالفة والتخزين غير الآمن.','E. coli and other microbes, arsenic, fluoride, nitrate, pesticides, lead and many dissolved contaminants.':'الإشريكية القولونية وميكروبات أخرى والزرنيخ والفلوريد والنترات والمبيدات والرصاص والعديد من الملوثات الذائبة.','A chlorine-like smell alone cannot confirm whether the water is safe or unsafe. Do not estimate disinfectant levels by smell.':'رائحة تشبه الكلور وحدها لا تؤكد سلامة الماء. لا تقدّر مستوى المطهر من الرائحة.','Use a known-safe alternative source for drinking, cooking, ice and brushing teeth until the water supplier, local authority or competent laboratory advises you.':'استخدم مصدراً بديلاً معروفاً بسلامته للشرب والطهي والثلج وتنظيف الأسنان حتى يقدم مزود المياه أو السلطات أو المختبر المختص المشورة.','Contact your water supplier / local authority and arrange prompt laboratory testing of a correctly collected sample.':'اتصل بمزود المياه أو السلطات المحلية ورتب فحصاً مخبرياً سريعاً لعينة جُمعت بطريقة صحيحة.','If fuel, solvent or chemical contamination is suspected, do not boil the water. Boiling does not remove chemicals or metals.':'إذا اشتُبه بتلوث الوقود أو المذيبات أو المواد الكيميائية، فلا تغلِ الماء. الغلي لا يزيل المواد الكيميائية أو المعادن.','If the change is sudden or unexplained, use a known-safe alternative for drinking and cooking while you contact the supplier or arrange testing.':'إذا كان التغير مفاجئاً أو غير مفسر، استخدم مصدراً بديلاً معروفاً بسلامته للشرب والطهي أثناء التواصل مع المزود أو ترتيب الفحص.','Check the storage tank, tap, pipework and source protection; do not try to fix a suspected sewage or chemical issue by simply boiling the water.':'افحص الخزان والصنبور والأنابيب وحماية المصدر؛ لا تحاول معالجة الاشتباه بمياه الصرف أو المواد الكيميائية بمجرد غلي الماء.','Request laboratory testing appropriate to the source and local risks. A field-test kit is only an initial screening tool.':'اطلب فحصاً مخبرياً يناسب المصدر والمخاطر المحلية. عدة الاختبار الميداني أداة فحص أولي فقط.','Do not use appearance or smell as proof that water is drinkable. Never taste water to test whether it is safe.':'لا تعتبر المظهر أو الرائحة دليلاً على صلاحية الماء للشرب. لا تتذوق الماء أبداً لاختبار سلامته.','For a drinking-water decision, use recent testing from a competent water-testing laboratory or follow official local water-supply advice.':'لاتخاذ قرار بشأن مياه الشرب، اعتمد على فحص حديث من مختبر مختص أو اتبع إرشادات إمدادات المياه الرسمية المحلية.','If your area has a boil-water or do-not-use advisory, follow that advisory even when the water looks normal.':'إذا صدرت في منطقتك تعليمات بغلي الماء أو عدم استخدامه، فاتبعها حتى لو بدا الماء طبيعياً.','Your answers include a serious warning sign. This checklist cannot identify the contaminant, but the source needs prompt attention.':'تتضمن إجاباتك علامة تحذير خطيرة. لا تستطيع هذه القائمة تحديد الملوث، لكن المصدر يحتاج إلى اهتمام عاجل.','You reported a visible change, source-protection issue or supply concern. These observations do not tell us which contaminant may be present.':'أبلغت عن تغير ظاهر أو مشكلة في حماية المصدر أو الإمداد. لا تحدد هذه الملاحظات نوع الملوث المحتمل.','Your answers did not identify an obvious visual or smell warning. Clear-looking, neutral-smelling water can still contain germs or harmful chemicals.':'لم تحدد إجاباتك تحذيراً بصرياً أو رائحة واضحة. قد يحتوي الماء الصافي عديم الرائحة على جراثيم أو مواد كيميائية ضارة.','Total dissolved solids (TDS)':'إجمالي المواد الصلبة الذائبة (TDS)','Nitrate (as NO₃)':'النترات (بصيغة NO₃)','OUTSIDE STATED RANGE':'خارج النطاق المذكور','ABOVE DISPLAYED PERMISSIBLE LIMIT':'أعلى من الحد المسموح المعروض','ABOVE STATED LIMIT':'أعلى من الحد المذكور'
})

Object.assign(D.zh, {
  'Main navigation':'主导航','Close menu':'关闭菜单','Close navigation':'关闭导航','Open menu':'打开菜单','Notification status':'通知状态','Workspace':'工作区','YOUR WORKSPACE':'您的工作区','RECORDS':'条记录','Clear selected file':'移除所选文件','Not specified':'未指定','Checking':'正在检查','Analysing evidence…':'正在分析证据…','Reading document…':'正在读取文档…','Reading PDF text…':'正在读取 PDF 文本…','PDF extraction could not be completed.':'无法完成 PDF 文本提取。','Could not read this PDF. Try manual entry instead.':'无法读取此 PDF。请尝试手动输入。','Please upload a PDF file. For images or scanned PDFs, use manual entry in this starter.':'请上传 PDF 文件。对于图片或扫描版 PDF，请在此版本中手动输入。','Enter at least one reading before running analysis.':'分析前至少输入一项读数。','Check the entered values. Readings must be valid non-negative numbers.':'请检查输入值。读数必须是有效的非负数。','Check that the FastAPI backend is running at the configured API URL.':'请确认 FastAPI 后端正在配置的 API 地址运行。','AI explanation is not configured yet. Add a Gemini API key to the backend .env file.':'尚未配置 AI 解释。请在后端 .env 文件中添加 Gemini API 密钥。','Simulated readings loaded. No document is attached; this is not a real laboratory report or government sample.':'已加载模拟读数。没有附加文件；这不是真实实验室报告或政府样本。','A reading alone is not the full story. We check the context behind every report.':'单个读数并不能说明全部情况。我们会检查每份报告背后的背景。','In this browser session':'在本次浏览器会话中','Descriptive checks, not a score':'描述性检查，不是评分','Extract or enter report values':'提取或输入报告数值','Apply transparent reference rules':'应用透明的参考规则','Review evidence gaps and context':'查看证据缺口和背景信息','Do not taste the water. Look only from a clean, transparent glass if safe to collect.':'不要品尝水。如果可以安全取样，请仅通过干净透明的玻璃杯观察。','Cloudiness, colour changes, unusual odours, flooding, damaged pipes and unsafe storage.':'浑浊、颜色变化、异常气味、洪水、管道损坏和不安全储存。','E. coli and other microbes, arsenic, fluoride, nitrate, pesticides, lead and many dissolved contaminants.':'大肠杆菌及其他微生物、砷、氟化物、硝酸盐、农药、铅和许多溶解性污染物。','A chlorine-like smell alone cannot confirm whether the water is safe or unsafe. Do not estimate disinfectant levels by smell.':'仅凭类似氯的气味无法确认水是否安全。不要通过气味估计消毒剂含量。','Use a known-safe alternative source for drinking, cooking, ice and brushing teeth until the water supplier, local authority or competent laboratory advises you.':'在供水方、当地主管部门或合格实验室给出建议前，请使用已知安全的替代水源来饮用、烹饪、制冰和刷牙。','Contact your water supplier / local authority and arrange prompt laboratory testing of a correctly collected sample.':'联系供水方或当地主管部门，并尽快安排对正确采集的样本进行实验室检测。','If fuel, solvent or chemical contamination is suspected, do not boil the water. Boiling does not remove chemicals or metals.':'如果怀疑燃料、溶剂或化学品污染，请勿煮沸水。煮沸无法去除化学品或金属。','If the change is sudden or unexplained, use a known-safe alternative for drinking and cooking while you contact the supplier or arrange testing.':'如果水质突然或无故变化，在联系供水方或安排检测期间，请使用已知安全的替代水源饮用和烹饪。','Check the storage tank, tap, pipework and source protection; do not try to fix a suspected sewage or chemical issue by simply boiling the water.':'检查储水箱、水龙头、管道和水源防护；如果怀疑污水或化学污染，不要试图仅通过煮沸来解决。','Request laboratory testing appropriate to the source and local risks. A field-test kit is only an initial screening tool.':'根据水源和当地风险申请适当的实验室检测。现场测试套件仅用于初步筛查。','Do not use appearance or smell as proof that water is drinkable. Never taste water to test whether it is safe.':'不要用外观或气味证明水可以饮用。切勿通过品尝来测试水是否安全。','For a drinking-water decision, use recent testing from a competent water-testing laboratory or follow official local water-supply advice.':'对于饮用水决策，请使用合格水质实验室的近期检测结果，或遵循当地官方供水建议。','If your area has a boil-water or do-not-use advisory, follow that advisory even when the water looks normal.':'如果您所在地区发布了煮沸饮水或禁止使用的通知，即使水看起来正常也请遵守。','Your answers include a serious warning sign. This checklist cannot identify the contaminant, but the source needs prompt attention.':'您的回答包含严重警示信号。此清单无法识别污染物，但水源需要立即关注。','You reported a visible change, source-protection issue or supply concern. These observations do not tell us which contaminant may be present.':'您报告了可见变化、水源防护问题或供水方面的担忧。这些观察无法确定可能存在何种污染物。','Your answers did not identify an obvious visual or smell warning. Clear-looking, neutral-smelling water can still contain germs or harmful chemicals.':'您的回答未发现明显的外观或气味警示。看起来清澈、没有异味的水仍可能含有细菌或有害化学物质。','Total dissolved solids (TDS)':'总溶解固体（TDS）','Nitrate (as NO₃)':'硝酸盐（以 NO₃ 计）','OUTSIDE STATED RANGE':'超出标示范围','ABOVE DISPLAYED PERMISSIBLE LIMIT':'高于显示的允许限值','ABOVE STATED LIMIT':'高于标示限值'
})

Object.assign(D.ms, {
  'Main navigation':'Navigasi utama','Close menu':'Tutup menu','Close navigation':'Tutup navigasi','Open menu':'Buka menu','Notification status':'Status pemberitahuan','Workspace':'Ruang kerja','YOUR WORKSPACE':'RUANG KERJA ANDA','RECORDS':'REKOD','Clear selected file':'Buang fail yang dipilih','Not specified':'Tidak dinyatakan','Checking':'Sedang menyemak','Analysing evidence…':'Menganalisis bukti…','Reading document…':'Membaca dokumen…','Reading PDF text…':'Membaca teks PDF…','PDF extraction could not be completed.':'Pengekstrakan PDF tidak dapat diselesaikan.','Could not read this PDF. Try manual entry instead.':'PDF ini tidak dapat dibaca. Cuba masukkan data secara manual.','Please upload a PDF file. For images or scanned PDFs, use manual entry in this starter.':'Sila muat naik fail PDF. Untuk imej atau PDF imbasan, gunakan kemasukan manual dalam versi ini.','Enter at least one reading before running analysis.':'Masukkan sekurang-kurangnya satu bacaan sebelum analisis.','Check the entered values. Readings must be valid non-negative numbers.':'Semak nilai yang dimasukkan. Bacaan mestilah nombor sah yang tidak negatif.','Check that the FastAPI backend is running at the configured API URL.':'Pastikan backend FastAPI berjalan pada URL API yang ditetapkan.','AI explanation is not configured yet. Add a Gemini API key to the backend .env file.':'Penjelasan AI belum dikonfigurasi. Tambah kunci API Gemini pada fail .env backend.','Simulated readings loaded. No document is attached; this is not a real laboratory report or government sample.':'Bacaan simulasi dimuatkan. Tiada dokumen dilampirkan; ini bukan laporan makmal atau sampel kerajaan sebenar.','A reading alone is not the full story. We check the context behind every report.':'Satu bacaan sahaja tidak menceritakan semuanya. Kami menyemak konteks setiap laporan.','In this browser session':'Dalam sesi pelayar ini','Descriptive checks, not a score':'Semakan deskriptif, bukan skor','Extract or enter report values':'Ekstrak atau masukkan nilai laporan','Apply transparent reference rules':'Gunakan peraturan rujukan yang telus','Review evidence gaps and context':'Semak jurang bukti dan konteks','Do not taste the water. Look only from a clean, transparent glass if safe to collect.':'Jangan rasa air. Perhatikan melalui gelas bersih dan jernih hanya jika sampel boleh dikumpulkan dengan selamat.','Cloudiness, colour changes, unusual odours, flooding, damaged pipes and unsafe storage.':'Kekeruhan, perubahan warna, bau luar biasa, banjir, paip rosak dan penyimpanan tidak selamat.','E. coli and other microbes, arsenic, fluoride, nitrate, pesticides, lead and many dissolved contaminants.':'E. coli dan mikrob lain, arsenik, fluorida, nitrat, racun perosak, plumbum dan banyak bahan cemar terlarut.','A chlorine-like smell alone cannot confirm whether the water is safe or unsafe. Do not estimate disinfectant levels by smell.':'Bau seperti klorin sahaja tidak dapat mengesahkan keselamatan air. Jangan anggar paras pembasmi kuman melalui bau.','Use a known-safe alternative source for drinking, cooking, ice and brushing teeth until the water supplier, local authority or competent laboratory advises you.':'Gunakan sumber alternatif yang diketahui selamat untuk minum, memasak, ais dan memberus gigi sehingga pembekal air, pihak berkuasa tempatan atau makmal kompeten memberi nasihat.','Contact your water supplier / local authority and arrange prompt laboratory testing of a correctly collected sample.':'Hubungi pembekal air / pihak berkuasa tempatan dan aturkan ujian makmal segera bagi sampel yang dikumpul dengan betul.','If fuel, solvent or chemical contamination is suspected, do not boil the water. Boiling does not remove chemicals or metals.':'Jika pencemaran bahan api, pelarut atau bahan kimia disyaki, jangan didihkan air. Mendidih tidak menghilangkan bahan kimia atau logam.','If the change is sudden or unexplained, use a known-safe alternative for drinking and cooking while you contact the supplier or arrange testing.':'Jika perubahan berlaku secara tiba-tiba atau tanpa sebab yang jelas, gunakan sumber alternatif yang diketahui selamat untuk minum dan memasak sementara menghubungi pembekal atau mengatur ujian.','Check the storage tank, tap, pipework and source protection; do not try to fix a suspected sewage or chemical issue by simply boiling the water.':'Periksa tangki simpanan, paip, rangkaian paip dan perlindungan sumber; jangan cuba menyelesaikan isu kumbahan atau bahan kimia dengan hanya mendidihkan air.','Request laboratory testing appropriate to the source and local risks. A field-test kit is only an initial screening tool.':'Minta ujian makmal yang sesuai dengan sumber dan risiko setempat. Kit ujian lapangan hanyalah alat saringan awal.','Do not use appearance or smell as proof that water is drinkable. Never taste water to test whether it is safe.':'Jangan gunakan rupa atau bau sebagai bukti air selamat diminum. Jangan sekali-kali merasa air untuk menguji keselamatannya.','For a drinking-water decision, use recent testing from a competent water-testing laboratory or follow official local water-supply advice.':'Untuk keputusan air minuman, gunakan ujian terkini daripada makmal air yang kompeten atau ikut nasihat rasmi bekalan air tempatan.','If your area has a boil-water or do-not-use advisory, follow that advisory even when the water looks normal.':'Jika kawasan anda mempunyai arahan untuk mendidihkan air atau tidak menggunakannya, patuhi arahan itu walaupun air kelihatan normal.','Your answers include a serious warning sign. This checklist cannot identify the contaminant, but the source needs prompt attention.':'Jawapan anda mengandungi tanda amaran serius. Senarai ini tidak dapat mengenal pasti bahan cemar, tetapi sumber memerlukan perhatian segera.','You reported a visible change, source-protection issue or supply concern. These observations do not tell us which contaminant may be present.':'Anda melaporkan perubahan yang kelihatan, isu perlindungan sumber atau kebimbangan bekalan. Pemerhatian ini tidak mengenal pasti bahan cemar yang mungkin wujud.','Your answers did not identify an obvious visual or smell warning. Clear-looking, neutral-smelling water can still contain germs or harmful chemicals.':'Jawapan anda tidak menunjukkan amaran visual atau bau yang jelas. Air yang jernih dan tidak berbau masih boleh mengandungi kuman atau bahan kimia berbahaya.','Total dissolved solids (TDS)':'Jumlah pepejal terlarut (TDS)','Nitrate (as NO₃)':'Nitrat (sebagai NO₃)','OUTSIDE STATED RANGE':'DI LUAR JULAT DINYATAKAN','ABOVE DISPLAYED PERMISSIBLE LIMIT':'MELEBIHI HAD YANG DIBENARKAN','ABOVE STATED LIMIT':'MELEBIHI HAD DINYATAKAN'
})

// Additional labels for the generated report artwork and localized result notice.
const visualTranslations = {
  hi: {
    'GENERATED RESULT VISUAL':'जनरेट किया गया परिणाम दृश्य','Your water report, visualised':'आपकी पानी की रिपोर्ट — एक नज़र में','A visual summary generated from this report’s entered readings and comparison results.':'इस रिपोर्ट की दर्ज रीडिंग और तुलना के आधार पर तैयार किया गया दृश्य सारांश।','Download visual card':'विज़ुअल कार्ड डाउनलोड करें','Review the flagged parameters':'ध्यान देने योग्य पैरामीटर देखें','Parameter review snapshot':'पैरामीटर समीक्षा सारांश','parameter(s) need attention in this limited comparison.':'पैरामीटर पर इस सीमित तुलना में ध्यान देना ज़रूरी है।','No threshold flags in the parameters displayed.':'दिखाए गए पैरामीटर में कोई सीमा-संबंधी चेतावनी नहीं।','parameters compared':'पैरामीटर की तुलना की गई','Not a safety certificate':'यह सुरक्षा प्रमाणपत्र नहीं है','This visual summarises entered data; it does not certify drinking-water safety.':'यह दृश्य दर्ज डेटा का सारांश है; यह पीने के पानी की सुरक्षा प्रमाणित नहीं करता।','No readings available for this visual.':'इस दृश्य के लिए कोई रीडिंग उपलब्ध नहीं है।','Simulated demo':'सिम्युलेटेड डेमो','User-entered report':'यूज़र द्वारा दर्ज रिपोर्ट','Within stated range':'बताई गई सीमा के भीतर','Within acceptable limit':'स्वीकार्य सीमा के भीतर','Within stated limit':'बताई गई सीमा के भीतर','Above acceptable within permissible':'स्वीकार्य सीमा से ऊपर, अनुमेय सीमा के भीतर','Above displayed permissible limit':'दिखाई गई अनुमेय सीमा से ऊपर','Above stated limit':'बताई गई सीमा से ऊपर','Outside stated range':'बताई गई सीमा से बाहर','This limited comparison is not a water-safety certificate. It does not replace complete laboratory testing or official advice.':'यह सीमित तुलना पानी की सुरक्षा का प्रमाणपत्र नहीं है। यह संपूर्ण प्रयोगशाला जांच या आधिकारिक सलाह का विकल्प नहीं है।'
  },
  gu: {
    'GENERATED RESULT VISUAL':'જનરેટ કરેલું પરિણામ દૃશ્ય','Your water report, visualised':'તમારો પાણીનો રિપોર્ટ — એક નજરમાં','A visual summary generated from this report’s entered readings and comparison results.':'આ રિપોર્ટના દાખલ કરેલા રીડિંગ અને તુલનાના આધારે બનાવેલો દૃશ્ય સારાંશ.','Download visual card':'વિઝ્યુઅલ કાર્ડ ડાઉનલોડ કરો','Review the flagged parameters':'ધ્યાન આપવાના પરિમાણો જુઓ','Parameter review snapshot':'પરિમાણ સમીક્ષા સારાંશ','parameter(s) need attention in this limited comparison.':'પરિમાણો પર આ મર્યાદિત તુલનામાં ધ્યાન આપવાની જરૂર છે.','No threshold flags in the parameters displayed.':'દર્શાવેલા પરિમાણોમાં કોઈ મર્યાદા ચેતવણી નથી.','parameters compared':'પરિમાણોની તુલના થઈ','Not a safety certificate':'આ સુરક્ષા પ્રમાણપત્ર નથી','This visual summarises entered data; it does not certify drinking-water safety.':'આ દૃશ્ય દાખલ કરેલા ડેટાનો સારાંશ છે; તે પીવાના પાણીની સલામતી પ્રમાણિત કરતું નથી.','No readings available for this visual.':'આ દૃશ્ય માટે કોઈ રીડિંગ ઉપલબ્ધ નથી.','Simulated demo':'સિમ્યુલેટેડ ડેમો','User-entered report':'વપરાશકર્તા દ્વારા દાખલ કરાયેલ રિપોર્ટ','Within stated range':'દર્શાવેલી મર્યાદામાં','Within acceptable limit':'સ્વીકાર્ય મર્યાદામાં','Within stated limit':'દર્શાવેલી મર્યાદામાં','Above acceptable within permissible':'સ્વીકાર્યથી વધુ, અનુમતિ મર્યાદામાં','Above displayed permissible limit':'દર્શાવેલી અનુમતિ મર્યાદાથી વધુ','Above stated limit':'દર્શાવેલી મર્યાદાથી વધુ','Outside stated range':'દર્શાવેલી મર્યાદાની બહાર','This limited comparison is not a water-safety certificate. It does not replace complete laboratory testing or official advice.':'આ મર્યાદિત તુલના પાણીની સલામતીનું પ્રમાણપત્ર નથી. તે સંપૂર્ણ પ્રયોગશાળા પરીક્ષણ અથવા સત્તાવાર સલાહનો વિકલ્પ નથી.'
  },
  es: {
    'GENERATED RESULT VISUAL':'RESUMEN VISUAL GENERADO','Your water report, visualised':'Tu informe de agua, en una imagen','A visual summary generated from this report’s entered readings and comparison results.':'Resumen visual creado a partir de los valores introducidos y sus comparaciones.','Download visual card':'Descargar tarjeta visual','Review the flagged parameters':'Revisa los parámetros señalados','Parameter review snapshot':'Resumen de parámetros','parameter(s) need attention in this limited comparison.':'parámetro(s) requieren atención en esta comparación limitada.','No threshold flags in the parameters displayed.':'No hay alertas de umbral en los parámetros mostrados.','parameters compared':'parámetros comparados','Not a safety certificate':'No es un certificado de seguridad','This visual summarises entered data; it does not certify drinking-water safety.':'Este gráfico resume los datos introducidos; no certifica que el agua sea potable.','No readings available for this visual.':'No hay valores disponibles para este gráfico.','Simulated demo':'Demostración simulada','User-entered report':'Informe introducido por el usuario','Within stated range':'Dentro del intervalo indicado','Within acceptable limit':'Dentro del límite aceptable','Within stated limit':'Dentro del límite indicado','Above acceptable within permissible':'Por encima del aceptable, dentro del permisible','Above displayed permissible limit':'Por encima del límite permisible mostrado','Above stated limit':'Por encima del límite indicado','Outside stated range':'Fuera del intervalo indicado','This limited comparison is not a water-safety certificate. It does not replace complete laboratory testing or official advice.':'Esta comparación limitada no es un certificado de seguridad del agua. No sustituye un análisis completo de laboratorio ni las recomendaciones oficiales.'
  },
  fr: {
    'GENERATED RESULT VISUAL':'VISUEL DU RÉSULTAT GÉNÉRÉ','Your water report, visualised':'Votre rapport d’eau en un visuel','A visual summary generated from this report’s entered readings and comparison results.':'Résumé visuel généré à partir des valeurs saisies et de leurs comparaisons.','Download visual card':'Télécharger le visuel','Review the flagged parameters':'Vérifiez les paramètres signalés','Parameter review snapshot':'Aperçu des paramètres','parameter(s) need attention in this limited comparison.':'paramètre(s) nécessitent une attention dans cette comparaison limitée.','No threshold flags in the parameters displayed.':'Aucun seuil signalé parmi les paramètres affichés.','parameters compared':'paramètres comparés','Not a safety certificate':'Ce n’est pas un certificat de potabilité','This visual summarises entered data; it does not certify drinking-water safety.':'Ce visuel résume les données saisies ; il ne certifie pas la potabilité de l’eau.','No readings available for this visual.':'Aucune valeur disponible pour ce visuel.','Simulated demo':'Démonstration simulée','User-entered report':'Rapport saisi par l’utilisateur','Within stated range':'Dans la plage indiquée','Within acceptable limit':'Dans la limite acceptable','Within stated limit':'Dans la limite indiquée','Above acceptable within permissible':'Au-dessus de l’acceptable, dans la limite permise','Above displayed permissible limit':'Au-dessus de la limite permise affichée','Above stated limit':'Au-dessus de la limite indiquée','Outside stated range':'Hors de la plage indiquée','This limited comparison is not a water-safety certificate. It does not replace complete laboratory testing or official advice.':'Cette comparaison limitée n’est pas un certificat de potabilité. Elle ne remplace pas une analyse complète en laboratoire ni les recommandations officielles.'
  },
  ar: {
    'GENERATED RESULT VISUAL':'ملخص مرئي مُنشأ للنتيجة','Your water report, visualised':'تقرير المياه الخاص بك في عرض مرئي','A visual summary generated from this report’s entered readings and comparison results.':'ملخص مرئي أُنشئ من القراءات المدخلة ونتائج المقارنة في هذا التقرير.','Download visual card':'تنزيل البطاقة المرئية','Review the flagged parameters':'راجع المؤشرات التي تحتاج إلى انتباه','Parameter review snapshot':'ملخص مراجعة المؤشرات','parameter(s) need attention in this limited comparison.':'من المؤشرات تحتاج إلى الانتباه في هذه المقارنة المحدودة.','No threshold flags in the parameters displayed.':'لا توجد تنبيهات حدودية في المؤشرات المعروضة.','parameters compared':'مؤشرات تمت مقارنتها','Not a safety certificate':'ليست شهادة لسلامة مياه الشرب','This visual summarises entered data; it does not certify drinking-water safety.':'يلخص هذا العرض البيانات المدخلة ولا يشهد بسلامة مياه الشرب.','No readings available for this visual.':'لا توجد قراءات متاحة لهذا العرض.','Simulated demo':'عرض تجريبي محاكى','User-entered report':'تقرير أدخله المستخدم','Within stated range':'ضمن النطاق المحدد','Within acceptable limit':'ضمن الحد المقبول','Within stated limit':'ضمن الحد المحدد','Above acceptable within permissible':'أعلى من المقبول وضمن المسموح','Above displayed permissible limit':'أعلى من الحد المسموح المعروض','Above stated limit':'أعلى من الحد المحدد','Outside stated range':'خارج النطاق المحدد','This limited comparison is not a water-safety certificate. It does not replace complete laboratory testing or official advice.':'هذه المقارنة المحدودة ليست شهادة لسلامة المياه. ولا تحل محل الفحص المخبري الكامل أو الإرشادات الرسمية.'
  },
  zh: {
    'GENERATED RESULT VISUAL':'自动生成的结果图示','Your water report, visualised':'您的水质报告可视化摘要','A visual summary generated from this report’s entered readings and comparison results.':'根据本报告输入的读数和比较结果生成的可视化摘要。','Download visual card':'下载结果图卡','Review the flagged parameters':'请留意标记的参数','Parameter review snapshot':'参数检查概览','parameter(s) need attention in this limited comparison.':'个参数在本次有限比较中需要关注。','No threshold flags in the parameters displayed.':'所显示参数没有触发阈值提示。','parameters compared':'个参数已比较','Not a safety certificate':'不是饮用水安全证明','This visual summarises entered data; it does not certify drinking-water safety.':'此图仅总结输入数据，不证明饮用水安全。','No readings available for this visual.':'没有可用于此图的读数。','Simulated demo':'模拟演示','User-entered report':'用户输入的报告','Within stated range':'在标示范围内','Within acceptable limit':'在可接受限值内','Within stated limit':'在标示限值内','Above acceptable within permissible':'高于可接受值但未超过允许值','Above displayed permissible limit':'超过显示的允许限值','Above stated limit':'超过标示限值','Outside stated range':'超出标示范围','This limited comparison is not a water-safety certificate. It does not replace complete laboratory testing or official advice.':'此有限比较不是饮用水安全证明，不能替代完整的实验室检测或官方建议。'
  },
  ms: {
    'GENERATED RESULT VISUAL':'VISUAL KEPUTUSAN DIJANA','Your water report, visualised':'Laporan air anda dalam bentuk visual','A visual summary generated from this report’s entered readings and comparison results.':'Ringkasan visual berdasarkan bacaan dan hasil perbandingan yang dimasukkan.','Download visual card':'Muat turun kad visual','Review the flagged parameters':'Semak parameter yang ditandakan','Parameter review snapshot':'Ringkasan semakan parameter','parameter(s) need attention in this limited comparison.':'parameter memerlukan perhatian dalam perbandingan terhad ini.','No threshold flags in the parameters displayed.':'Tiada amaran ambang bagi parameter yang dipaparkan.','parameters compared':'parameter dibandingkan','Not a safety certificate':'Bukan sijil keselamatan air','This visual summarises entered data; it does not certify drinking-water safety.':'Visual ini merumuskan data yang dimasukkan; ia tidak mengesahkan keselamatan air minuman.','No readings available for this visual.':'Tiada bacaan tersedia untuk visual ini.','Simulated demo':'Demo simulasi','User-entered report':'Laporan yang dimasukkan pengguna','Within stated range':'Dalam julat yang dinyatakan','Within acceptable limit':'Dalam had yang boleh diterima','Within stated limit':'Dalam had yang dinyatakan','Above acceptable within permissible':'Melebihi had boleh diterima tetapi dalam had dibenarkan','Above displayed permissible limit':'Melebihi had dibenarkan yang dipaparkan','Above stated limit':'Melebihi had yang dinyatakan','Outside stated range':'Di luar julat yang dinyatakan','This limited comparison is not a water-safety certificate. It does not replace complete laboratory testing or official advice.':'Perbandingan terhad ini bukan sijil keselamatan air. Ia tidak menggantikan ujian makmal lengkap atau nasihat rasmi.'
  }
}

for (const [language, translations] of Object.entries(visualTranslations)) {
  Object.assign((D[language] ??= {}), translations)
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('neerlens-language') || 'en' } catch { return 'en' }
  })
  useEffect(() => {
    try { localStorage.setItem('neerlens-language', lang) } catch { /* storage may be disabled */ }
    const selected = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0]
    document.documentElement.lang = lang
    document.documentElement.dir = selected.dir
    const titles = {
      en: 'NeerLens — Water Evidence Intelligence',
      hi: 'NeerLens — जल गुणवत्ता जानकारी',
      gu: 'NeerLens — પાણીની ગુણવત્તાની માહિતી',
      es: 'NeerLens — Inteligencia de evidencia del agua',
      fr: 'NeerLens — Intelligence sur les preuves de l’eau',
      ar: 'NeerLens — معلومات أدلة المياه',
      zh: 'NeerLens — 水质证据智能平台',
      ms: 'NeerLens — Kecerdasan Bukti Air',
    }
    document.title = titles[lang] || titles.en
  }, [lang])
  const value = useMemo(() => ({
    lang,
    setLang,
    languages: LANGUAGES,
    t: (text) => D[lang]?.[text] || text,
  }), [lang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}


// Localized workspace-history labels.
const historyTranslations = {
  en: { 'Recent workspace records': 'Recent workspace records', 'Latest reports available in this workspace.': 'Latest reports available in this workspace.', 'ACTION': 'ACTION', 'Open report': 'Open report' },
  hi: { 'Recent workspace records': 'वर्कस्पेस के हालिया रिकॉर्ड', 'Latest reports available in this workspace.': 'इस वर्कस्पेस में उपलब्ध हालिया रिपोर्ट।', 'ACTION': 'कार्रवाई', 'Open report': 'रिपोर्ट खोलें' },
  gu: { 'Recent workspace records': 'વર્કસ્પેસના તાજેતરના રેકોર્ડ', 'Latest reports available in this workspace.': 'આ વર્કસ્પેસમાં ઉપલબ્ધ તાજેતરના રિપોર્ટ.', 'ACTION': 'ક્રિયા', 'Open report': 'રિપોર્ટ ખોલો' },
  es: { 'Recent workspace records': 'Registros recientes del espacio', 'Latest reports available in this workspace.': 'Últimos informes disponibles en este espacio.', 'ACTION': 'ACCIÓN', 'Open report': 'Abrir informe' },
  fr: { 'Recent workspace records': 'Enregistrements récents de l’espace', 'Latest reports available in this workspace.': 'Derniers rapports disponibles dans cet espace.', 'ACTION': 'ACTION', 'Open report': 'Ouvrir le rapport' },
  ar: { 'Recent workspace records': 'أحدث سجلات مساحة العمل', 'Latest reports available in this workspace.': 'أحدث التقارير المتاحة في مساحة العمل هذه.', 'ACTION': 'الإجراء', 'Open report': 'فتح التقرير' },
  zh: { 'Recent workspace records': '工作区最近记录', 'Latest reports available in this workspace.': '此工作区中可用的最新报告。', 'ACTION': '操作', 'Open report': '打开报告' },
  ms: { 'Recent workspace records': 'Rekod ruang kerja terkini', 'Latest reports available in this workspace.': 'Laporan terkini yang tersedia dalam ruang kerja ini.', 'ACTION': 'TINDAKAN', 'Open report': 'Buka laporan' },
}
for (const [language, translations] of Object.entries(historyTranslations)) {
  Object.assign((D[language] ??= {}), translations)
}


// Localized labels for report intelligence, extraction review and water-use dialogs.
const reportUiTranslations = {
  "en": {
    "configured comparisons": "configured comparisons",
    "reported parameters": "reported parameters",
    "evidence gaps to review": "evidence gaps to review",
    "USE-SPECIFIC REVIEW": "USE-SPECIFIC REVIEW",
    "What can this water be used for?": "What can this water be used for?",
    "Each use needs its own verified criteria. An unassessed use is not a safe-use recommendation.": "Each use needs its own verified criteria. An unassessed use is not a safe-use recommendation.",
    "View reasons and missing evidence": "View reasons and missing evidence",
    "DETECTED PARAMETER REGISTER": "DETECTED PARAMETER REGISTER",
    "All reported readings": "All reported readings",
    "Open any parameter to review its reference, explanation and PDF source context.": "Open any parameter to review its reference, explanation and PDF source context.",
    "PARAMETERS": "PARAMETERS",
    "View parameter details": "View parameter details",
    "DOCUMENT PROVENANCE": "DOCUMENT PROVENANCE",
    "PDF extraction review": "PDF extraction review",
    "pages": "pages",
    "characters extracted": "characters extracted",
    "DETECTED": "DETECTED",
    "Review warnings": "Review warnings",
    "Parameter": "Parameter",
    "Value": "Value",
    "Unit": "Unit",
    "Source page": "Source page",
    "Review status": "Review status",
    "View extracted page text and context": "View extracted page text and context",
    "Page": "Page",
    "No selectable text found on this page.": "No selectable text found on this page.",
    "Additional evidence required": "Additional evidence required",
    "PARAMETER DETAIL": "PARAMETER DETAIL",
    "WATER USE DETAIL": "WATER USE DETAIL",
    "Close details": "Close details",
    "Original PDF context": "Original PDF context",
    "Pages": "Pages",
    "Missing evidence / criteria": "Missing evidence / criteria",
    "Close": "Close",
    "DOCUMENT INTELLIGENCE": "DOCUMENT INTELLIGENCE",
    "Detected report values": "Detected report values",
    "Manual review required": "Manual review required",
    "Detected value": "Detected value",
    "PDF page": "PDF page",
    "Choose verified value for": "Choose verified value for",
    "Choose a value from the report…": "Choose a value from the report…",
    "Unit missing": "Unit missing",
    "Preview extracted document text": "Preview extracted document text",
    "Some parameters require reference review": "Some parameters require reference review",
    "parameter(s) need a reference review.": "parameter(s) need a reference review.",
    "Potential water-quality concern detected": "Potential water-quality concern detected",
    "Conditional result — further review is required": "Conditional result — further review is required",
    "Insufficient evidence to assess drinking-water suitability": "Insufficient evidence to assess drinking-water suitability",
    "No flagged result among assessed parameters — safety unverified": "No flagged result among assessed parameters — safety unverified",
    "Potentially suitable under assessed criteria": "Potentially suitable under assessed criteria",
    "NOT_ASSESSED_INSUFFICIENT_EVIDENCE": "Not assessed — insufficient evidence",
    "NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN": "Not recommended based on detected concern",
    "CONDITIONAL_FURTHER_CHECKS_REQUIRED": "Conditional — further checks required"
  },
  "hi": {
    "configured comparisons": "नियमों से तुलना किए गए पैरामीटर",
    "reported parameters": "रिपोर्ट किए गए पैरामीटर",
    "evidence gaps to review": "जांचने योग्य एविडेंस की कमी",
    "USE-SPECIFIC REVIEW": "उपयोग के अनुसार समीक्षा",
    "What can this water be used for?": "इस पानी का उपयोग किस काम में हो सकता है?",
    "Each use needs its own verified criteria. An unassessed use is not a safe-use recommendation.": "हर उपयोग के लिए अलग सत्यापित मानदंड जरूरी हैं। बिना जांचे उपयोग को सुरक्षित सलाह न मानें।",
    "View reasons and missing evidence": "कारण और अधूरे प्रमाण देखें",
    "DETECTED PARAMETER REGISTER": "मिले हुए पैरामीटर की सूची",
    "All reported readings": "रिपोर्ट की सभी रीडिंग",
    "Open any parameter to review its reference, explanation and PDF source context.": "किसी पैरामीटर को खोलकर उसका संदर्भ, विवरण और PDF का स्रोत देखें।",
    "PARAMETERS": "पैरामीटर",
    "View parameter details": "पैरामीटर का विवरण देखें",
    "DOCUMENT PROVENANCE": "दस्तावेज़ का स्रोत विवरण",
    "PDF extraction review": "PDF से निकली जानकारी की समीक्षा",
    "pages": "पेज",
    "characters extracted": "अक्षर निकाले गए",
    "DETECTED": "मिले",
    "Review warnings": "समीक्षा चेतावनियां",
    "Parameter": "पैरामीटर",
    "Value": "मान",
    "Unit": "इकाई",
    "Source page": "स्रोत पेज",
    "Review status": "समीक्षा स्थिति",
    "View extracted page text and context": "निकाला गया पेज टेक्स्ट और संदर्भ देखें",
    "Page": "पेज",
    "No selectable text found on this page.": "इस पेज पर चुनने योग्य टेक्स्ट नहीं मिला।",
    "Additional evidence required": "अतिरिक्त प्रमाण जरूरी",
    "PARAMETER DETAIL": "पैरामीटर विवरण",
    "WATER USE DETAIL": "पानी के उपयोग का विवरण",
    "Close details": "विवरण बंद करें",
    "Original PDF context": "मूल PDF का संदर्भ",
    "Pages": "पेज",
    "Missing evidence / criteria": "अधूरे प्रमाण / मानदंड",
    "Close": "बंद करें",
    "DOCUMENT INTELLIGENCE": "दस्तावेज़ इंटेलिजेंस",
    "Detected report values": "रिपोर्ट से मिले मान",
    "Manual review required": "मैन्युअल समीक्षा जरूरी",
    "Detected value": "मिला हुआ मान",
    "PDF page": "PDF पेज",
    "Choose verified value for": "सत्यापित मान चुनें",
    "Choose a value from the report…": "रिपोर्ट से मान चुनें…",
    "Unit missing": "इकाई नहीं मिली",
    "Preview extracted document text": "निकाला गया दस्तावेज़ टेक्स्ट देखें",
    "Some parameters require reference review": "कुछ पैरामीटर के संदर्भ की समीक्षा जरूरी है",
    "parameter(s) need a reference review.": "पैरामीटर के संदर्भ की समीक्षा जरूरी है।",
    "Potential water-quality concern detected": "पानी की गुणवत्ता से जुड़ी संभावित चिंता मिली",
    "Conditional result — further review is required": "शर्तों के साथ परिणाम — आगे समीक्षा जरूरी है",
    "Insufficient evidence to assess drinking-water suitability": "पीने के पानी की उपयुक्तता जांचने के लिए पर्याप्त प्रमाण नहीं हैं",
    "No flagged result among assessed parameters — safety unverified": "जांचे गए पैरामीटर में कोई चेतावनी नहीं — सुरक्षा फिर भी अप्रमाणित है",
    "Potentially suitable under assessed criteria": "जांचे गए मानदंडों के अनुसार संभावित रूप से उपयुक्त",
    "NOT_ASSESSED_INSUFFICIENT_EVIDENCE": "जांच नहीं हुई — पर्याप्त प्रमाण नहीं",
    "NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN": "मिली चिंता के कारण अनुशंसित नहीं",
    "CONDITIONAL_FURTHER_CHECKS_REQUIRED": "शर्तों के साथ — आगे जांच जरूरी"
  },
  "gu": {
    "configured comparisons": "નિયમો મુજબ તુલના કરેલા પરિમાણો",
    "reported parameters": "રિપોર્ટમાં દર્શાવેલા પરિમાણો",
    "evidence gaps to review": "તપાસવાના પુરાવાના અભાવ",
    "USE-SPECIFIC REVIEW": "ઉપયોગ મુજબ સમીક્ષા",
    "What can this water be used for?": "આ પાણીનો ઉપયોગ શા માટે થઈ શકે?",
    "Each use needs its own verified criteria. An unassessed use is not a safe-use recommendation.": "દરેક ઉપયોગ માટે અલગ ચકાસેલા માપદંડ જરૂરી છે. ન ચકાસેલો ઉપયોગ સુરક્ષિત હોવાની ભલામણ નથી.",
    "View reasons and missing evidence": "કારણો અને બાકી પુરાવા જુઓ",
    "DETECTED PARAMETER REGISTER": "મળેલા પરિમાણોની યાદી",
    "All reported readings": "રિપોર્ટના બધા રીડિંગ",
    "Open any parameter to review its reference, explanation and PDF source context.": "સંદર્ભ, સમજૂતી અને PDF પેજ જોવા પરિમાણ ખોલો.",
    "PARAMETERS": "પરિમાણો",
    "View parameter details": "પરિમાણની વિગતો જુઓ",
    "DOCUMENT PROVENANCE": "દસ્તાવેજનો સ્ત્રોત",
    "PDF extraction review": "PDF માંથી મળેલી માહિતીની સમીક્ષા",
    "pages": "પેજ",
    "characters extracted": "અક્ષરો કાઢ્યા",
    "DETECTED": "મળ્યા",
    "Review warnings": "સમીક્ષા ચેતવણીઓ",
    "Parameter": "પરિમાણ",
    "Value": "મૂલ્ય",
    "Unit": "એકમ",
    "Source page": "સ્ત્રોત પેજ",
    "Review status": "સમીક્ષા સ્થિતિ",
    "View extracted page text and context": "કાઢેલું પેજ લખાણ અને સંદર્ભ જુઓ",
    "Page": "પેજ",
    "No selectable text found on this page.": "આ પેજ પર પસંદ કરી શકાય તેવું લખાણ નથી.",
    "Additional evidence required": "વધુ પુરાવા જરૂરી",
    "PARAMETER DETAIL": "પરિમાણની વિગત",
    "WATER USE DETAIL": "પાણીના ઉપયોગની વિગત",
    "Close details": "વિગત બંધ કરો",
    "Original PDF context": "મૂળ PDF સંદર્ભ",
    "Pages": "પેજ",
    "Missing evidence / criteria": "બાકી પુરાવા / માપદંડ",
    "Close": "બંધ કરો",
    "DOCUMENT INTELLIGENCE": "દસ્તાવેજ ઇન્ટેલિજન્સ",
    "Detected report values": "રિપોર્ટમાંથી મળેલા મૂલ્યો",
    "Manual review required": "મેન્યુઅલ સમીક્ષા જરૂરી",
    "Detected value": "મળેલું મૂલ્ય",
    "PDF page": "PDF પેજ",
    "Choose verified value for": "ચકાસેલું મૂલ્ય પસંદ કરો",
    "Choose a value from the report…": "રિપોર્ટમાંથી મૂલ્ય પસંદ કરો…",
    "Unit missing": "એકમ મળ્યો નથી",
    "Preview extracted document text": "કાઢેલું દસ્તાવેજ લખાણ જુઓ",
    "Some parameters require reference review": "કેટલાક પરિમાણોના સંદર્ભની સમીક્ષા જરૂરી",
    "parameter(s) need a reference review.": "પરિમાણોના સંદર્ભની સમીક્ષા જરૂરી છે.",
    "Potential water-quality concern detected": "પાણીની ગુણવત્તા અંગે સંભવિત ચિંતા મળી",
    "Conditional result — further review is required": "શરતી પરિણામ — વધુ સમીક્ષા જરૂરી",
    "Insufficient evidence to assess drinking-water suitability": "પીવાના પાણીની યોગ્યતા તપાસવા પૂરતા પુરાવા નથી",
    "No flagged result among assessed parameters — safety unverified": "ચકાસેલા પરિમાણોમાં ચેતવણી નથી — સલામતી હજી અપ્રમાણિત",
    "Potentially suitable under assessed criteria": "ચકાસેલા માપદંડ મુજબ સંભવિત રીતે યોગ્ય",
    "NOT_ASSESSED_INSUFFICIENT_EVIDENCE": "ચકાસ્યું નથી — પૂરતા પુરાવા નથી",
    "NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN": "મળેલી ચિંતાને કારણે ભલામણ કરાતું નથી",
    "CONDITIONAL_FURTHER_CHECKS_REQUIRED": "શરતી — વધુ તપાસ જરૂરી"
  },
  "es": {
    "configured comparisons": "comparaciones configuradas",
    "reported parameters": "parámetros del informe",
    "evidence gaps to review": "lagunas de evidencia por revisar",
    "USE-SPECIFIC REVIEW": "REVISIÓN SEGÚN EL USO",
    "What can this water be used for?": "¿Para qué se puede utilizar esta agua?",
    "Each use needs its own verified criteria. An unassessed use is not a safe-use recommendation.": "Cada uso necesita criterios verificados propios. Un uso no evaluado no es una recomendación de seguridad.",
    "View reasons and missing evidence": "Ver motivos y evidencia faltante",
    "DETECTED PARAMETER REGISTER": "REGISTRO DE PARÁMETROS DETECTADOS",
    "All reported readings": "Todas las lecturas del informe",
    "Open any parameter to review its reference, explanation and PDF source context.": "Abre un parámetro para revisar su referencia, explicación y contexto de la página PDF.",
    "PARAMETERS": "PARÁMETROS",
    "View parameter details": "Ver detalles del parámetro",
    "DOCUMENT PROVENANCE": "PROCEDENCIA DEL DOCUMENTO",
    "PDF extraction review": "Revisión de extracción PDF",
    "pages": "páginas",
    "characters extracted": "caracteres extraídos",
    "DETECTED": "DETECTADOS",
    "Review warnings": "Advertencias de revisión",
    "Parameter": "Parámetro",
    "Value": "Valor",
    "Unit": "Unidad",
    "Source page": "Página de origen",
    "Review status": "Estado de revisión",
    "View extracted page text and context": "Ver texto y contexto extraídos",
    "Page": "Página",
    "No selectable text found on this page.": "No se encontró texto seleccionable en esta página.",
    "Additional evidence required": "Se requiere evidencia adicional",
    "PARAMETER DETAIL": "DETALLE DEL PARÁMETRO",
    "WATER USE DETAIL": "DETALLE DEL USO DEL AGUA",
    "Close details": "Cerrar detalles",
    "Original PDF context": "Contexto del PDF original",
    "Pages": "Páginas",
    "Missing evidence / criteria": "Evidencia / criterios faltantes",
    "Close": "Cerrar",
    "DOCUMENT INTELLIGENCE": "INTELIGENCIA DOCUMENTAL",
    "Detected report values": "Valores detectados en el informe",
    "Manual review required": "Se requiere revisión manual",
    "Detected value": "Valor detectado",
    "PDF page": "Página PDF",
    "Choose verified value for": "Elegir valor verificado para",
    "Choose a value from the report…": "Elige un valor del informe…",
    "Unit missing": "Falta la unidad",
    "Preview extracted document text": "Vista previa del texto extraído",
    "Some parameters require reference review": "Algunos parámetros requieren revisar su referencia",
    "parameter(s) need a reference review.": "parámetro(s) requieren revisar su referencia.",
    "Potential water-quality concern detected": "Se detectó una posible preocupación sobre la calidad del agua",
    "Conditional result — further review is required": "Resultado condicional — se requiere una revisión adicional",
    "Insufficient evidence to assess drinking-water suitability": "Evidencia insuficiente para evaluar la aptitud para beber",
    "No flagged result among assessed parameters — safety unverified": "Sin alertas entre los parámetros evaluados — seguridad no verificada",
    "Potentially suitable under assessed criteria": "Potencialmente adecuado según los criterios evaluados",
    "NOT_ASSESSED_INSUFFICIENT_EVIDENCE": "No evaluado — evidencia insuficiente",
    "NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN": "No recomendado debido a una preocupación detectada",
    "CONDITIONAL_FURTHER_CHECKS_REQUIRED": "Condicional — se requieren más comprobaciones"
  },
  "fr": {
    "configured comparisons": "comparaisons configurées",
    "reported parameters": "paramètres du rapport",
    "evidence gaps to review": "lacunes de preuve à examiner",
    "USE-SPECIFIC REVIEW": "EXAMEN SELON L’USAGE",
    "What can this water be used for?": "À quelles utilisations cette eau peut-elle convenir ?",
    "Each use needs its own verified criteria. An unassessed use is not a safe-use recommendation.": "Chaque usage nécessite ses propres critères vérifiés. Un usage non évalué n’est pas une recommandation de sécurité.",
    "View reasons and missing evidence": "Voir les motifs et les preuves manquantes",
    "DETECTED PARAMETER REGISTER": "REGISTRE DES PARAMÈTRES DÉTECTÉS",
    "All reported readings": "Toutes les mesures du rapport",
    "Open any parameter to review its reference, explanation and PDF source context.": "Ouvrez un paramètre pour consulter sa référence, son explication et le contexte de la page PDF.",
    "PARAMETERS": "PARAMÈTRES",
    "View parameter details": "Voir les détails du paramètre",
    "DOCUMENT PROVENANCE": "PROVENANCE DU DOCUMENT",
    "PDF extraction review": "Vérification de l’extraction PDF",
    "pages": "pages",
    "characters extracted": "caractères extraits",
    "DETECTED": "DÉTECTÉS",
    "Review warnings": "Avertissements à examiner",
    "Parameter": "Paramètre",
    "Value": "Valeur",
    "Unit": "Unité",
    "Source page": "Page source",
    "Review status": "État de vérification",
    "View extracted page text and context": "Voir le texte et le contexte extraits",
    "Page": "Page",
    "No selectable text found on this page.": "Aucun texte sélectionnable trouvé sur cette page.",
    "Additional evidence required": "Preuves supplémentaires requises",
    "PARAMETER DETAIL": "DÉTAIL DU PARAMÈTRE",
    "WATER USE DETAIL": "DÉTAIL DE L’USAGE DE L’EAU",
    "Close details": "Fermer les détails",
    "Original PDF context": "Contexte du PDF original",
    "Pages": "Pages",
    "Missing evidence / criteria": "Preuves / critères manquants",
    "Close": "Fermer",
    "DOCUMENT INTELLIGENCE": "INTELLIGENCE DOCUMENTAIRE",
    "Detected report values": "Valeurs détectées du rapport",
    "Manual review required": "Vérification manuelle requise",
    "Detected value": "Valeur détectée",
    "PDF page": "Page PDF",
    "Choose verified value for": "Choisir la valeur vérifiée pour",
    "Choose a value from the report…": "Choisir une valeur du rapport…",
    "Unit missing": "Unité manquante",
    "Preview extracted document text": "Aperçu du texte extrait",
    "Some parameters require reference review": "Certains paramètres nécessitent une vérification de référence",
    "parameter(s) need a reference review.": "paramètre(s) nécessitent une vérification de référence.",
    "Potential water-quality concern detected": "Une préoccupation potentielle sur la qualité de l’eau a été détectée",
    "Conditional result — further review is required": "Résultat conditionnel — un examen complémentaire est nécessaire",
    "Insufficient evidence to assess drinking-water suitability": "Preuves insuffisantes pour évaluer l’aptitude à la consommation",
    "No flagged result among assessed parameters — safety unverified": "Aucun signalement parmi les paramètres évalués — sécurité non vérifiée",
    "Potentially suitable under assessed criteria": "Potentiellement adapté selon les critères évalués",
    "NOT_ASSESSED_INSUFFICIENT_EVIDENCE": "Non évalué — preuves insuffisantes",
    "NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN": "Non recommandé en raison d’un problème détecté",
    "CONDITIONAL_FURTHER_CHECKS_REQUIRED": "Conditionnel — vérifications supplémentaires requises"
  },
  "ar": {
    "configured comparisons": "مقارنات مُهيأة",
    "reported parameters": "المؤشرات الواردة في التقرير",
    "evidence gaps to review": "فجوات الأدلة التي تتطلب المراجعة",
    "USE-SPECIFIC REVIEW": "مراجعة حسب الاستخدام",
    "What can this water be used for?": "ما الاستخدامات الممكنة لهذه المياه؟",
    "Each use needs its own verified criteria. An unassessed use is not a safe-use recommendation.": "لكل استخدام معايير موثقة خاصة به. الاستخدام غير المُقيّم ليس توصية بالسلامة.",
    "View reasons and missing evidence": "عرض الأسباب والأدلة الناقصة",
    "DETECTED PARAMETER REGISTER": "سجل المؤشرات المكتشفة",
    "All reported readings": "كل القراءات الواردة في التقرير",
    "Open any parameter to review its reference, explanation and PDF source context.": "افتح أي مؤشر لمراجعة مرجعه وشرحه وسياق صفحة PDF المصدرية.",
    "PARAMETERS": "المؤشرات",
    "View parameter details": "عرض تفاصيل المؤشر",
    "DOCUMENT PROVENANCE": "مصدر المستند",
    "PDF extraction review": "مراجعة استخراج PDF",
    "pages": "صفحات",
    "characters extracted": "أحرف مستخرجة",
    "DETECTED": "مكتشف",
    "Review warnings": "تحذيرات المراجعة",
    "Parameter": "المؤشر",
    "Value": "القيمة",
    "Unit": "الوحدة",
    "Source page": "صفحة المصدر",
    "Review status": "حالة المراجعة",
    "View extracted page text and context": "عرض نص الصفحة المستخرج وسياقه",
    "Page": "صفحة",
    "No selectable text found on this page.": "لم يتم العثور على نص قابل للتحديد في هذه الصفحة.",
    "Additional evidence required": "مطلوب أدلة إضافية",
    "PARAMETER DETAIL": "تفاصيل المؤشر",
    "WATER USE DETAIL": "تفاصيل استخدام المياه",
    "Close details": "إغلاق التفاصيل",
    "Original PDF context": "سياق ملف PDF الأصلي",
    "Pages": "الصفحات",
    "Missing evidence / criteria": "الأدلة / المعايير الناقصة",
    "Close": "إغلاق",
    "DOCUMENT INTELLIGENCE": "ذكاء المستندات",
    "Detected report values": "القيم المكتشفة في التقرير",
    "Manual review required": "تتطلب مراجعة يدوية",
    "Detected value": "القيمة المكتشفة",
    "PDF page": "صفحة PDF",
    "Choose verified value for": "اختر القيمة التي تم التحقق منها لـ",
    "Choose a value from the report…": "اختر قيمة من التقرير…",
    "Unit missing": "الوحدة غير موجودة",
    "Preview extracted document text": "معاينة النص المستخرج من المستند",
    "Some parameters require reference review": "تتطلب بعض المؤشرات مراجعة مرجعها",
    "parameter(s) need a reference review.": "من المؤشرات تتطلب مراجعة مرجعها.",
    "Potential water-quality concern detected": "تم اكتشاف احتمال وجود مشكلة في جودة المياه",
    "Conditional result — further review is required": "نتيجة مشروطة — تتطلب مراجعة إضافية",
    "Insufficient evidence to assess drinking-water suitability": "الأدلة غير كافية لتقييم صلاحية المياه للشرب",
    "No flagged result among assessed parameters — safety unverified": "لا توجد تنبيهات في المؤشرات التي تم تقييمها — السلامة غير مؤكدة",
    "Potentially suitable under assessed criteria": "مناسب محتملًا وفق المعايير التي تم تقييمها",
    "NOT_ASSESSED_INSUFFICIENT_EVIDENCE": "لم يتم التقييم — الأدلة غير كافية",
    "NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN": "غير موصى به بسبب مشكلة مكتشفة",
    "CONDITIONAL_FURTHER_CHECKS_REQUIRED": "مشروط — يلزم إجراء فحوص إضافية"
  },
  "zh": {
    "configured comparisons": "已配置比较",
    "reported parameters": "报告中的参数",
    "evidence gaps to review": "需要复核的证据缺口",
    "USE-SPECIFIC REVIEW": "按用途审查",
    "What can this water be used for?": "这种水可以用于哪些用途？",
    "Each use needs its own verified criteria. An unassessed use is not a safe-use recommendation.": "每种用途都需要经过验证的专属标准。未经评估不代表建议安全使用。",
    "View reasons and missing evidence": "查看原因和缺失证据",
    "DETECTED PARAMETER REGISTER": "已检测参数清单",
    "All reported readings": "报告中的全部读数",
    "Open any parameter to review its reference, explanation and PDF source context.": "打开参数可查看参考依据、说明和 PDF 来源页上下文。",
    "PARAMETERS": "参数",
    "View parameter details": "查看参数详情",
    "DOCUMENT PROVENANCE": "文档来源信息",
    "PDF extraction review": "PDF 提取结果复核",
    "pages": "页",
    "characters extracted": "已提取字符",
    "DETECTED": "已检测",
    "Review warnings": "复核警告",
    "Parameter": "参数",
    "Value": "数值",
    "Unit": "单位",
    "Source page": "来源页",
    "Review status": "复核状态",
    "View extracted page text and context": "查看提取的页面文本和上下文",
    "Page": "页",
    "No selectable text found on this page.": "此页未找到可选择的文本。",
    "Additional evidence required": "需要补充证据",
    "PARAMETER DETAIL": "参数详情",
    "WATER USE DETAIL": "用水用途详情",
    "Close details": "关闭详情",
    "Original PDF context": "原始 PDF 上下文",
    "Pages": "页码",
    "Missing evidence / criteria": "缺失证据 / 标准",
    "Close": "关闭",
    "DOCUMENT INTELLIGENCE": "文档智能分析",
    "Detected report values": "检测到的报告数值",
    "Manual review required": "需要人工复核",
    "Detected value": "检测值",
    "PDF page": "PDF 页",
    "Choose verified value for": "选择已核实的数值：",
    "Choose a value from the report…": "从报告中选择数值…",
    "Unit missing": "缺少单位",
    "Preview extracted document text": "预览提取的文档文本",
    "Some parameters require reference review": "部分参数需要复核参考依据",
    "parameter(s) need a reference review.": "个参数需要复核参考依据。",
    "Potential water-quality concern detected": "检测到潜在水质问题",
    "Conditional result — further review is required": "条件性结果 — 需要进一步复核",
    "Insufficient evidence to assess drinking-water suitability": "证据不足，无法评估饮用水适用性",
    "No flagged result among assessed parameters — safety unverified": "已评估参数未发现警示 — 安全性仍未验证",
    "Potentially suitable under assessed criteria": "在已评估标准下可能适用",
    "NOT_ASSESSED_INSUFFICIENT_EVIDENCE": "未评估 — 证据不足",
    "NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN": "因检测到问题而不建议使用",
    "CONDITIONAL_FURTHER_CHECKS_REQUIRED": "有条件 — 需要进一步检查"
  },
  "ms": {
    "configured comparisons": "perbandingan yang dikonfigurasi",
    "reported parameters": "parameter dalam laporan",
    "evidence gaps to review": "kekurangan bukti untuk disemak",
    "USE-SPECIFIC REVIEW": "SEMAKAN MENGIKUT KEGUNAAN",
    "What can this water be used for?": "Apakah kegunaan air ini?",
    "Each use needs its own verified criteria. An unassessed use is not a safe-use recommendation.": "Setiap kegunaan memerlukan kriteria tersendiri yang disahkan. Kegunaan yang belum dinilai bukan cadangan keselamatan.",
    "View reasons and missing evidence": "Lihat sebab dan bukti yang tiada",
    "DETECTED PARAMETER REGISTER": "DAFTAR PARAMETER DIKESAN",
    "All reported readings": "Semua bacaan dalam laporan",
    "Open any parameter to review its reference, explanation and PDF source context.": "Buka parameter untuk menyemak rujukan, penerangan dan konteks halaman PDF sumber.",
    "PARAMETERS": "PARAMETER",
    "View parameter details": "Lihat butiran parameter",
    "DOCUMENT PROVENANCE": "ASAL USUL DOKUMEN",
    "PDF extraction review": "Semakan ekstraksi PDF",
    "pages": "halaman",
    "characters extracted": "aksara diekstrak",
    "DETECTED": "DIKESAN",
    "Review warnings": "Amaran semakan",
    "Parameter": "Parameter",
    "Value": "Nilai",
    "Unit": "Unit",
    "Source page": "Halaman sumber",
    "Review status": "Status semakan",
    "View extracted page text and context": "Lihat teks dan konteks halaman yang diekstrak",
    "Page": "Halaman",
    "No selectable text found on this page.": "Tiada teks yang boleh dipilih pada halaman ini.",
    "Additional evidence required": "Bukti tambahan diperlukan",
    "PARAMETER DETAIL": "BUTIRAN PARAMETER",
    "WATER USE DETAIL": "BUTIRAN KEGUNAAN AIR",
    "Close details": "Tutup butiran",
    "Original PDF context": "Konteks PDF asal",
    "Pages": "Halaman",
    "Missing evidence / criteria": "Bukti / kriteria yang tiada",
    "Close": "Tutup",
    "DOCUMENT INTELLIGENCE": "KECERDASAN DOKUMEN",
    "Detected report values": "Nilai laporan yang dikesan",
    "Manual review required": "Semakan manual diperlukan",
    "Detected value": "Nilai dikesan",
    "PDF page": "Halaman PDF",
    "Choose verified value for": "Pilih nilai yang disahkan untuk",
    "Choose a value from the report…": "Pilih nilai daripada laporan…",
    "Unit missing": "Unit tiada",
    "Preview extracted document text": "Pratonton teks dokumen yang diekstrak",
    "Some parameters require reference review": "Sesetengah parameter memerlukan semakan rujukan",
    "parameter(s) need a reference review.": "parameter memerlukan semakan rujukan.",
    "Potential water-quality concern detected": "Potensi masalah kualiti air dikesan",
    "Conditional result — further review is required": "Keputusan bersyarat — semakan lanjut diperlukan",
    "Insufficient evidence to assess drinking-water suitability": "Bukti tidak mencukupi untuk menilai kesesuaian air minuman",
    "No flagged result among assessed parameters — safety unverified": "Tiada amaran pada parameter dinilai — keselamatan belum disahkan",
    "Potentially suitable under assessed criteria": "Berpotensi sesuai berdasarkan kriteria yang dinilai",
    "NOT_ASSESSED_INSUFFICIENT_EVIDENCE": "Tidak dinilai — bukti tidak mencukupi",
    "NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN": "Tidak disyorkan kerana kebimbangan dikesan",
    "CONDITIONAL_FURTHER_CHECKS_REQUIRED": "Bersyarat — pemeriksaan lanjut diperlukan"
  }
}
for (const [language, translations] of Object.entries(reportUiTranslations)) {
  Object.assign((D[language] ??= {}), translations)
}


// Parameter names, report metadata labels and export actions.
const reportUiFollowupTranslations = {
  "en": {
    "Download JSON": "Download JSON",
    "Print / Save PDF": "Print / Save PDF",
    "Reference not configured — review required": "Reference not configured — review required",
    "Not recommended based on detected concern": "Not recommended based on detected concern",
    "Conditional — further checks required": "Conditional — further checks required",
    "Not assessed — insufficient evidence": "Not assessed — insufficient evidence",
    "report id": "Report ID",
    "sample id": "Sample ID",
    "location": "Location",
    "source type": "Source type",
    "sample date": "Sample date",
    "report date": "Report date",
    "laboratory": "Laboratory",
    "ph": "pH",
    "tds": "TDS",
    "fluoride": "Fluoride",
    "nitrate": "Nitrate",
    "iron": "Iron",
    "arsenic": "Arsenic",
    "lead": "Lead",
    "hardness": "Hardness"
  },
  "hi": {
    "Download JSON": "JSON डाउनलोड करें",
    "Print / Save PDF": "प्रिंट / PDF के रूप में सेव करें",
    "Reference not configured — review required": "संदर्भ नियम उपलब्ध नहीं — समीक्षा जरूरी",
    "Not recommended based on detected concern": "मिली चिंता के कारण अनुशंसित नहीं",
    "Conditional — further checks required": "शर्तों के साथ — आगे जांच जरूरी",
    "Not assessed — insufficient evidence": "जांच नहीं हुई — पर्याप्त प्रमाण नहीं",
    "report id": "रिपोर्ट ID",
    "sample id": "नमूना ID",
    "location": "स्थान",
    "source type": "स्रोत का प्रकार",
    "sample date": "नमूने की तारीख",
    "report date": "रिपोर्ट की तारीख",
    "laboratory": "प्रयोगशाला",
    "ph": "pH",
    "tds": "TDS",
    "fluoride": "फ्लोराइड",
    "nitrate": "नाइट्रेट",
    "iron": "आयरन",
    "arsenic": "आर्सेनिक",
    "lead": "लेड",
    "hardness": "कठोरता"
  },
  "gu": {
    "Download JSON": "JSON ડાઉનલોડ કરો",
    "Print / Save PDF": "પ્રિન્ટ / PDF તરીકે સાચવો",
    "Reference not configured — review required": "સંદર્ભ નિયમ ગોઠવાયો નથી — સમીક્ષા જરૂરી",
    "Not recommended based on detected concern": "મળેલી ચિંતાને કારણે ભલામણ કરાતું નથી",
    "Conditional — further checks required": "શરતી — વધુ તપાસ જરૂરી",
    "Not assessed — insufficient evidence": "ચકાસ્યું નથી — પૂરતા પુરાવા નથી",
    "report id": "રિપોર્ટ ID",
    "sample id": "નમૂના ID",
    "location": "સ્થળ",
    "source type": "સ્ત્રોતનો પ્રકાર",
    "sample date": "નમૂનાની તારીખ",
    "report date": "રિપોર્ટની તારીખ",
    "laboratory": "પ્રયોગશાળા",
    "ph": "pH",
    "tds": "TDS",
    "fluoride": "ફ્લોરાઇડ",
    "nitrate": "નાઇટ્રેટ",
    "iron": "આયર્ન",
    "arsenic": "આર્સેનિક",
    "lead": "સીસું",
    "hardness": "કઠિનતા"
  },
  "es": {
    "Download JSON": "Descargar JSON",
    "Print / Save PDF": "Imprimir / Guardar como PDF",
    "Reference not configured — review required": "Referencia no configurada — requiere revisión",
    "Not recommended based on detected concern": "No recomendado por la preocupación detectada",
    "Conditional — further checks required": "Condicional — se requieren más comprobaciones",
    "Not assessed — insufficient evidence": "No evaluado — evidencia insuficiente",
    "report id": "ID del informe",
    "sample id": "ID de muestra",
    "location": "Ubicación",
    "source type": "Tipo de fuente",
    "sample date": "Fecha de muestra",
    "report date": "Fecha del informe",
    "laboratory": "Laboratorio",
    "ph": "pH",
    "tds": "TDS",
    "fluoride": "Fluoruro",
    "nitrate": "Nitrato",
    "iron": "Hierro",
    "arsenic": "Arsénico",
    "lead": "Plomo",
    "hardness": "Dureza"
  },
  "fr": {
    "Download JSON": "Télécharger JSON",
    "Print / Save PDF": "Imprimer / Enregistrer en PDF",
    "Reference not configured — review required": "Référence non configurée — vérification requise",
    "Not recommended based on detected concern": "Non recommandé en raison d’un problème détecté",
    "Conditional — further checks required": "Conditionnel — vérifications supplémentaires requises",
    "Not assessed — insufficient evidence": "Non évalué — preuves insuffisantes",
    "report id": "ID du rapport",
    "sample id": "ID de l’échantillon",
    "location": "Emplacement",
    "source type": "Type de source",
    "sample date": "Date de l’échantillon",
    "report date": "Date du rapport",
    "laboratory": "Laboratoire",
    "ph": "pH",
    "tds": "TDS",
    "fluoride": "Fluorure",
    "nitrate": "Nitrate",
    "iron": "Fer",
    "arsenic": "Arsenic",
    "lead": "Plomb",
    "hardness": "Dureté"
  },
  "ar": {
    "Download JSON": "تنزيل JSON",
    "Print / Save PDF": "طباعة / حفظ كملف PDF",
    "Reference not configured — review required": "لم يتم إعداد المرجع — المراجعة مطلوبة",
    "Not recommended based on detected concern": "غير موصى به بسبب مشكلة مكتشفة",
    "Conditional — further checks required": "مشروط — يلزم إجراء فحوص إضافية",
    "Not assessed — insufficient evidence": "لم يتم التقييم — الأدلة غير كافية",
    "report id": "معرّف التقرير",
    "sample id": "معرّف العينة",
    "location": "الموقع",
    "source type": "نوع المصدر",
    "sample date": "تاريخ العينة",
    "report date": "تاريخ التقرير",
    "laboratory": "المختبر",
    "ph": "pH",
    "tds": "TDS",
    "fluoride": "الفلوريد",
    "nitrate": "النترات",
    "iron": "الحديد",
    "arsenic": "الزرنيخ",
    "lead": "الرصاص",
    "hardness": "العسر"
  },
  "zh": {
    "Download JSON": "下载 JSON",
    "Print / Save PDF": "打印 / 保存为 PDF",
    "Reference not configured — review required": "未配置参考标准 — 需要复核",
    "Not recommended based on detected concern": "因检测到问题而不建议使用",
    "Conditional — further checks required": "有条件 — 需要进一步检查",
    "Not assessed — insufficient evidence": "未评估 — 证据不足",
    "report id": "报告编号",
    "sample id": "样本编号",
    "location": "地点",
    "source type": "水源类型",
    "sample date": "采样日期",
    "report date": "报告日期",
    "laboratory": "实验室",
    "ph": "pH",
    "tds": "TDS",
    "fluoride": "氟化物",
    "nitrate": "硝酸盐",
    "iron": "铁",
    "arsenic": "砷",
    "lead": "铅",
    "hardness": "硬度"
  },
  "ms": {
    "Download JSON": "Muat turun JSON",
    "Print / Save PDF": "Cetak / Simpan sebagai PDF",
    "Reference not configured — review required": "Rujukan belum dikonfigurasi — semakan diperlukan",
    "Not recommended based on detected concern": "Tidak disyorkan kerana kebimbangan dikesan",
    "Conditional — further checks required": "Bersyarat — pemeriksaan lanjut diperlukan",
    "Not assessed — insufficient evidence": "Tidak dinilai — bukti tidak mencukupi",
    "report id": "ID laporan",
    "sample id": "ID sampel",
    "location": "Lokasi",
    "source type": "Jenis sumber",
    "sample date": "Tarikh sampel",
    "report date": "Tarikh laporan",
    "laboratory": "Makmal",
    "ph": "pH",
    "tds": "TDS",
    "fluoride": "Fluorida",
    "nitrate": "Nitrat",
    "iron": "Besi",
    "arsenic": "Arsenik",
    "lead": "Plumbum",
    "hardness": "Kekerasan"
  }
}
for (const [language, translations] of Object.entries(reportUiFollowupTranslations)) {
  Object.assign((D[language] ??= {}), translations)
}


const reportHistoryTranslations = {
  "en": {
    "Search report ID, location or source": "Search report ID, location or source",
    "Clear search": "Clear search",
    "No reports match this search": "No reports match this search",
    "Try another report ID, location or water source.": "Try another report ID, location or water source.",
    "Delete report": "Delete report",
    "Delete": "Delete",
    "REPORT HISTORY": "REPORT HISTORY",
    "Delete saved report?": "Delete saved report?",
    "Are you sure you want to delete this saved report? This action cannot be undone.": "Are you sure you want to delete this saved report? This action cannot be undone.",
    "Cancel": "Cancel",
    "Deleting…": "Deleting…",
    "Could not delete this report.": "Could not delete this report."
  },
  "hi": {
    "Search report ID, location or source": "रिपोर्ट ID, स्थान या स्रोत खोजें",
    "Clear search": "खोज साफ करें",
    "No reports match this search": "इस खोज से कोई रिपोर्ट नहीं मिली",
    "Try another report ID, location or water source.": "दूसरी रिपोर्ट ID, स्थान या जल स्रोत से खोजें।",
    "Delete report": "रिपोर्ट हटाएं",
    "Delete": "हटाएं",
    "REPORT HISTORY": "रिपोर्ट इतिहास",
    "Delete saved report?": "सहेजी गई रिपोर्ट हटाएं?",
    "Are you sure you want to delete this saved report? This action cannot be undone.": "क्या आप यह सहेजी गई रिपोर्ट हटाना चाहते हैं? यह कार्रवाई वापस नहीं की जा सकती।",
    "Cancel": "रद्द करें",
    "Deleting…": "हटाया जा रहा है…",
    "Could not delete this report.": "यह रिपोर्ट हटाई नहीं जा सकी।"
  },
  "gu": {
    "Search report ID, location or source": "રિપોર્ટ ID, સ્થળ અથવા સ્ત્રોત શોધો",
    "Clear search": "શોધ સાફ કરો",
    "No reports match this search": "આ શોધ સાથે કોઈ રિપોર્ટ મળ્યો નથી",
    "Try another report ID, location or water source.": "બીજી રિપોર્ટ ID, સ્થળ અથવા જળ સ્ત્રોતથી શોધો.",
    "Delete report": "રિપોર્ટ કાઢી નાખો",
    "Delete": "કાઢી નાખો",
    "REPORT HISTORY": "રિપોર્ટ ઇતિહાસ",
    "Delete saved report?": "સાચવેલો રિપોર્ટ કાઢી નાખવો?",
    "Are you sure you want to delete this saved report? This action cannot be undone.": "શું તમે આ સાચવેલો રિપોર્ટ કાઢી નાખવા માંગો છો? આ ક્રિયા પાછી ફેરવી શકાશે નહીં.",
    "Cancel": "રદ કરો",
    "Deleting…": "કાઢી રહ્યા છીએ…",
    "Could not delete this report.": "આ રિપોર્ટ કાઢી શકાયો નથી."
  },
  "es": {
    "Search report ID, location or source": "Buscar ID, ubicación o fuente del informe",
    "Clear search": "Borrar búsqueda",
    "No reports match this search": "Ningún informe coincide con esta búsqueda",
    "Try another report ID, location or water source.": "Prueba con otro ID, ubicación o fuente de agua.",
    "Delete report": "Eliminar informe",
    "Delete": "Eliminar",
    "REPORT HISTORY": "HISTORIAL DE INFORMES",
    "Delete saved report?": "¿Eliminar el informe guardado?",
    "Are you sure you want to delete this saved report? This action cannot be undone.": "¿Seguro que quieres eliminar este informe guardado? Esta acción no se puede deshacer.",
    "Cancel": "Cancelar",
    "Deleting…": "Eliminando…",
    "Could not delete this report.": "No se pudo eliminar este informe."
  },
  "fr": {
    "Search report ID, location or source": "Rechercher un ID, un lieu ou une source",
    "Clear search": "Effacer la recherche",
    "No reports match this search": "Aucun rapport ne correspond à cette recherche",
    "Try another report ID, location or water source.": "Essayez un autre ID, lieu ou type de source d’eau.",
    "Delete report": "Supprimer le rapport",
    "Delete": "Supprimer",
    "REPORT HISTORY": "HISTORIQUE DES RAPPORTS",
    "Delete saved report?": "Supprimer le rapport enregistré ?",
    "Are you sure you want to delete this saved report? This action cannot be undone.": "Voulez-vous vraiment supprimer ce rapport enregistré ? Cette action est irréversible.",
    "Cancel": "Annuler",
    "Deleting…": "Suppression…",
    "Could not delete this report.": "Impossible de supprimer ce rapport."
  },
  "ar": {
    "Search report ID, location or source": "ابحث عن معرّف التقرير أو الموقع أو المصدر",
    "Clear search": "مسح البحث",
    "No reports match this search": "لا توجد تقارير تطابق هذا البحث",
    "Try another report ID, location or water source.": "جرّب معرّف تقرير أو موقعًا أو مصدر مياه آخر.",
    "Delete report": "حذف التقرير",
    "Delete": "حذف",
    "REPORT HISTORY": "سجل التقارير",
    "Delete saved report?": "هل تريد حذف التقرير المحفوظ؟",
    "Are you sure you want to delete this saved report? This action cannot be undone.": "هل أنت متأكد من حذف هذا التقرير المحفوظ؟ لا يمكن التراجع عن هذا الإجراء.",
    "Cancel": "إلغاء",
    "Deleting…": "جارٍ الحذف…",
    "Could not delete this report.": "تعذر حذف هذا التقرير."
  },
  "zh": {
    "Search report ID, location or source": "搜索报告编号、地点或水源",
    "Clear search": "清除搜索",
    "No reports match this search": "没有符合搜索条件的报告",
    "Try another report ID, location or water source.": "请尝试其他报告编号、地点或水源。",
    "Delete report": "删除报告",
    "Delete": "删除",
    "REPORT HISTORY": "报告历史",
    "Delete saved report?": "删除已保存的报告？",
    "Are you sure you want to delete this saved report? This action cannot be undone.": "确定要删除此已保存的报告吗？此操作无法撤销。",
    "Cancel": "取消",
    "Deleting…": "正在删除…",
    "Could not delete this report.": "无法删除此报告。"
  },
  "ms": {
    "Search report ID, location or source": "Cari ID laporan, lokasi atau sumber",
    "Clear search": "Kosongkan carian",
    "No reports match this search": "Tiada laporan sepadan dengan carian ini",
    "Try another report ID, location or water source.": "Cuba ID laporan, lokasi atau sumber air yang lain.",
    "Delete report": "Padam laporan",
    "Delete": "Padam",
    "REPORT HISTORY": "SEJARAH LAPORAN",
    "Delete saved report?": "Padam laporan yang disimpan?",
    "Are you sure you want to delete this saved report? This action cannot be undone.": "Adakah anda pasti mahu memadam laporan yang disimpan ini? Tindakan ini tidak boleh dibatalkan.",
    "Cancel": "Batal",
    "Deleting…": "Sedang memadam…",
    "Could not delete this report.": "Laporan ini tidak dapat dipadam."
  }
}
for (const [language, translations] of Object.entries(reportHistoryTranslations)) {
  Object.assign((D[language] ??= {}), translations)
}
