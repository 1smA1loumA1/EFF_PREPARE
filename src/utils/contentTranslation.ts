// Translation mappings for content
const studyPlanTranslations: Record<number, any> = {
  1: { date: '2 يونيو', topic: 'أساسيات SQL وتصميم قواعد البيانات', tasks: ['قراءة الدرس: أساسيات قواعد البيانات', 'قراءة الدرس: عمليات CRUD', 'إكمال التمرين: إنشاء جدول الطلاب', 'إكمال التمرين: إدراج عدة طلاب', 'مشاهدة الفيديو: أساسيات SQL وتصميم قواعد البيانات'], estimatedTime: '3 ساعات' },
  2: { date: '3 يونيو', topic: 'استعلامات SQL والتصفية والربط', tasks: ['قراءة الدرس: ربط الجداول في SQL', 'ممارسة جمل SELECT مع WHERE', 'إكمال التمرين: استعلام الطلاب فوق 20 سنة', 'إكمال التمرين: تحديث البريد الإلكتروني للطالب', 'إكمال التمرين: ربط الطلاب والدورات'], estimatedTime: '3 ساعات' },
  3: { date: '4 يونيو', topic: 'التجميع والاستعلامات الفرعية في SQL', tasks: ['قراءة الدرس: GROUP BY والتجميع', 'قراءة الدرس: الاستعلامات الفرعية', 'إكمال التمرين: عد الطلاب حسب العمر', 'إكمال التمرين: استعلام فرعي للطلاب المتفوقين', 'مشاهدة الفيديو: ربط الجداول والاستعلامات الفرعية المتقدمة', 'إجراء امتحان تجريبي: وحدة SQL'], estimatedTime: '4 ساعات' },
  4: { date: '5 يونيو', topic: 'المسارات والمتحكمات والنماذج في Laravel', tasks: ['قراءة الدرس: المسارات', 'قراءة الدرس: المتحكمات', 'قراءة الدرس: النماذج و Eloquent', 'إكمال التمرين: إنشاء مسار أساسي', 'إكمال التمرين: إنشاء دالة متحكم', 'إكمال التمرين: إنشاء نموذج المنتج', 'مشاهدة الفيديو: أساسيات Laravel للمبتدئين'], estimatedTime: '4 ساعات' },
  5: { date: '6 يونيو', topic: 'الهجرات والتحقق من الصحة في Laravel', tasks: ['قراءة الدرس: الهجرات', 'قراءة الدرس: التحقق من الصحة', 'إكمال التمرين: إنشاء هجرة المنتجات', 'إكمال التمرين: التحقق من بيانات المنتج', 'ممارسة إنشاء هجرات معقدة'], estimatedTime: '3 ساعات' },
  6: { date: '7 يونيو', topic: 'واجهة API والعلاقات في Laravel', tasks: ['قراءة الدرس: عمليات CRUD في API', 'قراءة الدرس: العلاقات', 'إكمال التمرين: تعريف علاقة واحد لمتعدد', 'بناء نقطة نهاية API كاملة', 'مشاهدة الفيديو: بناء واجهات RESTful API مع Laravel', 'إجراء امتحان تجريبي: وحدة Laravel'], estimatedTime: '4 ساعات' },
  7: { date: '8 يونيو', topic: 'المكونات والخصائص والحالة في React', tasks: ['قراءة الدرس: المكونات', 'قراءة الدرس: الخصائص', 'قراءة الدرس: الحالة مع useState', 'إكمال التمرين: إنشاء مكون ترحيب', 'إكمال التمرين: إنشاء عداد مع الحالة', 'مشاهدة الفيديو: أساسيات React والخطافات'], estimatedTime: '4 ساعات' },
  8: { date: '9 يونيو', topic: 'النماذج والقوائم في React', tasks: ['قراءة الدرس: النماذج', 'قراءة الدرس: القوائم والمفاتيح', 'إكمال التمرين: إنشاء نموذج متحكم به', 'إكمال التمرين: عرض قائمة المنتجات', 'ممارسة التحقق من صحة النماذج في React'], estimatedTime: '3 ساعات' },
  9: { date: '10 يونيو', topic: 'React Router وuseEffect', tasks: ['قراءة الدرس: React Router', 'قراءة الدرس: خطاف useEffect', 'إكمال التمرين: إعداد React Router', 'ممارسة useEffect مع تبعيات مختلفة', 'مشاهدة الفيديو: React Router وإدارة الحالة'], estimatedTime: '3 ساعات' },
  10: { date: '11 يونيو', topic: 'تكامل API في React', tasks: ['قراءة الدرس: استدعاءات API مع Fetch', 'إكمال التمرين: جلب البيانات مع useEffect', 'بناء قائمة منتجات مع إضافة/تعديل/حذف', 'ممارسة معالجة الأخطاء في React', 'إجراء امتحان تجريبي: وحدة React'], estimatedTime: '4 ساعات' },
  11: { date: '12 يونيو', topic: 'أساسيات MongoDB وCRUD', tasks: ['قراءة الدرس: الوثائق والمجموعات', 'قراءة الدرس: عمليات CRUD', 'إكمال التمرين: إدراج وثيقة منتج', 'إكمال التمرين: البحث عن منتجات فوق 100 دولار', 'مشاهدة الفيديو: أساسيات MongoDB وعمليات CRUD'], estimatedTime: '3 ساعات' },
  12: { date: '13 يونيو', topic: 'استعلامات وتحديثات MongoDB', tasks: ['قراءة الدرس: فلاتر الاستعلام', 'قراءة الدرس: عوامل التحديث', 'إكمال التمرين: تحديث مخزون المنتج', 'إكمال التمرين: إضافة وسم للمنتج', 'إكمال التمرين: استعلام بشروط متعددة'], estimatedTime: '3 ساعات' },
  13: { date: '14 يونيو', topic: 'التجميع والاستعلامات المتقدمة في MongoDB', tasks: ['قراءة الدرس: خط التجميع', 'إكمال التمرين: حذف المنتجات غير المتوفرة', 'إكمال التمرين: تجميع متوسط السعر', 'مشاهدة الفيديو: خط التجميع في MongoDB', 'إجراء امتحان تجريبي: وحدة MongoDB'], estimatedTime: '4 ساعات' },
  14: { date: '15 يونيو', topic: 'التكامل الكامل - الواجهة الخلفية', tasks: ['إعداد قاعدة بيانات MySQL للمنتجات', 'إنشاء Laravel API للمنتجات', 'اختبار جميع نقاط نهاية API باستخدام Postman', 'توثيق مسارات API', 'ممارسة مقارنة SQL مقابل MongoDB'], estimatedTime: '4 ساعات' },
  15: { date: '16 يونيو', topic: 'التكامل الكامل - الواجهة الأمامية', tasks: ['إنشاء واجهة React الأمامية', 'ربط React بـ Laravel API', 'تنفيذ عرض قائمة المنتجات', 'تنفيذ نموذج إضافة منتج', 'تنفيذ وظائف التعديل والحذف'], estimatedTime: '4 ساعات' },
  16: { date: '17 يونيو', topic: 'إكمال مشروع Full Stack', tasks: ['إكمال مشروع full-stack', 'إضافة استعلامات MongoDB للمقارنة', 'اختبار التطبيق بالكامل', 'إصلاح أي أخطاء', 'مشاهدة الفيديو: شرح مشروع Full Stack'], estimatedTime: '5 ساعات' },
  17: { date: '18 يونيو', topic: 'المراجعة الشاملة - SQL وLaravel', tasks: ['مراجعة جميع دروس وملاحظات SQL', 'مراجعة جميع دروس وملاحظات Laravel', 'إجراء امتحان تجريبي: وحدة SQL (مرة أخرى)', 'إجراء امتحان تجريبي: وحدة Laravel (مرة أخرى)', 'مراجعة المواضيع الضعيفة والأخطاء'], estimatedTime: '5 ساعات' },
  18: { date: '19 يونيو', topic: 'المراجعة الشاملة - React وMongoDB', tasks: ['مراجعة جميع دروس وملاحظات React', 'مراجعة جميع دروس وملاحظات MongoDB', 'إجراء امتحان تجريبي: وحدة React (مرة أخرى)', 'إجراء امتحان تجريبي: وحدة MongoDB (مرة أخرى)', 'مراجعة المواضيع الضعيفة والأخطاء'], estimatedTime: '5 ساعات' },
  19: { date: '20 يونيو', topic: 'امتحان وهمي كامل ومراجعة نهائية', tasks: ['إجراء امتحان وهمي كامل مختلط (جميع الوحدات)', 'مراجعة جميع الإجابات الخاطئة بدقة', 'التركيز على المواضيع الضعيفة المحددة', 'مشاهدة الفيديو: استراتيجية امتحان EFF وإدارة الوقت', 'إنشاء ملاحظات ملخصة للمراجعة السريعة'], estimatedTime: '6 ساعات' },
  20: { date: '21 يونيو', topic: 'التحضير النهائي وبناء الثقة', tasks: ['مراجعة سريعة لجميع الملاحظات الملخصة', 'ممارسة 10 أسئلة عشوائية من كل وحدة', 'مراجعة الأخطاء والأنماط الشائعة', 'الاسترخاء والحصول على راحة جيدة', 'تحضير مواد ووثائق الامتحان'], estimatedTime: '3 ساعات' },
};

const lessonTranslations: Record<number, any> = {
  1: { title: 'أساسيات قواعد البيانات', duration: '15 دقيقة', content: `# أساسيات قواعد البيانات

قاعدة البيانات هي مجموعة منظمة من البيانات المخزنة إلكترونيًا. MySQL هو نظام إدارة قواعد بيانات علائقية (RDBMS) يستخدم SQL (لغة الاستعلام الهيكلية).

## المفاهيم الأساسية:
- **قاعدة البيانات**: حاوية للجداول
- **الجدول**: مجموعة من البيانات ذات الصلة في صفوف وأعمدة
- **الصف**: سجل واحد في الجدول
- **العمود**: حقل في الجدول بنوع بيانات محدد

## أنواع البيانات الشائعة:
- INT: أرقام صحيحة
- VARCHAR(n): نص متغير الطول
- TEXT: نص طويل
- DATE: قيم التاريخ (YYYY-MM-DD)
- DECIMAL(m,d): أرقام عشرية

## مثال:
\`\`\`sql
CREATE DATABASE school;
USE school;

CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100),
    age INT,
    enrollment_date DATE
);
\`\`\`` },
  2: { title: 'عمليات CRUD', duration: '20 دقيقة', content: `# عمليات CRUD

CRUD تعني الإنشاء والقراءة والتحديث والحذف - العمليات الأساسية الأربع لإدارة قواعد البيانات.

## INSERT (إنشاء):
\`\`\`sql
INSERT INTO students (name, email, age, enrollment_date)
VALUES ('John Doe', 'john@example.com', 20, '2024-01-15');
\`\`\`

## SELECT (قراءة):
\`\`\`sql
-- الحصول على جميع الطلاب
SELECT * FROM students;

-- الحصول على أعمدة محددة
SELECT name, email FROM students;

-- التصفية باستخدام WHERE
SELECT * FROM students WHERE age > 18;
\`\`\`

## UPDATE (تحديث):
\`\`\`sql
UPDATE students 
SET age = 21 
WHERE id = 1;
\`\`\`

## DELETE (حذف):
\`\`\`sql
DELETE FROM students WHERE id = 1;
\`\`\`` },
  3: { title: 'ربط الجداول في SQL', duration: '25 دقيقة', content: `# ربط الجداول في SQL

الربط يجمع الصفوف من جدولين أو أكثر بناءً على عمود مرتبط.

## INNER JOIN:
يعيد السجلات ذات القيم المتطابقة في كلا الجدولين.
\`\`\`sql
SELECT students.name, courses.course_name
FROM students
INNER JOIN enrollments ON students.id = enrollments.student_id
INNER JOIN courses ON enrollments.course_id = courses.id;
\`\`\`

## LEFT JOIN:
يعيد جميع السجلات من الجدول الأيسر والسجلات المتطابقة من الأيمن.
\`\`\`sql
SELECT students.name, enrollments.course_id
FROM students
LEFT JOIN enrollments ON students.id = enrollments.student_id;
\`\`\`

## RIGHT JOIN:
يعيد جميع السجلات من الجدول الأيمن والسجلات المتطابقة من الأيسر.

## CROSS JOIN:
يعيد الضرب الديكارتي لكلا الجدولين.` },
};

const exerciseTranslations: Record<number, any> = {
  1: { title: 'إنشاء جدول الطلاب', instructions: 'أنشئ جدولاً باسم "students" مع الأعمدة: id (مفتاح أساسي، زيادة تلقائية)، name (varchar 100)، email (varchar 100)، age (عدد صحيح)، و enrollment_date (تاريخ).' },
  2: { title: 'إدراج عدة طلاب', instructions: 'أدرج 3 طلاب في جدول الطلاب بأسماء وبريد إلكتروني وأعمار وتواريخ تسجيل مختلفة.' },
  3: { title: 'استعلام الطلاب فوق 20 سنة', instructions: 'اكتب استعلامًا لتحديد جميع الطلاب الذين تزيد أعمارهم عن 20 عامًا.' },
  4: { title: 'تحديث البريد الإلكتروني للطالب', instructions: 'حدّث البريد الإلكتروني للطالب ذي id = 1 إلى "newemail@example.com".' },
  5: { title: 'ربط الطلاب والدورات', instructions: 'اكتب استعلامًا للحصول على أسماء الطلاب وأسماء الدورات المسجلين فيها باستخدام INNER JOIN. افترض الجداول: students و enrollments (student_id, course_id) و courses (id, course_name).' },
};

const videoTranslations: Record<number, any> = {
  1: { title: 'أساسيات SQL وتصميم قواعد البيانات', description: 'تعلم أساسيات SQL ومبادئ تصميم قواعد البيانات والاستعلامات الأساسية لامتحان EFF.', duration: '45 دقيقة' },
  2: { title: 'ربط الجداول والاستعلامات الفرعية المتقدمة في SQL', description: 'أتقن الربط المعقد والاستعلامات الفرعية وتقنيات SQL المتقدمة.', duration: '38 دقيقة' },
  3: { title: 'أساسيات Laravel للمبتدئين', description: 'مقدمة كاملة لـ Laravel تغطي المسارات والمتحكمات و Eloquent ORM.', duration: '52 دقيقة' },
  4: { title: 'بناء واجهات RESTful API مع Laravel', description: 'تعلم بناء واجهات REST API احترافية مع Laravel لامتحان EFF.', duration: '48 دقيقة' },
  5: { title: 'أساسيات React والخطافات', description: 'أتقن أساسيات React والمكونات والخصائص والحالة والخطافات الأساسية.', duration: '42 دقيقة' },
  6: { title: 'React Router وإدارة الحالة', description: 'تعلم React Router و Context API وأنماط إدارة الحالة.', duration: '36 دقيقة' },
  7: { title: 'أساسيات MongoDB وعمليات CRUD', description: 'مقدمة كاملة لـ MongoDB مع عمليات CRUD والاستعلامات.', duration: '40 دقيقة' },
  8: { title: 'خط التجميع في MongoDB', description: 'أتقن إطار التجميع في MongoDB لعمليات البيانات المعقدة.', duration: '35 دقيقة' },
  9: { title: 'استراتيجية امتحان EFF وإدارة الوقت', description: 'استراتيجيات أساسية لاجتياز امتحان EFF Web Full Stack.', duration: '25 دقيقة' },
  10: { title: 'مشروع Full Stack: إدارة المنتجات', description: 'بناء تطبيق full-stack كامل باستخدام جميع تقنيات الامتحان.', duration: '65 دقيقة' },
};

export const translateContent = (item: any, type: 'studyPlan' | 'lesson' | 'exercise' | 'video', language: string) => {
  if (language !== 'ar') return item;
  
  const translations: Record<string, any> = {
    studyPlan: studyPlanTranslations,
    lesson: lessonTranslations,
    exercise: exerciseTranslations,
    video: videoTranslations,
  };
  
  const translationMap = translations[type];
  const translation = translationMap[item.id || item.day];
  
  if (!translation) return item;
  
  return { ...item, ...translation };
};

// Legacy functions for compatibility
export const getTranslatedStudyPlan = (day: number, language: string) => {
  if (language !== 'ar') return null;
  return studyPlanTranslations[day] || null;
};

export const getTranslatedLesson = (id: number, language: string) => {
  if (language !== 'ar') return null;
  return lessonTranslations[id] || null;
};

export const getTranslatedExercise = (id: number, language: string) => {
  if (language !== 'ar') return null;
  return exerciseTranslations[id] || null;
};

export const getTranslatedVideo = (id: number, language: string) => {
  if (language !== 'ar') return null;
  return videoTranslations[id] || null;
};
