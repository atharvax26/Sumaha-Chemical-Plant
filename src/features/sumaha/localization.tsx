import { createContext, useContext, useState, type ReactNode } from 'react';

export type Language = 'English' | 'Marathi';

const translations: [string, string][] = [
  'OVERVIEW': 'आढावा', 'OPERATIONS': 'कामकाज', 'INTELLIGENCE': 'माहिती विश्लेषण', 'SYSTEM': 'प्रणाली',
  'Dashboard': 'डॅशबोर्ड', 'Chemicals & Inventory': 'रसायने आणि साठा', 'Production & Recovery': 'उत्पादन आणि पुनर्प्राप्ती',
  'Documents': 'कागदपत्रे', 'AI Assistant': 'AI सहाय्यक', 'Reports': 'अहवाल', 'Activity History': 'कामकाजाचा इतिहास', 'Settings': 'सेटिंग्ज',
  'Plant Management': 'कारखाना व्यवस्थापन', 'Demo mode · Backend offline': 'डेमो मोड · सेवा जोडलेली नाही',
  'Demo data': 'डेमो डेटा', 'Overview': 'आढावा', 'Workspace': 'कार्यक्षेत्र', 'Details': 'तपशील',
  'Search records': 'नोंदी शोधा', 'Search plant records': 'कारखान्याच्या नोंदी शोधा',
  'Find sample chemicals, batches, and documents.': 'नमुना रसायने, बॅच आणि कागदपत्रे शोधा.',
  'Search by name or reference…': 'नाव किंवा संदर्भाने शोधा…', 'Attention required': 'लक्ष देणे आवश्यक',
  'Alerts from the current demo records.': 'सध्याच्या डेमो नोंदींमधील सूचना.', 'Demo account': 'डेमो खाते',
  'No real authentication or backend is connected.': 'प्रत्यक्ष खाते किंवा सेवा जोडलेली नाही.',
  'Account settings': 'खाते सेटिंग्ज', 'Back to demo sign-in': 'डेमो साइन-इनकडे परत',
  '© 2026 Sumaha · Plant Management System': '© 2026 Sumaha · कारखाना व्यवस्थापन प्रणाली',
  'Illustrative data only': 'फक्त उदाहरणार्थ डेटा', 'Last refreshed: 15 Oct, 2026': 'शेवटचे अद्यतन: १५ ऑक्टोबर २०२६',
  'Demo workspace': 'डेमो कार्यक्षेत्र', 'Sample data only. Changes are not permanently saved.': 'फक्त नमुना डेटा. बदल कायमस्वरूपी जतन होत नाहीत.',
  'Welcome back': 'पुन्हा स्वागत आहे', "Here's what's happening across your plant operations.": 'तुमच्या कारखान्यातील कामकाजाचा हा आढावा.',
  'Thursday, 15 October 2026': 'गुरुवार, १५ ऑक्टोबर २०२६', 'Upload document': 'कागदपत्र अपलोड करा',
  'New production batch': 'नवीन उत्पादन बॅच', 'Total chemicals tracked': 'नोंदवलेली एकूण रसायने',
  'Across your sample inventory': 'नमुना साठ्यातील नोंदी', 'Current inventory': 'सध्याचा साठा',
  'Total recorded stock · kilograms': 'एकूण नोंदवलेला साठा · किलोग्रॅम', 'kg stock only · other units listed in inventory': 'फक्त kg साठा · इतर एकके साठ्यात दाखवली आहेत',
  'Production batches': 'उत्पादन बॅच', 'Recorded this month': 'या महिन्यात नोंदवलेले',
  'Recovered this month': 'या महिन्यात पुनर्प्राप्त', 'Recorded output · October 2026': 'नोंदवलेले उत्पादन · ऑक्टोबर २०२६',
  'Documents pending review': 'पडताळणीसाठी प्रलंबित कागदपत्रे', 'Awaiting your verification': 'तुमच्या पडताळणीची प्रतीक्षा',
  'Low-stock alerts': 'कमी साठ्याच्या सूचना', 'Requires attention': 'लक्ष देणे आवश्यक', 'Below threshold': 'किमान मर्यादेपेक्षा कमी',
  'Production & recovery trend': 'उत्पादन आणि पुनर्प्राप्तीचा कल',
  'Monthly recorded input and recovered quantities': 'दरमहा नोंदवलेले इनपुट आणि पुनर्प्राप्त प्रमाण',
  'Recorded input': 'नोंदवलेले इनपुट', 'Recovered output': 'पुनर्प्राप्त उत्पादन', 'Quantity (kg)': 'प्रमाण (kg)',
  'Batch status overview': 'बॅच स्थितीचा आढावा', 'All sample production batches': 'सर्व नमुना उत्पादन बॅच',
  'Total batches': 'एकूण बॅच', 'Completed': 'पूर्ण', 'In progress': 'प्रगतीत', 'Draft': 'मसुदा', 'On hold': 'तात्पुरते थांबवले',
  'Recent activity': 'अलीकडील कामकाज', 'The latest updates across your workspace': 'कार्यक्षेत्रातील अलीकडील अद्यतने',
  'View all': 'सर्व पहा', 'Attention required': 'लक्ष देणे आवश्यक', 'alerts': 'सूचना',
  'chemicals are running low': 'रसायनांचा साठा कमी आहे', 'are below their minimum stock levels.': 'किमान साठ्यापेक्षा कमी आहेत.',
  'Review inventory': 'साठा तपासा', 'documents awaiting verification': 'कागदपत्रे पडताळणीच्या प्रतीक्षेत',
  'Review extracted information before saving records.': 'नोंदी जतन करण्यापूर्वी माहिती तपासा.', 'Review documents': 'कागदपत्रे तपासा',
  'incomplete batch records': 'अपूर्ण बॅच नोंदी', 'Draft batches have details pending completion.': 'मसुदा बॅचमधील काही तपशील अपूर्ण आहेत.',
  'View draft batches': 'मसुदा बॅच पहा', 'Quick actions': 'जलद कृती', 'Add chemical': 'रसायन जोडा',
  'Stock movement': 'साठा हालचाल', 'Create batch': 'बॅच तयार करा', 'Ask AI assistant': 'AI सहाय्यकाला विचारा', 'View reports': 'अहवाल पहा',
  'Settings': 'सेटिंग्ज', 'Manage your profile, business details, and workspace preferences.': 'तुमची प्रोफाइल, व्यवसायाची माहिती आणि कार्यक्षेत्राच्या पसंती व्यवस्थापित करा.',
  'Profile': 'प्रोफाइल', 'Business information': 'व्यवसायाची माहिती', 'Preferences': 'पसंती',
  'AI service status': 'AI सेवेची स्थिती', 'System information': 'प्रणालीची माहिती',
  'Name *': 'नाव *', 'Email': 'ईमेल', 'Your email address': 'तुमचा ईमेल पत्ता', 'Designation': 'पद',
  'Company name *': 'कंपनीचे नाव *', 'Address': 'पत्ता', 'Contact information': 'संपर्क माहिती', 'Not supplied': 'दिलेली नाही',
  'Default unit': 'मोजमापाचे पूर्वनियोजित एकक', 'Date format': 'तारखेचे स्वरूप', 'Preferred table page size': 'तक्त्यातील पसंतीच्या नोंदी',
  'Language': 'भाषा', 'English': 'इंग्रजी', 'Marathi': 'मराठी',
  'Notification preference': 'सूचनांची पसंती', 'Presentation preferences are preview settings only. Tables currently display eight rows per page.': 'या पसंती फक्त या सत्रासाठी आहेत. तक्त्यात सध्या प्रत्येक पानावर आठ नोंदी दिसतात.',
  'Language applies to translated workspace labels for this demo session.': 'या डेमो सत्रात भाषांतरित कार्यक्षेत्र लेबलांना निवडलेली भाषा लागू होईल.',
  'Save changes': 'बदल जतन करा', 'Settings saved for this demo session': 'या डेमो सत्रासाठी सेटिंग्ज जतन केल्या',
  'Total chemicals tracked': 'नोंदवलेली एकूण रसायने', 'Across your sample inventory': 'नमुना साठ्यातील नोंदी',
  'Total recorded stock · kilograms': 'एकूण नोंदवलेला साठा · किलोग्रॅम', 'Production batches': 'उत्पादन बॅच',
  'Documents pending review': 'पडताळणीसाठी प्रलंबित कागदपत्रे', 'Low-stock alerts': 'कमी साठ्याच्या सूचना',
  'Across your sample inventory': 'नमुना साठ्यातील नोंदी', 'Recorded this month': 'या महिन्यात नोंदवलेले',
  'Awaiting your verification': 'तुमच्या पडताळणीची प्रतीक्षा', 'Requires attention': 'लक्ष देणे आवश्यक',
  'Across your sample inventory': 'नमुना साठ्यातील नोंदी', 'Across your sample inventory': 'नमुना साठ्यातील नोंदी',
  'All sample production batches': 'सर्व नमुना उत्पादन बॅच', 'Recent activity': 'अलीकडील कामकाज',
  'The latest updates across your workspace': 'कार्यक्षेत्रातील अलीकडील अद्यतने',
  'A few things that need your review': 'तुमच्या तपासणीसाठी काही गोष्टी', 'Just now': 'आत्ताच', 'ago': 'तासांपूर्वी',
  'Chart date range': 'आलेखाचा कालावधी', 'View production': 'उत्पादन पहा',
  'Welcome back': 'पुन्हा स्वागत आहे', 'Thursday, 15 October 2026': 'गुरुवार, १५ ऑक्टोबर २०२६',
  'New production batch': 'नवीन उत्पादन बॅच', 'Upload document': 'कागदपत्र अपलोड करा',
  'Quick actions': 'जलद कृती', 'Add chemical': 'रसायन जोडा', 'Stock movement': 'साठा हालचाल',
  'Create batch': 'बॅच तयार करा', 'Ask AI assistant': 'AI सहाय्यकाला विचारा', 'View reports': 'अहवाल पहा',
  'Profile': 'प्रोफाइल', 'Business information': 'व्यवसायाची माहिती', 'Preferences': 'पसंती',
  'AI service status': 'AI सेवेची स्थिती', 'System information': 'प्रणालीची माहिती',
  'Manage your profile, business details, and workspace preferences.': 'तुमची प्रोफाइल, व्यवसायाची माहिती आणि कार्यक्षेत्राच्या पसंती व्यवस्थापित करा.',
  'Date format': 'तारखेचे स्वरूप', 'Preferred table page size': 'तक्त्यातील पसंतीच्या नोंदी',
  'DD MMM YYYY': 'DD MMM YYYY', 'All categories': 'सर्व वर्ग', 'All statuses': 'सर्व स्थिती',
  'Chemicals tracked': 'नोंदवलेली रसायने', 'Stock entries': 'साठा नोंदी', 'Low-stock items': 'कमी साठ्याच्या वस्तू',
  'Stock movements': 'साठा हालचाली', 'All documents': 'सर्व कागदपत्रे', 'Pending processing': 'प्रक्रियेच्या प्रतीक्षेत',
  'Needs review': 'तपासणी आवश्यक', 'Verified documents': 'पडताळलेली कागदपत्रे',
  'Chemical inventory': 'रसायनांचा साठा', 'Production batches': 'उत्पादन बॅच',
  'Document library': 'कागदपत्र संग्रह', 'Workspace activity': 'कार्यक्षेत्रातील कामकाज',
  'Reports & Analytics': 'अहवाल आणि विश्लेषण', 'Chemical name *': 'रसायनाचे नाव *',
  'Save batch': 'बॅच जतन करा', 'New batch': 'नवीन बॅच', 'Print report': 'अहवाल छापा', 'Export CSV': 'CSV निर्यात करा',
  'Settings': 'सेटिंग्ज', 'Notification preference': 'सूचनांची पसंती',
  'Demo responses only': 'फक्त डेमो उत्तरे', 'Not connected · Manual review': 'जोडलेले नाही · हाताने तपासणी',
  'Not available': 'उपलब्ध नाही', 'Frontend demo': 'फ्रंटएंड डेमो', 'Not connected': 'जोडलेले नाही',
  'Temporary session memory': 'सत्रापुरती तात्पुरती स्मृती', 'Authentication': 'प्रमाणीकरण', 'Frontend environment': 'फ्रंटएंड वातावरण',
  'No live services, API keys, or database are connected to this demonstration.': 'या डेमोमध्ये प्रत्यक्ष सेवा, API की किंवा डेटाबेस जोडलेला नाही.',
  'Chemical name *': 'रसायनाचे नाव *', 'Chemical code *': 'रसायनाचा कोड *', 'Category *': 'वर्ग *',
  'Unit of measurement': 'मोजमापाचे एकक', 'Current / opening quantity *': 'सध्याचे / सुरुवातीचे प्रमाण *',
  'Minimum stock threshold *': 'किमान साठा मर्यादा *', 'Storage location *': 'साठवणुकीचे ठिकाण *', 'Description': 'वर्णन',
  'Cancel': 'रद्द करा', 'Save chemical': 'रसायन जतन करा', 'Save batch': 'बॅच जतन करा', 'Record movement': 'हालचाल नोंदवा',
  'Search records…': 'नोंदी शोधा…', 'No records match your filters.': 'तुमच्या फिल्टरशी जुळणाऱ्या नोंदी नाहीत.',
  'No records found': 'नोंदी सापडल्या नाहीत', 'Previous page': 'मागील पान', 'Next page': 'पुढील पान',
  'In stock': 'साठ्यात उपलब्ध', 'Low stock': 'कमी साठा', 'Out of stock': 'साठा संपला',
  'Verified': 'पडताळले', 'Needs review': 'तपासणी आवश्यक', 'Pending processing': 'प्रक्रियेच्या प्रतीक्षेत',
  'Processing failed': 'प्रक्रिया अयशस्वी', 'Processing': 'प्रक्रिया सुरू', 'Cancelled': 'रद्द',
];

const marathi: Record<string, string> = Object.fromEntries(translations);

export function translate(text: string, language: Language): string {
  return language === 'Marathi' ? marathi[text] ?? text : text;
}

const LocaleContext = createContext<{ language: Language; setLanguage: (language: Language) => void } | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('English');
  return <LocaleContext.Provider value={{ language, setLanguage }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const locale = useContext(LocaleContext);
  if (!locale) throw new Error('LocaleProvider is required');
  return { ...locale, t: (text: string) => translate(text, locale.language) };
}