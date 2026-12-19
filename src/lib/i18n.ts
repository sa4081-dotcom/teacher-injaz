import { Gender, SectionDefinition } from '../types/portfolio';

export const DEVELOPER_INFO = {
  name: 'سليمان المحمودي',
  email: 'sa4081@gmail.com',
  mailto: 'mailto:sa4081@gmail.com',
  footerText: 'تطوير: سليمان المحمودي | sa4081@gmail.com',
  coverCreditText: 'إعداد وتطوير: سليمان المحمودي',
} as const;

export interface AppLabels {
  appTitle: string;
  teacherWord: string;
  teacherDefinite: string;
  teacherData: string;
  teacherSignature: string;
  principalApproval: string;
  switchRoleShort: string;
  switchRoleTitle: string;
  welcomeQuestion: string;
  welcomeSubtitle: string;
  maleButton: string;
  maleButtonDesc: string;
  femaleButton: string;
  femaleButtonDesc: string;
  dashboardTitle: string;
  dashboardHeroPhrase: string;
  dashboardGreeting: string;
  statsCertificates: string;
  statsLessons: string;
  statsActivities: string;
  statsCompletion: string;
  trainingHoursLabel: string;
  progressTitle: string;
  progressSubtitle: (completed: number, total: number) => string;
  quickAdd: string;
  printFull: string;
  printSection: string;
  printCover: string;
  exportData: string;
  importData: string;
  addNew: string;
  edit: string;
  delete: string;
  save: string;
  saveChanges: string;
  cancel: string;
  close: string;
  confirmDeleteTitle: string;
  confirmDeleteBody: string;
  confirmDeleteButton: string;
  confirmImportTitle: string;
  confirmImportBody: string;
  confirmImportButton: string;
  searchPlaceholder: string;
  allSubjects: string;
  allDates: string;
  resetFilters: string;
  noSearchResults: string;
  noSearchResultsDesc: string;
  uploadImage: string;
  changeImage: string;
  removeImage: string;
  imageHint: string;
  autoSavedLabel: string;
  sectionsIndexTitle: string;
  sectionsIndexDesc: string;
  sectionCompleted: string;
  sectionNeedsData: string;
  recordsCount: (n: number) => string;
  nameLabel: string;
  subjectLabel: string;
  schoolLabel: string;
  officeLabel: string;
  yearLabel: string;
  visionLabel: string;
  principalLabel: string;
  coverPreviewBadge: string;
  coverFormTitle: string;
  coverFormDesc: string;
  coverGreetingLine: string;
  tocTitle: string;
  closingSignatureTitle: string;
  closingDateLabel: string;
  fullNameFallback: string;
  schoolFallback: string;
  subjectFallback: string;
  officeFallback: string;
  yearFallback: string;
  profileCardTitle: string;
  profileCardDesc: string;
  visionCoreCardTitle: string;
  visionCoreCardDesc: string;
  employeeIdLabel: string;
  degreeLabel: string;
  qualificationLabel: string;
  experienceLabel: string;
  emailLabel: string;
  phoneLabel: string;
  bioLabel: string;
  missionLabel: string;
  valuesLabel: string;
  avgSuccessLabel: string;
  totalStudentsLabel: string;
  quickAddTitle: string;
  quickAddSubtitle: string;
  roleSwitchedToast: string;
  savedToast: string;
  addedToast: string;
  updatedToast: string;
  deletedToast: string;
  exportedToast: string;
  importedToast: string;
  importErrorToast: string;
  imageErrorToast: string;
  storageFullToast: string;
  preparedBy: string;
  viewFullImage: string;
  itemsShown: (shown: number, total: number) => string;
  noFileDataWarning: string;
  teacherEmailLabel: string;
  aboutNavTitle: string;
  aboutPageSubtitle: string;
  privacyNoticeShort: string;
  privacyCardTitle: string;
  privacyCardBody: string;
  offlineCardTitle: string;
  offlineCardBody: string;
  backupCardTitle: string;
  backupCardBody: string;
  developerCardTitle: string;
  developerNameLabel: string;
  developerEmailLabel: string;
  developerNote: string;
  installAppLabel: string;
  offlineModeNotice: string;
  emptyDashboardPrompt: string;
}

export function getLabels(gender: Gender): AppLabels {
  const isFemale = gender === 'female';

  return {
    appTitle: isFemale ? 'ملف إنجاز المعلمة' : 'ملف إنجاز المعلم',
    teacherWord: isFemale ? 'معلمة' : 'معلم',
    teacherDefinite: isFemale ? 'المعلمة' : 'المعلم',
    teacherData: isFemale ? 'بيانات المعلمة' : 'بيانات المعلم',
    teacherSignature: isFemale ? 'توقيع المعلمة' : 'توقيع المعلم',
    principalApproval: isFemale ? 'اعتماد مديرة المدرسة' : 'اعتماد مدير المدرسة',
    switchRoleShort: isFemale ? 'تبديل إلى معلم' : 'تبديل إلى معلمة',
    switchRoleTitle: isFemale ? 'التبديل إلى نسخة المعلم' : 'التبديل إلى نسخة المعلمة',
    welcomeQuestion: 'هل أنت معلم أم معلمة؟',
    welcomeSubtitle:
      'اختر صفتك المهنية ليتم تخصيص كافة العناوين والنماذج والتوقيعات تلقائيًا في كامل الملف، مع إمكانية التبديل في أي وقت.',
    maleButton: 'معلم',
    maleButtonDesc: 'ملف إنجاز المعلم · بيانات المعلم · توقيع المعلم',
    femaleButton: 'معلمة',
    femaleButtonDesc: 'ملف إنجاز المعلمة · بيانات المعلمة · توقيع المعلمة',
    dashboardTitle: 'لوحة المتابعة والإنجاز',
    dashboardHeroPhrase: isFemale
      ? 'صانعة أثرٍ ومُلهمةُ أجيالٍ — توثيقٌ مهنيٌّ يليق بمسيرة العطاء التربوي'
      : 'صانع أثرٍ ومُلهمُ أجيالٍ — توثيقٌ مهنيٌّ يليق بمسيرة العطاء التربوي',
    dashboardGreeting: isFemale
      ? 'أهلًا بكِ في منصتكِ المهنية الموحّدة'
      : 'أهلًا بك في منصتك المهنية الموحّدة',
    statsCertificates: 'عدد الشهادات والدورات',
    statsLessons: 'عدد الدروس المحضّرة',
    statsActivities: 'عدد الأنشطة والأعمال',
    statsCompletion: 'نسبة اكتمال الملف',
    trainingHoursLabel: 'إجمالي ساعات التدريب',
    progressTitle: 'مؤشر اكتمال ملف الإنجاز',
    progressSubtitle: (completed, total) =>
      `تم توثيق ${completed} من أصل ${total} قسمًا رئيسيًا في الملف`,
    quickAdd: 'إضافة سريعة',
    printFull: 'طباعة الملف كاملًا',
    printSection: 'طباعة هذا القسم',
    printCover: 'طباعة الغلاف',
    exportData: 'تصدير البيانات',
    importData: 'استيراد البيانات',
    addNew: 'إضافة جديد',
    edit: 'تعديل',
    delete: 'حذف',
    save: 'حفظ',
    saveChanges: 'حفظ التغييرات',
    cancel: 'إلغاء',
    close: 'إغلاق',
    confirmDeleteTitle: isFemale ? 'هل أنتِ متأكدة من الحذف؟' : 'هل أنت متأكد من الحذف؟',
    confirmDeleteBody: isFemale
      ? 'سيتم حذف هذا السجل نهائيًا من ملف إنجاز المعلمة ولا يمكن التراجع بعد التأكيد.'
      : 'سيتم حذف هذا السجل نهائيًا من ملف إنجاز المعلم ولا يمكن التراجع بعد التأكيد.',
    confirmDeleteButton: 'نعم، تأكيد الحذف',
    confirmImportTitle: 'تأكيد استيراد البيانات',
    confirmImportBody: isFemale
      ? 'سيتم استبدال بيانات ملف إنجاز المعلمة الحالية بالبيانات الموجودة في ملف النسخة الاحتياطية المختار. يُنصح بتصدير نسخة حالية قبل المتابعة.'
      : 'سيتم استبدال بيانات ملف إنجاز المعلم الحالية بالبيانات الموجودة في ملف النسخة الاحتياطية المختار. يُنصح بتصدير نسخة حالية قبل المتابعة.',
    confirmImportButton: 'استبدال واستيراد الآن',
    searchPlaceholder: 'ابحث في عنوان السجل أو التفاصيل...',
    allSubjects: 'جميع المواد والمجالات',
    allDates: 'تاريخ محدد',
    resetFilters: 'مسح التصفية',
    noSearchResults: 'لا توجد نتائج مطابقة',
    noSearchResultsDesc: isFemale
      ? 'جرّبي تعديل كلمات البحث أو مسح عوامل التصفية لعرض جميع السجلات.'
      : 'جرّب تعديل كلمات البحث أو مسح عوامل التصفية لعرض جميع السجلات.',
    uploadImage: 'رفع صورة من الجهاز',
    changeImage: 'تغيير الصورة',
    removeImage: 'إزالة الصورة',
    imageHint: 'يتم ضغط الصورة تلقائيًا وحفظها داخل الملف دون الحاجة لخادم خارجي.',
    autoSavedLabel: 'حفظ تلقائي محلي',
    sectionsIndexTitle: 'فهرس أقسام ملف الإنجاز',
    sectionsIndexDesc: isFemale
      ? 'انتقلي مباشرة إلى أي قسم لتوثيق الشواهد أو تحديث بيانات المعلمة.'
      : 'انتقل مباشرة إلى أي قسم لتوثيق الشواهد أو تحديث بيانات المعلم.',
    sectionCompleted: 'موثّق',
    sectionNeedsData: 'بانتظار الإضافة',
    recordsCount: (n) => {
      if (n === 0) return 'لا توجد سجلات';
      if (n === 1) return 'سجل واحد';
      if (n === 2) return 'سجلان';
      if (n <= 10) return `${n} سجلات`;
      return `${n} سجلًا`;
    },
    nameLabel: isFemale ? 'اسم المعلمة' : 'اسم المعلم',
    subjectLabel: 'المادة / التخصص',
    schoolLabel: 'المدرسة',
    officeLabel: 'مكتب التعليم / الإدارة',
    yearLabel: 'العام الدراسي',
    visionLabel: isFemale ? 'رؤية المعلمة' : 'رؤية المعلم',
    principalLabel: isFemale ? 'اسم مديرة المدرسة' : 'اسم مدير المدرسة',
    coverPreviewBadge: 'معاينة الغلاف للطباعة (صفحة واحدة A4)',
    coverFormTitle: isFemale ? 'بيانات غلاف ملف المعلمة' : 'بيانات غلاف ملف المعلم',
    coverFormDesc: isFemale
      ? 'حدّثي البيانات الأساسية ليظهر الغلاف جاهزًا للطباعة الفاخرة في صفحة واحدة مستقلّة.'
      : 'حدّث البيانات الأساسية ليظهر الغلاف جاهزًا للطباعة الفاخرة في صفحة واحدة مستقلّة.',
    coverGreetingLine: isFemale
      ? 'ملف إنجاز وتوثيق مهني خاص بالمعلمة'
      : 'ملف إنجاز وتوثيق مهني خاص بالمعلم',
    tocTitle: 'فهرس المحتويات',
    closingSignatureTitle: 'الاعتماد والتوقيعات الرسمية',
    closingDateLabel: 'التاريخ',
    fullNameFallback: isFemale ? 'اسم المعلمة' : 'اسم المعلم',
    schoolFallback: 'المدرسة',
    subjectFallback: 'التخصص',
    officeFallback: 'مكتب التعليم',
    yearFallback: 'العام الدراسي',
    profileCardTitle: isFemale ? 'بيانات المعلمة الأساسية' : 'بيانات المعلم الأساسية',
    profileCardDesc: isFemale
      ? 'البطاقة التعريفية الرسمية ومعلومات التواصل والخبرة المهنية للمعلمة.'
      : 'البطاقة التعريفية الرسمية ومعلومات التواصل والخبرة المهنية للمعلم.',
    visionCoreCardTitle: isFemale
      ? 'الرؤية والرسالة والقيم المهنية'
      : 'الرؤية والرسالة والقيم المهنية',
    visionCoreCardDesc: 'المنطلقات التربوية الأساسية التي توجّه الأداء التعليمي والمهني.',
    employeeIdLabel: 'الرقم الوظيفي',
    degreeLabel: 'الدرجة العلمية / الرتبة',
    qualificationLabel: 'المؤهل العلمي والتخصص',
    experienceLabel: 'سنوات الخبرة',
    emailLabel: 'البريد الإلكتروني',
    phoneLabel: 'رقم التواصل',
    bioLabel: isFemale ? 'النبذة المهنية عن المعلمة' : 'النبذة المهنية عن المعلم',
    missionLabel: 'الرسالة',
    valuesLabel: 'القيم المهنية',
    avgSuccessLabel: 'متوسط نسبة النجاح',
    totalStudentsLabel: 'إجمالي الطلبة المقوَّمين',
    quickAddTitle: 'إضافة سريعة إلى الملف',
    quickAddSubtitle: isFemale
      ? 'اختاري القسم المطلوب لفتح نموذج الإضافة فورًا.'
      : 'اختر القسم المطلوب لفتح نموذج الإضافة فورًا.',
    roleSwitchedToast: isFemale
      ? 'تم تحويل كافة نصوص الملف إلى صيغة المعلمة'
      : 'تم تحويل كافة نصوص الملف إلى صيغة المعلم',
    savedToast: 'تم الحفظ تلقائيًا في المتصفح',
    addedToast: 'تمت إضافة السجل بنجاح',
    updatedToast: 'تم تحديث السجل بنجاح',
    deletedToast: 'تم حذف السجل بنجاح',
    exportedToast: 'تم تصدير نسخة احتياطية بصيغة JSON',
    importedToast: 'تم استيراد واستعادة البيانات بنجاح',
    importErrorToast: isFemale
      ? 'تعذّر قراءة الملف. تأكدي من أنه ملف JSON صالح ومصدَّر من هذا التطبيق.'
      : 'تعذّر قراءة الملف. تأكد من أنه ملف JSON صالح ومصدَّر من هذا التطبيق.',
    imageErrorToast: isFemale
      ? 'تعذّرت معالجة الصورة المختارة. جرّبي صورة أخرى بصيغة JPG أو PNG.'
      : 'تعذّرت معالجة الصورة المختارة. جرّب صورة أخرى بصيغة JPG أو PNG.',
    storageFullToast: isFemale
      ? 'مساحة التخزين المحلية ممتلئة تقريبًا. حاولي إزالة بعض الصور الكبيرة أو تصدير نسخة احتياطية.'
      : 'مساحة التخزين المحلية ممتلئة تقريبًا. حاول إزالة بعض الصور الكبيرة أو تصدير نسخة احتياطية.',
    preparedBy: isFemale ? 'إعداد المعلمة' : 'إعداد المعلم',
    viewFullImage: 'عرض الصورة بالحجم الكامل',
    itemsShown: (shown, total) =>
      shown === total ? `عرض ${total} سجل` : `عرض ${shown} من ${total} سجل`,
    noFileDataWarning: 'لم يتم إدخال بيانات بعد',
    teacherEmailLabel: isFemale ? 'البريد الإلكتروني للمعلمة' : 'البريد الإلكتروني للمعلم',
    aboutNavTitle: 'حول التطبيق',
    aboutPageSubtitle: isFemale
      ? 'معلومات الخصوصية، الحفظ المحلي على الجهاز، وبيانات مطوّر التطبيق.'
      : 'معلومات الخصوصية، الحفظ المحلي على الجهاز، وبيانات مطوّر التطبيق.',
    privacyNoticeShort: 'جميع بياناتك محفوظة محليًا على جهازك فقط ولا تُشارك مع أي جهة.',
    privacyCardTitle: 'خصوصية وعزل كامل للبيانات',
    privacyCardBody: isFemale
      ? 'يُحفظ ملف إنجاز المعلمة بالكامل داخل ذاكرة هذا الجهاز فقط (localStorage). عند فتح نفس الرابط من جهاز آخر، يظهر ملف فارغ مستقل تمامًا ولا يمكن لأي شخص الاطلاع على بياناتكِ أو البحث فيها.'
      : 'يُحفظ ملف إنجاز المعلم بالكامل داخل ذاكرة هذا الجهاز فقط (localStorage). عند فتح نفس الرابط من جهاز آخر، يظهر ملف فارغ مستقل تمامًا ولا يمكن لأي شخص الاطلاع على بياناتك أو البحث فيها.',
    offlineCardTitle: 'يعمل دون إنترنت بعد الفتح الأول',
    offlineCardBody:
      'تم تفعيل التخزين المؤقت للتطبيق ليعمل بكفاءة كاملة دون اتصال بالإنترنت بعد الزيارة الأولى، ويمكن تثبيته على الشاشة الرئيسية للجوال أو سطح المكتب.',
    backupCardTitle: 'نقل الملف بين الأجهزة (تصدير واستيراد)',
    backupCardBody: isFemale
      ? 'بما أن البيانات محفوظة على جهازكِ فقط، يمكنكِ تصدير ملف النسخة الاحتياطية بصيغة JSON واستيراده في جهاز جديد لاستعادة ملفكِ بالكامل. الاستيراد يستبدل بيانات جهازكِ الحالي فقط.'
      : 'بما أن البيانات محفوظة على جهازك فقط، يمكنك تصدير ملف النسخة الاحتياطية بصيغة JSON واستيراده في جهاز جديد لاستعادة ملفك بالكامل. الاستيراد يستبدل بيانات جهازك الحالي فقط.',
    developerCardTitle: 'بيانات المطوّر',
    developerNameLabel: 'المطوّر',
    developerEmailLabel: 'البريد الإلكتروني للتواصل',
    developerNote: isFemale
      ? 'تم تطوير التطبيق لخدمة المعلمين والمعلمات بصورة مجانية وموحّدة. حقول اسم المعلمة وبريدها تبقى فارغة لتعبئتها ببياناتكِ الشخصية.'
      : 'تم تطوير التطبيق لخدمة المعلمين والمعلمات بصورة مجانية وموحّدة. حقول اسم المعلم وبريده تبقى فارغة لتعبئتها ببياناتك الشخصية.',
    installAppLabel: 'تثبيت التطبيق',
    offlineModeNotice: 'وضع عدم الاتصال — جميع بياناتك محفوظة محليًا',
    emptyDashboardPrompt: isFemale
      ? 'ملفكِ فارغ وجاهز للتعبئة — ابدئي بإدخال بيانات الغلاف أو إضافة أول سجل في الأقسام.'
      : 'ملفك فارغ وجاهز للتعبئة — ابدأ بإدخال بيانات الغلاف أو إضافة أول سجل في الأقسام.',
  };
}

export function getSectionDefinitions(gender: Gender): SectionDefinition[] {
  const isFemale = gender === 'female';
  const teacherDef = isFemale ? 'المعلمة' : 'المعلم';

  return [
    {
      id: 'cover',
      number: '01',
      title: 'الغلاف',
      shortTitle: 'الغلاف',
      subtitle: isFemale
        ? 'واجهة ملف إنجاز المعلمة المصممة للطباعة في صفحة واحدة فقط.'
        : 'واجهة ملف إنجاز المعلم المصممة للطباعة في صفحة واحدة فقط.',
      emptyTitle: 'لم تكتمل بيانات الغلاف',
      emptyDescription: isFemale
        ? 'أدخلي الاسم والمادة والمدرسة ليظهر الغلاف الرسمي جاهزًا للطباعة.'
        : 'أدخل الاسم والمادة والمدرسة ليظهر الغلاف الرسمي جاهزًا للطباعة.',
      addButtonLabel: 'تحديث الغلاف',
      fields: [],
    },
    {
      id: 'profile',
      number: '02',
      title: isFemale
        ? 'البيانات الشخصية والسيرة الذاتية للمعلمة'
        : 'البيانات الشخصية والسيرة الذاتية للمعلم',
      shortTitle: isFemale ? 'بيانات المعلمة والسيرة' : 'بيانات المعلم والسيرة',
      subtitle: `توثيق ${isFemale ? 'بيانات المعلمة' : 'بيانات المعلم'}، المؤهلات العلمية، الخبرات التدريسية، والمهام القيادية.`,
      emptyTitle: 'لا توجد مؤهلات أو خبرات مضافة',
      emptyDescription: isFemale
        ? 'أضيفي المؤهلات العلمية والخبرات المهنية لاستكمال السيرة الذاتية للمعلمة.'
        : 'أضف المؤهلات العلمية والخبرات المهنية لاستكمال السيرة الذاتية للمعلم.',
      addButtonLabel: 'إضافة مؤهل أو خبرة',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'العنوان / المسمى', placeholder: 'مثال: بكالوريوس تربية رياضيات', type: 'text', required: true, fullWidth: true },
        {
          key: 'category',
          label: 'نوع السجل',
          type: 'select',
          options: ['مؤهل علمي', 'خبرة عملية', 'عضوية أو لجنة', 'مهمة إشرافية', 'مهارة مهنية'],
          required: true,
        },
        { key: 'subject', label: 'المجال / التخصص', placeholder: 'مثال: الرياضيات', type: 'text' },
        { key: 'issuingBody', label: 'الجهة / المؤسسة', placeholder: 'مثال: جامعة الملك سعود', type: 'text' },
        { key: 'date', label: 'التاريخ', type: 'date' },
        { key: 'description', label: 'التفاصيل والإنجازات', placeholder: 'اكتب وصفًا موجزًا للمؤهل أو المهام المنجزة...', type: 'textarea', fullWidth: true },
        { key: 'image', label: 'مرفق صورة (اختياري)', type: 'image', fullWidth: true },
      ],
    },
    {
      id: 'vision',
      number: '03',
      title: 'الرؤية والرسالة والأهداف',
      shortTitle: 'الرؤية والأهداف',
      subtitle: `تحديد الرؤية التربوية والرسالة والأهداف الاستراتيجية ${isFemale ? 'للمعلمة' : 'للمعلم'} خلال العام الدراسي.`,
      emptyTitle: 'لا توجد أهداف مضافة بعد',
      emptyDescription: isFemale
        ? 'أضيفي أهدافكِ التربوية ومؤشرات تحققها لتوثيق التخطيط المهني.'
        : 'أضف أهدافك التربوية ومؤشرات تحققها لتوثيق التخطيط المهني.',
      addButtonLabel: 'إضافة هدف جديد',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'عنوان الهدف', placeholder: 'مثال: رفع نواتج التعلم في مهارات التفكير العليا', type: 'text', required: true, fullWidth: true },
        {
          key: 'category',
          label: 'التصنيف',
          type: 'select',
          options: ['هدف تعليمي', 'هدف مهني', 'قيمة تربوية', 'رؤية تطويرية', 'رسالة صفية'],
          required: true,
        },
        { key: 'subject', label: 'المادة / المجال', placeholder: 'عام أو اسم المادة', type: 'text' },
        { key: 'date', label: 'التاريخ المستهدف', type: 'date' },
        {
          key: 'status',
          label: 'حالة التحقق',
          type: 'select',
          options: ['قيد التنفيذ', 'مكتمل', 'مخطط له'],
        },
        { key: 'description', label: 'وصف الهدف', placeholder: 'وضّح نطاق الهدف وأثره المتوقع...', type: 'textarea', fullWidth: true },
        { key: 'outcomes', label: 'مؤشر التحقق والقياس', placeholder: 'مثال: تحسّن متوسط نتائج الطلبة بنسبة 15%', type: 'textarea', fullWidth: true },
      ],
    },
    {
      id: 'plans',
      number: '04',
      title: 'الخطط السنوية والفصلية',
      shortTitle: 'الخطط السنوية والفصلية',
      subtitle: 'توزيع المقررات الدراسية، الخطط الفصلية والسنوية، والخطط العلاجية والإثرائية.',
      emptyTitle: 'لا توجد خطط مضافة بعد',
      emptyDescription: isFemale
        ? 'ابدئي بإضافة الخطة السنوية أو الفصلية لتوثيق جاهزيتكِ الدراسية.'
        : 'ابدأ بإضافة الخطة السنوية أو الفصلية لتوثيق جاهزيتك الدراسية.',
      addButtonLabel: 'إضافة خطة جديدة',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'عنوان الخطة', placeholder: 'مثال: خطة توزيع المنهج للفصل الدراسي الأول', type: 'text', required: true, fullWidth: true },
        {
          key: 'category',
          label: 'نوع الخطة',
          type: 'select',
          options: ['خطة سنوية', 'خطة فصلية', 'خطة علاجية', 'خطة إثرائية', 'خطة نشاط'],
          required: true,
        },
        { key: 'subject', label: 'المادة', placeholder: 'مثال: العلوم', type: 'text' },
        {
          key: 'semester',
          label: 'الفصل الدراسي',
          type: 'select',
          options: ['الفصل الأول', 'الفصل الثاني', 'الفصل الثالث', 'طوال العام'],
        },
        { key: 'date', label: 'تاريخ الإعداد', type: 'date' },
        {
          key: 'status',
          label: 'حالة التنفيذ',
          type: 'select',
          options: ['مكتملة', 'قيد التنفيذ', 'مخطط لها'],
        },
        { key: 'description', label: 'ملخص الأهداف ومحتوى الخطة', placeholder: 'اذكر المحاور الرئيسية للخطة وجدولها الزمني...', type: 'textarea', fullWidth: true },
        { key: 'image', label: 'صورة الخطة أو المرفق (اختياري)', type: 'image', fullWidth: true },
      ],
    },
    {
      id: 'lessons',
      number: '05',
      title: 'تحضير الدروس',
      shortTitle: 'تحضير الدروس',
      subtitle: 'نماذج التحضير الذكي للدروس متضمنة الأهداف والاستراتيجيات والوسائل والتقويم.',
      emptyTitle: 'لا توجد تحضيرات دروس بعد',
      emptyDescription: isFemale
        ? 'وثّقي دروسكِ النموذجية مع الأهداف والاستراتيجيات وأساليب التقويم.'
        : 'وثّق دروسك النموذجية مع الأهداف والاستراتيجيات وأساليب التقويم.',
      addButtonLabel: 'إضافة تحضير درس',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'عنوان الدرس', placeholder: 'مثال: خصائص الأعداد الحقيقية', type: 'text', required: true, fullWidth: true },
        { key: 'subject', label: 'المادة', placeholder: 'مثال: الرياضيات', type: 'text', required: true },
        { key: 'grade', label: 'الصف / الشعبة', placeholder: 'مثال: الصف الثاني متوسط', type: 'text' },
        { key: 'date', label: 'تاريخ الدرس', type: 'date' },
        { key: 'objectives', label: 'الأهداف التعليمية', placeholder: 'اكتب نواتج التعلم المستهدفة من الدرس...', type: 'textarea', required: true, fullWidth: true },
        { key: 'strategy', label: 'الاستراتيجية المستخدمة', placeholder: 'مثال: التعلم التعاوني، الصف المقلوب، العصف الذهني', type: 'text', fullWidth: true },
        { key: 'tools', label: 'الوسائل والأدوات', placeholder: 'مثال: السبورة التفاعلية، بطاقات العمل، عروض مرئية', type: 'text', fullWidth: true },
        { key: 'assessment', label: 'أساليب التقويم', placeholder: 'مثال: بطاقة خروج، تقويم ختامي رقمي، ملاحظة صفية', type: 'textarea', fullWidth: true },
        { key: 'image', label: 'صورة سبورة أو نشاط الدرس (اختياري)', type: 'image', fullWidth: true },
      ],
    },
    {
      id: 'certificates',
      number: '06',
      title: 'الشهادات والدورات التدريبية',
      shortTitle: 'الشهادات والدورات',
      subtitle: `توثيق مسيرة التطوير المهني ${isFemale ? 'للمعلمة' : 'للمعلم'} وحفظ صور الشهادات المعتمدة وساعات التدريب.`,
      emptyTitle: 'لا توجد شهادات أو دورات مسجلة',
      emptyDescription: isFemale
        ? 'أضيفي الدورات التدريبية والشهادات مع صورها لإبراز النمو المهني.'
        : 'أضف الدورات التدريبية والشهادات مع صورها لإبراز النمو المهني.',
      addButtonLabel: 'إضافة شهادة أو دورة',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'اسم الدورة / الشهادة', placeholder: 'مثال: استراتيجيات التعليم النشط الحديثة', type: 'text', required: true, fullWidth: true },
        { key: 'provider', label: 'الجهة المنظمة', placeholder: 'مثال: المعهد الوطني للتطوير المهني التعليمي', type: 'text', required: true },
        { key: 'date', label: 'تاريخ الشهادة', type: 'date' },
        { key: 'hours', label: 'عدد الساعات التدريبية', placeholder: 'مثال: 15', type: 'number', min: 0, max: 1000 },
        { key: 'subject', label: 'المجال / المادة', placeholder: 'مثال: طرائق التدريس أو التخصص', type: 'text' },
        { key: 'notes', label: 'أبرز المهارات المكتسبة', placeholder: 'كيف تم توظيف محتوى الدورة داخل الصف؟', type: 'textarea', fullWidth: true },
        { key: 'image', label: 'صورة الشهادة', type: 'image', fullWidth: true },
      ],
    },
    {
      id: 'activities',
      number: '07',
      title: 'أعمال الطلبة والأنشطة',
      shortTitle: 'أعمال الطلبة والأنشطة',
      subtitle: 'توثيق المشاريع الصفية واللاصفية، الأنشطة الإثرائية، ومخرجات التعلم المتميزة.',
      emptyTitle: 'لا توجد أنشطة أو أعمال مضافة',
      emptyDescription: isFemale
        ? 'أضيفي الأنشطة التعليمية ونماذج أعمال الطلبة مع الصور الداعمة.'
        : 'أضف الأنشطة التعليمية ونماذج أعمال الطلبة مع الصور الداعمة.',
      addButtonLabel: 'إضافة نشاط أو عمل',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'عنوان النشاط أو العمل', placeholder: 'مثال: مشروع مجسمات الطاقة المتجددة', type: 'text', required: true, fullWidth: true },
        {
          key: 'category',
          label: 'نوع النشاط',
          type: 'select',
          options: ['مشروع طلابي', 'نشاط صفي', 'نشاط لاصفي', 'مسابقة علمية', 'معرض مدرسي', 'بحث تطبيقي'],
        },
        { key: 'subject', label: 'المادة', placeholder: 'مثال: العلوم', type: 'text' },
        { key: 'grade', label: 'الصف / المرحلة', placeholder: 'مثال: الصف السادس الابتدائي', type: 'text' },
        { key: 'date', label: 'تاريخ التنفيذ', type: 'date' },
        { key: 'description', label: 'وصف النشاط', placeholder: 'اشرح فكرة النشاط وخطوات تنفيذه...', type: 'textarea', required: true, fullWidth: true },
        { key: 'outcomes', label: 'أثر النشاط ومخرجاته', placeholder: 'ما المهارات التي اكتسبها الطلبة من هذا النشاط؟', type: 'textarea', fullWidth: true },
        { key: 'image', label: 'صورة العمل أو النشاط', type: 'image', fullWidth: true },
      ],
    },
    {
      id: 'assessments',
      number: '08',
      title: 'التقويم وتحليل النتائج',
      shortTitle: 'التقويم وتحليل النتائج',
      subtitle: 'رصد نتائج الاختبارات التشخيصية والفترية والنهائية وربطها بالخطط العلاجية والإثرائية.',
      emptyTitle: 'لا توجد تحليلات نتائج مضافة',
      emptyDescription: isFemale
        ? 'سجّلي الاختبارات ونسب النجاح والخطط العلاجية لتحسين نواتج التعلم.'
        : 'سجّل الاختبارات ونسب النجاح والخطط العلاجية لتحسين نواتج التعلم.',
      addButtonLabel: 'إضافة تحليل نتيجة',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'اسم الاختبار / أداة التقويم', placeholder: 'مثال: الاختبار التشخيصي للفصل الدراسي الأول', type: 'text', required: true, fullWidth: true },
        { key: 'subject', label: 'المادة', placeholder: 'مثال: اللغة العربية', type: 'text' },
        { key: 'grade', label: 'الصف / الشعبة', placeholder: 'مثال: الصف الأول ثانوي', type: 'text' },
        { key: 'date', label: 'تاريخ الاختبار', type: 'date' },
        { key: 'studentCount', label: 'عدد الطلبة', placeholder: 'مثال: 32', type: 'number', min: 1, max: 500 },
        { key: 'successRate', label: 'نسبة النجاح (%)', placeholder: 'مثال: 94', type: 'number', min: 0, max: 100 },
        { key: 'excellentCount', label: 'عدد المتفوقين / المتقنين', placeholder: 'مثال: 18', type: 'number', min: 0, max: 500 },
        { key: 'remedialPlan', label: 'الخطة العلاجية والإثرائية', placeholder: 'وضّح الإجراءات المتخذة لمعالجة الفاقد ودعم المتفوقين...', type: 'textarea', fullWidth: true },
        { key: 'image', label: 'صورة التحليل أو الرسم البياني (اختياري)', type: 'image', fullWidth: true },
      ],
    },
    {
      id: 'visits',
      number: '09',
      title: 'الزيارات الصفية والإشراف',
      shortTitle: 'الزيارات الصفية والإشراف',
      subtitle: 'توثيق الزيارات الإشرافية والتبادلية والتوصيات التربوية والإجراءات التصحيحية المتخذة.',
      emptyTitle: 'لا توجد زيارات صفية موثّقة',
      emptyDescription: isFemale
        ? 'أضيفي الزيارات الإشرافية أو التبادلية وتوصياتها مع الإجراءات المنفّذة.'
        : 'أضف الزيارات الإشرافية أو التبادلية وتوصياتها مع الإجراءات المنفّذة.',
      addButtonLabel: 'إضافة زيارة صفية',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'عنوان الزيارة / الدرس المزار', placeholder: 'مثال: زيارة إشرافية — درس التفاعل الكيميائي', type: 'text', required: true, fullWidth: true },
        { key: 'date', label: 'تاريخ الزيارة', type: 'date', required: true },
        { key: 'visitor', label: 'الزائر / الجهة الإشرافية', placeholder: isFemale ? 'مثال: المشرفة التربوية أو إدارة المدرسة' : 'مثال: المشرف التربوي أو إدارة المدرسة', type: 'text', required: true },
        {
          key: 'category',
          label: 'نوع الزيارة',
          type: 'select',
          options: ['زيارة إشرافية', 'زيارة إدارة المدرسة', 'زيارة تبادلية', 'ملاحظة صفية', 'درس تطبيقي'],
        },
        { key: 'subject', label: 'المادة', placeholder: 'مثال: الكيمياء', type: 'text' },
        { key: 'strengths', label: 'نقاط القوة المرصودة', placeholder: 'أبرز جوانب التميز التي أُشيد بها...', type: 'textarea', fullWidth: true },
        { key: 'recommendations', label: 'التوصيات والمقترحات', placeholder: 'اكتب التوصيات الواردة في تقرير الزيارة...', type: 'textarea', fullWidth: true },
        { key: 'actionTaken', label: 'الإجراء المتخذ', placeholder: 'كيف تم تنفيذ التوصيات وتفعيلها في الميدان؟', type: 'textarea', fullWidth: true },
        { key: 'image', label: 'صورة التقرير (اختياري)', type: 'image', fullWidth: true },
      ],
    },
    {
      id: 'achievements',
      number: '10',
      title: 'الإنجازات والمبادرات والجوائز',
      shortTitle: 'الإنجازات والجوائز',
      subtitle: `توثيق المبادرات النوعية، الجوائز، خطابات الشكر والتقدير، والأثر التربوي ${isFemale ? 'للمعلمة' : 'للمعلم'}.`,
      emptyTitle: 'لا توجد إنجازات أو مبادرات مسجلة',
      emptyDescription: isFemale
        ? 'أضيفي المبادرات والجوائز وخطابات التقدير لإبراز الأثر المهني.'
        : 'أضف المبادرات والجوائز وخطابات التقدير لإبراز الأثر المهني.',
      addButtonLabel: 'إضافة إنجاز أو جائزة',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'عنوان الإنجاز / المبادرة / الجائزة', placeholder: 'مثال: مبادرة القراءة الذكية للتحسين اللغوي', type: 'text', required: true, fullWidth: true },
        {
          key: 'category',
          label: 'التصنيف',
          type: 'select',
          options: ['مبادرة تربوية', 'جائزة تميز', 'إنجاز مدرسي', 'خطاب شكر وتقدير', 'ورقة عمل أو بحث'],
          required: true,
        },
        { key: 'issuingBody', label: 'الجهة المانحة / المستفيدة', placeholder: 'مثال: إدارة التعليم بالمنطقة', type: 'text' },
        { key: 'subject', label: 'المادة / المجال', placeholder: 'مثال: عام أو التخصص', type: 'text' },
        { key: 'date', label: 'التاريخ', type: 'date' },
        { key: 'description', label: 'الوصف والأثر المحقق', placeholder: 'اذكر تفاصيل المبادرة ونتائجها الملموسة...', type: 'textarea', fullWidth: true },
        { key: 'image', label: 'صورة الجائزة أو الخطاب (اختياري)', type: 'image', fullWidth: true },
      ],
    },
    {
      id: 'communication',
      number: '11',
      title: 'التواصل مع أولياء الأمور',
      shortTitle: 'التواصل مع أولياء الأمور',
      subtitle: 'سجل الشراكة الأسرية، الاجتماعات الدورية، الرسائل التوجيهية، والتغذية الراجعة.',
      emptyTitle: 'لا توجد سجلات تواصل بعد',
      emptyDescription: isFemale
        ? 'وثّقي لقاءات ومراسلات أولياء الأمور لتعزيز الشراكة بين المدرسة والأسرة.'
        : 'وثّق لقاءات ومراسلات أولياء الأمور لتعزيز الشراكة بين المدرسة والأسرة.',
      addButtonLabel: 'إضافة سجل تواصل',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'موضوع التواصل', placeholder: 'مثال: اللقاء الفصلي لمناقشة خطة رفع التحصيل', type: 'text', required: true, fullWidth: true },
        {
          key: 'category',
          label: 'وسيلة التواصل',
          type: 'select',
          options: ['اجتماع حضوري', 'لقاء عن بُعد', 'منصة مدرسية', 'رسالة توجيهية', 'اتصال هاتفي', 'تقرير متابعة'],
          required: true,
        },
        { key: 'subject', label: 'المادة / الصف', placeholder: 'مثال: الصف الخامس', type: 'text' },
        { key: 'date', label: 'التاريخ', type: 'date' },
        { key: 'description', label: 'ملخص التواصل', placeholder: 'اذكر أبرز المحاور التي تمت مناقشتها...', type: 'textarea', fullWidth: true },
        { key: 'feedback', label: 'التغذية الراجعة والنتيجة', placeholder: 'ما الأثر أو التجاوب الذي تحقق بعد التواصل؟', type: 'textarea', fullWidth: true },
        { key: 'image', label: 'صورة إثبات أو دعوة (اختياري)', type: 'image', fullWidth: true },
      ],
    },
    {
      id: 'evidences',
      number: '12',
      title: 'الشواهد',
      shortTitle: 'الشواهد',
      subtitle: 'مستودع الأدلة والشواهد الموثّقة بالصور المرتبطة بمعايير الأداء المهني.',
      emptyTitle: 'لا توجد شواهد موثّقة بعد',
      emptyDescription: isFemale
        ? 'ارفعي صور الشواهد والأدلة المرتبطة بمعايير التقويم والأداء المهني.'
        : 'ارفع صور الشواهد والأدلة المرتبطة بمعايير التقويم والأداء المهني.',
      addButtonLabel: 'إضافة شاهد جديد',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'عنوان الشاهد', placeholder: 'مثال: تفعيل التقنيات الرقمية في بيئة التعلم', type: 'text', required: true, fullWidth: true },
        {
          key: 'category',
          label: 'معيار / مجال الشاهد',
          type: 'select',
          options: [
            'تخطيط التدريس',
            'تنفيذ الدرس واستراتيجياته',
            'تقويم التعلم',
            'البيئة الصفية',
            'التطوير المهني',
            'الشراكة المجتمعية',
            'القيم والسلوك الوظيفي',
          ],
          required: true,
        },
        { key: 'subject', label: 'المادة / المجال', placeholder: 'مثال: عام أو اسم المادة', type: 'text' },
        { key: 'date', label: 'تاريخ التوثيق', type: 'date' },
        { key: 'description', label: 'وصف الشاهد', placeholder: 'اشرح دلالة الشاهد وارتباطه بالمعيار المهني...', type: 'textarea', fullWidth: true },
        { key: 'referenceNote', label: 'ملاحظة أو رمز التوثيق', placeholder: 'مثال: معيار الأداء الرابع — ملف الفصل الأول', type: 'text', fullWidth: true },
        { key: 'image', label: 'صورة الشاهد', type: 'image', fullWidth: true },
      ],
    },
    {
      id: 'reflection',
      number: '13',
      title: 'التأمل والتطوير المهني',
      shortTitle: 'التأمل والتطوير',
      subtitle: `مراجعة ذاتية لممارسات ${teacherDef}، رصد فرص التحسين، وصياغة خطة النمو المستمر.`,
      emptyTitle: 'لا توجد تأملات مهنية بعد',
      emptyDescription: isFemale
        ? 'دوّني تأملاتكِ الذاتية حول الممارسات الصفية وخطط التطوير القادمة.'
        : 'دوّن تأملاتك الذاتية حول الممارسات الصفية وخطط التطوير القادمة.',
      addButtonLabel: 'إضافة تأمل مهني',
      supportsSubjectFilter: true,
      supportsDateFilter: true,
      fields: [
        { key: 'title', label: 'عنوان التأمل / الممارسة المهنية', placeholder: 'مثال: تقويم تجربة التعلم بالمشروعات', type: 'text', required: true, fullWidth: true },
        { key: 'subject', label: 'المجال / المادة', placeholder: 'مثال: تطوير أساليب التقويم', type: 'text' },
        { key: 'date', label: 'التاريخ', type: 'date' },
        { key: 'wentWell', label: 'ما الذي تم بنجاح؟', placeholder: 'الجوانب التي حققت أثرًا إيجابيًا ملحوظًا...', type: 'textarea', fullWidth: true },
        { key: 'challenges', label: 'التحديات وفرص التحسين', placeholder: 'المعوقات التي واجهتها وما يحتاج إلى تطوير...', type: 'textarea', fullWidth: true },
        { key: 'nextPlan', label: 'خطة التطوير القادمة', placeholder: 'الخطوات العملية والدورات المقترحة للفترة القادمة...', type: 'textarea', fullWidth: true },
        { key: 'image', label: 'مرفق صورة (اختياري)', type: 'image', fullWidth: true },
      ],
    },
  ];
}
