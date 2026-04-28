import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Rocket, 
  Target, 
  Activity, 
  Users, 
  Lightbulb, 
  Code,
  Zap,
  Award,
  AlertTriangle,
  Search,
  LineChart
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

function IntroSlide() {
  return (
    <SlideLayout className="items-center text-center">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-purple-500 to-blue-600 shadow-2xl glow ring-4 ring-white/10"
      >
        <Code className="h-12 w-12 text-white" />
      </motion.div>
      <h1 className="mb-6 text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-blue-400 to-emerald-300 md:text-7xl">
        مبادرة نايلا
      </h1>
      <p className="max-w-2xl text-xl leading-relaxed text-slate-300 md:text-2xl">
        نمكّن فتيات اليوم لقيادة مستقبل التكنولوجيا. رحلة من الشغف إلى الاحتراف في عالم البرمجة، التصميم، والابتكار الرقمي.
      </p>
    </SlideLayout>
  );
}

function KPIsImportanceSlide() {
  const points = [
    { icon: <Target />, title: 'التركيز على الهدف', desc: 'تساعدنا في تحديد ما نسعى لتحقيقه وتوجه جهود الفريق بشكل مباشر نحو النتيجة المطلوبة.' },
    { icon: <Activity />, title: 'قياس الأثر', desc: 'بدلًا من الاكتفاء بالأنشطة، ننتقل لمعرفة التغيير الفعلي الذي أحدثناه في حياة الفتيات.' },
    { icon: <Zap />, title: 'تحسين الجودة', desc: 'اكتشاف التحديات مبكرًا والتدخل السريع لتطوير وتحسين المحتوى التدريبي وأساليب التوجيه.' },
  ];

  return (
    <SlideLayout>
      <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">أهمية مؤشرات الأداء</h2>
      <p className="mb-12 text-xl text-purple-200">لماذا نحتاج لقياس الأداء وكيف نضمن الوصول للنجاح؟</p>
      
      <div className="grid gap-6 md:grid-cols-3">
        {points.map((point, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx }}
            className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:bg-white/10"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400">
              {React.cloneElement(point.icon, { className: "h-7 w-7" })}
            </div>
            <h3 className="mb-3 text-2xl font-bold text-white">{point.title}</h3>
            <p className="leading-relaxed text-slate-400">{point.desc}</p>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  );
}

function ReachSlide() {
  return (
    <SlideLayout>
      <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">مؤشرات الوصول والانتشار</h2>
      <p className="mb-12 text-xl text-blue-200">نقيس مدى قدرتنا على الوصول للفتيات المستهدفات في مختلف المناطق.</p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'فتاة مستفيدة', value: '+5,000', color: 'from-blue-400 to-indigo-500' },
          { label: 'مدينة حول المملكة', value: '50', color: 'from-purple-400 to-fuchsia-500' },
          { label: 'ورشة عمل', value: '+120', color: 'from-amber-400 to-orange-500' },
          { label: 'مرشدة وموجهة', value: '350', color: 'from-emerald-400 to-teal-500' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-8 text-center"
          >
            <div className={`absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-10 ${stat.color}`} />
            <h4 className="mb-4 text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">{stat.value}</h4>
            <p className="text-lg font-medium text-slate-300">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  );
}

function ImpactSlide() {
  return (
    <SlideLayout>
      <div className="flex flex-col md:flex-row md:items-center md:gap-16">
        <div className="flex-1">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">مؤشرات الأثر والتمكين</h2>
          <p className="mb-8 text-xl leading-relaxed text-indigo-200">
            الوصول وحده لا يكفي. نحن نقيس الأثر الفعلي والمهني للمبادرة على المشاركات لضمان تمكينهن الحقيقي في سوق العمل التقني.
          </p>
          <ul className="space-y-6">
            {[
              { title: 'حصول على فرص تدريبية', pct: '70%', num: 'مشاركة وجدن فرصة تدريب مهني' },
              { title: 'إنجاز مشاريع تقنية حقيقية', pct: '100%', num: '+200 مشروع منشور للعلن' },
              { title: 'ارتفاع مستوى الثقة بالمهارات', pct: '85%', num: 'نمو ملحوظ عبر استبيانات التقييم' }
            ].map((item, i) => (
              <motion.li 
                key={i}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.15 }}
                className="flex items-center gap-6 rounded-2xl border border-white/5 bg-slate-900/50 p-4"
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-slate-800 bg-slate-900 text-2xl font-black text-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.2)]">
                  {item.pct}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">{item.title}</h4>
                  <p className="text-slate-400">{item.num}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex-1 md:mt-0"
        >
          <div className="relative mx-auto aspect-square max-w-sm overflow-hidden rounded-full border-8 border-slate-800 bg-slate-900 shadow-2xl">
             <img 
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop" 
                alt="فتاة تعمل في المجال التقني" 
                className="h-full w-full object-cover opacity-60"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent mix-blend-multiply" />
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}

function CaseStudySlide() {
  return (
    <SlideLayout>
      <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">موقف عملي: معسكر نايلا الصيفي</h2>
      <p className="mb-12 text-xl text-emerald-200">كيف ساهم قياس الأداء في إنقاذ معسكر تدريبي من تعثر محتمل؟</p>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6">
            <h3 className="mb-2 flex items-center gap-2 text-xl font-bold text-red-400">
               <AlertTriangle className="h-6 w-6" />
               التحدي المبكر
            </h3>
            <p className="text-slate-300">في الأسبوع الثاني من المعسكر الصيفي، لاحظنا من خلال "مؤشرات الحضور" و"نسبة تسليم التكليفات" انخفاضاً حاداً في تفاعل الفتيات بلغ 40%.</p>
          </motion.div>
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-6">
            <h3 className="mb-2 flex items-center gap-2 text-xl font-bold text-blue-400">
               <Search className="h-6 w-6" />
               القياس والتحليل
            </h3>
            <p className="text-slate-300">أطلقنا استبياناً سريعاً (نبض تفاعلي). أظهرت البيانات أن "المشروع النهائي" كان كبيراً جداً ومحبطاً للفتيات اللاتي يبرمجن لأول مرة.</p>
          </motion.div>
        </div>
        <div className="space-y-6 md:mt-12">
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-6">
            <h3 className="mb-2 flex items-center gap-2 text-xl font-bold text-amber-400">
               <Zap className="h-6 w-6" />
               التدخل السريع (Action)
            </h3>
            <p className="text-slate-300">تواصلت المرشدات مع الفتيات، وتم تقسيم المشروع النهائي إلى "مهام صغيرة" (Micro-tasks) وإضافة جلسة مراجعة أسبوعية مساعدة.</p>
          </motion.div>
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-6 relative overflow-hidden group">
            <div className="absolute -left-6 -top-6 text-emerald-500/10 transition-transform group-hover:scale-110"><LineChart className="h-32 w-32" /></div>
            <h3 className="mb-2 flex items-center gap-2 text-xl font-bold text-emerald-400 relative z-10">
               <Award className="h-6 w-6" />
               النتيجة والأثر
            </h3>
            <p className="text-slate-300 relative z-10 font-semibold">ارتفعت نسبة التفاعل لتتجاوز 90%، ونجحت 85% من الفتيات في تسليم مشاريعهن النهائية بجودة تفوق التوقعات!</p>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
}

function AnalysisSlide() {
  const steps = [
    { id: 1, title: 'جمع البيانات', desc: 'رصد تفاعل وتقييم الفتيات بعد كل ورشة.' },
    { id: 2, title: 'تحليل الأرقام', desc: 'اكتشاف نقاط القوة والضعف في مسارات التعلم.' },
    { id: 3, title: 'التطوير المستمر', desc: 'تحديث المناهج وإضافة أدوات تعليمية مساعدة.' },
  ];

  return (
    <SlideLayout className="items-center text-center">
      <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">تحليل النتائج والتطوير</h2>
      <p className="mb-16 max-w-2xl text-xl text-slate-300">
        كيف نستخدم نتائج قياس الأداء لبناء دورة حياة تطوير مستمرة تعزز من جودة المخرجات؟
      </p>

      <div className="relative flex w-full max-w-4xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="absolute left-[10%] right-[10%] top-[40px] hidden h-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent md:block" />

        {steps.map((step, i) => (
          <motion.div 
            key={step.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
            className="relative z-10 flex w-full flex-col items-center md:w-1/3"
          >
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-slate-950 bg-gradient-to-br from-purple-500 to-blue-600 text-2xl font-black text-white shadow-xl glow">
              {step.id}
            </div>
            <h4 className="mb-3 text-2xl font-bold text-white">{step.title}</h4>
            <p className="text-slate-400">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  );
}

function InteractiveSlide() {
  const [selectedIntervention, setSelectedIntervention] = useState<string | null>(null);

  const dataMap = {
    none: [
      { month: 'أكتوبر', value: 80 },
      { month: 'نوفمبر', value: 50 },
      { month: 'ديسمبر', value: 30 },
    ],
    A: [ 
      { month: 'أكتوبر', value: 80 },
      { month: 'نوفمبر', value: 50 },
      { month: 'ديسمبر', value: 95 },
    ],
    B: [ 
      { month: 'أكتوبر', value: 80 },
      { month: 'نوفمبر', value: 50 },
      { month: 'ديسمبر', value: 65 },
    ],
    C: [ 
      { month: 'أكتوبر', value: 80 },
      { month: 'نوفمبر', value: 50 },
      { month: 'ديسمبر', value: 85 },
    ]
  };

  const currentData = selectedIntervention ? dataMap[selectedIntervention as keyof typeof dataMap] : dataMap.none;

  const interventions = [
    { id: 'A', title: 'إطلاق حملة ترويجية للمسار', icon: <Rocket className="h-5 w-5"/> },
    { id: 'B', title: 'تسهيل محتوى المنهج المتقدم', icon: <Code className="h-5 w-5"/> },
    { id: 'C', title: 'توفير مرشدات (Mentors) للفتيات', icon: <Users className="h-5 w-5"/> },
  ];

  return (
    <SlideLayout>
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">تمرين تفاعلي</h2>
          <p className="mb-8 text-xl leading-relaxed text-amber-200">
            أثناء تحليل البيانات، لاحظنا انخفاضًا في تفاعل الفتيات مع "ورش البرمجة المتقدمة" في شهر ديسمبر بسبب صعوبة المنهج.
          </p>
          <div className="mb-6 rounded-2xl border border-white/10 bg-slate-900 p-6">
            <h4 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
               <Lightbulb className="text-amber-400" />
               ما هو الإجراء الأنسب برأيك؟
            </h4>
            <div className="space-y-3">
              {interventions.map((inv) => (
                <button
                  key={inv.id}
                  onClick={() => setSelectedIntervention(inv.id)}
                  className={`flex w-full items-center gap-4 rounded-xl border p-4 text-right transition-all ${
                    selectedIntervention === inv.id 
                      ? 'border-purple-500 bg-purple-500/20 text-white shadow-lg' 
                      : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className={`rounded-full p-2 ${selectedIntervention === inv.id ? 'bg-purple-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                     {inv.icon}
                  </div>
                  <span className="text-lg font-semibold">{inv.title}</span>
                </button>
              ))}
            </div>
          </div>
          
          <AnimatePresence mode="wait">
            {selectedIntervention === 'A' && (
              <motion.p key="A" initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:10}} className="rounded-lg bg-blue-900/30 p-4 text-lg text-blue-300 border border-blue-500/20">
                الحملة قد تجلب تفاعلاً مؤقتاً، لكنها لا تحل مشكلة صعوبة المنهج التي تواجه الفتيات أثناء التعلم!
              </motion.p>
            )}
            {selectedIntervention === 'B' && (
              <motion.p key="B" initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:10}} className="rounded-lg bg-orange-900/30 p-4 text-lg text-orange-300 border border-orange-500/20">
                التبسيط المفرط قد يقلل من القيمة التقنية التي نطمح لإيصالها في البرامج "المتقدمة"، مما يؤثر على مستوى الاحترافية.
              </motion.p>
            )}
            {selectedIntervention === 'C' && (
              <motion.p key="C" initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:10}} className="rounded-lg bg-emerald-900/30 p-4 text-lg text-emerald-300 border border-emerald-500/20">
                الحل المثالي! الدعم الإرشادي الفردي يحافظ على مستوى التعلم المتقدم ويقلل من إحباط الفتيات، مما يرفع نسبة الإتمام.
              </motion.p>
            )}
          </AnimatePresence>

        </div>

        <div className="flex flex-col justify-center">
          <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-md">
            <h3 className="mb-6 text-center text-xl font-bold text-slate-300">معدل التفاعل وإتمام الورش (توقعي)</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={currentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="month" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 16 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: '#1e293b'}} 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '8px', textAlign: 'right', direction: 'rtl' }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={60}>
                    {currentData.map((entry, index) => {
                      let color = '#3b82f6'; // default blue
                      if (index === 2) { // December
                         if (selectedIntervention === 'C') color = '#10b981'; // green
                         else if (selectedIntervention) color = '#a855f7'; // purple
                         else color = '#ef4444'; // red
                      }
                      return <Cell key={`cell-${index}`} fill={color} transition="all .3s ease" />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

function OutroSlide() {
  return (
    <SlideLayout className="items-center text-center">
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
        className="mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 shadow-[0_0_40px_rgba(251,191,36,0.4)]"
      >
        <Award className="h-16 w-16 text-slate-900" />
      </motion.div>
      <h2 className="mb-6 text-4xl font-black text-white md:text-6xl">كوني جزءاً من التغيير</h2>
      <p className="mb-12 max-w-2xl text-xl leading-relaxed text-slate-300">
        مبادرة "نايلا" لا تكتمل إلا بدعمكم. معاً يمكننا سد الفجوة الرقمية وتمكين جيل جديد من القائدات المبتكرات.
      </p>
      <div className="flex flex-wrap justify-center gap-4 text-right">
        <button className="rounded-full bg-white px-8 py-4 text-lg font-bold text-slate-900 transition-all hover:scale-105 hover:bg-slate-100 flex items-center gap-2">
          انضمي للمبادرة
        </button>
        <button className="rounded-full border border-white/20 bg-white/5 px-8 py-4 text-lg font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10 flex items-center gap-2">
          ادعمي فريق نايلا
        </button>
      </div>
    </SlideLayout>
  );
}

// -------------------------------------------------------------
function SlideLayout({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.05, y: -10 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center px-4 py-8 md:px-12 md:py-12 ${className}`}
    >
      {children}
    </motion.div>
  );
}

const slides = [
  IntroSlide,
  KPIsImportanceSlide,
  ReachSlide,
  ImpactSlide,
  CaseStudySlide,
  AnalysisSlide,
  InteractiveSlide,
  OutroSlide
];

function DynamicBackground({ currentSlide }: { currentSlide: number }) {
  const colors = [
    'from-slate-900 via-purple-900/30 to-slate-950',  // Intro
    'from-slate-900 via-blue-900/30 to-slate-950',    // KPIs
    'from-slate-900 via-fuchsia-900/30 to-slate-950', // Reach
    'from-slate-900 via-indigo-900/30 to-slate-950',  // Impact
    'from-slate-900 via-emerald-900/30 to-slate-950', // Case Study
    'from-slate-900 via-violet-900/30 to-slate-950',  // Analysis
    'from-slate-900 via-amber-900/30 to-slate-950',   // Interactive
    'from-slate-900 via-rose-900/30 to-slate-950',    // Outro
  ];

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-slate-950">
      <div 
        className={`absolute inset-0 bg-gradient-to-br transition-colors duration-1000 ease-in-out ${colors[currentSlide] || colors[0]}`}
      />
      <motion.div 
        animate={{
          x: currentSlide % 2 === 0 ? '10%' : '-10%',
          y: currentSlide % 3 === 0 ? '10%' : '-10%',
          scale: currentSlide % 2 === 0 ? 1 : 1.2
        }}
        transition={{ duration: 2, ease: "easeInOut" }}
        className="absolute -right-[10%] top-[-10%] h-[80vh] w-[50vw] rounded-full bg-purple-600/10 blur-[140px]" 
      />
      <motion.div 
        animate={{
          x: currentSlide % 2 === 0 ? '-10%' : '10%',
          y: currentSlide % 3 === 0 ? '-10%' : '10%',
          scale: currentSlide % 2 === 0 ? 1.2 : 1
        }}
        transition={{ duration: 2, ease: "easeInOut" }}
        className="absolute -left-[10%] bottom-[-10%] h-[80vh] w-[50vw] rounded-full bg-blue-600/10 blur-[140px]" 
      />
    </div>
  );
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((p) => Math.min(p + 1, slides.length - 1));
  const prevSlide = () => setCurrentSlide((p) => Math.max(p - 1, 0));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        nextSlide(); 
      } else if (e.key === 'ArrowRight') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const CurrentComponent = slides[currentSlide];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-950 font-sans text-slate-50 selection:bg-purple-500/30">
      {/* Background decorations */}
      <DynamicBackground currentSlide={currentSlide} />

      <div className="relative z-10 flex h-full flex-col">
        {/* Header */}
        <header className="flex w-full items-center justify-between p-6 md:p-8">
          <div className="flex items-center gap-3">
             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 shadow-xl glow">
               <Rocket className="h-7 w-7 text-white" />
             </div>
             <span className="text-3xl font-bold tracking-tight text-white">نايلا</span>
          </div>
          <div className="hidden rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-purple-200 backdrop-blur-md md:block">
            تمكين الفتيات في المجال الرقمي
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto pb-32 pt-4 relative w-full h-full">
          <AnimatePresence mode="wait">
            <CurrentComponent key={currentSlide} />
          </AnimatePresence>
        </main>

        {/* Progress Navigation Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-slate-950/80 p-4 backdrop-blur-xl md:p-6 pb-6 md:pb-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="group flex h-14 items-center gap-2 rounded-full px-4 pr-3 text-lg font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 disabled:opacity-30 md:px-6 md:pr-4"
            >
              <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
              <span className="hidden md:inline">السابق</span>
            </button>

            <div className="flex items-center gap-2 md:gap-3" dir="ltr">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-2.5 transition-all duration-300 rounded-full ${
                    currentSlide === i 
                      ? 'w-10 bg-gradient-to-r from-purple-500 to-blue-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]' 
                      : 'w-3 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`شريحة ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="group flex h-14 items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-4 pl-3 text-lg font-semibold text-white shadow-lg transition-all hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 disabled:from-slate-800 disabled:to-slate-800 disabled:opacity-50 md:px-6 md:pl-4"
            >
              <span className="hidden md:inline">{currentSlide === slides.length - 1 ? 'النهاية' : 'التالي'}</span>
              <ChevronLeft className="h-6 w-6 transition-transform group-hover:-translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

