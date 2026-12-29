// Masar Student Workspace — Application Script (script.js)
// =======================================================================
    // 3.1 CONSTANTS, BRAND LOGO, AVATARS & TRANSLATIONS (AR / FR / EN)
    // =======================================================================
    const STORAGE_KEY = 'masar_mvp_state_v3';

    // Exact Planet Chase SVG path
    const BRAND_LOGO_PATH = 'M 21.4 57.4 Q 19.0 58.4 18.8 55.8 A 30.5 30.5 0 0 1 76.0 36.2 L 70.1 38.5 A 4.6 4.6 0 1 0 71.0 40.9 L 76.9 38.7 C 81.2 37.1 85.8 35.1 88.3 36.6 C 90.4 37.9 89.8 40.9 86.7 43.2 C 83.6 45.4 79.5 45.8 78.9 48.2 A 30.5 30.5 0 0 1 28.2 72.1 C 25.8 70.0 23.0 73.2 17.5 75.1 C 12.9 76.7 10.6 74.2 11.4 70.9 C 12.1 67.9 15.8 65.0 21.3 62.5 L 42.2 54.3 Q 43.6 53.7 44.2 55.1 L 45.2 57.4 Q 46.0 59.3 47.3 57.6 L 55.9 46.4 Q 57.2 44.7 55.1 44.5 L 41.1 42.9 Q 39.0 42.7 39.8 44.6 L 40.8 47.0 Q 41.4 48.3 40.0 48.9 Z';

    const SUBJECT_COLORS = [
      { id: 'indigo', label: 'Indigo', hex: '#4f46e5', soft: 'bg-indigo-50 dark:bg-indigo-950/50', text: 'text-indigo-600 dark:text-indigo-400', dot: 'bg-indigo-500', ring: 'border-indigo-200 dark:border-indigo-800' },
      { id: 'coral',  label: 'Coral',  hex: '#e65c53', soft: 'bg-[#fdeceb] dark:bg-[#e65c53]/15', text: 'text-[#e65c53]', dot: 'bg-[#e65c53]', ring: 'border-[#e65c53]/30' },
      { id: 'emerald',label: 'Emerald',hex: '#10b981', soft: 'bg-emerald-50 dark:bg-emerald-950/50', text: 'text-emerald-600 dark:text-emerald-400', dot: 'bg-emerald-500', ring: 'border-emerald-200 dark:border-emerald-800' },
      { id: 'sky',    label: 'Sky',    hex: '#0ea5e9', soft: 'bg-sky-50 dark:bg-sky-950/50', text: 'text-sky-600 dark:text-sky-400', dot: 'bg-sky-500', ring: 'border-sky-200 dark:border-sky-800' },
      { id: 'amber',  label: 'Amber',  hex: '#f59e0b', soft: 'bg-amber-50 dark:bg-amber-950/50', text: 'text-amber-600 dark:text-amber-400', dot: 'bg-amber-500', ring: 'border-amber-200 dark:border-amber-800' },
      { id: 'violet', label: 'Violet', hex: '#8b5cf6', soft: 'bg-violet-50 dark:bg-violet-950/50', text: 'text-violet-600 dark:text-violet-400', dot: 'bg-violet-500', ring: 'border-violet-200 dark:border-violet-800' }
    ];

    // 4 Minimalist Black & White User Avatar Presets
    const AVATAR_SIZE_CLASSES = {
      xs: 'w-7 h-7 border-[1.5px]',
      sm: 'w-9 h-9 border-2',
      md: 'w-12 h-12 border-2',
      lg: 'w-16 h-16 border-2',
      xl: 'w-24 h-24 border-[3px]'
    };

    const AVATAR_PRESETS = [
      {
        id: 'blob',
        label: 'Ghost',
        svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
          <rect width="100" height="100" fill="#f7f7f7"/>
          <path d="M 35 37 C 37 22, 58 18, 72 28 C 85 38, 86 60, 74 72 C 62 84, 40 82, 34 67 C 32 62, 36 56, 33 52 C 30 49, 27 56, 21 53 C 15 50, 16 39, 23 37 C 28 36, 29 43, 33 41 C 35 40, 35 38, 35 37 Z" fill="#090909"/>
          <ellipse cx="56" cy="39" rx="8.2" ry="11.5" transform="rotate(-15 56 39)" fill="#f7f7f7"/>
          <ellipse cx="71.5" cy="40" rx="5.2" ry="9" transform="rotate(-22 71.5 40)" fill="#f7f7f7"/>
        </svg>`
      },
      {
        id: 'cloud',
        label: 'Cloud',
        svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
          <rect width="100" height="100" fill="#ffffff"/>
          <path d="M 28 33 C 32 16, 52 12, 60 22 C 70 14, 86 24, 82 38 C 94 42, 95 62, 82 70 C 78 74, 74 74, 71 79 C 64 91, 46 92, 40 80 C 26 87, 15 76, 19 64 C 7 60, 6 40, 21 36 C 24 35, 26 35, 28 33 Z" fill="#090909"/>
          <circle cx="55" cy="39" r="4.8" fill="#ffffff"/>
          <circle cx="69" cy="42" r="4.6" fill="#ffffff"/>
          <path d="M 48 51 Q 58 58 69 55" fill="none" stroke="#ffffff" stroke-width="7.2" stroke-linecap="round"/>
        </svg>`
      },
      {
        id: 'hat',
        label: 'Shadow',
        svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
          <rect width="100" height="100" fill="#ffffff"/>
          <path d="M 5 69 L 25 59 L 38 18 L 51 30 L 64 15 L 77 59 L 95 69 Z" fill="#090909"/>
          <rect x="23" y="68" width="56" height="34" fill="#090909"/>
          <path d="M 33 69 A 10.5 9.5 0 0 0 52 69 Z" fill="#fff6ee"/>
          <path d="M 55 69 A 10.5 9.5 0 0 0 74 69 Z" fill="#fff6ee"/>
          <path d="M 40 69 A 4.4 4.2 0 0 0 48.5 69 Z" fill="#090909"/>
          <path d="M 62 69 A 4.4 4.2 0 0 0 70.5 69 Z" fill="#090909"/>
        </svg>`
      },
      {
        id: 'cat',
        label: 'Cat',
        svg: `<svg viewBox="0 0 100 100" class="w-full h-full">
          <rect width="100" height="100" fill="#f8f7f4"/>
          <path d="M 50 10 L 56 30 C 63 31, 70 35, 75 40 L 88 30 L 83 50 C 86 67, 77 83, 60 88 C 39 94, 19 80, 17 59 C 15 41, 28 22, 50 10 Z" fill="#0b0b0b"/>
          <path d="M 38 45 C 53 46, 63 57, 61 73 C 44 77, 32 70, 32 58 C 32 51, 35 47, 38 45 Z" fill="#f8f7f4"/>
          <path d="M 81 62 C 74 63, 68 69, 66 75 C 71 80, 79 75, 81 62 Z" fill="#f8f7f4"/>
        </svg>`
      }
    ];

    const BAC_STREAMS = {
      'علوم تجريبية': [
        { name: 'الرياضيات', color: 'indigo' },
        { name: 'العلوم الفيزيائية', color: 'coral' },
        { name: 'علوم الحياة والأرض', color: 'emerald' },
        { name: 'الفلسفة', color: 'violet' },
        { name: 'الإنجليزية', color: 'sky' }
      ],
      'رياضيات': [
        { name: 'الرياضيات', color: 'indigo' },
        { name: 'العلوم الفيزيائية', color: 'coral' },
        { name: 'الإعلامية', color: 'sky' },
        { name: 'الفلسفة', color: 'violet' },
        { name: 'الفرنسية', color: 'amber' }
      ],
      'علوم تقنية': [
        { name: 'التكنولوجيا', color: 'amber' },
        { name: 'الرياضيات', color: 'indigo' },
        { name: 'الفيزياء', color: 'coral' },
        { name: 'الإنجليزية', color: 'sky' }
      ],
      'اقتصاد وتصرف': [
        { name: 'الاقتصاد', color: 'emerald' },
        { name: 'التصرف', color: 'indigo' },
        { name: 'الرياضيات', color: 'sky' },
        { name: 'التاريخ والجغرافيا', color: 'amber' }
      ],
      'آداب': [
        { name: 'العربية', color: 'emerald' },
        { name: 'الفلسفة', color: 'violet' },
        { name: 'التاريخ والجغرافيا', color: 'amber' },
        { name: 'الفرنسية', color: 'coral' }
      ]
    };

    const CURATED_RESOURCES = [
      { id: 'cur-1', title: 'ملخص شامل: الدوال اللوغاريتمية والأسية', subjectName: 'الرياضيات', type: 'ملخص PDF', url: 'https://example.com/math-functions', description: 'قواعد أساسية وأمثلة محلولة لطلاب البكالوريا.' },
      { id: 'cur-2', title: 'موضوع بكالوريا تجريبي: الميكانيك والكهرباء', subjectName: 'العلوم الفيزيائية', type: 'امتحان سابق', url: 'https://example.com/physics-exam', description: 'اختبار شامل مع سلم التصحيح المقترح.' },
      { id: 'cur-3', title: 'خرائط ذهنية: المناعة والوراثة', subjectName: 'علوم الحياة والأرض', type: 'ملخص', url: 'https://example.com/svt-maps', description: 'مراجعة بصرية سريعة قبل الامتحان.' },
      { id: 'cur-4', title: 'أهم المقولات الفلسفية في مجزوءة المعرفة', subjectName: 'الفلسفة', type: 'مقالات', url: 'https://example.com/philo-quotes', description: 'منهجية التحليل والمناقشة مع شواهد جاهزة.' }
    ];

    const I18N = {
      ar: {
        brand_name: 'مسار',
        nav_dashboard: 'لوحة اليوم',
        nav_subjects: 'موادي',
        nav_planner: 'المهام والامتحانات',
        nav_focus: 'وضع التركيز',
        nav_library: 'المكتبة',
        nav_settings: 'الإعدادات',
        sub_dashboard: 'نظرة سريعة على يومك الدراسي وإنجازك',
        sub_subjects: 'كل ملاحظاتك وملفاتك ومهامك مرتبة حسب المادة',
        sub_planner: 'جدول المهام والعدّ التنازلي للامتحانات القادمة',
        sub_focus: 'ذاكر بهدوء وسجّل ساعات تركيزك تلقائياً',
        sub_library: 'ملفاتك الخاصة وموارد البكالوريا القابلة للمشاركة',
        sub_settings: 'تخصيص المسار والمظهر واللغة والبيانات',
        land_nav_problems: 'التحديات',
        land_nav_solutions: 'الحلول',
        land_nav_preview: 'معاينة المنصة',
        land_signin: 'دخول',
        land_get_started: 'ابدأ مجاناً',
        land_badge: 'مساحة ذكية لطلاب البكالوريا والجامعة',
        land_hero_line1: 'مستقبل دراسي أوضح.',
        land_hero_line2: 'لكل موادك وامتحاناتك.',
        land_hero_sub: 'اجمع موادك، ملاحظاتك، مواعيد امتحاناتك، ومؤقت التركيز في مكان واحد هادئ وسريع — مصمم خصيصاً ليتكيّف مع إيقاع البكالوريا والحياة الجامعية.',
        land_cta_start: 'أنشئ مساحتك مجاناً',
        land_cta_focus: 'جرّب مؤقت التركيز',
        mock_live: 'انقر للتجربة المباشرة →',
        mock_pro: 'مساحة مركّزة\nبلا مشتّتات',
        mock_preview: 'معاينة المنصة',
        story_heading: 'أكبر التحديات التي يواجهها الطالب يومياً',
        story_scroll_hint: 'مرّر للأسفل أو اضغط على أي فقاعة لتبديل المرحلة ↓',
        story_moods: ['متفائل ببداية الفصل 😊', 'حائر وسط كثرة الموارد 🤔', 'قلق من اقتراب الامتحانات 😟', 'مرهق من التشتّت وتراكم المهام 😮‍💨'],
        story_bubbles: [
          'أين وضعت ملخص الفيزياء الذي حفظته الأسبوع الماضي؟ كل ملف في تطبيق مختلف!',
          'كيف أرتّب مراجعتي بين 6 مواد جامعية وموعد الامتحانات يضغطني؟',
          'أفتح الهاتف لخمس دقائق فأضيع ساعة كاملة دون أن أنجز مهمة واحدة!',
          'درست كثيراً هذا الأسبوع... لكن لا أعرف كم ساعة ركزت فعلاً وما الذي بقي!'
        ],
        sol_badge: 'كيف يحل مسار المشكلة؟',
        sol_title: 'أربع أدوات مترابطة لراحة بالك طوال السنة',
        sol_1_title: 'موادي منظمة',
        sol_1_desc: 'ملاحظات، ملفات، ومهام كل مادة مجمعة في بطاقة واحدة ملونة.',
        sol_2_title: 'تخطيط والعدّ التنازلي',
        sol_2_desc: 'راقب أقرب امتحان ونظّم مهامك اليومية بوضوح ودون توتر.',
        sol_3_title: 'وضع التركيز',
        sol_3_desc: 'مؤقت Pomodoro أو عداد حر يحفظ ساعاتك مباشرة في مخطط الإنجاز.',
        sol_4_title: 'المكتبة والمشاركة',
        sol_4_desc: 'شارك ملخصاتك مع زملائك برابط مباشر نظيف لا يحتاج لتسجيل دخول.',
        cta_final_title: 'جاهز لتنظيم دراستك في دقيقة واحدة؟',
        cta_final_sub: 'اختر مسارك (بكالوريا أو جامعة)، حدّد صورتك الرمزية، وابدأ فوراً مجاناً.',
        cta_final_btn: 'ابدأ نموذج الإعداد الآن',
        cta_demo_btn: 'دخول النسخة التجريبية',
        footer_copy: 'نموذج أولي تفاعلي لمساحة الطالب',
        promo_top: 'وضع التركيز',
        promo_title: 'ابدأ جلسة عميقة الآن',
        btn_back_landing: 'الواجهة الرئيسية',
        search_placeholder: 'ابحث في المهام أو المواد...',
        btn_new_task: 'مهمة جديدة',
        btn_task_short: 'مهمة',
        btn_cancel: 'إلغاء',
        btn_save: 'حفظ',
        btn_delete: 'حذف',
        btn_add: 'إضافة',
        btn_close: 'إغلاق',
        btn_focus_now: 'ركّز',
        btn_view_all: 'عرض الكل',
        dash_hero_tab_overview: 'البطاقة الرئيسية',
        dash_hero_tab_exams: 'الامتحانات',
        dash_hero_tab_tracks: 'تبديل المسار',
        dash_next_exam: 'أقرب امتحان',
        dash_no_exam: 'لا توجد امتحانات قادمة',
        dash_add_exam: 'أضف امتحاناً',
        dash_weekly_focus: 'تركيز الأسبوع',
        dash_completed: 'المهام المنجزة',
        dash_remaining: 'المتبقية',
        dash_streak: 'أيام متتالية',
        dash_recent_tasks: 'مهام اليوم والأقرب',
        dash_contrib_title: 'نشاطك الدراسي (Contributions)',
        dash_contrib_sub: 'كل مهمة، ملاحظة، ملف أو جلسة تركيز تلوّن يومك تلقائياً',
        dash_contrib_total: 'نشاط مسجّل',
        dash_contrib_less: 'أقل',
        dash_contrib_more: 'أكثر',
        dash_pie_title: 'توزيع الإنجاز',
        dash_pie_done: 'منجز',
        dash_pie_left: 'متبقي',
        dash_go_focus: 'بدء جلسة تركيز',
        dash_go_planner: 'إدارة المهام',
        dash_go_library: 'فتح المكتبة',
        unit_days: 'يوم',
        unit_day_today: 'اليوم!',
        unit_hours: 'ساعة',
        unit_mins: 'د',
        col_task: 'المهمة',
        col_subject: 'المادة',
        col_date: 'التاريخ',
        col_status: 'الحالة',
        col_action: 'إجراء',
        status_done: 'منجز',
        status_today: 'اليوم',
        status_upcoming: 'قادم',
        status_overdue: 'متأخر',
        subj_add_btn: 'إضافة مادة',
        subj_open_tasks: 'مهام مفتوحة',
        subj_notes: 'ملاحظات',
        subj_files: 'ملفات',
        subj_hours: 'وقت المذاكرة',
        subj_back: 'العودة إلى موادي',
        subj_tab_notes: 'الملاحظات',
        subj_tab_files: 'الملفات والروابط',
        subj_tab_tasks: 'المهام',
        subj_tab_stats: 'إحصاء الوقت',
        subj_new_note: 'ملاحظة جديدة',
        subj_new_file: 'إضافة ملف / رابط',
        subj_empty_notes: 'لا توجد ملاحظات بعد — أضف أول ملخص أو فكرة مهمة.',
        subj_empty_files: 'لا توجد ملفات بعد — أضف روابط محاضراتك أو ملخصاتك.',
        subj_empty_tasks: 'لا توجد مهام لهذه المادة.',
        subj_note_title_ph: 'عنوان الملاحظة...',
        subj_note_body_ph: 'اكتب ملاحظاتك هنا (يدعم العربية والفرنسية والإنجليزية تلقائياً)...',
        subj_saved_auto: 'تم الحفظ تلقائياً',
        planner_exams_title: 'العدّ التنازلي للامتحانات',
        planner_add_exam: '+ إضافة امتحان',
        planner_filter_all: 'الكل',
        planner_filter_today: 'اليوم',
        planner_filter_week: 'هذا الأسبوع',
        planner_filter_done: 'المنجزة',
        planner_all_subjects: 'كل المواد',
        planner_quick_ph: 'أضف مهمة سريعة واضغط Enter...',
        planner_empty_tasks: 'لا توجد مهام مطابقة للتصفية الحالية.',
        focus_mode_pomodoro: 'بومودورو 25',
        focus_mode_deep: 'تركيز عميق 50',
        focus_mode_break: 'استراحة 5',
        focus_mode_free: 'عدّاد حر',
        focus_select_subject: 'المادة',
        focus_select_task: 'المهمة (اختياري)',
        focus_no_task: 'بدون مهمة محددة',
        focus_custom_min: 'مدة مخصّصة (دقيقة)',
        focus_start: 'بدء',
        focus_pause: 'إيقاف مؤقت',
        focus_reset: 'إعادة ضبط',
        focus_finish_log: 'إنهاء وحفظ الجلسة',
        focus_weekly_chart: 'ساعات المذاكرة هذا الأسبوع',
        focus_by_subject: 'توزيع الوقت حسب المادة',
        focus_done_title: 'أحسنت! أتممت جلسة التركيز',
        focus_done_sub: 'تم تسجيل الوقت في إحصائيات المادة ومخطط النشاط.',
        focus_mark_done: 'أنجزت المهمة أيضاً',
        focus_start_break: 'استراحة 5 دقائق',
        focus_another: 'جلسة جديدة',
        lib_tab_curated: 'موارد البكالوريا المختارة',
        lib_tab_mine: 'ملفاتي وروابطي',
        lib_share: 'مشاركة الرابط',
        lib_preview: 'معاينة عامة',
        lib_open: 'فتح',
        lib_copied: 'تم نسخ رابط المشاركة!',
        lib_add_btn: 'إضافة ملف / رابط',
        lib_public_badge: 'صفحة مشاركة عامة (لا تتطلب تسجيل دخول)',
        lib_public_cta: 'أنشئ مساحتك الدراسية المجانية على مسار',
        lib_empty_mine: 'لم تضف أي ملفات بعد — ابدأ بحفظ أول محاضرة أو ملخص.',
        settings_profile: 'الملف الشخصي والمسار',
        settings_name: 'الاسم',
        settings_track: 'المسار الدراسي',
        settings_stream: 'الشعبة / التخصص',
        settings_prefs: 'المظهر واللغة والصوت',
        settings_lang: 'اللغة',
        settings_theme: 'الوضع الليلي',
        settings_sound: 'صوت نهاية الجلسة',
        settings_demo: 'بيانات التجربة وإعادة الضبط',
        settings_switch_bac: 'تجربة بيانات بكالوريا',
        settings_switch_uni: 'تجربة بيانات جامعة',
        settings_rerun_ob: 'إعادة الإعداد السريع',
        settings_reset_all: 'مسح جميع البيانات',
        settings_reset_confirm: 'هل أنت متأكد من مسح كل بياناتك المحلية وإعادة ضبط المنصة؟',
        settings_saved: 'تم حفظ الإعدادات بنجاح',
        track_bac: 'بكالوريا',
        track_uni: 'جامعة',
        ob_welcome: 'مرحباً بك،',
        ob_step: 'خطوة',
        ob_of: 'من',
        ob_next: 'التالي',
        ob_prev: 'السابق',
        ob_finish: 'ادخل إلى مساحتي',
        ob_skip: 'تخطّي للنسخة التجريبية',
        ob_name_label: 'ما اسمك؟',
        ob_name_ph: 'مثال: أمين / سلمى',
        ob_track_label: 'اختر مسارك الدراسي',
        ob_bac_desc: 'توليد تلقائي لمواد الشعبة وموارد مراجعة',
        ob_uni_desc: 'تنظيم مرن للمواد ومشاركة روابط المحاضرات',
        ob_avatar_label: 'اختر صورتك الرمزية',
        ob_branch_label: 'اختر شعبة البكالوريا',
        ob_uni_subj_label: 'أضف موادك الجامعية (مادة في كل سطر)',
        ob_exam_title: 'أقرب امتحان قادم (اختياري)',
        ob_exam_ph: 'مثال: فرض الرياضيات / امتحان الخوارزميات',
        ob_exam_date: 'تاريخ الامتحان',
        modal_task_title: 'إضافة مهمة جديدة',
        modal_task_name: 'عنوان المهمة',
        modal_task_ph: 'مثال: حل 3 تمارين في الدوال',
        modal_subj_title: 'إضافة مادة جديدة',
        modal_subj_name: 'اسم المادة',
        modal_subj_ph: 'مثال: البرمجة / الرياضيات',
        modal_subj_color: 'لون المادة',
        modal_exam_title: 'إضافة امتحان قادم',
        modal_exam_name: 'اسم الامتحان',
        modal_file_title: 'إضافة ملف أو رابط',
        modal_file_name: 'اسم الملف / الملخص',
        modal_file_type: 'النوع',
        modal_file_url: 'الرابط (اختياري)',
        modal_file_desc: 'وصف قصير (اختياري)',
        avatar_change: 'تغيير الصورة',
        avatar_title: 'اختر صورتك الرمزية',
        avatar_pick_hint: 'اختر إحدى الشخصيات أو أضف صورة من معرض جهازك',
        avatar_gallery_btn: 'إضافة من المعرض',
        avatar_gallery_hint: 'اختر صورة من جهازك (تُقص تلقائياً)',
        avatar_save: 'حفظ الصورة',
        avatar_saved: 'تم تحديث صورتك الرمزية بنجاح',
        avatar_upload_err: 'تعذّر قراءة الصورة، جرّب ملفاً آخر',
        avatar_edit_tooltip: 'انقر لتغيير الصورة الرمزية',
        days_short: ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'],
        toast_task_added: 'تمت إضافة المهمة ✓',
        toast_task_done: 'أحسنت! تم إنجاز المهمة 🎉',
        toast_subj_added: 'تمت إضافة المادة',
        toast_exam_added: 'تمت إضافة الامتحان',
        toast_file_added: 'تم حفظ الملف في مكتبتك',
        toast_note_saved: 'تم حفظ الملاحظة',
        toast_deleted: 'تم الحذف',
        export_btn: 'تصدير الملفات (HTML/CSS/JS)',
        export_nav_short: 'تصدير HTML / CSS / JS',
        export_title: 'فصل ملفات المشروع',
        export_desc: 'تعمل المعاينة هنا بملف واحد، لكن يمكنك معاينة أو نسخ أو تحميل الملفات الثلاثة المنفصلة مباشرة لتشغيلها في VS Code أو استضافتها.',
        export_card_title: 'تصدير الكود كملفات منفصلة',
        export_download: 'تحميل',
        export_download_all: 'تحميل الملفات الثلاثة',
        export_copy: 'نسخ الكود',
        export_copied: 'تم نسخ الملف بنجاح!',
        export_downloaded: 'بدأ تحميل الملف',
        export_already_split: 'أنت تستخدم بالفعل النسخة المفصولة (index.html + style.css + script.js).',
        export_folder_hint: 'ضع الملفات الثلاثة (index.html و style.css و script.js) في نفس المجلد ثم افتح index.html.',
        export_lines: 'سطر'
      },
      fr: {
        brand_name: 'Masar',
        nav_dashboard: 'Tableau de bord',
        nav_subjects: 'Matières',
        nav_planner: 'Tâches & Examens',
        nav_focus: 'Mode Focus',
        nav_library: 'Bibliothèque',
        nav_settings: 'Paramètres',
        sub_dashboard: 'Aperçu rapide de votre journée d’étude',
        sub_subjects: 'Notes, fichiers et tâches classés par matière',
        sub_planner: 'Planning des tâches et compte à rebours des examens',
        sub_focus: 'Révisez sans distraction et suivez vos heures',
        sub_library: 'Vos fichiers et ressources Bac prêtes à partager',
        sub_settings: 'Parcours, thème, langue et données locales',
        land_nav_problems: 'Défis',
        land_nav_solutions: 'Solutions',
        land_nav_preview: 'Aperçu',
        land_signin: 'Connexion',
        land_get_started: 'Commencer',
        land_badge: 'Un espace intelligent pour lycéens Bac & étudiants',
        land_hero_line1: 'Un avenir plus clair.',
        land_hero_line2: 'Pour toutes vos matières.',
        land_hero_sub: 'Regroupez matières, notes, dates d’examens et minuteur Focus dans un seul espace calme et rapide — pensé pour le Bac et l’université.',
        land_cta_start: 'Créer mon espace gratuit',
        land_cta_focus: 'Essayer le minuteur',
        mock_live: 'Cliquer pour tester →',
        mock_pro: 'Focus total\nsans distraction',
        mock_preview: 'Aperçu de l’espace',
        story_heading: 'Les plus grands défis des étudiants au quotidien',
        story_scroll_hint: 'Faites défiler ou cliquez sur une bulle ↓',
        story_moods: ['Motivé en début de semestre 😊', 'Perdu parmi les ressources 🤔', 'Inquiet face aux examens 😟', 'Épuisé par la dispersion 😮‍💨'],
        story_bubbles: [
          'Où est passé le résumé de physique enregistré la semaine dernière ?',
          'Comment répartir mes révisions entre 6 modules avant les partiels ?',
          'Je regarde mon téléphone 5 minutes et je perds une heure entière !',
          'J’ai révisé longtemps... mais combien d’heures vraiment concentrées ?'
        ],
        sol_badge: 'Comment Masar résout tout ça ?',
        sol_title: 'Quatre outils connectés pour une année sereine',
        sol_1_title: 'Matières organisées',
        sol_1_desc: 'Notes, fichiers et tâches réunis dans une carte colorée.',
        sol_2_title: 'Planning & compte à rebours',
        sol_2_desc: 'Suivez le prochain examen et planifiez vos priorités.',
        sol_3_title: 'Mode Focus',
        sol_3_desc: 'Pomodoro ou chrono libre relié à votre graphe d’activité.',
        sol_4_title: 'Bibliothèque & Partage',
        sol_4_desc: 'Partagez un résumé par lien public sans connexion requise.',
        cta_final_title: 'Prêt à organiser vos études en 1 minute ?',
        cta_final_sub: 'Choisissez Bac ou Université, votre avatar, et commencez.',
        cta_final_btn: 'Lancer la configuration',
        cta_demo_btn: 'Ouvrir la démo',
        footer_copy: 'Prototype interactif pour étudiants',
        promo_top: 'Mode Focus',
        promo_title: 'Lancer une session maintenant',
        btn_back_landing: 'Page d’accueil',
        search_placeholder: 'Rechercher une tâche ou matière...',
        btn_new_task: 'Nouvelle tâche',
        btn_task_short: 'Tâche',
        btn_cancel: 'Annuler',
        btn_save: 'Enregistrer',
        btn_delete: 'Supprimer',
        btn_add: 'Ajouter',
        btn_close: 'Fermer',
        btn_focus_now: 'Focus',
        btn_view_all: 'Tout voir',
        dash_hero_tab_overview: 'Vue principale',
        dash_hero_tab_exams: 'Examens',
        dash_hero_tab_tracks: 'Changer mode',
        dash_next_exam: 'Prochain examen',
        dash_no_exam: 'Aucun examen à venir',
        dash_add_exam: 'Ajouter un examen',
        dash_weekly_focus: 'Focus de la semaine',
        dash_completed: 'Terminées',
        dash_remaining: 'Restantes',
        dash_streak: 'Jours consécutifs',
        dash_recent_tasks: 'Tâches du jour & à venir',
        dash_contrib_title: 'Activité d’étude (Contributions)',
        dash_contrib_sub: 'Chaque tâche, note, fichier ou session éclaire votre graphe',
        dash_contrib_total: 'actions',
        dash_contrib_less: 'Moins',
        dash_contrib_more: 'Plus',
        dash_pie_title: 'Progression globale',
        dash_pie_done: 'Terminé',
        dash_pie_left: 'Restant',
        dash_go_focus: 'Session Focus',
        dash_go_planner: 'Planning',
        dash_go_library: 'Bibliothèque',
        unit_days: 'jours',
        unit_day_today: 'Aujourd’hui !',
        unit_hours: 'h',
        unit_mins: 'min',
        col_task: 'Tâche',
        col_subject: 'Matière',
        col_date: 'Date',
        col_status: 'Statut',
        col_action: 'Action',
        status_done: 'Terminé',
        status_today: 'Aujourd’hui',
        status_upcoming: 'À venir',
        status_overdue: 'En retard',
        subj_add_btn: 'Ajouter une matière',
        subj_open_tasks: 'Tâches ouvertes',
        subj_notes: 'Notes',
        subj_files: 'Fichiers',
        subj_hours: 'Temps étudié',
        subj_back: 'Retour aux matières',
        subj_tab_notes: 'Notes',
        subj_tab_files: 'Fichiers & Liens',
        subj_tab_tasks: 'Tâches',
        subj_tab_stats: 'Statistiques',
        subj_new_note: 'Nouvelle note',
        subj_new_file: 'Ajouter fichier / lien',
        subj_empty_notes: 'Aucune note pour l’instant.',
        subj_empty_files: 'Aucun fichier ajouté pour cette matière.',
        subj_empty_tasks: 'Aucune tâche pour cette matière.',
        subj_note_title_ph: 'Titre de la note...',
        subj_note_body_ph: 'Écrivez vos notes ici...',
        subj_saved_auto: 'Enregistré automatiquement',
        planner_exams_title: 'Compte à rebours des examens',
        planner_add_exam: '+ Ajouter examen',
        planner_filter_all: 'Toutes',
        planner_filter_today: 'Aujourd’hui',
        planner_filter_week: 'Cette semaine',
        planner_filter_done: 'Terminées',
        planner_all_subjects: 'Toutes matières',
        planner_quick_ph: 'Ajouter une tâche rapide et appuyer sur Entrée...',
        planner_empty_tasks: 'Aucune tâche ne correspond au filtre.',
        focus_mode_pomodoro: 'Pomodoro 25',
        focus_mode_deep: 'Deep Work 50',
        focus_mode_break: 'Pause 5',
        focus_mode_free: 'Chrono libre',
        focus_select_subject: 'Matière',
        focus_select_task: 'Tâche (optionnel)',
        focus_no_task: 'Aucune tâche liée',
        focus_custom_min: 'Durée perso (min)',
        focus_start: 'Démarrer',
        focus_pause: 'Pause',
        focus_reset: 'Réinitialiser',
        focus_finish_log: 'Terminer & Enregistrer',
        focus_weekly_chart: 'Heures étudiées cette semaine',
        focus_by_subject: 'Répartition par matière',
        focus_done_title: 'Bravo ! Session terminée',
        focus_done_sub: 'Votre temps est enregistré dans vos statistiques.',
        focus_mark_done: 'Marquer la tâche finie',
        focus_start_break: 'Pause 5 min',
        focus_another: 'Nouvelle session',
        lib_tab_curated: 'Ressources Bac',
        lib_tab_mine: 'Mes fichiers & liens',
        lib_share: 'Partager le lien',
        lib_preview: 'Aperçu public',
        lib_open: 'Ouvrir',
        lib_copied: 'Lien de partage copié !',
        lib_add_btn: 'Ajouter fichier / lien',
        lib_public_badge: 'Page publique (sans connexion requise)',
        lib_public_cta: 'Créez votre espace d’étude gratuit sur Masar',
        lib_empty_mine: 'Aucun fichier ajouté pour l’instant.',
        settings_profile: 'Profil & Parcours',
        settings_name: 'Nom',
        settings_track: 'Parcours',
        settings_stream: 'Filière / Spécialité',
        settings_prefs: 'Thème, Langue & Audio',
        settings_lang: 'Langue',
        settings_theme: 'Mode sombre',
        settings_sound: 'Son de fin de session',
        settings_demo: 'Données de démo & Réinitialisation',
        settings_switch_bac: 'Tester données Bac',
        settings_switch_uni: 'Tester données Université',
        settings_rerun_ob: 'Relancer la configuration',
        settings_reset_all: 'Effacer toutes les données',
        settings_reset_confirm: 'Voulez-vous vraiment supprimer toutes vos données locales ?',
        settings_saved: 'Paramètres enregistrés',
        track_bac: 'Baccalauréat',
        track_uni: 'Université',
        ob_welcome: 'Bienvenue,',
        ob_step: 'Étape',
        ob_of: 'sur',
        ob_next: 'Suivant',
        ob_prev: 'Retour',
        ob_finish: 'Ouvrir mon espace',
        ob_skip: 'Passer vers la démo',
        ob_name_label: 'Votre prénom ?',
        ob_name_ph: 'Ex : Yasmine / Mehdi',
        ob_track_label: 'Choisissez votre parcours',
        ob_bac_desc: 'Génération auto des matières selon la filière',
        ob_uni_desc: 'Organisation flexible et partage de cours',
        ob_avatar_label: 'Choisissez votre avatar',
        ob_branch_label: 'Choisissez votre filière Bac',
        ob_uni_subj_label: 'Vos matières (une par ligne)',
        ob_exam_title: 'Prochain examen (optionnel)',
        ob_exam_ph: 'Ex : Partiel Algorithmique',
        ob_exam_date: 'Date de l’examen',
        modal_task_title: 'Nouvelle tâche',
        modal_task_name: 'Titre',
        modal_task_ph: 'Ex : Finir la série d’exercices',
        modal_subj_title: 'Nouvelle matière',
        modal_subj_name: 'Nom de la matière',
        modal_subj_ph: 'Ex : Algorithmique / Maths',
        modal_subj_color: 'Couleur',
        modal_exam_title: 'Ajouter un examen',
        modal_exam_name: 'Nom de l’examen',
        modal_file_title: 'Ajouter un fichier ou lien',
        modal_file_name: 'Titre du fichier',
        modal_file_type: 'Type',
        modal_file_url: 'URL (optionnel)',
        modal_file_desc: 'Description courte',
        avatar_change: 'Changer d’avatar',
        avatar_title: 'Choisir votre avatar',
        avatar_pick_hint: 'Choisissez un avatar ou importez une photo de votre galerie',
        avatar_gallery_btn: 'Ajouter depuis la galerie',
        avatar_gallery_hint: 'Choisir une image sur votre appareil',
        avatar_save: 'Enregistrer',
        avatar_saved: 'Avatar mis à jour avec succès',
        avatar_upload_err: 'Impossible de lire cette image',
        avatar_edit_tooltip: 'Cliquer pour modifier l’avatar',
        days_short: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
        toast_task_added: 'Tâche ajoutée ✓',
        toast_task_done: 'Bravo ! Tâche terminée 🎉',
        toast_subj_added: 'Matière ajoutée',
        toast_exam_added: 'Examen ajouté',
        toast_file_added: 'Fichier enregistré',
        toast_note_saved: 'Note enregistrée',
        toast_deleted: 'Supprimé',
        export_btn: 'Exporter (HTML/CSS/JS)',
        export_nav_short: 'Exporter HTML / CSS / JS',
        export_title: 'Fichiers séparés du projet',
        export_desc: 'L’aperçu fonctionne avec un seul fichier, mais vous pouvez consulter, copier ou télécharger les 3 fichiers séparés pour VS Code ou l’hébergement.',
        export_card_title: 'Exporter en fichiers séparés',
        export_download: 'Télécharger',
        export_download_all: 'Télécharger les 3 fichiers',
        export_copy: 'Copier le code',
        export_copied: 'Fichier copié avec succès !',
        export_downloaded: 'Téléchargement lancé',
        export_already_split: 'Vous utilisez déjà la version séparée (index.html + style.css + script.js).',
        export_folder_hint: 'Placez les 3 fichiers dans le même dossier puis ouvrez index.html.',
        export_lines: 'lignes'
      },
      en: {
        brand_name: 'Masar',
        nav_dashboard: 'Dashboard',
        nav_subjects: 'Subjects',
        nav_planner: 'Tasks & Exams',
        nav_focus: 'Focus Mode',
        nav_library: 'Library',
        nav_settings: 'Settings',
        sub_dashboard: 'Quick snapshot of your study day & streak',
        sub_subjects: 'Notes, files, and tasks organized by subject',
        sub_planner: 'Task schedule and upcoming exam countdowns',
        sub_focus: 'Study calmly and track deep focus hours',
        sub_library: 'Curated Bac packs and shareable study files',
        sub_settings: 'Track, theme, language, and local storage',
        land_nav_problems: 'Problems',
        land_nav_solutions: 'Solutions',
        land_nav_preview: 'Preview',
        land_signin: 'Sign in',
        land_get_started: 'Get started',
        land_badge: 'A smart workspace for Baccalaureate & University students',
        land_hero_line1: 'A brighter future.',
        land_hero_line2: 'For every subject you study.',
        land_hero_sub: 'Keep subjects, notes, exam countdowns, and a focus timer in one calm place — built for Baccalaureate prep and university semesters.',
        land_cta_start: 'Create free workspace',
        land_cta_focus: 'Try Focus Timer',
        mock_live: 'Click to open live →',
        mock_pro: 'Deep focus\nno clutter',
        mock_preview: 'Live preview',
        story_heading: 'Biggest daily problems students face',
        story_scroll_hint: 'Scroll down or click any bubble to explore ↓',
        story_moods: ['Optimistic at the start 😊', 'Lost across scattered tools 🤔', 'Stressed by deadlines 😟', 'Exhausted & unmotivated 😮‍💨'],
        story_bubbles: [
          'Where did I save that physics summary? Every note is in a different app!',
          'How do I balance 6 university modules while exams keep getting closer?',
          'I check my phone for 5 minutes and lose a whole hour without finishing one task!',
          'I studied hard all week... yet I have no idea how many real hours I focused!'
        ],
        sol_badge: 'How Masar fixes this',
        sol_title: 'Four connected tools for a calmer semester',
        sol_1_title: 'Organized Subjects',
        sol_1_desc: 'Notes, files, and tasks grouped into clean color-coded cards.',
        sol_2_title: 'Planner & Countdowns',
        sol_2_desc: 'Keep your nearest exam visible and plan daily priorities effortlessly.',
        sol_3_title: 'Focus Mode',
        sol_3_desc: 'Pomodoro or free stopwatch linked straight to your activity graph.',
        sol_4_title: 'Library & Sharing',
        sol_4_desc: 'Share summaries with classmates using a clean login-free link.',
        cta_final_title: 'Ready to organize your studies in 1 minute?',
        cta_final_sub: 'Pick Bac or University, choose your avatar, and jump right in.',
        cta_final_btn: 'Start quick setup',
        cta_demo_btn: 'Open live demo',
        footer_copy: 'Interactive student workspace prototype',
        promo_top: 'Focus Mode',
        promo_title: 'Start a deep session now',
        btn_back_landing: 'Landing page',
        search_placeholder: 'Search tasks or subjects...',
        btn_new_task: 'New Task',
        btn_task_short: 'Task',
        btn_cancel: 'Cancel',
        btn_save: 'Save',
        btn_delete: 'Delete',
        btn_add: 'Add',
        btn_close: 'Close',
        btn_focus_now: 'Focus',
        btn_view_all: 'See all',
        dash_hero_tab_overview: 'Overview',
        dash_hero_tab_exams: 'Exams',
        dash_hero_tab_tracks: 'Switch track',
        dash_next_exam: 'Next Exam',
        dash_no_exam: 'No upcoming exams',
        dash_add_exam: 'Add an exam',
        dash_weekly_focus: 'Weekly Focus',
        dash_completed: 'Completed',
        dash_remaining: 'Remaining',
        dash_streak: 'Day streak',
        dash_recent_tasks: 'Today & Upcoming Tasks',
        dash_contrib_title: 'Study Activity (Contributions)',
        dash_contrib_sub: 'Every task, note, file, or focus session lights up your graph',
        dash_contrib_total: 'activities',
        dash_contrib_less: 'Less',
        dash_contrib_more: 'More',
        dash_pie_title: 'Completion Flow',
        dash_pie_done: 'Done',
        dash_pie_left: 'Pending',
        dash_go_focus: 'Start Focus',
        dash_go_planner: 'Open Planner',
        dash_go_library: 'Open Library',
        unit_days: 'days',
        unit_day_today: 'Today!',
        unit_hours: 'h',
        unit_mins: 'm',
        col_task: 'Task',
        col_subject: 'Subject',
        col_date: 'Date',
        col_status: 'Status',
        col_action: 'Action',
        status_done: 'Done',
        status_today: 'Today',
        status_upcoming: 'Upcoming',
        status_overdue: 'Overdue',
        subj_add_btn: 'Add Subject',
        subj_open_tasks: 'Open tasks',
        subj_notes: 'Notes',
        subj_files: 'Files',
        subj_hours: 'Study time',
        subj_back: 'Back to subjects',
        subj_tab_notes: 'Notes',
        subj_tab_files: 'Files & Links',
        subj_tab_tasks: 'Tasks',
        subj_tab_stats: 'Time Stats',
        subj_new_note: 'New Note',
        subj_new_file: 'Add File / Link',
        subj_empty_notes: 'No notes yet — add your first summary.',
        subj_empty_files: 'No files yet — add lecture links or PDFs.',
        subj_empty_tasks: 'No tasks for this subject yet.',
        subj_note_title_ph: 'Note title...',
        subj_note_body_ph: 'Write your notes here (auto-saves)...',
        subj_saved_auto: 'Auto-saved',
        planner_exams_title: 'Exam Countdowns',
        planner_add_exam: '+ Add Exam',
        planner_filter_all: 'All',
        planner_filter_today: 'Today',
        planner_filter_week: 'This Week',
        planner_filter_done: 'Completed',
        planner_all_subjects: 'All subjects',
        planner_quick_ph: 'Add a quick task and press Enter...',
        planner_empty_tasks: 'No tasks match your current filter.',
        focus_mode_pomodoro: 'Pomodoro 25',
        focus_mode_deep: 'Deep Work 50',
        focus_mode_break: 'Break 5',
        focus_mode_free: 'Free Timer',
        focus_select_subject: 'Subject',
        focus_select_task: 'Linked task (optional)',
        focus_no_task: 'No specific task',
        focus_custom_min: 'Custom minutes',
        focus_start: 'Start',
        focus_pause: 'Pause',
        focus_reset: 'Reset',
        focus_finish_log: 'Finish & Log Session',
        focus_weekly_chart: 'Weekly Focus Hours',
        focus_by_subject: 'Time by Subject',
        focus_done_title: 'Great work! Session completed',
        focus_done_sub: 'Your focus time was logged to stats and your activity graph.',
        focus_mark_done: 'Mark task done',
        focus_start_break: '5m Break',
        focus_another: 'Another session',
        lib_tab_curated: 'Curated Bac Resources',
        lib_tab_mine: 'My Files & Links',
        lib_share: 'Share Link',
        lib_preview: 'Public Preview',
        lib_open: 'Open',
        lib_copied: 'Share link copied!',
        lib_add_btn: 'Add File / Link',
        lib_public_badge: 'Public Share Page (no login required)',
        lib_public_cta: 'Create your free study space on Masar',
        lib_empty_mine: 'No files added yet — save your first summary or lecture link.',
        settings_profile: 'Profile & Track',
        settings_name: 'Name',
        settings_track: 'Academic Track',
        settings_stream: 'Branch / Major',
        settings_prefs: 'Theme, Language & Sound',
        settings_lang: 'Language',
        settings_theme: 'Dark Mode',
        settings_sound: 'Session completion sound',
        settings_demo: 'Demo Data & Reset',
        settings_switch_bac: 'Load Bac demo data',
        settings_switch_uni: 'Load University demo data',
        settings_rerun_ob: 'Re-run quick setup',
        settings_reset_all: 'Reset all data',
        settings_reset_confirm: 'Are you sure you want to clear all local data and reset the workspace?',
        settings_saved: 'Settings saved',
        track_bac: 'Baccalaureate',
        track_uni: 'University',
        ob_welcome: 'Welcome back,',
        ob_step: 'Step',
        ob_of: 'of',
        ob_next: 'Next',
        ob_prev: 'Back',
        ob_finish: 'Enter my workspace',
        ob_skip: 'Skip to demo',
        ob_name_label: 'What is your name?',
        ob_name_ph: 'e.g. Amine / Salma',
        ob_track_label: 'Choose your track',
        ob_bac_desc: 'Auto-creates branch subjects & Bac resources',
        ob_uni_desc: 'Flexible modules & shareable lecture links',
        ob_avatar_label: 'Pick your avatar',
        ob_branch_label: 'Select your Bac stream',
        ob_uni_subj_label: 'Your modules (one per line)',
        ob_exam_title: 'Nearest exam (optional)',
        ob_exam_ph: 'e.g. Calculus Midterm',
        ob_exam_date: 'Exam date',
        modal_task_title: 'Add New Task',
        modal_task_name: 'Task title',
        modal_task_ph: 'e.g. Solve 3 integration exercises',
        modal_subj_title: 'Add New Subject',
        modal_subj_name: 'Subject name',
        modal_subj_ph: 'e.g. Algorithms / Math',
        modal_subj_color: 'Color',
        modal_exam_title: 'Add Upcoming Exam',
        modal_exam_name: 'Exam title',
        modal_file_title: 'Add File or Link',
        modal_file_name: 'File / summary title',
        modal_file_type: 'Type',
        modal_file_url: 'URL (optional)',
        modal_file_desc: 'Short description',
        avatar_change: 'Change Avatar',
        avatar_title: 'Choose Your Avatar',
        avatar_pick_hint: 'Pick one of the avatars or add a photo from your gallery',
        avatar_gallery_btn: 'Add from Gallery',
        avatar_gallery_hint: 'Choose an image from your device',
        avatar_save: 'Save Avatar',
        avatar_saved: 'Avatar updated successfully',
        avatar_upload_err: 'Could not load this image, please try another',
        avatar_edit_tooltip: 'Click to change avatar',
        days_short: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        toast_task_added: 'Task added ✓',
        toast_task_done: 'Nice! Task completed 🎉',
        toast_subj_added: 'Subject added',
        toast_exam_added: 'Exam added',
        toast_file_added: 'File saved to library',
        toast_note_saved: 'Note saved',
        toast_deleted: 'Deleted',
        export_btn: 'Export Files (HTML/CSS/JS)',
        export_nav_short: 'Export HTML / CSS / JS',
        export_title: 'Separated Project Files',
        export_desc: 'Live Preview requires a single file, so you can inspect, copy, or download the 3 separated files right here for VS Code or hosting.',
        export_card_title: 'Export as Separate Files',
        export_download: 'Download',
        export_download_all: 'Download All 3 Files',
        export_copy: 'Copy Code',
        export_copied: 'File copied successfully!',
        export_downloaded: 'Download started',
        export_already_split: 'You are already running the separated version (index.html + style.css + script.js).',
        export_folder_hint: 'Place all 3 files in the same folder and open index.html.',
        export_lines: 'lines'
      }
    };

    // =======================================================================
    // 3.2 GLOBAL STATE (Declared safely before functions to prevent TDZ)
    // =======================================================================
    let state = null;
    let currentView = 'landing'; // 'landing' | 'app'
    let currentRoute = 'dashboard';
    let selectedSubjectId = null;
    let subjectTab = 'notes';
    let dashHeroTab = 'overview';
    let plannerFilter = 'all';
    let plannerSubjectFilter = 'all';
    let libraryTab = 'curated';
    let globalSearch = '';
    let storyStep = 0;
    let timerInterval = null;
    let timerRuntime = {
      mode: 'pomodoro', // pomodoro | deep | break | free
      running: false,
      remainingSec: 25 * 60,
      targetSec: 25 * 60,
      elapsedSec: 0,
      subjectId: null,
      taskId: null
    };
    let onboarding = {
      step: 1,
      name: '',
      track: 'bac',
      branch: 'علوم تجريبية',
      uniSubjectsText: 'البرمجة والخوارزميات\nقواعد البيانات\nنظم التشغيل',
      examTitle: '',
      examDate: '',
      avatar: null
    };
    let avatarDraft = null;
    let exportFilesState = { activeTab: 'html', files: null };
    let noteAutoSaveTimer = null;

    // =======================================================================
    // 3.3 UTILITY HELPERS
    // =======================================================================
    function uid(prefix = 'id') {
      return `${prefix}_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36)}`;
    }

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function dateOffset(days) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() + days);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }

    function todayKey() {
      return dateOffset(0);
    }

    function daysUntil(dateStr) {
      if (!dateStr) return 999;
      const target = new Date(dateStr + 'T00:00:00');
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      return Math.round((target - now) / (1000 * 60 * 60 * 24));
    }

    function getLang() {
      return (state && state.profile && I18N[state.profile.lang]) ? state.profile.lang : 'ar';
    }

    function t(key) {
      const lang = getLang();
      return (I18N[lang] && I18N[lang][key] !== undefined)
        ? I18N[lang][key]
        : (I18N.ar[key] !== undefined ? I18N.ar[key] : key);
    }

    function getColorObj(colorId) {
      return SUBJECT_COLORS.find(c => c.id === colorId) || SUBJECT_COLORS[0];
    }

    function getSubject(subjectId) {
      if (!state || !state.subjects) return null;
      return state.subjects.find(s => s.id === subjectId) || null;
    }

    function formatMinutes(mins) {
      const h = (mins / 60);
      if (mins < 60) return `${Math.round(mins)} ${t('unit_mins')}`;
      return `${h % 1 === 0 ? h.toFixed(0) : h.toFixed(1)} ${t('unit_hours')}`;
    }

    function formatClock(totalSeconds) {
      const sec = Math.max(0, Math.floor(totalSeconds));
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function renderBrandLogo(className = 'w-8 h-8 text-[#090909] dark:text-white') {
      return `<svg viewBox="6 8 88 84" class="${className} shrink-0" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Brand Logo"><path fill="currentColor" d="${BRAND_LOGO_PATH}"/></svg>`;
    }

    function applyStaticBrandLogos() {
      document.querySelectorAll('[data-brand-logo]').forEach(el => {
        el.innerHTML = renderBrandLogo('w-full h-full text-[#090909] dark:text-white');
      });
    }

    function applyBrandFavicon() {
      try {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="6 8 88 84"><path fill="#090909" d="${BRAND_LOGO_PATH}"/></svg>`;
        let link = document.querySelector('link[rel="icon"]');
        if (!link) {
          link = document.createElement('link');
          link.rel = 'icon';
          document.head.appendChild(link);
        }
        link.type = 'image/svg+xml';
        link.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
      } catch (e) {
        // Ignore favicon errors in restricted environments
      }
    }

    function copyTextToClipboard(text, successMsg = null) {
      const value = String(text ?? '');
      try {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) {
          showToast(successMsg || t('lib_copied'), 'success');
          return true;
        }
      } catch (e) {
        // Fallback below if execCommand is blocked
      }
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(value)
          .then(() => showToast(successMsg || t('lib_copied'), 'success'))
          .catch(() => showToast(t('avatar_upload_err'), 'error'));
        return true;
      }
      return false;
    }

    function getDefaultAvatar() {
      return { type: 'preset', presetId: 'blob', customUrl: '' };
    }

    function handleAvatarImgError(imgEl) {
      try {
        const parent = imgEl?.parentElement;
        if (parent) parent.innerHTML = AVATAR_PRESETS[0].svg;
      } catch (e) {
        // Ignore DOM fallback errors
      }
    }

    function renderAvatar(size = 'md', avatarObj = null, name = '', extraClass = '') {
      const av = avatarObj || (state && state.profile && state.profile.avatar) || getDefaultAvatar();
      const sizeCls = AVATAR_SIZE_CLASSES[size] || AVATAR_SIZE_CLASSES.md;
      const altText = escapeHtml(name || (state && state.profile && state.profile.name) || 'Avatar');

      if (av && av.type === 'upload' && av.customUrl) {
        return `
          <div class="${sizeCls} ${extraClass} rounded-full overflow-hidden flex items-center justify-center shrink-0 border-slate-200 dark:border-slate-700 bg-[#f8f8f7]">
            <img src="${escapeHtml(av.customUrl)}" alt="${altText}" onerror="handleAvatarImgError(this)" class="w-full h-full object-cover" />
          </div>
        `;
      }

      const preset = AVATAR_PRESETS.find(p => p.id === (av && av.presetId)) || AVATAR_PRESETS[0];
      return `
        <div class="${sizeCls} ${extraClass} rounded-full overflow-hidden flex items-center justify-center shrink-0 border-slate-200 dark:border-slate-700 bg-[#f8f8f7]">
          ${preset.svg}
        </div>
      `;
    }

    function showToast(message, type = 'info') {
      try {
        const root = document.getElementById('toast-root');
        if (!root) return;
        const colors = {
          success: 'bg-[#121d2b] dark:bg-emerald-600 text-white border-emerald-500/30',
          error: 'bg-[#e65c53] text-white border-[#d44c43]',
          info: 'bg-[#121d2b] dark:bg-slate-800 text-white border-slate-700'
        };
        const el = document.createElement('div');
        el.className = `pointer-events-auto px-4 py-2.5 rounded-2xl border shadow-xl text-xs sm:text-sm font-bold animate-pop transition-opacity duration-300 ${colors[type] || colors.info}`;
        el.textContent = message;
        root.appendChild(el);
        setTimeout(() => {
          el.style.opacity = '0';
          setTimeout(() => el.remove(), 320);
        }, 2600);
      } catch (e) {
        // Ignore toast errors
      }
    }

    function playChime() {
      if (!state || !state.profile || !state.profile.soundEnabled) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        [523.25, 659.25].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.001, now + idx * 0.18);
          gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.18 + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.18 + 0.55);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.18);
          osc.stop(now + idx * 0.18 + 0.6);
        });
      } catch (e) {
        // Audio may be blocked until user interaction
      }
    }

    // =======================================================================
    // 3.4 DATA PERSISTENCE, DEMO STATE & GITHUB-STYLE CONTRIBUTION GRAPH
    // =======================================================================
    function generateDemoActivity() {
      const activity = {};
      const pattern = [0, 1, 2, 0, 3, 2, 1, 4, 2, 0, 1, 3, 5, 2];
      for (let i = 111; i >= 0; i--) {
        const key = dateOffset(-i);
        const val = i < 7 ? (i % 3 === 0 ? 4 : 2) : pattern[(i * 7 + (i % 5)) % pattern.length];
        if (val > 0) activity[key] = val;
      }
      return activity;
    }

    function createDemoState(track = 'bac') {
      const isUni = track === 'uni';
      const subjects = isUni
        ? [
            { id: 'u_algo', name: 'الخوارزميات والبرمجة', color: 'indigo' },
            { id: 'u_db', name: 'قواعد البيانات', color: 'coral' },
            { id: 'u_os', name: 'نظم التشغيل', color: 'sky' },
            { id: 'u_net', name: 'الشبكات', color: 'emerald' }
          ]
        : [
            { id: 's_math', name: 'الرياضيات', color: 'indigo' },
            { id: 's_phys', name: 'العلوم الفيزيائية', color: 'coral' },
            { id: 's_svt', name: 'علوم الحياة والأرض', color: 'emerald' },
            { id: 's_philo', name: 'الفلسفة', color: 'violet' }
          ];

      const tasks = isUni
        ? [
            { id: 't1', subjectId: 'u_algo', title: 'حل تمارين البرمجة الديناميكية', dueDate: todayKey(), done: false },
            { id: 't2', subjectId: 'u_db', title: 'تصميم مخطط ERD للمشروع', dueDate: todayKey(), done: true },
            { id: 't3', subjectId: 'u_os', title: 'تلخيص درس إدارة الذاكرة', dueDate: dateOffset(2), done: false },
            { id: 't4', subjectId: 'u_net', title: 'مراجعة بروتوكولات TCP/IP', dueDate: dateOffset(4), done: false }
          ]
        : [
            { id: 't1', subjectId: 's_math', title: 'حل سلسلة تمارين الدوال اللوغاريتمية', dueDate: todayKey(), done: true },
            { id: 't2', subjectId: 's_phys', title: 'تلخيص الفصل الثاني: الكهرباء', dueDate: todayKey(), done: false },
            { id: 't3', subjectId: 's_svt', title: 'مراجعة مخططات المناعة', dueDate: dateOffset(2), done: false },
            { id: 't4', subjectId: 's_philo', title: 'تحرير فقرة في مجزوءة المعرفة', dueDate: dateOffset(5), done: false }
          ];

      const exams = isUni
        ? [
            { id: 'e1', subjectId: 'u_algo', title: 'امتحان منتصف الفصل: الخوارزميات', date: dateOffset(9) },
            { id: 'e2', subjectId: 'u_db', title: 'تقييم عملي SQL', date: dateOffset(18) }
          ]
        : [
            { id: 'e1', subjectId: 's_math', title: 'الفرض التأليفي: الرياضيات', date: dateOffset(12) },
            { id: 'e2', subjectId: 's_phys', title: 'امتحان تجريبي: الفيزياء', date: dateOffset(21) }
          ];

      const notes = isUni
        ? [
            { id: 'n1', subjectId: 'u_algo', title: 'تعقيد الخوارزميات Big-O', body: 'O(1) ثابت، O(log n) بحث ثنائي، O(n log n) دمج وترتيب سريع.', updatedAt: todayKey() },
            { id: 'n2', subjectId: 'u_db', title: 'قواعد التطبيع 1NF - 3NF', body: 'إزالة التكرار والاعتماديات الجزئية والمتعدية لضمان سلامة البيانات.', updatedAt: dateOffset(-1) }
          ]
        : [
            { id: 'n1', subjectId: 's_math', title: 'قواعد الدوال الأسية واللوغاريتمية', body: 'ln(a·b) = ln(a) + ln(b)\nexp(x + y) = exp(x)·exp(y)\nمشتقة ln(u) هي u′/u.', updatedAt: todayKey() },
            { id: 'n2', subjectId: 's_phys', title: 'ثنائي القطب RC', body: 'ثابت الزمن τ = R · C ويحدد سرعة شحن أو تفريغ المكثفة.', updatedAt: dateOffset(-2) }
          ];

      const files = isUni
        ? [
            { id: 'f1', subjectId: 'u_algo', title: 'ملخص الأشجار والبيانات المتقدمة', type: 'PDF', url: 'https://example.com/trees-pdf', description: 'شروحات مع أمثلة كود محلولة.' }
          ]
        : [
            { id: 'f1', subjectId: 's_phys', title: 'سلسلة تمارين الكهرباء مع الإصلاح', type: 'PDF', url: 'https://example.com/rc-series', description: 'تمارين متدرجة الصعوبة لتحضير الفرض.' }
          ];

      const sessions = [
        { id: 'ss1', subjectId: subjects[0].id, minutes: 90, date: dateOffset(-5) },
        { id: 'ss2', subjectId: subjects[1].id, minutes: 65, date: dateOffset(-4) },
        { id: 'ss3', subjectId: subjects[0].id, minutes: 110, date: dateOffset(-3) },
        { id: 'ss4', subjectId: subjects[2].id, minutes: 50, date: dateOffset(-2) },
        { id: 'ss5', subjectId: subjects[1].id, minutes: 75, date: dateOffset(-1) },
        { id: 'ss6', subjectId: subjects[0].id, minutes: 50, date: todayKey() }
      ];

      return {
        profile: {
          name: isUni ? 'سلمى' : 'أمين',
          track: isUni ? 'uni' : 'bac',
          branch: isUni ? 'علوم الإعلامية' : 'علوم تجريبية',
          lang: 'ar',
          theme: 'light',
          soundEnabled: true,
          onboarded: false,
          avatar: getDefaultAvatar()
        },
        subjects,
        tasks,
        exams,
        notes,
        files,
        sessions,
        activity: generateDemoActivity()
      };
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return createDemoState('bac');
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
          return createDemoState('bac');
        }
        if (!Array.isArray(parsed.subjects) || !parsed.subjects.length) {
          parsed.subjects = createDemoState(parsed.profile.track || 'bac').subjects;
        }
        if (!Array.isArray(parsed.tasks)) parsed.tasks = [];
        if (!Array.isArray(parsed.exams)) parsed.exams = [];
        if (!Array.isArray(parsed.notes)) parsed.notes = [];
        if (!Array.isArray(parsed.files)) parsed.files = [];
        if (!Array.isArray(parsed.sessions)) parsed.sessions = [];
        if (!parsed.activity || typeof parsed.activity !== 'object') parsed.activity = generateDemoActivity();
        if (!parsed.profile.avatar) parsed.profile.avatar = getDefaultAvatar();
        if (!parsed.profile.lang || !I18N[parsed.profile.lang]) parsed.profile.lang = 'ar';
        if (parsed.profile.soundEnabled === undefined) parsed.profile.soundEnabled = true;
        return parsed;
      } catch (e) {
        return createDemoState('bac');
      }
    }

    function saveState(newState = state) {
      state = newState;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        // Ignore quota errors in private mode
      }
    }

    function recordActivity(amount = 1) {
      if (!state) return;
      if (!state.activity || typeof state.activity !== 'object') state.activity = {};
      const key = todayKey();
      state.activity[key] = (Number(state.activity[key]) || 0) + amount;
      saveState();
    }

    function getContributionTotal() {
      if (!state || !state.activity) return 0;
      return Object.values(state.activity).reduce((sum, v) => sum + (Number(v) || 0), 0);
    }

    function getStreakDays() {
      if (!state || !state.activity) return 0;
      let streak = 0;
      let offset = (Number(state.activity[todayKey()]) || 0) > 0 ? 0 : -1;
      for (let i = 0; i < 365; i++) {
        const key = dateOffset(offset - i);
        if ((Number(state.activity[key]) || 0) > 0) streak++;
        else break;
      }
      return streak;
    }

    // =======================================================================
    // 3.5 THEME, LANGUAGE & SETTINGS ACTIONS
    // =======================================================================
    function applyTheme() {
      const isDark = state && state.profile && state.profile.theme === 'dark';
      document.documentElement.classList.toggle('dark', isDark);
      document.documentElement.classList.toggle('light', !isDark);
      document.querySelectorAll('.theme-icon').forEach(el => {
        el.textContent = isDark ? '☀️' : '🌙';
      });
    }

    function toggleTheme() {
      if (!state) return;
      state.profile.theme = state.profile.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
      if (currentView === 'app') renderMainContent();
    }

    function toggleSound() {
      if (!state) return;
      state.profile.soundEnabled = !state.profile.soundEnabled;
      saveState();
      renderMainContent();
    }

    function setLang(code) {
      if (!I18N[code] || !state) return;
      state.profile.lang = code;
      saveState();
      applyLanguage();
      if (currentView === 'app') render();
    }

    function renderLangSwitchers() {
      const lang = getLang();
      const markup = ['ar', 'fr', 'en'].map(code => `
        <button type="button" onclick="setLang('${code}')" class="px-2.5 py-1 rounded-lg transition ${lang === code ? 'bg-[#121d2b] dark:bg-[#e65c53] text-white shadow-sm' : 'text-slate-500 hover:text-[#121d2b] dark:hover:text-white'}">
          ${code.toUpperCase()}
        </button>
      `).join('');

      const landSw = document.getElementById('landing-lang-switcher');
      const appSw = document.getElementById('app-lang-switcher');
      if (landSw) landSw.innerHTML = markup;
      if (appSw) appSw.innerHTML = markup;
    }

    function applyLanguage() {
      const lang = getLang();
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = t(key);
        if (val.includes('\n')) {
          el.innerHTML = escapeHtml(val).replace(/\n/g, '<br/>');
        } else {
          el.textContent = val;
        }
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.setAttribute('placeholder', t(key));
      });

      renderLangSwitchers();

      const mockAv = document.getElementById('mock-preview-avatar');
      if (mockAv) {
        const av = (state && state.profile && state.profile.avatar) || getDefaultAvatar();
        if (av.type === 'upload' && av.customUrl) {
          mockAv.innerHTML = `<img src="${escapeHtml(av.customUrl)}" onerror="handleAvatarImgError(this)" class="w-full h-full object-cover" />`;
        } else {
          const preset = AVATAR_PRESETS.find(p => p.id === av.presetId) || AVATAR_PRESETS[0];
          mockAv.innerHTML = preset.svg;
        }
      }

      const topAvBtn = document.getElementById('topbar-avatar-btn');
      if (topAvBtn) {
        topAvBtn.innerHTML = renderAvatar('sm', state && state.profile && state.profile.avatar, state && state.profile && state.profile.name);
        topAvBtn.title = t('avatar_edit_tooltip');
      }

      renderStoryScene();
      if (currentView === 'app') renderNavigation();
    }

    function handleSettingsTrackChange(track) {
      const branchLabel = document.getElementById('settings-branch-label');
      if (branchLabel) branchLabel.textContent = t('settings_stream');
      const branchInput = document.getElementById('settings-branch');
      if (branchInput && !branchInput.value.trim()) {
        branchInput.value = track === 'bac' ? 'علوم تجريبية' : 'Computer Science';
      }
    }

    function saveProfileSettings(e) {
      e.preventDefault();
      const nameVal = (document.getElementById('settings-name')?.value || '').trim();
      const trackVal = document.getElementById('settings-track')?.value || state.profile.track;
      const branchVal = (document.getElementById('settings-branch')?.value || '').trim();
      if (nameVal) state.profile.name = nameVal;
      state.profile.track = trackVal;
      state.profile.branch = branchVal || state.profile.branch;
      saveState();
      applyLanguage();
      renderMainContent();
      showToast(t('settings_saved'), 'success');
    }

    function switchDemoTrack(track) {
      const prevLang = getLang();
      const prevTheme = state.profile.theme;
      const prevSound = state.profile.soundEnabled;
      const prevAvatar = state.profile.avatar ? { ...state.profile.avatar } : getDefaultAvatar();
      const next = createDemoState(track);
      next.profile.lang = prevLang;
      next.profile.theme = prevTheme;
      next.profile.soundEnabled = prevSound;
      next.profile.avatar = prevAvatar;
      next.profile.onboarded = true;
      saveState(next);
      selectedSubjectId = null;
      navigate('dashboard');
      showToast(t('settings_saved'), 'success');
    }

    function confirmResetData() {
      openModal(`
        <div class="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl animate-pop text-center space-y-4">
          <div class="w-12 h-12 rounded-2xl bg-[#fdeceb] text-[#e65c53] text-2xl flex items-center justify-center mx-auto">🗑</div>
          <h3 class="text-lg font-extrabold text-[#121d2b] dark:text-white">${t('settings_reset_all')}</h3>
          <p class="text-xs sm:text-sm text-slate-500 leading-relaxed">${t('settings_reset_confirm')}</p>
          <div class="flex items-center justify-center gap-2.5 pt-2">
            <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">${t('btn_cancel')}</button>
            <button type="button" onclick="resetAllData()" class="px-5 py-2.5 rounded-xl bg-[#e65c53] hover:bg-[#d44c43] text-white text-xs font-bold">${t('btn_delete')}</button>
          </div>
        </div>
      `);
    }

    function resetAllData() {
      const prevLang = getLang();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        // Ignore storage clear errors
      }
      const fresh = createDemoState('bac');
      fresh.profile.lang = prevLang;
      saveState(fresh);
      closeModal();
      selectedSubjectId = null;
      applyTheme();
      applyLanguage();
      if (currentView === 'app') navigate('dashboard');
      showToast(t('toast_deleted'), 'info');
    }

    // =======================================================================
    // 3.6 LANDING PAGE INTERACTIVE SCROLL STORY (Pixar-style Student)
    // =======================================================================
    function setStoryStep(idx) {
      storyStep = Math.max(0, Math.min(3, Number(idx) || 0));
      renderStoryScene();
    }

    function renderStoryScene() {
      const moods = t('story_moods');
      const bubbles = t('story_bubbles');
      const moodEl = document.getElementById('story-mood-label');
      if (moodEl && Array.isArray(moods)) {
        moodEl.textContent = moods[storyStep] || '';
      }

      if (Array.isArray(bubbles)) {
        bubbles.forEach((text, i) => {
          const el = document.getElementById(`story-bubble-${i}`);
          if (!el) return;
          el.textContent = text;
          const active = i === storyStep;
          el.className = `cursor-pointer p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 text-start text-xs sm:text-sm font-bold leading-relaxed transition-all duration-300 ${
            active
              ? 'border-[#e65c53] text-[#121d2b] dark:text-white shadow-xl scale-[1.03] opacity-100'
              : 'border-slate-200/80 dark:border-slate-800 text-slate-400 dark:text-slate-500 shadow-sm opacity-55 hover:opacity-85'
          }`;
        });
      }

      const dotsEl = document.getElementById('story-dots');
      if (dotsEl) {
        dotsEl.innerHTML = [0, 1, 2, 3].map(i => `
          <button type="button" onclick="setStoryStep(${i})" aria-label="Step ${i + 1}" class="h-2 rounded-full transition-all duration-300 ${
            i === storyStep ? 'w-8 bg-[#e65c53]' : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
          }"></button>
        `).join('');
      }

      const head = document.getElementById('char-head-group');
      const eyes = document.getElementById('char-eyes');
      const brows = document.getElementById('char-brows');
      const mouth = document.getElementById('char-mouth');
      if (!eyes || !brows || !mouth) return;

      if (head) {
        const transforms = ['rotate(0deg)', 'rotate(-4deg)', 'rotate(2.5deg)', 'translateY(4px) rotate(1deg)'];
        head.style.transform = transforms[storyStep] || 'rotate(0deg)';
      }

      if (storyStep === 0) {
        // Optimistic happy smile
        eyes.innerHTML = `
          <ellipse cx="94" cy="98" rx="9" ry="10.5" fill="#fff"/>
          <ellipse cx="126" cy="98" rx="9" ry="10.5" fill="#fff"/>
          <circle cx="94.5" cy="98.5" r="5.6" fill="#3a2822"/>
          <circle cx="125.5" cy="98.5" r="5.6" fill="#3a2822"/>
          <circle cx="94.5" cy="98.5" r="3" fill="#141114"/>
          <circle cx="125.5" cy="98.5" r="3" fill="#141114"/>
          <circle cx="97" cy="95.5" r="2.1" fill="#fff"/>
          <circle cx="128" cy="95.5" r="2.1" fill="#fff"/>
        `;
        brows.innerHTML = `
          <path d="M84 85 Q94 79 103 83" fill="none" stroke="#2c2832" stroke-width="4" stroke-linecap="round"/>
          <path d="M117 83 Q126 79 136 85" fill="none" stroke="#2c2832" stroke-width="4" stroke-linecap="round"/>
        `;
        mouth.innerHTML = `
          <path d="M97 122 Q110 135 123 122 Q110 126 97 122 Z" fill="#fff" stroke="#a64b3a" stroke-width="2" stroke-linejoin="round"/>
        `;
      } else if (storyStep === 1) {
        // Curious & thinking upward
        eyes.innerHTML = `
          <ellipse cx="94" cy="98" rx="9" ry="10.5" fill="#fff"/>
          <ellipse cx="126" cy="98" rx="9" ry="10.5" fill="#fff"/>
          <circle cx="96" cy="95" r="5.2" fill="#3a2822"/>
          <circle cx="128" cy="95" r="5.2" fill="#3a2822"/>
          <circle cx="96" cy="95" r="2.8" fill="#141114"/>
          <circle cx="128" cy="95" r="2.8" fill="#141114"/>
          <circle cx="98" cy="92.5" r="1.9" fill="#fff"/>
          <circle cx="130" cy="92.5" r="1.9" fill="#fff"/>
        `;
        brows.innerHTML = `
          <path d="M84 85 Q94 82 103 85" fill="none" stroke="#2c2832" stroke-width="4" stroke-linecap="round"/>
          <path d="M117 79 Q127 72 136 80" fill="none" stroke="#2c2832" stroke-width="4" stroke-linecap="round"/>
        `;
        mouth.innerHTML = `
          <ellipse cx="111" cy="126" rx="5.5" ry="4" fill="#8f4338"/>
        `;
      } else if (storyStep === 2) {
        // Worried / stressed
        eyes.innerHTML = `
          <ellipse cx="94" cy="98" rx="9.5" ry="10.8" fill="#fff"/>
          <ellipse cx="126" cy="98" rx="9.5" ry="10.8" fill="#fff"/>
          <circle cx="94" cy="99" r="5" fill="#3a2822"/>
          <circle cx="126" cy="99" r="5" fill="#3a2822"/>
          <circle cx="94" cy="99" r="2.6" fill="#141114"/>
          <circle cx="126" cy="99" r="2.6" fill="#141114"/>
          <circle cx="96.5" cy="96" r="1.8" fill="#fff"/>
          <circle cx="128.5" cy="96" r="1.8" fill="#fff"/>
        `;
        brows.innerHTML = `
          <path d="M84 86 Q94 81 103 77" fill="none" stroke="#2c2832" stroke-width="4" stroke-linecap="round"/>
          <path d="M117 77 Q126 81 136 86" fill="none" stroke="#2c2832" stroke-width="4" stroke-linecap="round"/>
        `;
        mouth.innerHTML = `
          <path d="M99 128 Q105 123 110 126 Q115 123 121 128" fill="none" stroke="#9e4d3f" stroke-width="3" stroke-linecap="round"/>
        `;
      } else {
        // Tired & downcast
        eyes.innerHTML = `
          <ellipse cx="94" cy="100" rx="9" ry="7.5" fill="#fff"/>
          <ellipse cx="126" cy="100" rx="9" ry="7.5" fill="#fff"/>
          <circle cx="94" cy="102" r="4.6" fill="#3a2822"/>
          <circle cx="126" cy="102" r="4.6" fill="#3a2822"/>
          <path d="M84 96 Q94 99 104 96 L104 91 L84 91 Z" fill="#e9b288"/>
          <path d="M116 96 Q126 99 136 96 L136 91 L116 91 Z" fill="#e9b288"/>
          <path d="M85 96 Q94 100 103 96" fill="none" stroke="#3b2822" stroke-width="2" stroke-linecap="round"/>
          <path d="M117 96 Q126 100 135 96" fill="none" stroke="#3b2822" stroke-width="2" stroke-linecap="round"/>
        `;
        brows.innerHTML = `
          <path d="M84 87 Q93 83 102 79" fill="none" stroke="#2c2832" stroke-width="3.8" stroke-linecap="round"/>
          <path d="M118 79 Q127 83 136 87" fill="none" stroke="#2c2832" stroke-width="3.8" stroke-linecap="round"/>
        `;
        mouth.innerHTML = `
          <path d="M100 129 Q110 122 120 129" fill="none" stroke="#9e4d3f" stroke-width="3" stroke-linecap="round"/>
        `;
      }
    }

    function handleLandingScroll() {
      if (currentView !== 'landing') return;
      const section = document.getElementById('story-section');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const nextStep = Math.min(3, Math.floor(progress * 4));
      if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.4 && nextStep !== storyStep) {
        storyStep = nextStep;
        renderStoryScene();
      }
    }

    // =======================================================================
    // 3.7 NAVIGATION & APPLICATION SHELL VIEWS
    // =======================================================================
    const NAV_ITEMS = [
      { id: 'dashboard', icon: '▣', key: 'nav_dashboard' },
      { id: 'subjects',  icon: '▤', key: 'nav_subjects' },
      { id: 'planner',   icon: '☑', key: 'nav_planner' },
      { id: 'focus',     icon: '⏱', key: 'nav_focus' },
      { id: 'library',   icon: '▥', key: 'nav_library' },
      { id: 'settings',  icon: '⚙️', key: 'nav_settings' }
    ];

    function enterApp(route = 'dashboard') {
      currentView = 'app';
      const landing = document.getElementById('landing-view');
      const shell = document.getElementById('app-shell');
      if (landing) landing.classList.add('hidden');
      if (shell) shell.classList.remove('hidden');
      closeModal();
      navigate(route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function goToLanding() {
      currentView = 'landing';
      const landing = document.getElementById('landing-view');
      const shell = document.getElementById('app-shell');
      if (shell) shell.classList.add('hidden');
      if (landing) landing.classList.remove('hidden');
      applyLanguage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function navigate(route, subjectId = null) {
      currentRoute = route || 'dashboard';
      if (route === 'subject-detail' && subjectId) {
        selectedSubjectId = subjectId;
      } else if (route !== 'subject-detail') {
        selectedSubjectId = null;
      }
      if (route === 'focus' && !timerRuntime.subjectId && state.subjects[0]) {
        timerRuntime.subjectId = state.subjects[0].id;
      }
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function render() {
      applyStaticBrandLogos();
      applyTheme();
      renderLangSwitchers();
      renderNavigation();
      const topAvBtn = document.getElementById('topbar-avatar-btn');
      if (topAvBtn) {
        topAvBtn.innerHTML = renderAvatar('sm', state.profile.avatar, state.profile.name);
        topAvBtn.title = t('avatar_edit_tooltip');
      }
      renderMainContent();
    }

    function renderNavigation() {
      const activeKey = currentRoute === 'subject-detail' ? 'subjects' : currentRoute;
      const titles = {
        dashboard: [t('nav_dashboard'), t('sub_dashboard')],
        subjects: [t('nav_subjects'), t('sub_subjects')],
        'subject-detail': [(getSubject(selectedSubjectId)?.name || t('nav_subjects')), t('sub_subjects')],
        planner: [t('nav_planner'), t('sub_planner')],
        focus: [t('nav_focus'), t('sub_focus')],
        library: [t('nav_library'), t('sub_library')],
        settings: [t('nav_settings'), t('sub_settings')]
      };

      const titlePair = titles[currentRoute] || titles.dashboard;
      const topTitle = document.getElementById('topbar-title');
      const topSub = document.getElementById('topbar-subtitle');
      if (topTitle) topTitle.textContent = titlePair[0];
      if (topSub) topSub.textContent = titlePair[1];

      const desktopNav = document.getElementById('desktop-nav');
      if (desktopNav) {
        desktopNav.innerHTML = NAV_ITEMS.map(item => {
          const active = activeKey === item.id;
          return `
            <button type="button" onclick="navigate('${item.id}')" class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition ${
              active
                ? 'bg-white text-[#121d2b] shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }">
              <span class="text-base ${active ? 'text-[#e65c53]' : ''}">${item.icon}</span>
              <span class="truncate">${t(item.key)}</span>
            </button>
          `;
        }).join('');
      }

      const mobileNav = document.getElementById('mobile-nav');
      if (mobileNav) {
        mobileNav.innerHTML = NAV_ITEMS.slice(0, 5).map(item => {
          const active = activeKey === item.id;
          return `
            <button type="button" onclick="navigate('${item.id}')" class="flex flex-col items-center justify-center gap-0.5 px-2 py-1.5 rounded-xl min-w-[54px] transition ${
              active ? 'text-[#e65c53]' : 'text-slate-400'
            }">
              <span class="text-lg leading-none">${item.icon}</span>
              <span class="text-[10px] font-bold truncate max-w-[64px]">${t(item.key)}</span>
            </button>
          `;
        }).join('');
      }
    }

    function handleGlobalSearch(val) {
      globalSearch = String(val || '').trim().toLowerCase();
      if (currentView === 'app' && ['dashboard', 'subjects', 'planner', 'library'].includes(currentRoute)) {
        renderMainContent();
      }
    }

    function renderMainContent() {
      const main = document.getElementById('main-content');
      if (!main) return;
      try {
        if (currentRoute === 'dashboard') main.innerHTML = renderDashboard();
        else if (currentRoute === 'subjects') main.innerHTML = renderSubjects();
        else if (currentRoute === 'subject-detail') main.innerHTML = renderSubjectDetail();
        else if (currentRoute === 'planner') main.innerHTML = renderPlanner();
        else if (currentRoute === 'focus') main.innerHTML = renderFocus();
        else if (currentRoute === 'library') main.innerHTML = renderLibrary();
        else if (currentRoute === 'settings') main.innerHTML = renderSettings();
        else main.innerHTML = renderDashboard();
      } catch (err) {
        console.error('Render error:', err);
        main.innerHTML = `<div class="p-6 rounded-2xl bg-[#fdeceb] text-[#e65c53] text-sm font-bold">${escapeHtml(err.message)}</div>`;
      }
    }

    // --- Helper Stats for Views ---
    function getUpcomingExams() {
      return [...(state.exams || [])]
        .filter(e => daysUntil(e.date) >= 0)
        .sort((a, b) => a.date.localeCompare(b.date));
    }

    function getWeeklyMinutes() {
      const cutoff = dateOffset(-6);
      return (state.sessions || [])
        .filter(s => s.date >= cutoff)
        .reduce((sum, s) => sum + (Number(s.minutes) || 0), 0);
    }

    function getSubjectMinutes(subjectId) {
      return (state.sessions || [])
        .filter(s => s.subjectId === subjectId)
        .reduce((sum, s) => sum + (Number(s.minutes) || 0), 0);
    }

    function getTaskStatusMeta(task) {
      if (task.done) {
        return { label: t('status_done'), cls: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400' };
      }
      const d = daysUntil(task.dueDate);
      if (d < 0) return { label: t('status_overdue'), cls: 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400' };
      if (d === 0) return { label: t('status_today'), cls: 'bg-[#fdeceb] dark:bg-[#e65c53]/15 text-[#e65c53]' };
      return { label: t('status_upcoming'), cls: 'bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400' };
    }

    function setDashHeroTab(tab) {
      dashHeroTab = tab;
      renderMainContent();
    }

    function renderContributionGraph() {
      const weeks = 16;
      const totalDays = weeks * 7;
      const today = todayKey();
      const totalAct = getContributionTotal();
      const streak = getStreakDays();

      const cells = [];
      for (let i = totalDays - 1; i >= 0; i--) {
        const key = dateOffset(-i);
        const count = Number((state.activity && state.activity[key]) || 0);
        let color = 'bg-slate-100 dark:bg-slate-800';
        if (count >= 5) color = 'bg-emerald-600 dark:bg-emerald-500';
        else if (count >= 3) color = 'bg-emerald-500 dark:bg-emerald-600';
        else if (count === 2) color = 'bg-emerald-300 dark:bg-emerald-700';
        else if (count === 1) color = 'bg-emerald-200 dark:bg-emerald-800';

        const ring = key === today ? 'ring-2 ring-[#e65c53] ring-offset-1 dark:ring-offset-slate-900' : '';
        cells.push(`<div class="contrib-cell w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-[4px] ${color} ${ring}" title="${escapeHtml(key)} • ${count} ${escapeHtml(t('dash_contrib_total'))}"></div>`);
      }

      const columns = [];
      for (let w = 0; w < weeks; w++) {
        columns.push(`<div class="flex flex-col gap-1.5">${cells.slice(w * 7, w * 7 + 7).join('')}</div>`);
      }

      return `
        <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6">
          <div class="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <h3 class="text-sm sm:text-base font-extrabold text-[#121d2b] dark:text-white">${t('dash_contrib_title')}</h3>
              <p class="text-[11px] sm:text-xs text-slate-400 mt-0.5">${t('dash_contrib_sub')}</p>
            </div>
            <div class="flex items-center gap-2 text-[11px] font-bold">
              <span class="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">${totalAct} ${t('dash_contrib_total')}</span>
              <span class="px-2.5 py-1 rounded-full bg-[#fdeceb] dark:bg-[#e65c53]/15 text-[#e65c53]">🔥 ${streak} ${t('dash_streak')}</span>
            </div>
          </div>
          <div class="overflow-x-auto pb-1">
            <div class="inline-flex gap-1.5" dir="ltr">${columns.join('')}</div>
          </div>
          <div class="flex items-center justify-end gap-1.5 text-[10px] font-bold text-slate-400 mt-3">
            <span>${t('dash_contrib_less')}</span>
            <span class="w-3 h-3 rounded-[3px] bg-slate-100 dark:bg-slate-800"></span>
            <span class="w-3 h-3 rounded-[3px] bg-emerald-200 dark:bg-emerald-800"></span>
            <span class="w-3 h-3 rounded-[3px] bg-emerald-300 dark:bg-emerald-700"></span>
            <span class="w-3 h-3 rounded-[3px] bg-emerald-500 dark:bg-emerald-600"></span>
            <span class="w-3 h-3 rounded-[3px] bg-emerald-600 dark:bg-emerald-500"></span>
            <span>${t('dash_contrib_more')}</span>
          </div>
        </div>
      `;
    }

    function renderHatchedPieChart(doneCount, leftCount) {
      const total = Math.max(1, doneCount + leftCount);
      const donePct = Math.round((doneCount / total) * 100);
      const leftPct = 100 - donePct;
      const angleRad = ((donePct / 100) * 360 - 90) * (Math.PI / 180);
      const r = 46;
      const cx = 60;
      const cy = 60;
      const x = cx + r * Math.cos(angleRad);
      const y = cy + r * Math.sin(angleRad);
      const largeArcDone = donePct > 50 ? 1 : 0;
      const largeArcLeft = leftPct > 50 ? 1 : 0;

      let chartPaths = '';
      if (donePct === 100) {
        chartPaths = `<circle cx="60" cy="60" r="46" fill="url(#dashHatch)"/>`;
      } else if (donePct === 0) {
        chartPaths = `<circle cx="60" cy="60" r="46" fill="#fdeceb" stroke="#e65c53" stroke-width="2"/>`;
      } else {
        chartPaths = `
          <path d="M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 ${largeArcDone} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z" fill="url(#dashHatch)"/>
          <path d="M ${cx} ${cy} L ${x.toFixed(1)} ${y.toFixed(1)} A ${r} ${r} 0 ${largeArcLeft} 1 ${cx} ${cy - r} Z" fill="#fdeceb" stroke="#e65c53" stroke-width="1.8" transform="translate(2, -2)"/>
        `;
      }

      return `
        <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 text-center">
          <div class="flex items-center justify-between mb-2">
            <h3 class="text-sm font-extrabold text-[#121d2b] dark:text-white">${t('dash_pie_title')}</h3>
            <span class="text-[11px] font-bold text-slate-400">${doneCount + leftCount}</span>
          </div>
          <svg viewBox="0 0 124 124" class="w-40 h-40 mx-auto my-2">
            <defs>
              <pattern id="dashHatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <rect width="6" height="6" fill="#121d2b"/>
                <line x1="0" y1="0" x2="0" y2="6" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1.8"/>
              </pattern>
            </defs>
            ${chartPaths}
          </svg>
          <div class="flex items-center justify-center gap-5 text-xs font-bold mt-2">
            <span class="flex items-center gap-1.5 text-[#121d2b] dark:text-slate-200"><span class="w-2.5 h-2.5 rounded-full bg-[#121d2b] dark:bg-slate-200"></span>${t('dash_pie_done')} ${donePct}%</span>
            <span class="flex items-center gap-1.5 text-[#e65c53]"><span class="w-2.5 h-2.5 rounded-full bg-[#e65c53]"></span>${t('dash_pie_left')} ${leftPct}%</span>
          </div>
        </div>
      `;
    }

    function renderDashboard() {
      const exams = getUpcomingExams();
      const nextExam = exams[0] || null;
      const nextExamSubj = nextExam ? getSubject(nextExam.subjectId) : null;
      const weeklyMins = getWeeklyMinutes();
      const doneCount = state.tasks.filter(tk => tk.done).length;
      const leftCount = state.tasks.filter(tk => !tk.done).length;
      const streak = getStreakDays();

      const filteredTasks = state.tasks
        .filter(tk => {
          if (!globalSearch) return true;
          const subj = getSubject(tk.subjectId);
          return tk.title.toLowerCase().includes(globalSearch) || (subj && subj.name.toLowerCase().includes(globalSearch));
        })
        .slice(0, 6);

      let heroCardBody = '';
      if (dashHeroTab === 'exams') {
        heroCardBody = `
          <div class="w-full space-y-2.5">
            ${exams.length ? exams.slice(0, 3).map(ex => {
              const s = getSubject(ex.subjectId);
              const d = daysUntil(ex.date);
              return `
                <div class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                  <div class="min-w-0">
                    <div class="text-xs sm:text-sm font-extrabold text-[#121d2b] dark:text-white truncate">${escapeHtml(ex.title)}</div>
                    <div class="text-[11px] text-slate-400">${escapeHtml(s?.name || '')} • ${escapeHtml(ex.date)}</div>
                  </div>
                  <span class="px-3 py-1 rounded-full bg-[#fdeceb] text-[#e65c53] text-xs font-black shrink-0">${d === 0 ? t('unit_day_today') : `${d} ${t('unit_days')}`}</span>
                </div>
              `;
            }).join('') : `<div class="text-xs text-slate-400 py-4 text-center">${t('dash_no_exam')}</div>`}
            <button type="button" onclick="openExamModal()" class="text-xs font-bold text-[#e65c53] hover:underline">+ ${t('dash_add_exam')}</button>
          </div>
        `;
      } else if (dashHeroTab === 'tracks') {
        heroCardBody = `
          <div class="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button type="button" onclick="switchDemoTrack('bac')" class="p-4 rounded-2xl border-2 text-start transition ${state.profile.track === 'bac' ? 'border-[#121d2b] dark:border-[#e65c53] bg-slate-50 dark:bg-slate-800' : 'border-slate-200 dark:border-slate-700 hover:border-slate-400'}">
              <div class="text-xl mb-1">🎓</div>
              <div class="font-extrabold text-sm">${t('track_bac')}</div>
              <div class="text-[11px] text-slate-400 mt-0.5">${t('settings_switch_bac')}</div>
            </button>
            <button type="button" onclick="switchDemoTrack('uni')" class="p-4 rounded-2xl border-2 text-start transition ${state.profile.track === 'uni' ? 'border-[#121d2b] dark:border-[#e65c53] bg-slate-50 dark:bg-slate-800' : 'border-slate-200 dark:border-slate-700 hover:border-slate-400'}">
              <div class="text-xl mb-1">🏛️</div>
              <div class="font-extrabold text-sm">${t('track_uni')}</div>
              <div class="text-[11px] text-slate-400 mt-0.5">${t('settings_switch_uni')}</div>
            </button>
          </div>
        `;
      } else {
        const dLeft = nextExam ? daysUntil(nextExam.date) : null;
        heroCardBody = `
          <div class="relative overflow-hidden w-full sm:w-64 min-h-[144px] rounded-2xl bg-[#121d2b] text-white p-5 flex flex-col justify-between shrink-0 shadow-lg">
            <svg viewBox="0 0 120 120" class="pointer-events-none absolute -top-6 -end-6 w-32 h-32 opacity-95">
              <path d="M90,30 L120,0 L120,18 Z M90,30 L120,30 L120,44 Z M90,30 L114,56 L104,64 Z M90,30 L88,68 L76,65 Z M90,30 L64,54 L58,42 Z M90,30 L64,22 L72,10 Z M90,30 L88,0 L102,0 Z" fill="#e65c53"/>
            </svg>
            <div class="text-[11px] font-bold text-slate-300 relative z-10">${t('dash_next_exam')}</div>
            <div class="relative z-10 mt-3">
              ${nextExam ? `
                <div class="text-3xl font-black">${dLeft === 0 ? t('unit_day_today') : dLeft} ${dLeft === 0 ? '' : `<span class="text-sm font-semibold text-slate-300">${t('unit_days')}</span>`}</div>
                <div class="text-xs font-semibold text-slate-300 mt-1 truncate">${escapeHtml(nextExam.title)}</div>
                <div class="text-[10px] text-slate-400 mt-0.5">${escapeHtml(nextExamSubj?.name || '')}</div>
              ` : `
                <div class="text-sm font-bold text-slate-200">${t('dash_no_exam')}</div>
                <button type="button" onclick="openExamModal()" class="mt-2 px-3 py-1 rounded-lg bg-[#e65c53] text-white text-[11px] font-bold">+ ${t('dash_add_exam')}</button>
              `}
            </div>
          </div>

          <div class="flex-1 w-full space-y-4">
            <div>
              <div class="text-[11px] font-bold text-slate-400 mb-1">${t('dash_weekly_focus')}</div>
              <div class="inline-block relative px-3.5 py-1 text-2xl sm:text-3xl font-black text-[#121d2b] dark:text-white">
                <span>${formatMinutes(weeklyMins)}</span>
                <svg viewBox="0 0 110 44" class="pointer-events-none absolute inset-0 w-full h-full overflow-visible">
                  <ellipse cx="55" cy="22" rx="52" ry="19" fill="none" stroke="#121d2b" class="dark:stroke-[#e65c53]" stroke-width="2" stroke-linecap="round" transform="rotate(-3 55 22)"/>
                </svg>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <div class="text-slate-400 text-[10px] font-bold">${t('dash_completed')}</div>
                <div class="font-black text-emerald-600 text-base">${doneCount}</div>
              </div>
              <div>
                <div class="text-slate-400 text-[10px] font-bold">${t('dash_remaining')}</div>
                <div class="font-black text-[#e65c53] text-base">${leftCount}</div>
              </div>
              <div>
                <div class="text-slate-400 text-[10px] font-bold">${t('dash_streak')}</div>
                <div class="font-black text-[#121d2b] dark:text-white text-base">🔥 ${streak}</div>
              </div>
            </div>
          </div>
        `;
      }

      return `
        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 animate-fade-in">
          <!-- Main Left 8 Columns -->
          <div class="xl:col-span-8 space-y-6">
            <!-- Tabbed Pepper Hero Card -->
            <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6">
              <div class="flex flex-wrap items-center gap-5 border-b border-slate-100 dark:border-slate-800 pb-3 mb-5 text-xs sm:text-sm font-bold">
                ${[
                  { id: 'overview', label: t('dash_hero_tab_overview') },
                  { id: 'exams', label: t('dash_hero_tab_exams') },
                  { id: 'tracks', label: t('dash_hero_tab_tracks') }
                ].map(tab => `
                  <button type="button" onclick="setDashHeroTab('${tab.id}')" class="pb-1 transition border-b-2 ${
                    dashHeroTab === tab.id
                      ? 'border-[#121d2b] dark:border-[#e65c53] text-[#121d2b] dark:text-white'
                      : 'border-transparent text-slate-400 hover:text-[#121d2b] dark:hover:text-white'
                  }">${tab.label}</button>
                `).join('')}
              </div>

              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-5">
                ${heroCardBody}
              </div>

              <!-- Quick Action Pills -->
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-bold">
                <button type="button" onclick="navigate('focus')" class="px-3 py-2.5 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white hover:opacity-90 transition">⏱ ${t('dash_go_focus')}</button>
                <button type="button" onclick="openSubjectModal()" class="px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition">+ ${t('subj_add_btn')}</button>
                <button type="button" onclick="openExamModal()" class="px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition">📅 ${t('dash_add_exam')}</button>
                <button type="button" onclick="navigate('library')" class="px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition">▥ ${t('dash_go_library')}</button>
              </div>
            </div>

            <!-- Tasks Table -->
            <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6">
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-sm sm:text-base font-extrabold text-[#121d2b] dark:text-white">${t('dash_recent_tasks')}</h3>
                <button type="button" onclick="navigate('planner')" class="text-xs font-bold text-[#e65c53] hover:underline">${t('btn_view_all')} →</button>
              </div>

              ${filteredTasks.length ? `
                <div class="space-y-2">
                  ${filteredTasks.map(tk => {
                    const s = getSubject(tk.subjectId);
                    const c = getColorObj(s?.color);
                    const st = getTaskStatusMeta(tk);
                    return `
                      <div class="flex items-center justify-between gap-3 p-3 rounded-2xl border border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                        <div class="flex items-center gap-3 min-w-0">
                          <button type="button" onclick="toggleTask('${tk.id}')" class="w-5 h-5 rounded-md border-2 shrink-0 flex items-center justify-center text-[11px] font-black transition ${
                            tk.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-600 hover:border-[#e65c53]'
                          }">${tk.done ? '✓' : ''}</button>
                          <div class="min-w-0">
                            <div class="text-xs sm:text-sm font-bold truncate ${tk.done ? 'line-through text-slate-400' : 'text-[#121d2b] dark:text-white'}">${escapeHtml(tk.title)}</div>
                            <div class="flex items-center gap-2 text-[10px] sm:text-[11px] text-slate-400 mt-0.5">
                              <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full ${c.dot}"></span>${escapeHtml(s?.name || '')}</span>
                              <span>•</span>
                              <span>${escapeHtml(tk.dueDate)}</span>
                            </div>
                          </div>
                        </div>
                        <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold shrink-0 ${st.cls}">${st.label}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              ` : `<div class="py-8 text-center text-xs text-slate-400">${t('planner_empty_tasks')}</div>`}
            </div>

            <!-- GitHub-Style Activity Graph -->
            ${renderContributionGraph()}
          </div>

          <!-- Right Sidebar 4 Columns -->
          <div class="xl:col-span-4 space-y-6">
            <!-- Profile & Quick Stats Card -->
            <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 text-center space-y-4">
              <button type="button" onclick="openAvatarModal()" class="inline-block rounded-full hover:scale-105 transition focus:outline-none focus:ring-2 focus:ring-[#e65c53]/40" title="${t('avatar_edit_tooltip')}">
                ${renderAvatar('lg', state.profile.avatar, state.profile.name, 'shadow-md mx-auto')}
              </button>
              <div>
                <div class="text-xs text-slate-400 font-semibold">${t('ob_welcome')}</div>
                <div class="text-lg font-black text-[#121d2b] dark:text-white mt-0.5">${escapeHtml(state.profile.name)}</div>
                <span class="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500">${state.profile.track === 'bac' ? t('track_bac') : t('track_uni')} • ${escapeHtml(state.profile.branch || '')}</span>
              </div>

              <div class="space-y-2.5 pt-2 text-start">
                <div class="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                  <div class="flex items-center gap-3">
                    <span class="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-900/50 text-sky-600 flex items-center justify-center font-black">✓</span>
                    <div>
                      <div class="text-[11px] font-bold text-slate-400">${t('dash_completed')}</div>
                      <div class="text-sm font-black text-[#121d2b] dark:text-white">${doneCount}</div>
                    </div>
                  </div>
                </div>
                <div class="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                  <div class="flex items-center gap-3">
                    <span class="w-9 h-9 rounded-xl bg-[#fdeceb] dark:bg-[#e65c53]/20 text-[#e65c53] flex items-center justify-center font-black">!</span>
                    <div>
                      <div class="text-[11px] font-bold text-slate-400">${t('dash_remaining')}</div>
                      <div class="text-sm font-black text-[#121d2b] dark:text-white">${leftCount}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Hatched Pie Chart -->
            ${renderHatchedPieChart(doneCount, leftCount)}
          </div>
        </div>
      `;
    }

    // =======================================================================
    // 3.7.2 SUBJECTS HUB & SUBJECT DETAIL (4 Tabs)
    // =======================================================================
    function openSubjectDetail(id, tab = 'notes') {
      subjectTab = tab;
      navigate('subject-detail', id);
    }

    function setSubjectTab(tab) {
      subjectTab = tab;
      renderMainContent();
    }

    function renderSubjects() {
      const list = state.subjects.filter(s => !globalSearch || s.name.toLowerCase().includes(globalSearch));
      return `
        <div class="space-y-6 animate-fade-in">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h2 class="text-lg sm:text-xl font-black text-[#121d2b] dark:text-white">${t('nav_subjects')} (${list.length})</h2>
            <button type="button" onclick="openSubjectModal()" class="px-5 py-2.5 rounded-xl bg-[#121d2b] hover:bg-[#1e2d40] dark:bg-[#e65c53] text-white text-xs sm:text-sm font-bold shadow-sm transition">+ ${t('subj_add_btn')}</button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            ${list.map(s => {
              const c = getColorObj(s.color);
              const openTasks = state.tasks.filter(tk => tk.subjectId === s.id && !tk.done).length;
              const notesCount = state.notes.filter(n => n.subjectId === s.id).length;
              const filesCount = state.files.filter(f => f.subjectId === s.id).length;
              const mins = getSubjectMinutes(s.id);
              return `
                <div class="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between hover:-translate-y-1 transition shadow-sm">
                  <div class="flex items-start justify-between gap-3">
                    <button type="button" onclick="openSubjectDetail('${s.id}')" class="flex items-center gap-3 text-start min-w-0 flex-1">
                      <div class="w-11 h-11 rounded-2xl ${c.soft} ${c.text} flex items-center justify-center font-black text-lg shrink-0">▤</div>
                      <div class="min-w-0">
                        <h3 class="text-sm sm:text-base font-extrabold text-[#121d2b] dark:text-white truncate">${escapeHtml(s.name)}</h3>
                        <span class="text-[11px] font-bold ${c.text}">${formatMinutes(mins)}</span>
                      </div>
                    </button>
                    <button type="button" onclick="deleteSubject('${s.id}')" class="opacity-60 hover:opacity-100 text-xs text-slate-400 hover:text-[#e65c53] p-1" title="${t('btn_delete')}">✕</button>
                  </div>

                  <div class="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-center text-[11px]">
                    <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <div class="font-black text-[#121d2b] dark:text-white">${openTasks}</div>
                      <div class="text-slate-400 truncate">${t('subj_open_tasks')}</div>
                    </div>
                    <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <div class="font-black text-[#121d2b] dark:text-white">${notesCount}</div>
                      <div class="text-slate-400 truncate">${t('subj_notes')}</div>
                    </div>
                    <div class="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <div class="font-black text-[#121d2b] dark:text-white">${filesCount}</div>
                      <div class="text-slate-400 truncate">${t('subj_files')}</div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    function renderSubjectDetail() {
      const s = getSubject(selectedSubjectId);
      if (!s) return renderSubjects();
      const c = getColorObj(s.color);
      const sNotes = state.notes.filter(n => n.subjectId === s.id);
      const sFiles = state.files.filter(f => f.subjectId === s.id);
      const sTasks = state.tasks.filter(tk => tk.subjectId === s.id);
      const sSessions = state.sessions.filter(ss => ss.subjectId === s.id);
      const totalMins = getSubjectMinutes(s.id);
      const allMins = Math.max(1, state.sessions.reduce((sum, ss) => sum + (Number(ss.minutes) || 0), 0));
      const sharePct = Math.round((totalMins / allMins) * 100);

      let tabBody = '';
      if (subjectTab === 'notes') {
        tabBody = `
          <div class="flex justify-end mb-4">
            <button type="button" onclick="createBlankNote('${s.id}')" class="px-4 py-2 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs font-bold">+ ${t('subj_new_note')}</button>
          </div>
          ${sNotes.length ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${sNotes.map(n => `
                <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
                  <div class="flex items-center justify-between gap-2">
                    <input type="text" dir="auto" value="${escapeHtml(n.title)}" oninput="autoSaveNote('${n.id}', 'title', this.value)" placeholder="${t('subj_note_title_ph')}" class="w-full bg-transparent text-sm font-extrabold text-[#121d2b] dark:text-white focus:outline-none" />
                    <button type="button" onclick="deleteNote('${n.id}')" class="text-slate-400 hover:text-[#e65c53] text-xs">✕</button>
                  </div>
                  <textarea dir="auto" rows="4" oninput="autoSaveNote('${n.id}', 'body', this.value)" placeholder="${t('subj_note_body_ph')}" class="w-full bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 text-xs sm:text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#e65c53]/30">${escapeHtml(n.body)}</textarea>
                  <div class="flex items-center justify-between text-[10px] text-slate-400 font-bold">
                    <span>${escapeHtml(n.updatedAt || todayKey())}</span>
                    <span>✓ ${t('subj_saved_auto')}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="py-12 text-center text-xs text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">${t('subj_empty_notes')}</div>`}
        `;
      } else if (subjectTab === 'files') {
        tabBody = `
          <div class="flex justify-end mb-4">
            <button type="button" onclick="openFileModal('${s.id}')" class="px-4 py-2 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs font-bold">+ ${t('subj_new_file')}</button>
          </div>
          ${sFiles.length ? `
            <div class="space-y-3">
              ${sFiles.map(f => `
                <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div class="text-sm font-extrabold text-[#121d2b] dark:text-white">${escapeHtml(f.title)}</div>
                    <div class="text-xs text-slate-400 mt-0.5">${escapeHtml(f.type)} ${f.description ? `• ${escapeHtml(f.description)}` : ''}</div>
                  </div>
                  <div class="flex items-center gap-2 text-xs font-bold">
                    <button type="button" onclick="openPublicSharePreview('${f.id}', false)" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200">${t('lib_preview')}</button>
                    <button type="button" onclick="deleteFile('${f.id}')" class="px-3 py-1.5 rounded-lg bg-[#fdeceb] text-[#e65c53]">${t('btn_delete')}</button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="py-12 text-center text-xs text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">${t('subj_empty_files')}</div>`}
        `;
      } else if (subjectTab === 'tasks') {
        tabBody = `
          <div class="flex justify-end mb-4">
            <button type="button" onclick="openTaskModal('${s.id}')" class="px-4 py-2 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs font-bold">+ ${t('btn_new_task')}</button>
          </div>
          ${sTasks.length ? `
            <div class="space-y-2">
              ${sTasks.map(tk => {
                const st = getTaskStatusMeta(tk);
                return `
                  <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0">
                      <button type="button" onclick="toggleTask('${tk.id}')" class="w-5 h-5 rounded-md border-2 shrink-0 flex items-center justify-center text-[11px] font-black ${tk.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300'}">${tk.done ? '✓' : ''}</button>
                      <div class="min-w-0">
                        <div class="text-sm font-bold truncate ${tk.done ? 'line-through text-slate-400' : ''}">${escapeHtml(tk.title)}</div>
                        <div class="text-[11px] text-slate-400">${escapeHtml(tk.dueDate)}</div>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${st.cls}">${st.label}</span>
                      <button type="button" onclick="deleteTask('${tk.id}')" class="text-slate-400 hover:text-[#e65c53] text-xs px-1">✕</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `<div class="py-12 text-center text-xs text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">${t('subj_empty_tasks')}</div>`}
        `;
      } else {
        tabBody = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-3">
              <div class="text-xs font-bold text-slate-400">${t('subj_hours')}</div>
              <div class="text-3xl font-black text-[#121d2b] dark:text-white">${formatMinutes(totalMins)}</div>
              <div class="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div class="h-full ${c.dot}" style="width:${sharePct}%"></div>
              </div>
              <div class="text-xs text-slate-400 font-bold">${sharePct}%</div>
            </div>
            <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-2.5">
              <div class="text-xs font-bold text-slate-400 mb-2">${t('focus_by_subject')}</div>
              ${sSessions.length ? sSessions.slice(-5).reverse().map(ss => `
                <div class="flex items-center justify-between text-xs font-bold py-1.5 border-b border-slate-100 dark:border-slate-800 last:border-0">
                  <span class="text-slate-500">${escapeHtml(ss.date)}</span>
                  <span class="text-[#121d2b] dark:text-white">${formatMinutes(ss.minutes)}</span>
                </div>
              `).join('') : `<div class="text-xs text-slate-400">—</div>`}
            </div>
          </div>
        `;
      }

      return `
        <div class="space-y-6 animate-fade-in">
          <button type="button" onclick="navigate('subjects')" class="text-xs font-bold text-slate-500 hover:text-[#e65c53]">← ${t('subj_back')}</button>

          <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl ${c.soft} ${c.text} flex items-center justify-center text-2xl font-black">▤</div>
              <div>
                <h2 class="text-xl sm:text-2xl font-black text-[#121d2b] dark:text-white">${escapeHtml(s.name)}</h2>
                <div class="text-xs font-bold text-slate-400 mt-1">${formatMinutes(totalMins)} • ${sTasks.filter(tk => !tk.done).length} ${t('subj_open_tasks')}</div>
              </div>
            </div>
            <button type="button" onclick="timerRuntime.subjectId='${s.id}'; navigate('focus');" class="px-5 py-2.5 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs sm:text-sm font-bold">⏱ ${t('btn_focus_now')}</button>
          </div>

          <div class="flex flex-wrap gap-2">
            ${[
              { id: 'notes', label: t('subj_tab_notes') },
              { id: 'files', label: t('subj_tab_files') },
              { id: 'tasks', label: t('subj_tab_tasks') },
              { id: 'stats', label: t('subj_tab_stats') }
            ].map(tab => `
              <button type="button" onclick="setSubjectTab('${tab.id}')" class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                subjectTab === tab.id ? 'bg-[#121d2b] dark:bg-[#e65c53] text-white' : 'bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-500'
              }">${tab.label}</button>
            `).join('')}
          </div>

          ${tabBody}
        </div>
      `;
    }

    // =======================================================================
    // 3.7.3 PLANNER & EXAM COUNTDOWNS
    // =======================================================================
    function setPlannerFilter(f) {
      plannerFilter = f;
      renderMainContent();
    }

    function setPlannerSubjectFilter(s) {
      plannerSubjectFilter = s;
      renderMainContent();
    }

    function handleQuickTaskKey(e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const input = e.target;
      const title = (input.value || '').trim();
      if (!title) return;
      const subjectId = plannerSubjectFilter !== 'all' ? plannerSubjectFilter : (state.subjects[0]?.id || '');
      state.tasks.unshift({ id: uid('t'), subjectId, title, dueDate: todayKey(), done: false });
      input.value = '';
      recordActivity(1);
      saveState();
      showToast(t('toast_task_added'), 'success');
      renderMainContent();
    }

    function renderPlanner() {
      const exams = [...state.exams].sort((a, b) => a.date.localeCompare(b.date));
      const today = todayKey();
      const weekEnd = dateOffset(7);

      const tasks = state.tasks.filter(tk => {
        if (plannerSubjectFilter !== 'all' && tk.subjectId !== plannerSubjectFilter) return false;
        if (globalSearch) {
          const s = getSubject(tk.subjectId);
          if (!tk.title.toLowerCase().includes(globalSearch) && !(s && s.name.toLowerCase().includes(globalSearch))) return false;
        }
        if (plannerFilter === 'today') return tk.dueDate === today && !tk.done;
        if (plannerFilter === 'week') return tk.dueDate >= today && tk.dueDate <= weekEnd && !tk.done;
        if (plannerFilter === 'done') return tk.done;
        return true;
      });

      return `
        <div class="space-y-6 animate-fade-in">
          <!-- Exam Countdowns Strip -->
          <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 class="text-base sm:text-lg font-black text-[#121d2b] dark:text-white">${t('planner_exams_title')}</h2>
              <button type="button" onclick="openExamModal()" class="px-4 py-2 rounded-xl bg-[#e65c53] hover:bg-[#d44c43] text-white text-xs font-bold">${t('planner_add_exam')}</button>
            </div>
            ${exams.length ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                ${exams.map(ex => {
                  const s = getSubject(ex.subjectId);
                  const d = daysUntil(ex.date);
                  return `
                    <div class="p-4 rounded-2xl bg-[#121d2b] text-white flex items-center justify-between gap-3">
                      <div class="min-w-0">
                        <div class="text-xs sm:text-sm font-extrabold truncate">${escapeHtml(ex.title)}</div>
                        <div class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(s?.name || '')} • ${escapeHtml(ex.date)}</div>
                      </div>
                      <div class="flex items-center gap-2 shrink-0">
                        <span class="px-2.5 py-1 rounded-xl bg-[#e65c53] text-white text-xs font-black">${d < 0 ? '✓' : d === 0 ? t('unit_day_today') : `${d} ${t('unit_days')}`}</span>
                        <button type="button" onclick="deleteExam('${ex.id}')" class="text-slate-400 hover:text-white text-xs">✕</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `<div class="text-xs text-slate-400 py-4 text-center">${t('dash_no_exam')}</div>`}
          </div>

          <!-- Tasks Panel -->
          <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap gap-1.5">
                ${[
                  { id: 'all', label: t('planner_filter_all') },
                  { id: 'today', label: t('planner_filter_today') },
                  { id: 'week', label: t('planner_filter_week') },
                  { id: 'done', label: t('planner_filter_done') }
                ].map(f => `
                  <button type="button" onclick="setPlannerFilter('${f.id}')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                    plannerFilter === f.id ? 'bg-[#121d2b] dark:bg-[#e65c53] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }">${f.label}</button>
                `).join('')}
              </div>

              <select onchange="setPlannerSubjectFilter(this.value)" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
                <option value="all">${t('planner_all_subjects')}</option>
                ${state.subjects.map(s => `<option value="${s.id}" ${plannerSubjectFilter === s.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
              </select>
            </div>

            <input type="text" dir="auto" onkeydown="handleQuickTaskKey(event)" placeholder="${t('planner_quick_ph')}" class="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#e65c53]/40" />

            ${tasks.length ? `
              <div class="space-y-2">
                ${tasks.map(tk => {
                  const s = getSubject(tk.subjectId);
                  const c = getColorObj(s?.color);
                  const st = getTaskStatusMeta(tk);
                  return `
                    <div class="flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                      <div class="flex items-center gap-3 min-w-0">
                        <button type="button" onclick="toggleTask('${tk.id}')" class="w-5 h-5 rounded-md border-2 shrink-0 flex items-center justify-center text-[11px] font-black ${tk.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-600'}">${tk.done ? '✓' : ''}</button>
                        <div class="min-w-0">
                          <div class="text-xs sm:text-sm font-bold truncate ${tk.done ? 'line-through text-slate-400' : ''}">${escapeHtml(tk.title)}</div>
                          <div class="flex items-center gap-2 text-[10px] sm:text-[11px] text-slate-400 mt-0.5">
                            <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full ${c.dot}"></span>${escapeHtml(s?.name || '')}</span>
                            <span>•</span>
                            <span>${escapeHtml(tk.dueDate)}</span>
                          </div>
                        </div>
                      </div>
                      <div class="flex items-center gap-2 shrink-0">
                        <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${st.cls}">${st.label}</span>
                        <button type="button" onclick="deleteTask('${tk.id}')" class="text-slate-400 hover:text-[#e65c53] text-xs px-1">✕</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `<div class="py-10 text-center text-xs text-slate-400">${t('planner_empty_tasks')}</div>`}
          </div>
        </div>
      `;
    }

    // =======================================================================
    // 3.7.4 FOCUS MODE TIMER & WEEKLY CHART
    // =======================================================================
    const TIMER_RING_CIRCUMFERENCE = 2 * Math.PI * 108;

    function setTimerMode(mode) {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      timerRuntime.running = false;
      timerRuntime.mode = mode;
      timerRuntime.elapsedSec = 0;
      if (mode === 'pomodoro') {
        timerRuntime.targetSec = 25 * 60;
        timerRuntime.remainingSec = 25 * 60;
      } else if (mode === 'deep') {
        timerRuntime.targetSec = 50 * 60;
        timerRuntime.remainingSec = 50 * 60;
      } else if (mode === 'break') {
        timerRuntime.targetSec = 5 * 60;
        timerRuntime.remainingSec = 5 * 60;
      } else {
        timerRuntime.targetSec = 0;
        timerRuntime.remainingSec = 0;
      }
      renderMainContent();
    }

    function applyCustomTimerMinutes(val) {
      const mins = Math.max(1, Math.min(180, parseInt(val, 10) || 25));
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      timerRuntime.running = false;
      timerRuntime.mode = 'pomodoro';
      timerRuntime.targetSec = mins * 60;
      timerRuntime.remainingSec = mins * 60;
      timerRuntime.elapsedSec = 0;
      renderMainContent();
    }

    function setTimerSubject(id) {
      timerRuntime.subjectId = id;
      timerRuntime.taskId = null;
      renderMainContent();
    }

    function setTimerTask(id) {
      timerRuntime.taskId = id || null;
    }

    function updateTimerDOM() {
      const clock = document.getElementById('focus-clock-display');
      const ring = document.getElementById('focus-ring-progress');
      const sec = timerRuntime.mode === 'free' ? timerRuntime.elapsedSec : timerRuntime.remainingSec;
      if (clock) clock.textContent = formatClock(sec);
      if (ring) {
        const progress = timerRuntime.mode === 'free'
          ? (timerRuntime.elapsedSec % 3600) / 3600
          : Math.max(0, Math.min(1, 1 - timerRuntime.remainingSec / Math.max(1, timerRuntime.targetSec)));
        ring.style.strokeDashoffset = String(TIMER_RING_CIRCUMFERENCE * (1 - progress));
      }
    }

    function toggleTimer() {
      if (timerRuntime.running) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerRuntime.running = false;
        renderMainContent();
        return;
      }
      timerRuntime.running = true;
      timerInterval = setInterval(() => {
        if (timerRuntime.mode === 'free') {
          timerRuntime.elapsedSec++;
        } else {
          timerRuntime.remainingSec = Math.max(0, timerRuntime.remainingSec - 1);
          timerRuntime.elapsedSec++;
          if (timerRuntime.remainingSec === 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            timerRuntime.running = false;
            logFocusSession(true);
            return;
          }
        }
        updateTimerDOM();
      }, 1000);
      renderMainContent();
    }

    function resetTimer() {
      setTimerMode(timerRuntime.mode);
    }

    function logFocusSession(finished = false) {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      timerRuntime.running = false;
      const loggedMins = finished && timerRuntime.mode !== 'free'
        ? Math.max(1, Math.round(timerRuntime.targetSec / 60))
        : Math.max(1, Math.round(timerRuntime.elapsedSec / 60));

      const subjectId = timerRuntime.subjectId || state.subjects[0]?.id || '';
      if (timerRuntime.mode !== 'break' && subjectId) {
        state.sessions.push({ id: uid('ss'), subjectId, minutes: loggedMins, date: todayKey() });
        recordActivity(1);
        saveState();
      }
      playChime();
      openSessionCompleteModal(loggedMins, subjectId, timerRuntime.taskId);
      timerRuntime.elapsedSec = 0;
      timerRuntime.remainingSec = timerRuntime.targetSec;
      renderMainContent();
    }

    function startBreakAfterSession() {
      closeModal();
      setTimerMode('break');
      toggleTimer();
    }

    function markTaskAndCloseFocusModal(taskId) {
      const tk = state.tasks.find(x => x.id === taskId);
      if (tk && !tk.done) {
        tk.done = true;
        recordActivity(1);
        saveState();
        showToast(t('toast_task_done'), 'success');
      }
      closeModal();
      renderMainContent();
    }

    function openSessionCompleteModal(mins, subjectId, taskId) {
      const s = getSubject(subjectId);
      openModal(`
        <div class="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl animate-pop text-center space-y-4">
          <div class="text-4xl">🎉</div>
          <h3 class="text-lg font-black text-[#121d2b] dark:text-white">${t('focus_done_title')}</h3>
          <p class="text-xs text-slate-500">${t('focus_done_sub')}</p>
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-sm font-black">
            <span>+${mins} ${t('unit_mins')}</span>
            ${s ? `<span class="text-slate-400">•</span><span>${escapeHtml(s.name)}</span>` : ''}
          </div>
          <div class="flex flex-col gap-2 pt-2">
            ${taskId ? `<button type="button" onclick="markTaskAndCloseFocusModal('${taskId}')" class="w-full py-2.5 rounded-xl bg-emerald-500 text-white text-xs font-bold">✓ ${t('focus_mark_done')}</button>` : ''}
            <button type="button" onclick="startBreakAfterSession()" class="w-full py-2.5 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs font-bold">☕ ${t('focus_start_break')}</button>
            <button type="button" onclick="closeModal()" class="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">${t('focus_another')}</button>
          </div>
        </div>
      `);
    }

    function renderFocus() {
      const selectedSubjId = timerRuntime.subjectId || state.subjects[0]?.id || '';
      const subjTasks = state.tasks.filter(tk => tk.subjectId === selectedSubjId && !tk.done);
      const displaySec = timerRuntime.mode === 'free' ? timerRuntime.elapsedSec : timerRuntime.remainingSec;
      const progress = timerRuntime.mode === 'free'
        ? (timerRuntime.elapsedSec % 3600) / 3600
        : Math.max(0, Math.min(1, 1 - timerRuntime.remainingSec / Math.max(1, timerRuntime.targetSec)));
      const dashOffset = TIMER_RING_CIRCUMFERENCE * (1 - progress);

      const days = t('days_short');
      const weekBars = [];
      let maxMin = 60;
      for (let i = 6; i >= 0; i--) {
        const dKey = dateOffset(-i);
        const mins = state.sessions.filter(s => s.date === dKey).reduce((sum, s) => sum + (Number(s.minutes) || 0), 0);
        if (mins > maxMin) maxMin = mins;
        const jsDay = new Date(dKey + 'T00:00:00').getDay();
        const label = Array.isArray(days) ? days[(jsDay + 6) % 7] : dKey.slice(5);
        weekBars.push({ label, mins, isToday: i === 0 });
      }

      const totalAllMins = Math.max(1, state.sessions.reduce((sum, s) => sum + (Number(s.minutes) || 0), 0));

      return `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
          <!-- Timer Card -->
          <div class="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 flex flex-col items-center text-center space-y-6">
            <div class="flex flex-wrap justify-center gap-2">
              ${[
                { id: 'pomodoro', label: t('focus_mode_pomodoro') },
                { id: 'deep', label: t('focus_mode_deep') },
                { id: 'break', label: t('focus_mode_break') },
                { id: 'free', label: t('focus_mode_free') }
              ].map(m => `
                <button type="button" onclick="setTimerMode('${m.id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  timerRuntime.mode === m.id ? 'bg-[#121d2b] dark:bg-[#e65c53] text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                }">${m.label}</button>
              `).join('')}
            </div>

            <!-- Radial Clock -->
            <div class="relative w-64 h-64 flex items-center justify-center">
              <svg viewBox="0 0 240 240" class="w-full h-full -rotate-90">
                <circle cx="120" cy="120" r="108" fill="none" stroke="currentColor" class="text-slate-100 dark:text-slate-800" stroke-width="12"/>
                <circle id="focus-ring-progress" cx="120" cy="120" r="108" fill="none" stroke="#e65c53" stroke-width="12" stroke-linecap="round" stroke-dasharray="${TIMER_RING_CIRCUMFERENCE}" stroke-dashoffset="${dashOffset}" style="transition: stroke-dashoffset 0.5s linear;"/>
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <div id="focus-clock-display" class="text-5xl font-black tracking-tight tabular-nums text-[#121d2b] dark:text-white">${formatClock(displaySec)}</div>
                <div class="text-xs font-bold text-slate-400 mt-1">${escapeHtml(getSubject(selectedSubjId)?.name || '')}</div>
              </div>
            </div>

            <div class="flex flex-wrap justify-center gap-3">
              <button type="button" onclick="toggleTimer()" class="px-8 py-3.5 rounded-2xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-sm font-extrabold shadow-lg active:scale-95 transition">
                ${timerRuntime.running ? `⏸ ${t('focus_pause')}` : `▶ ${t('focus_start')}`}
              </button>
              <button type="button" onclick="resetTimer()" class="px-5 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm font-bold">${t('focus_reset')}</button>
              <button type="button" onclick="logFocusSession(false)" class="px-5 py-3.5 rounded-2xl bg-emerald-500 text-white text-xs sm:text-sm font-bold">✓ ${t('focus_finish_log')}</button>
            </div>

            <div class="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-start">
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">${t('focus_select_subject')}</label>
                <select onchange="setTimerSubject(this.value)" class="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold">
                  ${state.subjects.map(s => `<option value="${s.id}" ${s.id === selectedSubjId ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">${t('focus_select_task')}</label>
                <select onchange="setTimerTask(this.value)" class="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold">
                  <option value="">${t('focus_no_task')}</option>
                  ${subjTasks.map(tk => `<option value="${tk.id}" ${tk.id === timerRuntime.taskId ? 'selected' : ''}>${escapeHtml(tk.title)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-400 mb-1">${t('focus_custom_min')}</label>
                <input type="number" min="1" max="180" value="${Math.max(1, Math.round((timerRuntime.targetSec || 1500) / 60))}" onchange="applyCustomTimerMinutes(this.value)" class="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold" />
              </div>
            </div>
          </div>

          <!-- Stats & Weekly Bar Chart -->
          <div class="lg:col-span-5 space-y-6">
            <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6">
              <h3 class="text-sm font-extrabold text-[#121d2b] dark:text-white mb-5">${t('focus_weekly_chart')}</h3>
              <div class="h-44 flex items-end justify-between gap-2">
                ${weekBars.map(b => {
                  const pct = Math.max(6, Math.round((b.mins / maxMin) * 100));
                  return `
                    <div class="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <span class="text-[10px] font-bold text-slate-400">${b.mins > 0 ? Math.round(b.mins) : ''}</span>
                      <div class="w-full rounded-t-xl transition-all ${b.isToday ? 'bg-[#e65c53]' : 'bg-[#121d2b] dark:bg-slate-600'}" style="height:${pct}%"></div>
                      <span class="text-[10px] font-bold text-slate-500">${escapeHtml(b.label)}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-3.5">
              <h3 class="text-sm font-extrabold text-[#121d2b] dark:text-white">${t('focus_by_subject')}</h3>
              ${state.subjects.map(s => {
                const mins = getSubjectMinutes(s.id);
                const pct = Math.round((mins / totalAllMins) * 100);
                const c = getColorObj(s.color);
                return `
                  <div class="space-y-1">
                    <div class="flex justify-between text-xs font-bold">
                      <span>${escapeHtml(s.name)}</span>
                      <span class="text-slate-400">${formatMinutes(mins)}</span>
                    </div>
                    <div class="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div class="h-full ${c.dot}" style="width:${pct}%"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    // =======================================================================
    // 3.7.5 LIBRARY & PUBLIC SHARE PREVIEW
    // =======================================================================
    function setLibraryTab(tab) {
      libraryTab = tab;
      renderMainContent();
    }

    function safeOpenExternalUrl(url) {
      try {
        const parsed = new URL(url);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
          window.open(parsed.href, '_blank', 'noopener,noreferrer');
        }
      } catch (e) {
        showToast(t('lib_copied'), 'info');
      }
    }

    function getResourceById(id, isCurated) {
      if (isCurated) return CURATED_RESOURCES.find(r => r.id === id) || null;
      const f = state.files.find(x => x.id === id);
      if (!f) return null;
      return { ...f, subjectName: getSubject(f.subjectId)?.name || '' };
    }

    function shareResource(id, isCurated = false) {
      const url = `${window.location.origin}${window.location.pathname}#share=${isCurated ? 'c' : 'u'}:${id}`;
      copyTextToClipboard(url, t('lib_copied'));
    }

    function openPublicSharePreview(id, isCurated = false) {
      const res = getResourceById(id, isCurated);
      if (!res) return;
      openModal(`
        <div class="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-2xl animate-pop space-y-5">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              ${renderBrandLogo('w-7 h-7 text-[#090909] dark:text-white')}
              <span class="font-black text-base text-[#121d2b] dark:text-white">${t('brand_name')}</span>
            </div>
            <button type="button" onclick="closeModal()" class="text-slate-400 hover:text-slate-600 font-bold">✕</button>
          </div>
          <div class="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 text-[11px] font-bold inline-block">${t('lib_public_badge')}</div>
          <div>
            <h3 class="text-lg font-black text-[#121d2b] dark:text-white">${escapeHtml(res.title)}</h3>
            <div class="text-xs text-slate-400 font-bold mt-1">${escapeHtml(res.subjectName || '')} • ${escapeHtml(res.type || 'PDF')}</div>
            ${res.description ? `<p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">${escapeHtml(res.description)}</p>` : ''}
          </div>
          <div class="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
            ${renderAvatar('sm', state.profile.avatar, state.profile.name)}
            <div class="text-xs font-bold">${escapeHtml(state.profile.name)}</div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="shareResource('${res.id}', ${isCurated})" class="flex-1 py-2.5 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs font-bold">${t('lib_share')}</button>
            ${res.url ? `<button type="button" onclick="safeOpenExternalUrl('${escapeHtml(res.url)}')" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">${t('lib_open')} ↗</button>` : ''}
          </div>
          <div class="text-center text-[11px] font-bold text-[#e65c53]">${t('lib_public_cta')}</div>
        </div>
      `);
    }

    function renderLibrary() {
      const curated = CURATED_RESOURCES.filter(r => !globalSearch || r.title.toLowerCase().includes(globalSearch) || r.subjectName.toLowerCase().includes(globalSearch));
      const mine = state.files.filter(f => {
        if (!globalSearch) return true;
        const sName = getSubject(f.subjectId)?.name || '';
        return f.title.toLowerCase().includes(globalSearch) || sName.toLowerCase().includes(globalSearch);
      });

      return `
        <div class="space-y-6 animate-fade-in">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="inline-flex bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-1 rounded-2xl gap-1">
              <button type="button" onclick="setLibraryTab('curated')" class="px-4 py-2 rounded-xl text-xs font-bold transition ${libraryTab === 'curated' ? 'bg-[#121d2b] dark:bg-[#e65c53] text-white' : 'text-slate-500'}">${t('lib_tab_curated')}</button>
              <button type="button" onclick="setLibraryTab('mine')" class="px-4 py-2 rounded-xl text-xs font-bold transition ${libraryTab === 'mine' ? 'bg-[#121d2b] dark:bg-[#e65c53] text-white' : 'text-slate-500'}">${t('lib_tab_mine')} (${state.files.length})</button>
            </div>
            <button type="button" onclick="openFileModal()" class="px-5 py-2.5 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs sm:text-sm font-bold">+ ${t('lib_add_btn')}</button>
          </div>

          ${libraryTab === 'curated' ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${curated.map(r => `
                <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between gap-4">
                  <div>
                    <span class="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-extrabold text-slate-500">${escapeHtml(r.type)} • ${escapeHtml(r.subjectName)}</span>
                    <h3 class="text-sm sm:text-base font-extrabold text-[#121d2b] dark:text-white mt-3">${escapeHtml(r.title)}</h3>
                    <p class="text-xs text-slate-400 mt-1">${escapeHtml(r.description)}</p>
                  </div>
                  <div class="flex flex-wrap gap-2 text-xs font-bold">
                    <button type="button" onclick="openPublicSharePreview('${r.id}', true)" class="px-3.5 py-2 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white">${t('lib_preview')}</button>
                    <button type="button" onclick="shareResource('${r.id}', true)" class="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800">${t('lib_share')}</button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : (mine.length ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${mine.map(f => {
                const sName = getSubject(f.subjectId)?.name || '';
                return `
                  <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between gap-4">
                    <div>
                      <span class="px-2.5 py-1 rounded-full bg-[#fdeceb] text-[#e65c53] text-[10px] font-extrabold">${escapeHtml(f.type)} • ${escapeHtml(sName)}</span>
                      <h3 class="text-sm sm:text-base font-extrabold text-[#121d2b] dark:text-white mt-3">${escapeHtml(f.title)}</h3>
                      ${f.description ? `<p class="text-xs text-slate-400 mt-1">${escapeHtml(f.description)}</p>` : ''}
                    </div>
                    <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                      <div class="flex gap-2">
                        <button type="button" onclick="openPublicSharePreview('${f.id}', false)" class="px-3.5 py-2 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white">${t('lib_preview')}</button>
                        <button type="button" onclick="shareResource('${f.id}', false)" class="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800">${t('lib_share')}</button>
                      </div>
                      <button type="button" onclick="deleteFile('${f.id}')" class="text-slate-400 hover:text-[#e65c53] px-2">✕</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `<div class="py-12 text-center text-xs text-slate-400 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">${t('lib_empty_mine')}</div>`)}
        </div>
      `;
    }

    // =======================================================================
    // 3.7.6 SETTINGS VIEW (Starts profile form, continues into Preferences)
    // =======================================================================
    function renderSettings() {
      const lang = getLang();
      return `
        <div class="max-w-3xl mx-auto space-y-6 animate-fade-in">
          <!-- Profile & Track -->
          <form onsubmit="saveProfileSettings(event)" class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-4">
                <button type="button" onclick="openAvatarModal()" class="rounded-full hover:scale-105 transition" title="${t('avatar_edit_tooltip')}">
                  ${renderAvatar('lg', state.profile.avatar, state.profile.name, 'shadow-md')}
                </button>
                <div>
                  <h3 class="text-base font-extrabold text-[#121d2b] dark:text-white">${t('settings_profile')}</h3>
                  <button type="button" onclick="openAvatarModal()" class="text-xs font-bold text-[#e65c53] hover:underline mt-0.5">${t('avatar_change')}</button>
                </div>
              </div>
              <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs sm:text-sm font-bold">${t('btn_save')}</button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-400 mb-1">${t('settings_name')}</label>
                <input id="settings-name" dir="auto" type="text" value="${escapeHtml(state.profile.name)}" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-400 mb-1">${t('settings_track')}</label>
                <select id="settings-track" onchange="handleSettingsTrackChange(this.value)" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold">
                  <option value="bac" ${state.profile.track === 'bac' ? 'selected' : ''}>${t('track_bac')}</option>
                  <option value="uni" ${state.profile.track === 'uni' ? 'selected' : ''}>${t('track_uni')}</option>
                </select>
              </div>
              <div>
                <label id="settings-branch-label" class="block text-xs font-bold text-slate-400 mb-1">${t('settings_stream')}</label>
                <input id="settings-branch" dir="auto" type="text" value="${escapeHtml(state.profile.branch || '')}" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold" />
              </div>
            </div>
          </form>

          <!-- Preferences -->
          <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-4">
            <h3 class="text-base font-extrabold text-[#121d2b] dark:text-white">${t('settings_prefs')}</h3>

            <div class="flex flex-wrap items-center justify-between gap-3 py-2 border-b border-slate-100 dark:border-slate-800">
              <span class="text-sm font-bold text-slate-600 dark:text-slate-300">${t('settings_lang')}</span>
              <div class="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl gap-1 text-xs font-bold">
                ${['ar', 'fr', 'en'].map(code => `
                  <button type="button" onclick="setLang('${code}')" class="px-3 py-1.5 rounded-lg transition ${lang === code ? 'bg-[#121d2b] dark:bg-[#e65c53] text-white' : 'text-slate-500 hover:text-[#121d2b] dark:hover:text-white'}">${code.toUpperCase()}</button>
                `).join('')}
              </div>
            </div>

            <div class="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <span class="text-sm font-bold text-slate-600 dark:text-slate-300">${t('settings_theme')}</span>
              <button type="button" onclick="toggleTheme()" class="w-12 h-7 rounded-full transition p-1 ${state.profile.theme === 'dark' ? 'bg-[#e65c53]' : 'bg-slate-200 dark:bg-slate-700'}">
                <div class="w-5 h-5 rounded-full bg-white shadow transition-transform ${state.profile.theme === 'dark' ? 'translate-x-5 rtl:-translate-x-5' : ''}"></div>
              </button>
            </div>

            <div class="flex items-center justify-between py-2">
              <span class="text-sm font-bold text-slate-600 dark:text-slate-300">${t('settings_sound')}</span>
              <button type="button" onclick="toggleSound()" class="w-12 h-7 rounded-full transition p-1 ${state.profile.soundEnabled ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'}">
                <div class="w-5 h-5 rounded-full bg-white shadow transition-transform ${state.profile.soundEnabled ? 'translate-x-5 rtl:-translate-x-5' : ''}"></div>
              </button>
            </div>
          </div>

          <!-- Export Separated Files (HTML / CSS / JS) -->
          <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 class="text-base font-extrabold text-[#121d2b] dark:text-white">${t('export_card_title')}</h3>
                <p class="text-xs text-slate-400 mt-1">${t('export_desc')}</p>
              </div>
              <button type="button" onclick="openExportFilesModal()" class="px-5 py-2.5 rounded-xl bg-[#121d2b] hover:bg-[#1e2d40] dark:bg-[#e65c53] text-white text-xs sm:text-sm font-bold shrink-0">&lt;/&gt; ${t('export_btn')}</button>
            </div>
            <div class="flex flex-wrap gap-2 text-[11px] font-mono font-bold">
              <span class="px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/50 text-orange-600 dark:text-orange-300">index.html</span>
              <span class="px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-300">style.css</span>
              <span class="px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-300">script.js</span>
            </div>
          </div>

          <!-- Demo Data Controls -->
          <div class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-4">
            <h3 class="text-base font-extrabold text-[#121d2b] dark:text-white">${t('settings_demo')}</h3>
            <div class="flex flex-wrap gap-2.5">
              <button type="button" onclick="switchDemoTrack('bac')" class="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold">🎓 ${t('settings_switch_bac')}</button>
              <button type="button" onclick="switchDemoTrack('uni')" class="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold">🏛️ ${t('settings_switch_uni')}</button>
              <button type="button" onclick="openOnboardingModal()" class="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold">↺ ${t('settings_rerun_ob')}</button>
              <button type="button" onclick="confirmResetData()" class="px-4 py-2.5 rounded-xl bg-[#fdeceb] text-[#e65c53] text-xs font-bold">🗑 ${t('settings_reset_all')}</button>
            </div>
          </div>
        </div>
      `;
    }

    // =======================================================================
    // 3.8 CRUD ACTIONS (Tasks, Subjects, Exams, Notes, Files)
    // =======================================================================
    function toggleTask(id) {
      const tk = state.tasks.find(x => x.id === id);
      if (!tk) return;
      tk.done = !tk.done;
      if (tk.done) {
        recordActivity(1);
        showToast(t('toast_task_done'), 'success');
      } else {
        saveState();
      }
      renderMainContent();
    }

    function deleteTask(id) {
      state.tasks = state.tasks.filter(x => x.id !== id);
      saveState();
      showToast(t('toast_deleted'), 'info');
      renderMainContent();
    }

    function deleteSubject(id) {
      state.subjects = state.subjects.filter(x => x.id !== id);
      state.tasks = state.tasks.filter(x => x.subjectId !== id);
      state.exams = state.exams.filter(x => x.subjectId !== id);
      state.notes = state.notes.filter(x => x.subjectId !== id);
      state.files = state.files.filter(x => x.subjectId !== id);
      saveState();
      showToast(t('toast_deleted'), 'info');
      renderMainContent();
    }

    function deleteExam(id) {
      state.exams = state.exams.filter(x => x.id !== id);
      saveState();
      showToast(t('toast_deleted'), 'info');
      renderMainContent();
    }

    function createBlankNote(subjectId) {
      state.notes.unshift({ id: uid('n'), subjectId, title: '', body: '', updatedAt: todayKey() });
      recordActivity(1);
      saveState();
      renderMainContent();
    }

    function autoSaveNote(noteId, field, value) {
      const note = state.notes.find(n => n.id === noteId);
      if (!note) return;
      note[field] = value;
      note.updatedAt = todayKey();
      clearTimeout(noteAutoSaveTimer);
      noteAutoSaveTimer = setTimeout(() => {
        saveState();
      }, 350);
    }

    function deleteNote(id) {
      state.notes = state.notes.filter(n => n.id !== id);
      saveState();
      showToast(t('toast_deleted'), 'info');
      renderMainContent();
    }

    function deleteFile(id) {
      state.files = state.files.filter(f => f.id !== id);
      saveState();
      showToast(t('toast_deleted'), 'info');
      renderMainContent();
    }

    // =======================================================================
    // 3.9 MODALS (Core, Task, Subject, Exam, File, Avatar, Onboarding)
    // =======================================================================
    function openModal(html) {
      const root = document.getElementById('modal-root');
      if (!root) return;
      root.innerHTML = `
        <div class="fixed inset-0 bg-[#121d2b]/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" onclick="if (event.target === this) closeModal();">
          ${html}
        </div>
      `;
      root.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      const root = document.getElementById('modal-root');
      if (!root) return;
      root.classList.add('hidden');
      root.innerHTML = '';
      document.body.style.overflow = '';
    }

    function openTaskModal(prefillSubjectId = '') {
      const defSubj = prefillSubjectId || state.subjects[0]?.id || '';
      openModal(`
        <form onsubmit="submitTaskModal(event)" class="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xl animate-pop">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-extrabold text-[#121d2b] dark:text-white">${t('modal_task_title')}</h3>
            <button type="button" onclick="closeModal()" class="text-slate-400 hover:text-slate-600 font-bold">✕</button>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">${t('modal_task_name')}</label>
            <input id="m-task-title" dir="auto" required type="text" placeholder="${t('modal_task_ph')}" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#e65c53]/40" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-400 mb-1">${t('col_subject')}</label>
              <select id="m-task-subj" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm">
                ${state.subjects.map(s => `<option value="${s.id}" ${s.id === defSubj ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-400 mb-1">${t('col_date')}</label>
              <input id="m-task-date" type="date" value="${todayKey()}" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm" />
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">${t('btn_cancel')}</button>
            <button type="submit" class="px-5 py-2 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs font-bold">${t('btn_add')}</button>
          </div>
        </form>
      `);
      setTimeout(() => document.getElementById('m-task-title')?.focus(), 80);
    }

    function submitTaskModal(e) {
      e.preventDefault();
      const title = (document.getElementById('m-task-title')?.value || '').trim();
      const subjectId = document.getElementById('m-task-subj')?.value || state.subjects[0]?.id || '';
      const dueDate = document.getElementById('m-task-date')?.value || todayKey();
      if (!title) return;
      state.tasks.unshift({ id: uid('t'), subjectId, title, dueDate, done: false });
      recordActivity(1);
      saveState();
      closeModal();
      showToast(t('toast_task_added'), 'success');
      if (currentView === 'app') renderMainContent();
    }

    let newSubjColor = 'indigo';
    function pickSubjColor(id) {
      newSubjColor = id;
      document.querySelectorAll('.subj-color-btn').forEach(btn => {
        btn.classList.toggle('ring-2', btn.dataset.color === id);
        btn.classList.toggle('ring-[#121d2b]', btn.dataset.color === id);
        btn.classList.toggle('scale-110', btn.dataset.color === id);
      });
    }

    function openSubjectModal() {
      newSubjColor = SUBJECT_COLORS[state.subjects.length % SUBJECT_COLORS.length].id;
      openModal(`
        <form onsubmit="submitSubjectModal(event)" class="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xl animate-pop">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-extrabold text-[#121d2b] dark:text-white">${t('modal_subj_title')}</h3>
            <button type="button" onclick="closeModal()" class="text-slate-400 hover:text-slate-600 font-bold">✕</button>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">${t('modal_subj_name')}</label>
            <input id="m-subj-name" dir="auto" required type="text" placeholder="${t('modal_subj_ph')}" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-2">${t('modal_subj_color')}</label>
            <div class="flex items-center gap-3">
              ${SUBJECT_COLORS.map(c => `
                <button type="button" data-color="${c.id}" onclick="pickSubjColor('${c.id}')" class="subj-color-btn w-8 h-8 rounded-full ${c.dot} transition ring-offset-2 dark:ring-offset-slate-900 ${c.id === newSubjColor ? 'ring-2 ring-[#121d2b] scale-110' : ''}"></button>
              `).join('')}
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">${t('btn_cancel')}</button>
            <button type="submit" class="px-5 py-2 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs font-bold">${t('btn_add')}</button>
          </div>
        </form>
      `);
      setTimeout(() => document.getElementById('m-subj-name')?.focus(), 80);
    }

    function submitSubjectModal(e) {
      e.preventDefault();
      const name = (document.getElementById('m-subj-name')?.value || '').trim();
      if (!name) return;
      state.subjects.push({ id: uid('s'), name, color: newSubjColor });
      recordActivity(1);
      saveState();
      closeModal();
      showToast(t('toast_subj_added'), 'success');
      if (currentView === 'app') renderMainContent();
    }

    function openExamModal() {
      openModal(`
        <form onsubmit="submitExamModal(event)" class="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xl animate-pop">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-extrabold text-[#121d2b] dark:text-white">${t('modal_exam_title')}</h3>
            <button type="button" onclick="closeModal()" class="text-slate-400 hover:text-slate-600 font-bold">✕</button>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">${t('modal_exam_name')}</label>
            <input id="m-exam-title" dir="auto" required type="text" placeholder="${t('ob_exam_ph')}" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-400 mb-1">${t('col_subject')}</label>
              <select id="m-exam-subj" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm">
                ${state.subjects.map(s => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-400 mb-1">${t('ob_exam_date')}</label>
              <input id="m-exam-date" required type="date" value="${dateOffset(10)}" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm" />
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">${t('btn_cancel')}</button>
            <button type="submit" class="px-5 py-2 rounded-xl bg-[#e65c53] text-white text-xs font-bold">${t('btn_add')}</button>
          </div>
        </form>
      `);
    }

    function submitExamModal(e) {
      e.preventDefault();
      const title = (document.getElementById('m-exam-title')?.value || '').trim();
      const subjectId = document.getElementById('m-exam-subj')?.value || state.subjects[0]?.id || '';
      const date = document.getElementById('m-exam-date')?.value || dateOffset(10);
      if (!title) return;
      state.exams.push({ id: uid('e'), subjectId, title, date });
      recordActivity(1);
      saveState();
      closeModal();
      showToast(t('toast_exam_added'), 'success');
      if (currentView === 'app') renderMainContent();
    }

    function openFileModal(prefillSubjectId = '') {
      const defSubj = prefillSubjectId || state.subjects[0]?.id || '';
      openModal(`
        <form onsubmit="submitFileModal(event)" class="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xl animate-pop">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-extrabold text-[#121d2b] dark:text-white">${t('modal_file_title')}</h3>
            <button type="button" onclick="closeModal()" class="text-slate-400 hover:text-slate-600 font-bold">✕</button>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">${t('modal_file_name')}</label>
            <input id="m-file-title" dir="auto" required type="text" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-400 mb-1">${t('col_subject')}</label>
              <select id="m-file-subj" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm">
                ${state.subjects.map(s => `<option value="${s.id}" ${s.id === defSubj ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-400 mb-1">${t('modal_file_type')}</label>
              <select id="m-file-type" class="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm">
                <option value="PDF">PDF</option>
                <option value="Summary">Summary</option>
                <option value="Exam">Past Exam</option>
                <option value="Link">Link</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">${t('modal_file_url')}</label>
            <input id="m-file-url" type="url" dir="ltr" placeholder="https://..." class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 mb-1">${t('modal_file_desc')}</label>
            <input id="m-file-desc" dir="auto" type="text" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none" />
          </div>
          <div class="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">${t('btn_cancel')}</button>
            <button type="submit" class="px-5 py-2 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs font-bold">${t('btn_save')}</button>
          </div>
        </form>
      `);
    }

    function submitFileModal(e) {
      e.preventDefault();
      const title = (document.getElementById('m-file-title')?.value || '').trim();
      const subjectId = document.getElementById('m-file-subj')?.value || state.subjects[0]?.id || '';
      const type = document.getElementById('m-file-type')?.value || 'PDF';
      const url = (document.getElementById('m-file-url')?.value || '').trim();
      const description = (document.getElementById('m-file-desc')?.value || '').trim();
      if (!title) return;
      state.files.unshift({ id: uid('f'), subjectId, title, type, url, description });
      recordActivity(1);
      saveState();
      closeModal();
      libraryTab = 'mine';
      showToast(t('toast_file_added'), 'success');
      if (currentView === 'app') renderMainContent();
    }

    // --- Avatar Picker Modal (4 Minimalist B&W Presets + Gallery Upload) ---
    function processAvatarImageFile(event, onReady) {
      const file = event?.target?.files?.[0];
      if (!file) return;
      if (!file.type || !file.type.startsWith('image/')) {
        showToast(t('avatar_upload_err'), 'error');
        return;
      }
      try {
        const reader = new FileReader();
        reader.onerror = () => showToast(t('avatar_upload_err'), 'error');
        reader.onload = () => {
          const img = new Image();
          img.onerror = () => showToast(t('avatar_upload_err'), 'error');
          img.onload = () => {
            try {
              const canvas = document.createElement('canvas');
              const outSize = 180;
              canvas.width = outSize;
              canvas.height = outSize;
              const ctx = canvas.getContext('2d');
              const minSide = Math.min(img.width, img.height);
              const sx = (img.width - minSide) / 2;
              const sy = (img.height - minSide) / 2;
              ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, outSize, outSize);
              onReady(canvas.toDataURL('image/jpeg', 0.85));
            } catch (err) {
              showToast(t('avatar_upload_err'), 'error');
            }
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      } catch (err) {
        showToast(t('avatar_upload_err'), 'error');
      }
    }

    function openAvatarModal() {
      avatarDraft = { ...(state.profile.avatar || getDefaultAvatar()) };
      renderAvatarModal();
    }

    function selectAvatarPreset(presetId) {
      avatarDraft = { type: 'preset', presetId, customUrl: '' };
      renderAvatarModal();
    }

    function handleAvatarFileUpload(event) {
      processAvatarImageFile(event, (dataUrl) => {
        avatarDraft = { type: 'upload', presetId: '', customUrl: dataUrl };
        renderAvatarModal();
      });
    }

    function saveAvatarModal() {
      state.profile.avatar = { ...avatarDraft };
      saveState();
      closeModal();
      applyLanguage();
      if (currentView === 'app') render();
      showToast(t('avatar_saved'), 'success');
    }

    function renderAvatarModal() {
      openModal(`
        <div class="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl animate-pop">
          <div class="flex items-center justify-between mb-1">
            <h3 class="text-lg font-extrabold text-[#121d2b] dark:text-white">${t('avatar_title')}</h3>
            <button type="button" onclick="closeModal()" class="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold">✕</button>
          </div>
          <p class="text-xs text-slate-400 mb-5">${t('avatar_pick_hint')}</p>

          <div class="flex justify-center mb-6">
            ${renderAvatar('xl', avatarDraft, state.profile.name, 'shadow-md')}
          </div>

          <div class="grid grid-cols-4 gap-3 mb-5">
            ${AVATAR_PRESETS.map(p => {
              const active = avatarDraft.type === 'preset' && avatarDraft.presetId === p.id;
              const tempAv = { type: 'preset', presetId: p.id, customUrl: '' };
              return `
                <button type="button" onclick="selectAvatarPreset('${p.id}')" title="${escapeHtml(p.label)}" class="flex items-center justify-center p-1.5 rounded-2xl border-2 transition ${active ? 'border-[#121d2b] dark:border-white bg-slate-100 dark:bg-slate-800 scale-105' : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'}">
                  ${renderAvatar('md', tempAv, state.profile.name)}
                </button>
              `;
            }).join('')}
          </div>

          <label class="flex items-center justify-center gap-2.5 w-full cursor-pointer rounded-2xl border-2 border-dashed ${avatarDraft.type === 'upload' ? 'border-[#121d2b] dark:border-white bg-slate-50 dark:bg-slate-800' : 'border-slate-200 dark:border-slate-700 hover:border-[#121d2b]'} py-3.5 px-4 transition">
            <input type="file" accept="image/*" onchange="handleAvatarFileUpload(event)" class="hidden" />
            <span class="text-lg">🖼️</span>
            <div class="text-start">
              <div class="text-xs font-extrabold text-[#121d2b] dark:text-white">${t('avatar_gallery_btn')}</div>
              <div class="text-[10px] text-slate-400">${t('avatar_gallery_hint')}</div>
            </div>
          </label>

          <div class="flex items-center justify-end gap-2 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button type="button" onclick="closeModal()" class="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200">${t('btn_cancel')}</button>
            <button type="button" onclick="saveAvatarModal()" class="px-6 py-2.5 rounded-xl bg-[#121d2b] hover:bg-[#1e2d40] dark:bg-[#e65c53] text-white text-xs font-bold shadow-sm">${t('avatar_save')}</button>
          </div>
        </div>
      `);
    }

    // --- Export Separated Files Modal (index.html, style.css, script.js) ---
    function dedentCode(raw) {
      // Remove shared leading indentation so exported files start cleanly at column 0
      const lines = String(raw || '').replace(/^\n+|\s+$/g, '').split('\n');
      const indents = lines
        .filter(l => l.trim().length > 0)
        .map(l => (l.match(/^(\s*)/)?.[1].length || 0));
      const minIndent = indents.length ? Math.min(...indents) : 0;
      return lines.map(l => l.slice(minIndent)).join('\n');
    }

    function getSeparatedFiles() {
      const styleEl = document.getElementById('app-styles');
      const scriptEl = document.getElementById('app-script');
      const cssRaw = styleEl ? styleEl.textContent.trim() : '';
      const jsRaw = scriptEl ? scriptEl.textContent.trim() : '';

      // If inline code is absent, user is already running the split version
      if (!cssRaw || !jsRaw) return null;

      const cssCode = `/* Masar Student Workspace — Stylesheet (style.css) */\n` + dedentCode(cssRaw) + '\n';
      const jsCode = `// Masar Student Workspace — Application Script (script.js)\n` + dedentCode(jsRaw) + '\n';

      // Clone document tree to build a clean index.html without runtime DOM mutations
      const clone = document.documentElement.cloneNode(true);
      clone.setAttribute('lang', 'ar');
      clone.setAttribute('dir', 'rtl');
      clone.className = 'light';

      const head = clone.querySelector('head');
      if (head) {
        // Strip inline #app-styles and any runtime styles injected by Tailwind CDN
        head.querySelectorAll('style').forEach(s => s.remove());
        // Remove runtime data-URI favicon (script.js regenerates it on load)
        head.querySelectorAll('link[rel="icon"]').forEach(l => l.remove());
        // Link external stylesheet
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'style.css';
        head.appendChild(link);
      }

      const body = clone.querySelector('body');
      if (body) {
        body.removeAttribute('style');
        // Ensure initial view state matches landing page
        const landing = body.querySelector('#landing-view');
        const shell = body.querySelector('#app-shell');
        if (landing) landing.classList.remove('hidden');
        if (shell) shell.classList.add('hidden');

        // Clear dynamically rendered elements so script.js hydrates them freshly
        [
          '#main-content', '#desktop-nav', '#mobile-nav', '#modal-root', '#toast-root',
          '#landing-lang-switcher', '#app-lang-switcher', '#mock-preview-avatar',
          '#story-mood-label', '#story-dots', '#char-eyes', '#char-brows', '#char-mouth',
          '#story-bubble-0', '#story-bubble-1', '#story-bubble-2', '#story-bubble-3'
        ].forEach(sel => {
          const el = body.querySelector(sel);
          if (el) el.innerHTML = '';
        });

        const modalRoot = body.querySelector('#modal-root');
        if (modalRoot) modalRoot.classList.add('hidden');

        body.querySelectorAll('[data-brand-logo]').forEach(el => {
          el.innerHTML = '';
        });

        // Swap inline application script for external script.js
        const appScriptClone = body.querySelector('#app-script');
        if (appScriptClone) {
          const extScript = document.createElement('script');
          extScript.src = 'script.js';
          appScriptClone.replaceWith(extScript);
        }
      }

      const htmlCode = '<!DOCTYPE html>\n' + clone.outerHTML + '\n';

      return {
        html: { filename: 'index.html', label: 'index.html', mime: 'text/html', badge: 'HTML', content: htmlCode },
        css:  { filename: 'style.css',  label: 'style.css',  mime: 'text/css',  badge: 'CSS',  content: cssCode },
        js:   { filename: 'script.js',  label: 'script.js',  mime: 'text/javascript', badge: 'JS', content: jsCode }
      };
    }

    function openExportFilesModal() {
      const files = getSeparatedFiles();
      if (!files) {
        showToast(t('export_already_split'), 'info');
        return;
      }
      exportFilesState.files = files;
      if (!exportFilesState.activeTab || !files[exportFilesState.activeTab]) {
        exportFilesState.activeTab = 'html';
      }
      renderExportFilesModal();
    }

    function switchExportTab(tab) {
      if (!exportFilesState.files || !exportFilesState.files[tab]) return;
      exportFilesState.activeTab = tab;
      renderExportFilesModal();
    }

    function copyExportFile(tab) {
      const fileObj = exportFilesState.files?.[tab];
      if (!fileObj) return;
      copyTextToClipboard(fileObj.content, `${t('export_copied')} (${fileObj.filename})`);
    }

    function downloadExportFile(tab) {
      try {
        const fileObj = exportFilesState.files?.[tab];
        if (!fileObj) return;
        const blob = new Blob([fileObj.content], { type: `${fileObj.mime};charset=utf-8` });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileObj.filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1200);
        showToast(`${t('export_downloaded')}: ${fileObj.filename}`, 'success');
      } catch (e) {
        copyExportFile(tab);
      }
    }

    function downloadAllExportFiles() {
      ['html', 'css', 'js'].forEach((key, idx) => {
        setTimeout(() => downloadExportFile(key), idx * 280);
      });
    }

    function renderExportFilesModal() {
      const files = exportFilesState.files;
      if (!files) return;
      const activeKey = exportFilesState.activeTab;
      const activeFile = files[activeKey];
      const lineCount = activeFile.content.split('\n').length;
      const sizeKb = (new Blob([activeFile.content]).size / 1024).toFixed(1);

      openModal(`
        <div class="w-full max-w-4xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-2xl animate-pop max-h-[90vh] flex flex-col">
          <div class="flex items-start justify-between gap-3 mb-3">
            <div>
              <h3 class="text-lg sm:text-xl font-black text-[#121d2b] dark:text-white">${t('export_title')}</h3>
              <p class="text-xs text-slate-500 mt-1">${t('export_desc')}</p>
            </div>
            <button type="button" onclick="closeModal()" class="text-slate-400 hover:text-[#e65c53] font-bold text-lg px-2">✕</button>
          </div>

          <!-- File Tabs -->
          <div class="flex flex-wrap items-center justify-between gap-3 my-3">
            <div class="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl gap-1">
              ${['html', 'css', 'js'].map(key => {
                const f = files[key];
                const active = key === activeKey;
                return `
                  <button type="button" onclick="switchExportTab('${key}')" class="px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition ${active ? 'bg-[#121d2b] dark:bg-[#e65c53] text-white shadow-sm' : 'text-slate-500 hover:text-[#121d2b] dark:hover:text-white'}">
                    ${f.label}
                  </button>
                `;
              }).join('')}
            </div>

            <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span class="text-slate-400 font-mono">${lineCount} ${t('export_lines')} • ${sizeKb} KB</span>
              <button type="button" onclick="copyExportFile('${activeKey}')" class="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[#121d2b] dark:text-white transition">
                ${t('export_copy')}
              </button>
              <button type="button" onclick="downloadExportFile('${activeKey}')" class="px-3.5 py-2 rounded-xl bg-[#121d2b] dark:bg-slate-700 hover:opacity-90 text-white transition">
                ↓ ${t('export_download')} ${activeFile.label}
              </button>
            </div>
          </div>

          <!-- Code Viewer -->
          <div class="flex-1 min-h-[240px] max-h-[50vh] overflow-auto rounded-2xl bg-[#0b121b] text-slate-200 border border-slate-800 p-4 text-[11px] sm:text-xs font-mono leading-relaxed" dir="ltr">
            <pre class="whitespace-pre"><code>${escapeHtml(activeFile.content)}</code></pre>
          </div>

          <!-- Footer Actions -->
          <div class="flex flex-wrap items-center justify-between gap-3 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <p class="text-[11px] font-semibold text-slate-400">${t('export_folder_hint')}</p>
            <div class="flex items-center gap-2">
              <button type="button" onclick="closeModal()" class="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">${t('btn_close')}</button>
              <button type="button" onclick="downloadAllExportFiles()" class="px-5 py-2.5 rounded-xl bg-[#e65c53] hover:bg-[#d44c43] text-white text-xs sm:text-sm font-extrabold shadow-md transition">
                ↓ ${t('export_download_all')}
              </button>
            </div>
          </div>
        </div>
      `);
    }

    // --- 3-Step Onboarding Modal ---
    function openOnboardingModal() {
      onboarding.step = 1;
      onboarding.name = state.profile.name || '';
      onboarding.track = state.profile.track || 'bac';
      onboarding.examDate = dateOffset(14);
      onboarding.avatar = { ...(state.profile.avatar || getDefaultAvatar()) };
      renderOnboardingModal();
    }

    function selectObTrack(tr) {
      onboarding.name = document.getElementById('ob-name')?.value || onboarding.name;
      onboarding.track = tr;
      renderOnboardingModal();
    }

    function selectObAvatar(presetId) {
      onboarding.name = document.getElementById('ob-name')?.value || onboarding.name;
      onboarding.avatar = { type: 'preset', presetId, customUrl: '' };
      renderOnboardingModal();
    }

    function handleObAvatarUpload(event) {
      onboarding.name = document.getElementById('ob-name')?.value || onboarding.name;
      processAvatarImageFile(event, (dataUrl) => {
        onboarding.avatar = { type: 'upload', presetId: '', customUrl: dataUrl };
        renderOnboardingModal();
      });
    }

    function obNextStep() {
      if (onboarding.step === 1) {
        onboarding.name = (document.getElementById('ob-name')?.value || onboarding.name).trim() || 'Student';
      } else if (onboarding.step === 2) {
        if (onboarding.track === 'bac') {
          onboarding.branch = document.getElementById('ob-branch')?.value || onboarding.branch;
        } else {
          onboarding.uniSubjectsText = document.getElementById('ob-uni-subj')?.value || onboarding.uniSubjectsText;
        }
      }
      onboarding.step = Math.min(3, onboarding.step + 1);
      renderOnboardingModal();
    }

    function obPrevStep() {
      onboarding.step = Math.max(1, onboarding.step - 1);
      renderOnboardingModal();
    }

    function finishOnboarding() {
      onboarding.examTitle = (document.getElementById('ob-exam-title')?.value || '').trim();
      onboarding.examDate = document.getElementById('ob-exam-date')?.value || dateOffset(14);

      const base = createDemoState(onboarding.track);
      base.profile.name = onboarding.name || base.profile.name;
      base.profile.onboarded = true;
      base.profile.theme = state.profile.theme;
      base.profile.lang = getLang();
      base.profile.avatar = onboarding.avatar ? { ...onboarding.avatar } : getDefaultAvatar();

      if (onboarding.track === 'bac' && BAC_STREAMS[onboarding.branch]) {
        base.profile.branch = onboarding.branch;
        base.subjects = BAC_STREAMS[onboarding.branch].map(item => ({ id: uid('s'), name: item.name, color: item.color }));
        base.tasks = [{ id: uid('t'), subjectId: base.subjects[0].id, title: 'مراجعة الدرس الأول وإعداد ملخص سريع', dueDate: todayKey(), done: false }];
        base.notes = [];
        base.files = [];
        base.sessions = [];
        base.exams = [];
      } else if (onboarding.track === 'uni') {
        const lines = onboarding.uniSubjectsText.split('\n').map(x => x.trim()).filter(Boolean);
        if (lines.length) {
          base.subjects = lines.map((name, i) => ({ id: uid('u'), name, color: SUBJECT_COLORS[i % SUBJECT_COLORS.length].id }));
          base.tasks = [{ id: uid('t'), subjectId: base.subjects[0].id, title: 'Review week 1 lecture slides', dueDate: todayKey(), done: false }];
          base.notes = [];
          base.files = [];
          base.sessions = [];
          base.exams = [];
        }
      }

      if (onboarding.examTitle && base.subjects[0]) {
        base.exams = [{ id: uid('e'), subjectId: base.subjects[0].id, title: onboarding.examTitle, date: onboarding.examDate }];
      }

      saveState(base);
      closeModal();
      enterApp('dashboard');
    }

    function skipOnboarding() {
      state.profile.onboarded = true;
      saveState();
      closeModal();
      enterApp('dashboard');
    }

    function renderOnboardingModal() {
      let body = '';
      if (onboarding.step === 1) {
        body = `
          <div class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-slate-500 mb-1.5">${t('ob_name_label')}</label>
              <input id="ob-name" dir="auto" type="text" value="${escapeHtml(onboarding.name)}" placeholder="${t('ob_name_ph')}" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#e65c53]/40" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-500 mb-2">${t('ob_track_label')}</label>
              <div class="grid grid-cols-2 gap-3">
                <button type="button" onclick="selectObTrack('bac')" class="p-4 rounded-2xl border-2 text-start transition ${onboarding.track === 'bac' ? 'border-[#121d2b] dark:border-[#e65c53] bg-slate-50 dark:bg-slate-800' : 'border-slate-200 dark:border-slate-700'}">
                  <div class="text-xl mb-1">🎓</div>
                  <div class="font-extrabold text-sm">${t('track_bac')}</div>
                  <div class="text-[11px] text-slate-500 mt-0.5">${t('ob_bac_desc')}</div>
                </button>
                <button type="button" onclick="selectObTrack('uni')" class="p-4 rounded-2xl border-2 text-start transition ${onboarding.track === 'uni' ? 'border-[#121d2b] dark:border-[#e65c53] bg-slate-50 dark:bg-slate-800' : 'border-slate-200 dark:border-slate-700'}">
                  <div class="text-xl mb-1">🏛️</div>
                  <div class="font-extrabold text-sm">${t('track_uni')}</div>
                  <div class="text-[11px] text-slate-500 mt-0.5">${t('ob_uni_desc')}</div>
                </button>
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-500 mb-2">${t('ob_avatar_label')}</label>
              <div class="flex flex-wrap items-center gap-3">
                ${AVATAR_PRESETS.map(p => {
                  const active = onboarding.avatar && onboarding.avatar.type === 'preset' && onboarding.avatar.presetId === p.id;
                  const tempAv = { type: 'preset', presetId: p.id, customUrl: '' };
                  return `
                    <button type="button" onclick="selectObAvatar('${p.id}')" title="${escapeHtml(p.label)}" class="rounded-full transition p-0.5 ${active ? 'ring-2 ring-[#121d2b] dark:ring-white scale-110' : 'opacity-75 hover:opacity-100'}">
                      ${renderAvatar('md', tempAv, onboarding.name || state.profile.name)}
                    </button>
                  `;
                }).join('')}
                <label title="${t('avatar_gallery_btn')}" class="cursor-pointer w-12 h-12 rounded-full border-2 border-dashed ${onboarding.avatar && onboarding.avatar.type === 'upload' ? 'border-[#121d2b] ring-2 ring-[#121d2b]' : 'border-slate-300 dark:border-slate-600'} bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-lg overflow-hidden">
                  <input type="file" accept="image/*" onchange="handleObAvatarUpload(event)" class="hidden" />
                  ${onboarding.avatar && onboarding.avatar.type === 'upload' && onboarding.avatar.customUrl
                    ? `<img src="${escapeHtml(onboarding.avatar.customUrl)}" class="w-full h-full object-cover" />`
                    : `<span>🖼️</span>`}
                </label>
              </div>
            </div>
          </div>
        `;
      } else if (onboarding.step === 2) {
        body = onboarding.track === 'bac'
          ? `
            <div>
              <label class="block text-xs font-bold text-slate-500 mb-2">${t('ob_branch_label')}</label>
              <select id="ob-branch" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold">
                ${Object.keys(BAC_STREAMS).map(b => `<option value="${b}" ${onboarding.branch === b ? 'selected' : ''}>${b}</option>`).join('')}
              </select>
            </div>
          `
          : `
            <div>
              <label class="block text-xs font-bold text-slate-500 mb-2">${t('ob_uni_subj_label')}</label>
              <textarea id="ob-uni-subj" dir="auto" rows="5" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold">${escapeHtml(onboarding.uniSubjectsText)}</textarea>
            </div>
          `;
      } else {
        body = `
          <div class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-slate-500 mb-1.5">${t('ob_exam_title')}</label>
              <input id="ob-exam-title" dir="auto" type="text" value="${escapeHtml(onboarding.examTitle)}" placeholder="${t('ob_exam_ph')}" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-500 mb-1.5">${t('ob_exam_date')}</label>
              <input id="ob-exam-date" type="date" value="${onboarding.examDate}" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm" />
            </div>
          </div>
        `;
      }

      openModal(`
        <div class="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-2xl animate-pop">
          <div class="flex items-center justify-between mb-6">
            <div class="flex items-center gap-2.5">
              ${renderBrandLogo('w-7 h-7 text-[#090909] dark:text-white')}
              <span class="text-xs font-bold text-slate-400">${t('ob_step')} ${onboarding.step} ${t('ob_of')} 3</span>
            </div>
            <button type="button" onclick="skipOnboarding()" class="text-xs font-bold text-slate-400 hover:text-[#e65c53]">${t('ob_skip')}</button>
          </div>

          <div class="flex gap-1.5 mb-6">
            ${[1, 2, 3].map(s => `<div class="h-1.5 flex-1 rounded-full transition ${s <= onboarding.step ? 'bg-[#e65c53]' : 'bg-slate-100 dark:bg-slate-800'}"></div>`).join('')}
          </div>

          ${body}

          <div class="flex items-center justify-between mt-7 pt-5 border-t border-slate-100 dark:border-slate-800">
            ${onboarding.step > 1
              ? `<button type="button" onclick="obPrevStep()" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm font-bold">${t('ob_prev')}</button>`
              : `<span></span>`}
            ${onboarding.step < 3
              ? `<button type="button" onclick="obNextStep()" class="px-6 py-2.5 rounded-xl bg-[#121d2b] dark:bg-[#e65c53] text-white text-xs sm:text-sm font-bold">${t('ob_next')}</button>`
              : `<button type="button" onclick="finishOnboarding()" class="px-6 py-2.5 rounded-xl bg-[#e65c53] hover:bg-[#d44c43] text-white text-xs sm:text-sm font-extrabold shadow-md">${t('ob_finish')}</button>`}
          </div>
        </div>
      `);
    }

    // =======================================================================
    // 3.10 SAFE INITIALIZATION ON WINDOW LOAD
    // =======================================================================
    function initApp() {
      try {
        state = loadState();
        applyBrandFavicon();
        applyStaticBrandLogos();
        applyTheme();
        applyLanguage();
        window.addEventListener('scroll', handleLandingScroll, { passive: true });
      } catch (err) {
        console.error('Initialization error:', err);
        state = createDemoState('bac');
        applyLanguage();
      }
    }

    window.addEventListener('DOMContentLoaded', initApp);
