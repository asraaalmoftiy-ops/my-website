/**
 * ============================================================================
 * قسم التحقق من النماذج 
 * ============================================================================
 */

// الانتظار حتى تحميل DOM بالكامل
document.addEventListener('DOMContentLoaded', function() {
    // الحصول على نموذج الاتصال من الصفحة
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(event) {
        // منع الإرسال الافتراضي للنموذج وإيقاف الانتشار
        event.preventDefault();
        event.stopPropagation();
        
        // إعادة تعيين رسائل الخطأ السابقة
        resetValidation();
        
        // التحقق من صحة جميع الحقول
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        // إذا كانت جميع الحقول صالحة، عرض نجاح وإعادة تعيين النموذج
        if (isNameValid && isEmailValid && isMessageValid) {
            showSuccessAlert();
            contactForm.reset(); // إعادة تعيين النموذج
        } else {
            // إذا كان هناك أخطاء، عرض رسالة خطأ
            showErrorAlert();
        }
        contactForm.classList.add('was-validated');
    });
    
    
    //التحقق من صحة حقل الاسم
    function validateName() 
    {
        const nameInput = document.getElementById('name');
        const nameValue = nameInput.value.trim();
        
        // التحقق إذا كان الحقل فارغ
        if (nameValue === '') {
            nameInput.classList.add('is-invalid');
            return false;
        } else {
            nameInput.classList.remove('is-invalid');
            nameInput.classList.add('is-valid');
            return true;
        }
    }
    
    //التحقق من صحة حقل البريد الإلكتروني
    function validateEmail() 
    {
        const emailInput = document.getElementById('email');
        const emailValue = emailInput.value.trim();
        // تعبير نمطي للتحقق من صيغة البريد الإلكتروني
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        // التحقق إذا كان الحقل فارغ أو لا يطابق الصيغة
        if (emailValue === '' || !emailRegex.test(emailValue)) {
            emailInput.classList.add('is-invalid');
            return false;
        } else {
            emailInput.classList.remove('is-invalid');
            emailInput.classList.add('is-valid');
            return true;
        }
    }
    
    // التحقق من صحة حقل الرسالة
    function validateMessage() 
    {
        const messageInput = document.getElementById('message');
        const messageValue = messageInput.value.trim();
        
        // التحقق إذا كان الحقل فارغ
        if (messageValue === '') {
            messageInput.classList.add('is-invalid');
            return false;
        } else {
            messageInput.classList.remove('is-invalid');
            messageInput.classList.add('is-valid');
            return true;
        }
    }
    
    /**
     * إعادة تعيين حالة التحقق لجميع الحقول
     */
    function resetValidation() {
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.classList.remove('is-invalid');
            input.classList.remove('is-valid');
        });
    }
    
    /**
     * عرض تنبيه النجاح باستخدام Bootstrap
     */
    function showSuccessAlert() {
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-success alert-dismissible fade show mt-3';
        alertDiv.innerHTML = `
            <strong>تم بنجاح!</strong> تم إرسال رسالتك وسنقوم بالرد عليك قريبًا.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        // إضافة التنبيه بعد نموذج الاتصال
        contactForm.parentNode.insertBefore(alertDiv, contactForm.nextSibling);
        
        // إزالة التنبيه تلقائيًا بعد 5 ثوانٍ
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }
    
    /**
     * عرض تنبيه الخطأ باستخدام Bootstrap
     */
    function showErrorAlert() {
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-danger alert-dismissible fade show mt-3';
        alertDiv.innerHTML = `
            <strong>خطأ!</strong> يرجى تصحيح الأخطاء في النموذج قبل الإرسال.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        // إضافة التنبيه بعد نموذج الاتصال
        contactForm.parentNode.insertBefore(alertDiv, contactForm.nextSibling);
        
        // إزالة التنبيه تلقائيًا بعد 5 ثوانٍ
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }
    
    // إضافة مستمعين للأحداث للتحقق أثناء الكتابة (التحقق الفوري)
    document.getElementById('name').addEventListener('input', validateName);
    document.getElementById('email').addEventListener('input', validateEmail);
    document.getElementById('message').addEventListener('input', validateMessage);
});

/**
 * ============================================================================
 * قسم نظام التصفية وعرض الفعاليات (Filtering System & Events Display)
 * ============================================================================
 */

// تهيئة نظام التصفية عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // الحصول على عناصر واجهة المستخدم للتصفية
    const search = document.getElementById('search');
    const date = document.getElementById('date');
    const category = document.getElementById('category');
    const location = document.getElementById('location');
    const events = document.querySelectorAll('.event');

    /**
     * تحديث الفلاتر بناءً على القيم المحددة
     */
    function updateFilters() {
        const searchVal = search.value.toLowerCase();
        const dateVal = date.value;
        const categoryVal = category.value;
        const locationVal = location.value;
        const now = new Date(); // التاريخ الحالي للمقارنة

        // تطبيق الفلاتر على كل فعالية
        events.forEach(event => {
            // فلترة حسب البحث (الاسم والوصف)
            const showSearch = !searchVal || 
                event.querySelector('h3').textContent.toLowerCase().includes(searchVal) || 
                event.querySelector('.event-description').textContent.toLowerCase().includes(searchVal);
            
            // فلترة حسب التصنيف
            const showCat = categoryVal === 'all' || event.getAttribute('data-category') === categoryVal;
            
            // فلترة حسب الموقع
            const showLoc = locationVal === 'all' || event.getAttribute('data-location') === locationVal;
            
            // فلترة حسب التاريخ
            let showDate = true;
            if (dateVal !== 'all') {
                const eventDate = event.getAttribute('data-date');
                if (eventDate) {
                    const parts = eventDate.split('-');
                    const eventTime = new Date(parts[0], parts[1]-1, parts[2]);
                    const diffDays = (eventTime - now) / (1000 * 60 * 60 * 24); // حساب الفرق بالأيام
                    
                    // تحديد نطاق التاريخ بناءً على الاختيار
                    if (dateVal === 'today') showDate = diffDays === 0;
                    else if (dateVal === 'week') showDate = diffDays >= 0 && diffDays <= 7;
                    else if (dateVal === 'month') showDate = diffDays >= 0 && diffDays <= 30;
                }
            }

            // عرض أو إخفاء الفعالية بناءً على تطبيق جميع الفلاتر
            event.style.display = (showSearch && showCat && showLoc && showDate) ? 'block' : 'none';
        });
    }

    // إضافة مستمعين للأحداث لعناصر التصفية
    search.addEventListener('input', updateFilters);
    date.addEventListener('change', updateFilters);
    category.addEventListener('change', updateFilters);
    location.addEventListener('change', updateFilters);
    
    // تطبيق التصفية الأولية عند تحميل الصفحة
    updateFilters();
});

/**
 * ============================================================================
 * قاعدة بيانات الفعاليات (Events Database)
 * ============================================================================
 */

// كائن يحتوي على بيانات جميع الفعاليات
const eventsData = {
    '1': {
        id: 1,
        title: 'معرض دمشق الدولي للكتاب',
        date: '2025-11-1',
        displayDate: '1 تشرين الثاني 2025',
        category: 'ثقافي',
        location: 'دمشق',
        displayLocation: 'مدينة المعارض الدولية - دمشق',
        description: 'تجمع سنوي للناشرين والكتّاب والمثقفين، يضم آلاف العناوين من مختلف الدول العربية والأجنبية',
        image: 'assets/img/معرض دمشق للكتاب.webp',
        time: '10:00 صباحاً - 10:00 مساءً',
        price: 'مجاني',
        details: `
            <p>يعتبر معرض دمشق الدولي للكتاب أحد أقدم وأهم المعارض العربية، حيث يقام سنوياً في مدينة المعارض الدولية بدمشق.</p>
            <h4>أبرز الفعاليات:</h4>
            <ul>
                <li>جناح خاص لدور النشر السورية</li>
                <li>جناح للدور العربية والدولية</li>
                <li>ندوات ثقافية وأدبية يومية</li>
                <li>جلسات توقيع للكتاب</li>
                <li>فعاليات ثقافية للأطفال</li>
            </ul>
            <h4>مواعيد العمل:</h4>
            <p>من الساعة 10 صباحاً حتى 10 مساءً</p>
            <h4>رسوم الدخول:</h4>
            <p>الدخول مجاني لجميع الزوار</p>
        `,
        gallery: [
            'assets/img/كتاب1.jpg',
            'assets/img/كتاب2.jpg',
            'assets/img/كتاب3.jpg',
        ],
        relatedEvents: [2] // مصفوفة تحتوي على معرفات الفعاليات ذات الصلة
    },

     '2': {
        id: 2,
        title: 'أيام الشام التراثية',
        date: '2025-11-19',
        displayDate: '19 تشرين الثاني 2025',
        category: 'ثقافي',
        location: 'دمشق',
        displayLocation: 'منطقة باب توما - دمشق القديمة',
        description: 'احتفاء بالتراث الدمشقي عبر ورش عمل للحرف اليدوية وعروض للأزياء التقليدية والمأكولات الشعبية',
        image: 'assets/img/أيام الشام.webp',
        time: '9:00 صباحاً - 11:00 مساءً',
        price: 'مجاني',
        details: `
            <p>أيام الشام التراثية هو احتفالية سنوية تهدف إلى الحفاظ على التراث الدمشقي الأصيل وتعريف الأجيال الجديدة به.</p>
            <h4>أبرز الفعاليات:</h4>
            <ul>
                <li>ورش عمل للحرف اليدوية التقليدية</li>
                <li>عروض الأزياء التراثية</li>
                <li>المأكولات الشعبية الدمشقية</li>
                <li>عروض فنية وتراثية</li>
                <li>مسابقات تراثية للأطفال</li>
            </ul>
            <h4>مواعيد العمل:</h4>
            <p>من الساعة 9 صباحاً حتى 11 مساءً</p>
            <h4>رسوم الدخول:</h4>
            <p>الدخول مجاني لجميع الزوار</p>
        `,
        gallery: [
            'assets/img/تراث1.jpg',
            'assets/img/تراث2.jpg',
            'assets/img/تراث3.jpg'
        ],
        relatedEvents: [1]
    },
    '3': {
        id: 3,
        title: 'ماراثون حلب للسلام',
        date: '2025-11-17',
        displayDate: '17 تشرين الثاني 2025',
        category: 'رياضي',
        location: 'حلب',
        displayLocation: 'انطلاقاً من جامعة حلب نحو شوارع حلب الرئيسية',
        description: 'سباق على الأقدام يجمع المحترفين والهواة من جميع الأعمار لتعزيز قيم الصحة والسلام من خلال الرياضة',
        image: 'assets/img/ماراثون.png',
        time: '7:00 صباحاً - 12:00 ظهراً',
        price: '5000 ليرة سورية',
        details: `
            <p>ماراثون حلب للسلام هو حدث رياضي يهدف إلى نشر ثقافة السلام والصحة من خلال الرياضة.</p>
            <h4>فئات السباق:</h4>
            <ul>
                <li>فئة المحترفين (42 كم)</li>
                <li>فئة الهواة (21 كم)</li>
                <li>فئة الأطفال (5 كم)</li>
            </ul>
            <h4>مواعيد التسجيل:</h4>
            <p>يبدأ التسجيل من الساعة 6 صباحاً</p>
            <h4>رسوم المشاركة:</h4>
            <p>5000 ليرة سورية تشمل القميص والوجبة الخفيفة</p>
        `,
        gallery: [
            'assets/img/ماراثون1.jpg',
            'assets/img/ماراثون2.jpg',
            'assets/img/ماراثون3.jpg'
        ],
        relatedEvents: [5, 10]
    },
    '4': {
        id: 4,
        title: 'مهرجان الوادي للتزلج',
        date: '2025-10-30',
        displayDate: '30 تشرين الأول 2025',
        category: 'ترفيهي',
        location: 'اللاذقية',
        displayLocation: 'منتجع وادي التزلج - اللاذقية',
        description: 'استمتع برياضة التزلج في أجمل مناطق سورية',
        image: 'assets/img/مهرجان التزلج.webp',
        time: '8:00 صباحاً - 6:00 مساءً',
        price: '10000 ليرة سورية',
        details: `
            <p>مهرجان الوادي للتزلج هو احتفالية سنوية تجمع عشاق رياضة التزلج في أجمل منتجع تزلج في سورية.</p>
            <h4>أنشطة المهرجان:</h4>
            <ul>
                <li>مسابقات التزلج للمحترفين</li>
                <li>دروس تعليمية للمبتدئين</li>
                <li>عروض تزلج استعراضية</li>
                <li>أنشطة ترفيهية للأطفال</li>
                <li>حفلات موسيقية على الثلج</li>
            </ul>
            <h4>مواعيد العمل:</h4>
            <p>من الساعة 8 صباحاً حتى 6 مساءً</p>
            <h4>رسوم الدخول:</h4>
            <p>10000 ليرة سورية تشمل تأجير المعدات</p>
        `,
        gallery: [
            'assets/img/تزلج1.jpg',
            'assets/img/تزلج2.jpg',
            'assets/img/تزلج3.jpg'
        ],
        relatedEvents: [7, 9]
    },
    '5': {
        id: 5,
        title: 'دورة الأبطال لكرة القدم',
        date: '2025-11-30',
        displayDate: '30 تشرين الثاني 2025',
        category: 'رياضي',
        location: 'دمشق',
        displayLocation: 'ملعب العباسيين الدولي - دمشق',
        description: 'بطولة كروية حامية الوطيس تجمع أفضل الأندية والفرق المحلية للتنافس على لقب "بطل الأبطال"',
        image: 'assets/img/كرة القدم.webp',
        time: '4:00 عصراً - 10:00 مساءً',
        price: '2000-5000 ليرة سورية',
        details: `
            <p>دورة الأبطال لكرة القدم هي بطولة سنوية تجمع أفضل الأندية السورية للتنافس على لقب بطل الأبطال.</p>
            <h4>المشاركون:</h4>
            <ul>
                <li>8 فرق من الدوري الممتاز</li>
                <li>نظام خروج المغلوب</li>
                <li>مباريات مثيرة وحاسمة</li>
            </ul>
            <h4>مواعيد المباريات:</h4>
            <p>تبدأ المباريات من الساعة 4 عصراً</p>
            <h4>أسعار التذاكر:</h4>
            <p>2000-5000 ليرة سورية حسب المدرج</p>
        `,
        gallery: [
            'assets/img/كرة1.jpg',
            'assets/img/كرة2.jpg',
            'assets/img/كرة3.jpg',
            'assets/img/كرة4.jpg',

        ],
        relatedEvents: [3, 10]
    },
    '6': {
        id: 6,
        title: 'هاكاثون دمشق للتكنولوجيا',
        date: '2025-11-4',
        displayDate: '4 تشرين الثاني 2025',
        category: 'تعليمي',
        location: 'دمشق',
        displayLocation: 'كلية المعلوماتية - دمشق',
        description: 'مسابقة برمجة لتطوير حلول تقنية تخدم القطاعات الحيوية في سورية',
        image: 'assets/img/هاكاثون دمشق.webp',
        time: '8:00 صباحاً - 8:00 مساءً',
        price: 'مجاني للمشاركة',
        details: `
            <p>هاكاثون دمشق للتكنولوجيا هو مسابقة برمجة مكثفة تهدف إلى تطوير حلول تقنية مبتكرة.</p>
            <h4>مجالات المسابقة:</h4>
            <ul>
                <li>تطبيقات الخدمات الحكومية</li>
                <li>حلول الرعاية الصحية</li>
                <li>منصات التعليم الإلكتروني</li>
                <li>تطبيقات السياحة</li>
            </ul>
            <h4>الجوائز:</h4>
            <p>جوائز نقدية تصل إلى 1,000,000 ليرة سورية</p>
            <h4>رسوم المشاركة:</h4>
            <p>المشاركة مجانية للفرق المؤهلة</p>
        `,
        gallery: [
            'assets/img/برمجة1.jpg',
            'assets/img/برمجة2.jpg',
            'assets/img/برمجة3.jpg',
            'assets/img/برمجة4.jpg',
            'assets/img/برمجة5.jpg'
        ],
        relatedEvents: [8,11]
    },
    '7': {
        id: 7,
        title: 'معرض أزهار اللاذقية الربيعي',
        date: '2025-11-25',
        displayDate: '25 تشرين الثاني 2025',
        category: 'ترفيهي',
        location: 'اللاذقية',
        displayLocation: 'كورنيش اللاذقية - اللاذقية',
        description: 'احتفالية سنوية بجمال الطبيعة وتفتح الأزهار على الساحل السوري',
        image: 'assets/img/أزهار اللاذقية.webp',
        time: '9:00 صباحاً - 9:00 مساءً',
        price: 'مجاني',
        details: `
            <p>معرض أزهار اللاذقية الربيعي هو احتفالية سنوية تجمع عشاق الطبيعة والجمال.</p>
            <h4>أقسام المعرض:</h4>
            <ul>
                <li>أزهار ونباتات محلية</li>
                <li>نباتات نادرة ومستوردة</li>
                <li>تقنيات الزراعة الحديثة</li>
                <li>ورش عمل للزراعة المنزلية</li>
            </ul>
            <h4>مسابقات:</h4>
            <p>مسابقة لأجمل زهرة وأفضل تنسيق</p>
            <h4>رسوم الدخول:</h4>
            <p>الدخول مجاني لجميع الزوار</p>
        `,
        gallery: [
            'assets/img/زهور1.jpg',
            'assets/img/زهور2.jpg',
            'assets/img/زهور3.jpg',
            'assets/img/زهور4.jpg',
            'assets/img/زهور5.jpg'
            
        ],
        relatedEvents: [4, 9]
    },
    '8': {
        id: 8,
        title: 'دورة أساسيات تصميم الجرافيك',
        date: '2025-12-2',
        displayDate: '2 كانون الأول 2025',
        category: 'تعليمي',
        location: 'اونلاين',
        displayLocation: ' اونلاين ',
        description: 'دورة عملية موجهة للمبتدئين لتعلم تصميم محتوى بصري احترافي باستخدام منصة Canva',
        image: 'assets/img/canva.webp',
        time: '4:00 عصراً - 7:00 مساءً',
        price: '25000 ليرة سورية',
        details: `
            <p>دورة أساسيات تصميم الجرافيك تهدف إلى تمكين المشاركين من إنشاء محتوى بصري احترافي.</p>
            <h4>محاور الدورة:</h4>
            <ul>
                <li>مقدمة في التصميم الجرافيكي</li>
                <li>أساسيات استخدام Canva</li>
                <li>تصميم الشعارات والبراندنج</li>
                <li>إنشاء محتوى لوسائل التواصل</li>
                <li>تصميم العروض التقديمية</li>
            </ul>
            <h4>مدة الدورة:</h4>
            <p>10 ساعات تدريبية (5 أيام)</p>
            <h4>رسوم المشاركة:</h4>
            <p>25000 ليرة سورية تشمل المواد التدريبية</p>
        `,
        gallery: [
            'assets/img/تصميم1.jpg',
            'assets/img/تصميم2.jpg',
            'assets/img/تصميم3.jpg',
            'assets/img/تصميم4.jpg',
            'assets/img/تصميم5.jpg'
        ],
        relatedEvents: [6, 11]
    },
    '9': {
    id: 9,
    title: 'تخييم بجزيرة الأكواخ',
    date: '2025-11-22',
    displayDate: '22 تشرين الثاني 2025',
    category: 'ترفيهي',
    location: 'اللاذقية',
    displayLocation: 'جزيرة الأكواخ - مشقيتا - اللاذقية',
    description: 'رحلة تخييم استثنائية في واحدة من أجمل الجزر الساحلية السورية، حيث تلتقي جماليات الطبيعة الساحرة مع متعة المغامرة',
    image: 'assets/img/مشقيتا.jpg',
    time: '3:00 عصراً - 11:00 صباحاً (اليوم التالي)',
    price: '75000 ليرة سورية',
    details: `
        <p>انطلق في رحلة تخييم استثنائية في واحدة من أجمل الجزر الساحلية السورية، حيث تلتقي جماليات الطبيعة الساحرة مع متعة المغامرة والاسترخاء.</p>
        
        <h4> الإقامة والمكان:</h4>
        <ul>
            <li>إقامة في أكواخ خشبية تقليدية مريحة</li>
            <li>أكواخ مجهزة بكل ما يلزم للإقامة المريحة</li>
            <li>إطلالات بانورامية خلابة على البحر الأبيض المتوسط</li>
            <li>بيئة طبيعية محمية ونظيفة</li>
        </ul>

        <h4> الأنشطة والمغامرات:</h4>
        <ul>
            <li>رحلات استكشافية حول الجزيرة</li>
            <li>سباحة في مياه البحر الصافية</li>
            <li>صيد السمك التقليدي</li>
            <li>جلسات التصوير الفوتوغرافي</li>
            <li>مراقبة النجوم ليلاً</li>
            <li>جلسات شواء حول النار</li>
        </ul>

        <h4> تجارب الطعام:</h4>
        <ul>
            <li>وجبات بحرية طازجة مُعدّة على الطريقة الساحلية</li>
            <li>شواء تقليدي على الفحم</li>
            <li>مشروبات ساخنة حول النار</li>
            <li>عشاء تقليدي تحت النجوم</li>
        </ul>

        <h4> ما يميز هذه الفعالية:</h4>
        <ul>
            <li>مرشدين سياحيين محترفين</li>
            <li>جو عائلي وآمن</li>
            <li>فرصة للابتعاد عن ضجيج المدينة</li>
            <li>تجربة ثقافية ساحلية أصيلة</li>
            <li>مناسبة للأفراد والعائلات والأصدقاء</li>
        </ul>

        <h4> مدة الرحلة:</h4>
        <p>من 3:00 عصراً حتى 11:00 صباحاً اليوم التالي</p>

        <h4> رسوم المشاركة:</h4>
        <p>75000 ليرة سورية تشمل:</p>
        <ul>
            <li>الإقامة في الأكواخ</li>
            <li>الوجبات الرئيسية والخفيفة</li>
            <li>جميع الأنشطة والرحلات</li>
            <li>تأمين صحي</li>
            <li>مرشدين سياحيين</li>
        </ul>

        <p><strong>ملاحظة:</strong> يُنصح بإحضار ملابس سباحة، كريم واقي شمس، وملابس دافئة للمساء.</p>
    `,
    gallery: [
        'assets/img/مشقيتا2.jpg',
        'assets/img/مشقيتا3.jpg',
        'assets/img/مشقيتا4.jpg',
        'assets/img/مشقيتا5.jpg'
    ],
    relatedEvents: [7, 4]
    },
    '10': {
    id: 10,
    title: 'ركوب الدراجات الهوائية',
    date: '2025-10-20',
    displayDate: '20 تشرين الأول 2025',
    category: 'رياضي',
    location: 'دمشق',
    displayLocation: 'استراد المزة - دمشق',
    description: 'فعالية ركوب الدراجات الهوائية في هواء دمشق المنعش، تجمع بين المتعة الرياضية والاستكشاف الحضري',
    image: 'assets/img//سباق.jpg',
    time: '7:00 صباحاً - 11:00 ظهراً',
    price: 'مجانية',
    details: `
        <p>انضم إلينا في فعالية ركوب الدراجات الهوائية عبر شوارع وطرقات منطقة المزة في دمشق، حيث نستمتع معاً بالهواء المنعش والرياضة المفيدة.</p>
        
        <h4> مسار الرحلة:</h4>
        <ul>
            <li>نقطة الانطلاق: استراد المزة</li>
            <li>مسار عبر الطرقات الداخلية الآمنة</li>
            <li>مناطق خضراء ومشاهد طبيعية خلابة</li>
            <li>عودة إلى نقطة البداية</li>
        </ul>

        <h4> الأنشطة المصاحبة:</h4>
        <ul>
            <li>مسابقات ترفيهية للدراجين</li>
            <li>جلسات تصوير تذكارية</li>
            <li>تحديات رياضية ممتعة</li>
            <li>توزيع جوائز رمزية للمشاركين</li>
        </ul>

        <h4> المستويات المستهدفة:</h4>
        <ul>
            <li>مبتدئين (مسارات سهلة ومناسبة للجميع)</li>
            <li>متوسطين (مسارات متوسطة الصعوبة)</li>
            <li>محترفين (مسار خاص للتحدي)</li>
        </ul>

        <h4> خدمات مقدمة:</h4>
        <ul>
            <li>نقاط إسعافات أولية</li>
            <li>دعم فني للإصلاحات الطارئة</li>
            <li>مرشدين رياضيين مرافقين</li>
            <li>نقاط تزويد بالمياه والمرطبات</li>
        </ul>

        <h4> جدول الفعالية:</h4>
        <ul>
            <li>7:00 - 7:30 صباحاً: التسجيل والاستعداد</li>
            <li>7:30 - 10:30 صباحاً: رحلة ركوب الدراجات</li>
            <li>10:30 - 11:00 ظهراً: فعاليات ترفيهية وتوزيع الجوائز</li>
        </ul>

        <h4> رسوم المشاركة:</h4>
        <p>الفعالية مجانية بالكامل</p>

        <p><strong>ملاحظات مهمة:</strong></p>
        <ul>
            <li>يجب إحضار الدراجة الهوائية الشخصية</li>
            <li>ارتداء الخوذة الواقية إجباري</li>
            <li>ينصح بإحضار زجاجة ماء ومرطبات</li>
            <li>ارتداء ملابس رياضية مريحة</li>
            <li>التسجيل المسبق مطلوب للمشاركة</li>
        </ul>

        <p><b>هذه الفعالية مناسبة للعائلات والأفراد من جميع الأعمار، وتهدف إلى تشجيع ممارسة الرياضة والأنشطة الصحية في المجتمع.</b></p>
    `,
    gallery: [
        'assets/img/دراجات1.jpg',
        'assets/img/دراجات2.jpg',
        'assets/img/دراجات3.jpg',
        'assets/img/دراجات4.jpg'
    ],
    relatedEvents: [3, 5]
    },
    '11': {
    id: 11,
    title: 'صنع مجسمات من الصلصال للأطفال',
    date: '2025-11-1',
    displayDate: '1 تشرين الثاني 2025',
    category: 'تعليمي',
    location: 'دمشق',
    displayLocation: 'المدارس والحضانات - دمشق',
    description: 'ورشة إبداعية ممتعة لتعليم الأطفال صنع مجسمات فنية من الصلصال، تنمي الخيال والمهارات الحركية',
    image: 'assets/img/صنع مجسمات.jpg',
    time: '9:00 صباحاً - 12:00 ظهراً',
    price: 'مجانية',
    details: `
        <p>ورشة فنية إبداعية مصممة خصيصاً للأطفال لتعلم صنع مجسمات فنية من الصلصال الآمن، حيث يطور الأطفال مهاراتهم الإبداعية والحركية في جو من المرح والتعلم.</p>
        
        <h4> أهداف الورشة:</h4>
        <ul>
            <li>تنمية المهارات الحركية الدقيقة لدى الأطفال</li>
            <li>تعزيز الخيال والإبداع الفني</li>
            <li>تحسين التركيز والانتباه</li>
            <li>تعلم الألوان والأشكال الأساسية</li>
            <li>بناء الثقة بالنفس من خلال الإنجاز الفني</li>
        </ul>

        <h4> الفئات العمرية المستهدفة:</h4>
        <ul>
            <li>الفئة الأولى: 4-6 سنوات (مجسمات بسيطة)</li>
            <li>الفئة الثانية: 7-9 سنوات (مجسمات متوسطة التعقيد)</li>
            <li>الفئة الثالثة: 10-12 سنوات (مجسمات متقدمة)</li>
        </ul>

        <h4> المحاور التعليمية:</h4>
        <ul>
            <li>تعريف بمواد الصلصال وأنواعه الآمنة</li>
            <li>تقنيات تشكيل الأساسية (اللف، العجن، التشكيل)</li>
            <li>صنع مجسمات حيوانات وكائنات محببة</li>
            <li>تعلم دمج الألوان وإنشاء أشكال جديدة</li>
            <li>صنع مجسمات تذكارية يمكن أخذها للمنزل</li>
        </ul>

        <h4> المواد المقدمة:</h4>
        <ul>
            <li>صلصال آمن وغير سام للأطفال</li>
            <li>أدوات تشكيل بلاستيكية آمنة</li>
            <li>ألواح عمل فردية</li>
            <li>مرايل واقية للحفاظ على الملابس</li>
            <li>مواد تلوين وإضافات زخرفية</li>
        </ul>

        <h4> جدول الورشة:</h4>
        <ul>
            <li>9:00 - 9:15: ترحيب وتعريف بالورشة</li>
            <li>9:15 - 10:00: الجلسة العملية الأولى</li>
            <li>10:00 - 10:15: استراحة قصيرة</li>
            <li>10:15 - 11:15: الجلسة العملية الثانية</li>
            <li>11:15 - 12:00: عرض الأعمال وتوزيع الشهادات</li>
        </ul>

        <h4> المشرفون:</h4>
        <ul>
            <li>مدربون متخصصون في الفنون والتعليم</li>
            <li>مساعدون للمتابعة الفردية</li>
            <li>إشراف صحي وأمن كامل</li>
        </ul>

        <h4> رسوم المشاركة:</h4>
        <p>الورشة مجانية بالكامل وتشمل جميع المواد</p>

        <p><strong>ملاحظات للأهالي:</strong></p>
        <ul>
            <li>يجب تسجيل الطفل مسبقاً بسبب الأماكن المحدودة</li>
            <li>يرجى إبلاغنا بأي حساسية لدى الطفل</li>
            <li>يمكن للأهالي حضور الجزء الأخير من الورشة</li>
            <li>جميع الأعمال الفنية توزع على الأطفال في النهاية</li>
        </ul>

        <p><b>تهدف هذه الورشة إلى اكتشاف المواهب الفنية لدى الأطفال وتشجيعهم على التعبير عن أنفسهم من خلال الفن والإبداع.</b></p>
    `,
    gallery: [
        'assets/img/مجسمات1.jpg',
        'assets/img/مجسمات2.jpg',
        'assets/img/مجسمات3.jpg',
        'assets/img/مجسمات4.jpg',
        'assets/img/مجسمات5.jpg'
    ],
    relatedEvents: [8, 6]
}
};

/**
 * ============================================================================
 * الدوال الأساسية لإدارة الفعاليات 
 * ============================================================================
 */

// الحصول على بيانات فعالية محددة
function getEventData(eventId) {
    return eventsData[eventId] || null;
}

// الانتقال إلى صفحة تفاصيل الفعالية
function goToEventDetails(eventId) {
    // حفظ معرف الفعالية في localStorage للوصول إليه في صفحة التفاصيل
    localStorage.setItem('selectedEventId', eventId);
    window.location.href = 'event.html';
}

/**
 * ============================================================================
 * كود الصفحة الرئيسية 
 * ============================================================================
 */


// إعداد مستمعي الأحداث لأزرار التفاصيل
 
function setupEventListeners() {
    const detailButtons = document.querySelectorAll('.details-link');
    detailButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault(); // منع السلوك الافتراضي للرابط
            const eventId = this.getAttribute('data-event-id');
            if (eventId) goToEventDetails(eventId);
        });
    });
}

/**
 * تهيئة الصفحة الرئيسية
 */
function initHomePage() {
    if (document.querySelector('.events-grid')) {
        setupEventListeners();
    }
}

/**
 * ============================================================================
 * كود صفحة تفاصيل الفعالية 
 * ============================================================================
 */


 // عرض تفاصيل الفعالية في الصفحة
 
function displayEventDetails() {
    const container = document.getElementById('event-details-container');
    if (!container) return;
    
    // الحصول على معرف الفعالية من localStorage
    const eventId = localStorage.getItem('selectedEventId');
    const eventData = getEventData(eventId);
    
    // التحقق من وجود بيانات الفعالية
    if (!eventData) {
        container.innerHTML = '<p>فعالية غير موجودة</p>';
        return;
    }
    
    // بناء واجهة تفاصيل الفعالية
    container.innerHTML = `
        <div class="event-detail">
            <div class="event-header">
                <img src="${eventData.image}" alt="${eventData.title}" onerror="this.src='assets/img/placeholder.jpg'">
                <span class="event-category">${eventData.category}</span>
            </div>
            <div class="event-content">
                <h1>${eventData.title}</h1>
                <div class="event-meta">
                    <span class="event-date">
                        <i class="far fa-calendar"></i>
                        ${eventData.displayDate}
                    </span>
                    <span class="event-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${eventData.displayLocation}
                    </span>
                </div>
                <p class="event-description">${eventData.description}</p>
                
                <!-- أزرار الإجراءات -->
                <div class="action-buttons">
                    <button class="event-btn event-btn-primary" id="addToCalendar" data-translate="addToCalendar">
                        <i class="far fa-calendar-plus"></i>
                        أضف للتقويم
                    </button>
                    <button class="event-btn event-btn-secondary" id="shareEvent">
                        <i class="fas fa-share-alt"></i>
                        <span data-translate="shareEvent">شارك الفعالية</span>
                    </button>
                </div>
                
                <div class="event-full-details">
                    ${eventData.details}
                </div>
                
                <!-- معرض الصور -->
                <div class="event-gallery">
                    <h3 class="gallery-title" data-translate="eventGallery">صور خاصة بالفعالية</h3>
                    <div id="galleryContainer" class="gallery-grid">
                        ${eventData.gallery ? eventData.gallery.map(img => `
                            <div class="gallery-item">
                                <img src="${img}" alt="صورة الفعالية" onerror="this.src='assets/img/placeholder.jpg'">
                            </div>
                        `).join('') : '<p>لا توجد صور متاحة</p>'}
                    </div>
                </div>
                
                <!-- الفعاليات ذات الصلة -->
                <div class="related-events">
                    <h3 class="related-title" data-translate="relatedEvents">فعاليات ذات صلة</h3>
                    <div id="relatedEventsContainer" class="related-grid">
                        <!-- سيتم تعبئة الفعاليات ذات الصلة هنا -->
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // إعداد المكونات الإضافية
    setupGalleryModal(); // معرض الصور
    setupActionButtons(eventData); // أزرار الإجراءات
    displayRelatedEvents(eventData); // الفعاليات ذات الصلة
}

/**
 * إعداد نافذة معرض الصور المنبثقة
 */
function setupGalleryModal() {
    // إنشاء عنصر النافذة المنبثقة
    const modal = document.createElement('div');
    modal.id = 'imageModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <span class="close">&times;</span>
        <img class="modal-content" id="modalImage">
    `;
    document.body.appendChild(modal);

    const modalElement = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close');

    // إضافة مستمعي الأحداث لصور المعرض
    const galleryItems = document.querySelectorAll('.gallery-item img');
    
    galleryItems.forEach(img => {
        img.addEventListener('click', function() {
            modalElement.style.display = 'block';
            modalImg.src = this.src;
        });
    });

    // إغلاق النافذة المنبثقة
    closeBtn.addEventListener('click', function() {
        modalElement.style.display = 'none';
    });

    modalElement.addEventListener('click', function(e) {
        if (e.target === modalElement) {
            modalElement.style.display = 'none';
        }
    });
}

 // إعداد أزرار الإجراءات (إضافة للتقويم، المشاركة)

function setupActionButtons(eventData) {
    // زر إضافة إلى التقويم
    document.getElementById('addToCalendar').addEventListener('click', function() {
        // إنشاء رابط التقويم (Google Calendar)
        const startDate = eventData.date.replace(/-/g, '');
        const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&dates=${startDate}%2F${startDate}&text=${encodeURIComponent(eventData.title)}&details=${encodeURIComponent(eventData.description)}&location=${encodeURIComponent(eventData.displayLocation)}`;
        
        window.open(calendarUrl, '_blank');
    });

    // زر المشاركة
    document.getElementById('shareEvent').addEventListener('click', function() {
        // التحقق من دعم Web Share API
        if (navigator.share) {
            navigator.share({
                title: eventData.title,
                text: eventData.description,
                url: window.location.href
            });
        } else {
            // نسخ الرابط إذا لم يكن Web Share API مدعوم
            navigator.clipboard.writeText(window.location.href);
            alert('تم نسخ رابط الفعالية إلى الحافظة');
        }
    });
}


// عرض الفعاليات ذات الصلة
function displayRelatedEvents(currentEventData) {
    const relatedContainer = document.getElementById('relatedEventsContainer');
    
    // التحقق من وجود فعاليات ذات صلة
    if (!currentEventData.relatedEvents || currentEventData.relatedEvents.length === 0) {
        relatedContainer.innerHTML = '<p>لا توجد فعاليات ذات صلة</p>';
        return;
    }

    // الحصول على بيانات الفعاليات ذات الصلة
    const relatedEvents = currentEventData.relatedEvents
        .map(id => eventsData[id])
        .filter(event => event && event.id !== currentEventData.id)
        .slice(0, 3); // عرض 3 فعاليات كحد أقصى

    if (relatedEvents.length === 0) {
        relatedContainer.innerHTML = '<p>لا توجد فعاليات ذات صلة</p>';
        return;
    }

    // بناء واجهة الفعاليات ذات الصلة
    relatedContainer.innerHTML = relatedEvents.map(event => `
        <div class="related-event-card" onclick="goToEventDetails(${event.id})">
            <img src="${event.image}" alt="${event.title}" onerror="this.src='assets/img/placeholder.jpg'">
            <div class="related-event-content">
                <h4>${event.title}</h4>
                <div class="related-event-meta">
                    <span><i class="far fa-calendar"></i> ${event.displayDate}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${event.displayLocation}</span>
                </div>
                <span class="related-event-category">${event.category}</span>
            </div>
        </div>
    `).join('');
}


// إعداد زر العودة
function setupBackButton() {
    const backButton = document.getElementById('back-button');
    if (backButton) {
        backButton.addEventListener('click', function() {
            window.location.href = 'events.html';
        });
    }
}

// تهيئة صفحة التفاصيل
function initDetailsPage() {
    if (document.getElementById('event-details-container')) {
        displayEventDetails();
        setupBackButton();
    }
}

/**
 * ============================================================================
 * التهيئة الرئيسية 
 * ============================================================================
 */

// التهيئة الرئيسية للتطبيق
document.addEventListener('DOMContentLoaded', function() {
    // تحديد نوع الصفحة وتهيئتها accordingly
    if (document.querySelector('.events-grid')) {
        initHomePage(); // تهيئة الصفحة الرئيسية
    } else if (document.getElementById('event-details-container')) {
        initDetailsPage(); // تهيئة صفحة التفاصيل
    }
});


//كود زر العودة لبداية الصفحة (scroll to top)

// الحصول على الزر
const scrollToTopBtn = document.getElementById('scrollToTopBtn');

// عرض/إخفاء زر الانتقال للأعلى
window.addEventListener('scroll', function() {
    // عرض الزر عند التمرير لأسفل
    if (document.documentElement.scrollTop > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

// الانتقال للأعلى عند النقر على الزر
scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


/**
 * ============================================================================
 *  كود الترجمة  
 * ============================================================================
 */
const translations = {
    ar: {
        // العناوين الرئيسية
        "siteTitle": "لوين اليوم؟",
        "siteDescription": "من البداية نصنع الفرق \"لوين اليوم؟\" وجهتك للفعاليات الاستثنائية",
        
        // شريط التنقل
        "navHome": "الرئيسية",
        "navEvents": "الفعاليات", 
        "navAbout": "عن الدليل",
        "navContact": "تواصل معنا",
        
        // صفحة الرئيسية
        "featuredEvents": "فعاليات بارزة هذا الأسبوع",
        "exploreAllEvents": "استكشف جميع الفعاليات",
        "browseByCategory": "تصفح حسب التصنيف",
        "browseSubtitle": "اختر من بين مجموعة متنوعة من الفعاليات التي تناسب اهتماماتك",
        "cultural": "ثقافي",
        "sports": "رياضي", 
        "music": "موسيقي",
        "family": "عائلي",
        "educational": "تعليمي",
        "entertainment": "ترفيهي",
        "latestEvents": "أحدث الفعاليات على المنصة",
        "moreEvents": "للمزيد من الفعاليات",
        "supervisedBy": "إشراف الدكتور:",
        "preparedBy": "إعداد الطلاب:",
        
        // صفحة الفعاليات
        "eventsTitle": "الفعاليات",
        "searchEvents": "بحث في الفعاليات", 
        "searchPlaceholder": "ابحث باسم الفعالية أو الوصف...",
        "date": "التاريخ",
        "allDates": "جميع التواريخ",
        "today": "اليوم",
        "thisWeek": "هذا الأسبوع", 
        "thisMonth": "هذا الشهر",
        "category": "التصنيف",
        "allCategories": "جميع التصنيفات",
        "location": "الموقع",
        "allLocations": "جميع المواقع",
        "damascus": "دمشق",
        "latakia": "اللاذقية",
        "aleppo": "حلب", 
        "online": "أونلاين",
        "details": "التفاصيل",
        "sports": "رياضي",
        "cultural": "ثقافي",
        "educational": "تعليمي", 
        "entertainment": "ترفيهي",
        "music": "موسيقي",
        "family": "عائلي",
        
        // صفحة عن الدليل
        "aboutTitle": "عن دليل الفعاليات \"لوين اليوم؟\"",
        "vision": "رؤيتنا",
        "visionText": "أن نكون المنصة الرائدة في توثيق ونشر الفعاليات بمختلف التصنيفات (ترفيهية _ تعليمية _ ثقافية _رياضية _ الموسيقية) في سوريا.",
        "mission": "رسالتنا", 
        "missionText": "تمكين المجتمع من الوصول إلى الفعاليات المتنوعة بسهولة ويسر، ودعم المنظمين في نشر فعالياتهم وزيادة مشاركة الجمهور فيها.",
        "goal": "هدفنا",
        "goalText": "توفير دليل شامل ومحدث للفعاليات يلبي احتياجات جميع فئات المجتمع، ويساهم في إثراء الحياة الثقافية والاجتماعية.",
        "team": "فريق العمل",
        "teamSubtitle": "الطاقم الذي يعمل بجد لجعل دليل الفعاليات الأفضل في سوريا",
        "partners": "شركاؤنا",
        "partnersSubtitle": "نعمل مع مؤسسات رائدة لضمان تقديم أفضل المحتوى والخدمات", 
        "policies": "سياسات تقديم الفعاليات",
        "policiesSubtitle": "معايير وشروط نشر الفعاليات على منصتنا",
        "eventConditions": "شروط تقديم الفعالية",
        "publishingCriteria": "معايير النشر",
        "reviewTime": "مدة المراجعة والنشر",
        "publishEventQuestion": "هل ترغب في نشر فعاليتك على منصتنا؟",
        "publishEventText": "انضم إلى المئات من الذين يعرضون فعالياتهم لملايين الزوار", 
        "submitEvent": "تقديم فعالية",
        
        // صفحة التواصل
        "contactTitle": "للتواصل معنا",
        "fullName": "الاسم الكامل",
        "email": "البريد الإلكتروني", 
        "message": "الرسالة",
        "sendMessage": "إرسال الرسالة",
        "moreInfo": "للمزيد من المعلومات يمكنك التواصل على:",
        "address": "العنوان", 
        "phone": "الهاتف",
        "generalEmail": "البريد العام",
        "workingHours": "ساعات العمل",
        "workHours": "الأحد - الخميس: 8:00 ص - 4:00 م",
        "socialMedia": "وسائل التواصل الاجتماعي:",
        "faq": "أسئلة متكررة",
        
        // التذييل
        "rights": "© 2025 جميع الحقوق محفوظة", 
        "contactInfo": "للتواصل: wheretoday@gmial.com  ||  0978564244",
        "followUs": "يمكنك متابعتنا على:",
        
        // شروط الفعاليات
        "condition1": "يجب أن تكون الفعالية حقيقية وليست احتيالية",
        "condition2": "يجب أن تحتوي على معلومات كاملة (التاريخ، المكان، التفاصيل)",
        "condition3": "يجب أن تكون مناسبة للعرض العام ومتوافقة مع القيم المجتمعية", 
        "condition4": "يجب أن تكون ذات قيمة للمجتمع أو فئة مستهدفة معينة",
        "criteria1": "يتم مراجعة كل فعالية قبل نشرها",
        "criteria2": "يجب أن تكون الصور ذات جودة مناسبة وحقوق استخدام مسموحة",
        "criteria3": "يجب أن يكون الوصف واضحاً وشاملاً للجمهور المستهدف",
        "criteria4": "يجب تحديد الفئة والتصنيف بدقة", 
        "review1": "يتم الرد على طلبات النشر خلال 48 ساعة كحد أقصى",
        "review2": "في حال الموافقة، يتم النشر فوراً أو حسب توقيت الفعالية",
        "review3": "يمكن تعديل الفعالية بعد النشر في حال وجود أخطاء أو تحديثات",
        "review4": "يحق للإدارة إزالة أي فعالية في حال مخالفتها للشروط",
        
        // الأسئلة المتكررة
        "faq1": "كيف يمكنني إضافة فعالية؟",
        "faq1Answer": "يمكنك إضافة فعالية عن طريق استخدام نموذج إضافة الفعالية. ستتم مراجعة الفعالية من قبل الإدارة قبل نشرها.",
        "faq2": "هل هناك رسوم لإضافة فعالية؟", 
        "faq2Answer": "لا، إضافة الفعاليات مجانية تماماً.",
        "faq3": "كيف يمكنني تحديث معلومات فعالية موجودة؟",
        "faq3Answer": "بعد تسجيل الدخول إلى حسابك، يمكنك الوصول إلى الفعاليات التي أضفتها وتعديل معلوماتها.",
        "esraaDesc": "تتولى تطوير وتحسين واجهة المنصة وتجربة المستخدم لضمان سلاسة التصفح والأداء المتميز.",
        "alaaDesc": "تشرف على إدارة المنصة والتطوير الاستراتيجي، وتحرص على تقديم أفضل تجربة للمستخدمين.",
        "abdallahDesc": "يقوم بتنسيق وإدارة الفعاليات المنشورة على المنصة والتحقق من جودة المحتوى المعروض.",
        "ghadaDesc": "تتولى التواصل مع المنظمين والمستخدمين والرد على استفساراتهم واقتراحاتهم لتحسين الخدمة.",
        "ministryCulture": "وزارة الثقافة",
        "shamFM": "إذاعة شام FM",
        "creativityCenter": "مركز الإبداع",
        "rawafed": "مؤسسة روافد للتنمية المجتمعية",
        "fullNamePlaceholder": "أدخل اسمك الكامل",
        "emailPlaceholder": "أدخل بريدك الإلكتروني",
        "messagePlaceholder": "اكتب رسالتك هنا...",
        "nameError": "يرجى إدخال اسمك الكامل",
        "emailError": "يرجى إدخال بريد إلكتروني صحيح",
        "messageError": "يرجى كتابة رسالتك",
        "twitter": "تويتر",
        "facebook": "فيسبوك",
        "instagram": "إنستغرام",
        "backToEvents": "العودة إلى الفعاليات",
        
        //صفحة التفاصيل 
        "addToCalendar": "أضف إلى التقويم",
        "shareEvent": "شارك الفعالية",
        "eventGallery": "صور خاصة بالفعالية",
        "relatedEvents": "فعاليات ذات صلة"


    },
    
    en: {
        // Main titles
        "siteTitle": "Where Today?",
        "siteDescription": "From the beginning we make the difference \"Where Today?\" Your destination for exceptional events",
        
        // Navigation
        "navHome": "Home", 
        "navEvents": "Events",
        "navAbout": "About",
        "navContact": "Contact Us",
        
        // Home page
        "featuredEvents": "Featured Events This Week",
        "exploreAllEvents": "Explore All Events", 
        "browseByCategory": "Browse by Category",
        "browseSubtitle": "Choose from a variety of events that suit your interests",
        "cultural": "Cultural",
        "sports": "Sports",
        "music": "Music", 
        "family": "Family",
        "educational": "Educational",
        "entertainment": "Entertainment",
        "latestEvents": "Latest Events on the Platform",
        "moreEvents": "For More Events",
        "supervisedBy": "Supervised by Dr:",
        "preparedBy": "Prepared by Students:", 
        
        // Events page
        "eventsTitle": "Events",
        "searchEvents": "Search Events",
        "searchPlaceholder": "Search by event name or description...",
        "date": "Date",
        "allDates": "All Dates", 
        "today": "Today",
        "thisWeek": "This Week",
        "thisMonth": "This Month",
        "category": "Category",
        "allCategories": "All Categories",
        "location": "Location",
        "allLocations": "All Locations", 
        "damascus": "Damascus",
        "latakia": "Latakia",
        "aleppo": "Aleppo",
        "online": "Online",
        "details": "Details",
        "sports": "Sports",
        "cultural": "Cultural",
        "educational": "Educational",
        "entertainment": "Entertainment", 
        "music": "Music",
        "family": "Family",
        
        // About page
        "aboutTitle": "About \"Where Today?\" Events Guide",
        "vision": "Our Vision", 
        "visionText": "To be the leading platform in documenting and publishing events of various categories (entertainment, educational, cultural, sports, musical) in Syria.",
        "mission": "Our Mission",
        "missionText": "Empowering the community to access diverse events easily and conveniently, and supporting organizers in promoting their events and increasing audience participation.",
        "goal": "Our Goal", 
        "goalText": "Providing a comprehensive and updated events directory that meets the needs of all segments of society and contributes to enriching cultural and social life.",
        "team": "Our Team",
        "teamSubtitle": "The team working hard to make the events guide the best in Syria",
        "partners": "Our Partners", 
        "partnersSubtitle": "We work with leading institutions to ensure the best content and services",
        "policies": "Event Submission Policies",
        "policiesSubtitle": "Standards and conditions for publishing events on our platform",
        "eventConditions": "Event Submission Conditions",
        "publishingCriteria": "Publishing Criteria", 
        "reviewTime": "Review and Publishing Time",
        "publishEventQuestion": "Do you want to publish your event on our platform?",
        "publishEventText": "Join hundreds of people showcasing their events to millions of visitors",
        "submitEvent": "Submit Event",
        
        // Contact page
        "contactTitle": "Contact Us", 
        "fullName": "Full Name",
        "email": "Email",
        "message": "Message",
        "sendMessage": "Send Message",
        "moreInfo": "For more information you can contact us at:",
        "address": "Address", 
        "phone": "Phone",
        "generalEmail": "General Email",
        "workingHours": "Working Hours",
        "workHours": "Sunday - Thursday: 8:00 AM - 4:00 PM",
        "socialMedia": "Social Media:",
        "faq": "Frequently Asked Questions",
        
        // Footer
        "rights": "© 2025 All Rights Reserved", 
        "contactInfo": "Contact: wheretoday@gmial.com  ||  0978564244",
        "followUs": "Follow us on:",
        
        // Event conditions
        "condition1": "The event must be real and not fraudulent",
        "condition2": "It must contain complete information (date, location, details)", 
        "condition3": "It must be suitable for public display and compatible with community values",
        "condition4": "It must have value for the community or a specific target group",
        "criteria1": "Each event is reviewed before publication",
        "criteria2": "Images must be of appropriate quality and with permitted usage rights", 
        "criteria3": "The description must be clear and comprehensive for the target audience",
        "criteria4": "Category and classification must be accurately determined",
        "review1": "Publication requests are responded to within 48 hours maximum",
        "review2": "If approved, publication is immediate or according to event timing", 
        "review3": "The event can be modified after publication in case of errors or updates",
        "review4": "Management has the right to remove any event if it violates the conditions",
        
        // FAQ
        "faq1": "How can I add an event?",
        "faq1Answer": "You can add an event by using the event addition form. The event will be reviewed by management before publication.", 
        "faq2": "Are there fees for adding an event?",
        "faq2Answer": "No, adding events is completely free.",
        "faq3": "How can I update information for an existing event?",
        "faq3Answer": "After logging into your account, you can access the events you've added and modify their information.",
    
        "esraaDesc": "Responsible for developing and improving the platform interface and user experience to ensure smooth browsing and excellent performance.",
        "alaaDesc": "Supervises platform management and strategic development, and strives to provide the best user experience.",
        "abdallahDesc": "Coordinates and manages events published on the platform and verifies the quality of displayed content.",
        "ghadaDesc": "Responsible for communicating with organizers and users, responding to their inquiries and suggestions to improve the service.",
        "ministryCulture": "Ministry of Culture",
        "shamFM": "Sham FM Radio",
        "creativityCenter": "Creativity Center",
        "rawafed": "Rawafed Foundation for Community Development",
        "fullNamePlaceholder": "Enter your full name",
        "emailPlaceholder": "Enter your email address",
        "messagePlaceholder": "Write your message here...",
        "nameError": "Please enter your full name",
        "emailError": "Please enter a valid email address",
        "messageError": "Please write your message",
        "twitter": "Twitter",
        "facebook": "Facebook",
        "instagram": "Instagram",
        "backToEvents": "Back to Events",


        // Event page
        "addToCalendar": "Add to Calendar",
        "shareEvent": "Share Event",
        "eventGallery": "Event Photos",
        "relatedEvents": "Related Events",

    }
};

// ===== دوال إدارة اللغة =====

// دالة لتغيير اللغة
function changeLanguage(lang) {
    // حفظ اللغة المختارة في localStorage
    localStorage.setItem('selectedLanguage', lang);
    
    // تحديث النصوص في الصفحة
    updatePageContent(lang);
    
    // تحديث اتجاه الصفحة
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    
    // تحديث حالة أزرار اللغة
    updateLanguageButtons(lang);
}

// دالة لتحديث النصوص في الصفحة
function updatePageContent(lang) {
    const translation = translations[lang];
    
    // تحديث جميع العناصر التي تحتوي على بيانات الترجمة
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translation[key]) {
            if (element.tagName === 'INPUT' && (element.type === 'text' || element.type === 'email')) {
                element.placeholder = translation[key];
            } else if (element.tagName === 'INPUT' && element.type === 'submit') {
                element.value = translation[key];
            } else if (element.tagName === 'TEXTAREA') {
                element.placeholder = translation[key];
            } else {
                element.textContent = translation[key];
            }
        }
    });
    
    // تحديث النصوص الخاصة التي ليس لها data-translate
    updateSpecialElements(lang);
}

// دالة لتحديث العناصر الخاصة
function updateSpecialElements(lang) {
    const translation = translations[lang];
    
    // تحديث عنوان الصفحة
    document.title = translation.siteTitle + (window.location.pathname.includes('events') ? ' - Events' : 
                       window.location.pathname.includes('about') ? ' - About' :
                       window.location.pathname.includes('contact') ? ' - Contact' : '');
    
    // تحديث شعار الموقع
    const logoTitle = document.querySelector('.logo h1');
    if (logoTitle) logoTitle.textContent = translation.siteTitle;
    
    // تحديث وصف الموقع
    const description = document.querySelector('.dicription');
    if (description) description.textContent = translation.siteDescription;
}

// دالة لتحديث حالة أزرار اللغة
function updateLanguageButtons(lang) {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeBtn = document.querySelector(`.lang-btn[data-lang="${lang}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

// ===== التهيئة عند تحميل الصفحة =====

document.addEventListener('DOMContentLoaded', function() {
    // الحصول على اللغة المحفوظة أو استخدام العربية كافتراضي
    const savedLang = localStorage.getItem('selectedLanguage') || 'ar';
    
    // تغيير اللغة إلى المحفوظة
    changeLanguage(savedLang);
    
    // إضافة مستمعي الأحداث لأزرار اللغة
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            changeLanguage(lang);
        });
    });
    
    // يمكنك إضافة الدوال الأخرى الخاصة بالموقع هنا
    initializeEventFilters();
    initializeContactForm();
});

// ===== دوال إضافية للموقع =====

// دالة لتهيئة فلتر الفعاليات
function initializeEventFilters() {
    const searchInput = document.getElementById('search');
    const dateFilter = document.getElementById('date');
    const categoryFilter = document.getElementById('category');
    const locationFilter = document.getElementById('location');
    
    if (searchInput && dateFilter && categoryFilter && locationFilter) {
        // إضافة مستمعي الأحداث للفلتر
        [searchInput, dateFilter, categoryFilter, locationFilter].forEach(element => {
            element.addEventListener('input', filterEvents);
            element.addEventListener('change', filterEvents);
        });
    }
}

// دالة لتصفية الفعاليات
function filterEvents() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const dateValue = document.getElementById('date').value;
    const categoryValue = document.getElementById('category').value;
    const locationValue = document.getElementById('location').value;
    
    const events = document.querySelectorAll('.event');
    
    events.forEach(event => {
        const eventCategory = event.getAttribute('data-category');
        const eventLocation = event.getAttribute('data-location');
        const eventDate = event.getAttribute('data-date');
        const eventText = event.textContent.toLowerCase();
        
        const matchesSearch = !searchTerm || eventText.includes(searchTerm);
        const matchesCategory = categoryValue === 'all' || eventCategory === categoryValue;
        const matchesLocation = locationValue === 'all' || eventLocation === locationValue;
        const matchesDate = checkDateFilter(eventDate, dateValue);
        
        if (matchesSearch && matchesCategory && matchesLocation && matchesDate) {
            event.style.display = 'block';
        } else {
            event.style.display = 'none';
        }
    });
}

// دالة للتحقق من تطابق التاريخ
function checkDateFilter(eventDate, filterValue) {
    if (filterValue === 'all') return true;
    
    const today = new Date();
    const eventDateObj = new Date(eventDate);
    
    switch(filterValue) {
        case 'today':
            return eventDateObj.toDateString() === today.toDateString();
        case 'week':
            const weekLater = new Date(today);
            weekLater.setDate(today.getDate() + 7);
            return eventDateObj >= today && eventDateObj <= weekLater;
        case 'month':
            const monthLater = new Date(today);
            monthLater.setMonth(today.getMonth() + 1);
            return eventDateObj >= today && eventDateObj <= monthLater;
        default:
            return true;
    }
}

// دالة لتهيئة نموذج التواصل
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (this.checkValidity()) {
                // هنا يمكنك إضافة كود إرسال النموذج
                alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
                this.reset();
                this.classList.remove('was-validated');
            } else {
                this.classList.add('was-validated');
            }
        });
    }
}
function changeLanguage(lang) {
    localStorage.setItem('selectedLanguage', lang);
    
    // فقط صفحة event.html تضل RTL، الباقي يتغير
    if (!window.location.pathname.includes('event.html')) {
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
    // إذا كانت event.html، ما نغيرش الاتجاه (بتضل RTL)
    
    document.documentElement.lang = lang;
    updatePageContent(lang);
    updateLanguageButtons(lang);
}