/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertTriangle, 
  ShieldCheck, 
  Zap, 
  Target, 
  Terminal, 
  Cpu, 
  Activity,
  ChevronRight,
  Play,
  User,
  Sword,
  Sparkles,
  MousePointer2,
  MessageSquare,
  Trophy,
  BookOpen,
  ExternalLink,
  Star
} from 'lucide-react';

const SystemWarning = () => (
  <motion.div 
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    className="border-2 border-neon-orange bg-neon-orange/10 p-4 rounded-lg mb-8 relative overflow-hidden"
  >
    <div className="flex items-center gap-3 text-neon-orange font-bold mb-2">
      <AlertTriangle className="animate-pulse" />
      <span className="tracking-widest uppercase">系统警告：检测到考研人当前精神状态极度紧绷！</span>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
      <div className="flex items-center gap-2">
        <span className="text-neon-orange/60">[症状]</span>
        <span>背不完</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-neon-orange/60">[症状]</span>
        <span>记不住</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-neon-orange/60">[症状]</span>
        <span>怕压分</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-neon-orange/60">[症状]</span>
        <span>十二月随时破防</span>
      </div>
    </div>
    <motion.div 
      className="absolute bottom-0 left-0 h-1 bg-neon-orange"
      initial={{ width: 0 }}
      animate={{ width: "100%" }}
      transition={{ duration: 2, repeat: Infinity }}
    />
  </motion.div>
);

const SkillCard = ({ icon: Icon, title, type, description, effect, colorClass }) => (
  <motion.div 
    whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.05)" }}
    className={`border border-white/10 bg-system-panel p-6 rounded-xl relative group overflow-hidden`}
  >
    <div className={`absolute top-0 right-0 p-2 text-[10px] font-mono opacity-30 group-hover:opacity-100 transition-opacity ${colorClass}`}>
      SKILL_ID: {Math.random().toString(36).substr(2, 6).toUpperCase()}
    </div>
    <div className="flex items-start gap-4">
      <div className={`p-3 rounded-lg bg-white/5 ${colorClass}`}>
        <Icon size={24} />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-[10px] font-mono border px-1 rounded ${colorClass} border-current opacity-70`}>
            {type}
          </span>
          <h3 className="font-bold text-lg text-white">{title}</h3>
        </div>
        <p className="text-sm text-gray-400 mb-4 leading-relaxed">{description}</p>
        <div className="bg-black/40 p-3 rounded border-l-2 border-current font-mono text-xs italic">
          <span className="opacity-50">发动效果：</span>
          <span className="text-gray-300">{effect}</span>
        </div>
      </div>
    </div>
  </motion.div>
);

const ComparisonSection = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
    <div className="border border-red-500/30 bg-red-500/5 p-6 rounded-2xl relative">
      <div className="absolute -top-3 left-6 bg-red-500 text-black text-[10px] font-bold px-2 py-0.5 rounded">
        ERROR_STATE
      </div>
      <h4 className="text-red-500 font-bold mb-4 flex items-center gap-2">
        😫 别人的12月
      </h4>
      <ul className="space-y-3 text-sm text-gray-400">
        <li className="flex items-center gap-2">
          <div className="w-1 h-1 bg-red-500 rounded-full" />
          狂背几万字，大脑内存溢出
        </li>
        <li className="flex items-center gap-2">
          <div className="w-1 h-1 bg-red-500 rounded-full" />
          凌晨三点在走廊破防流泪
        </li>
        <li className="flex items-center gap-2">
          <div className="w-1 h-1 bg-red-500 rounded-full" />
          考场上大脑一片空白，CPU烧毁
        </li>
      </ul>
    </div>
    <div className="border border-neon-green/30 bg-neon-green/5 p-6 rounded-2xl relative">
      <div className="absolute -top-3 left-6 bg-neon-green text-black text-[10px] font-bold px-2 py-0.5 rounded">
        OPTIMIZED_STATE
      </div>
      <h4 className="text-neon-green font-bold mb-4 flex items-center gap-2">
        😎 你的12月
      </h4>
      <ul className="space-y-3 text-sm text-gray-300">
        <li className="flex items-center gap-2">
          <div className="w-1 h-1 bg-neon-green rounded-full" />
          手握《米六》《米三》，精准打击
        </li>
        <li className="flex items-center gap-2">
          <div className="w-1 h-1 bg-neon-green rounded-full" />
          稳扎稳打，心态稳如泰山
        </li>
        <li className="flex items-center gap-2">
          <div className="w-1 h-1 bg-neon-green rounded-full" />
          考场上直接默写原题，深藏功与名
        </li>
      </ul>
    </div>
  </div>
);

const TeacherProfile = () => (
  <section className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
    <div className="lg:col-span-5 relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-green to-neon-cyan rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative bg-system-panel rounded-2xl overflow-hidden border border-white/10 aspect-[3/4]">
        <img 
          src="https://oimageb5.ydstatic.com/image?id=-862510266147756224&product=xue" 
          alt="米鹏老师" 
          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        {/* 动态点击按钮 */}
        <motion.a
          href="http://ytiao.cn/R4nmry" 
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-2"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <div className="relative">
            <motion.div 
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-neon-green rounded-full blur-xl"
            />
            <div className="relative bg-neon-green text-black w-20 h-20 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,255,102,0.6)] border-4 border-black/20">
              <Play fill="currentColor" size={36} className="ml-1" />
            </div>
            <motion.div 
              animate={{ x: [0, 5, 0], y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute -bottom-2 -right-2 text-white drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]"
            >
              <MousePointer2 size={32} fill="rgba(0,0,0,0.5)" />
            </motion.div>
          </div>
          <span className="bg-black/80 backdrop-blur-sm text-neon-green text-[10px] font-bold px-3 py-1 rounded-full border border-neon-green/30 tracking-widest uppercase">
            点击解锁米神独白
          </span>
        </motion.a>

        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
          <h3 className="text-3xl font-black text-white italic tracking-tighter">米鹏 <span className="text-neon-green">原题之王</span></h3>
          <p className="text-neon-cyan font-mono text-xs mt-1 uppercase tracking-widest">Master of Political Prediction</p>
        </div>
      </div>
    </div>
    
    <div className="lg:col-span-7 space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-neon-green font-mono text-xs">
          <Zap size={14} />
          <span>MVP_INSTRUCTOR_PROFILE</span>
        </div>
        <h2 className="text-3xl font-bold text-white">网易有道考研政治线上独家讲师</h2>
        <p className="text-gray-400 font-mono">26年考研政治命题研究经验</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { title: "26年命题研究经验", desc: "比很多考生的年纪都要长，他比你更懂出题人的心思和陷阱。" },
          { title: "原题之王实至名归", desc: "拒绝广撒网，考前精准打击，让你的每一分钟复习都踩在考点上。" },
          { title: "独创方法论横扫水旱区", desc: "无论你是考研“水区”还是压分“旱区”，独家踩分逻辑让你主观题无视地域，一路绿灯！" },
          { title: "百万考研人的底气", desc: "有一种安全感，叫“考前做完《米六》《米三》再上考场”。" }
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-xl hover:border-neon-green/50 transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-neon-green font-black italic">0{idx + 1}</span>
              <span className="text-white font-bold">{item.title}</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const StudentReviews = () => {
  const reviews = [
    "跟着米神，政治复习效率翻倍！",
    "背政治77！米神原题之王yyds！",
    "背魔笛十六题，考场直接写！",
    "押题全中！米神直接带飞！",
    "米神真绝了，艺术生也能高分！",
    "米神押题，直接原题再现！",
    "米神太神了，基础差也能逆袭！",
    "米神真牛！马原直接背到！",
    "听米老师讲课，考场全写满！",
  ];

  // 可更改的图片链接数组
  const reviewImages = [
    "https://oimageb6.ydstatic.com/image?id=2160713671296600140&product=xue",
    "https://oimagea7.ydstatic.com/image?id=-6156455160223113708&product=xue",
    "https://oimageb5.ydstatic.com/image?id=8426210652217572998&product=xue",
    "https://oimageb7.ydstatic.com/image?id=1937171257999445581&product=xue",
    "https://oimageb1.ydstatic.com/image?id=4336097100415091834&product=xue",
    "https://oimagea1.ydstatic.com/image?id=-1625717480574316063&product=xue",
    "https://oimageb8.ydstatic.com/image?id=8943302431850985316&product=xue",
    "https://oimagea2.ydstatic.com/image?id=-8233999716322114688&product=xue",
    "https://oimageb3.ydstatic.com/image?id=-1714513325641037650&product=xue",
  ];

  return (
    <section className="mb-20 relative">
      {/* Decorative floating icons */}
      <div className="absolute -top-10 -left-10 opacity-10 pointer-events-none">
        <motion.div animate={{ y: [0, 20, 0], rotate: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity }}>
          <MessageSquare size={120} className="text-neon-cyan" />
        </motion.div>
      </div>
      <div className="absolute -bottom-10 -right-10 opacity-10 pointer-events-none">
        <motion.div animate={{ y: [0, -20, 0], rotate: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}>
          <Sparkles size={100} className="text-neon-green" />
        </motion.div>
      </div>

      <div className="flex items-center gap-3 mb-8">
        <MessageSquare className="text-neon-cyan" />
        <h2 className="text-xl font-bold text-white uppercase tracking-widest">
          学员好评九宫格 <span className="text-xs font-normal text-gray-500 ml-2">USER_FEEDBACK_MATRIX</span>
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {reviews.map((text, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ 
              scale: 1.05, 
              rotate: idx % 2 === 0 ? 2 : -2,
              backgroundColor: "rgba(0,255,255,0.08)",
              borderColor: "rgba(0,255,255,0.4)",
              boxShadow: "0 0 20px rgba(0,255,255,0.1)"
            }}
            transition={{ 
              type: "spring",
              stiffness: 300,
              damping: 15,
              delay: idx * 0.05 
            }}
            className="bg-system-panel border border-white/5 p-6 rounded-2xl flex flex-col justify-center items-center text-center min-h-[140px] relative group cursor-default"
          >
            <div className="absolute top-3 left-3 opacity-20 group-hover:opacity-100 transition-opacity">
              <Star size={14} className="text-neon-cyan" />
            </div>
            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-20 transition-opacity">
              <MessageSquare size={14} className="text-neon-cyan" />
            </div>
            <p className="text-sm md:text-base text-gray-300 italic font-medium leading-relaxed mb-4">
              <span className="text-neon-cyan opacity-50 mr-1">“</span>
              {text}
              <span className="text-neon-cyan opacity-50 ml-1">”</span>
            </p>
            <div className="w-full aspect-[640/244] rounded-lg overflow-hidden border border-white/10 bg-black/20 mt-auto">
              <img 
                src={reviewImages[idx]} 
                alt="微信好评截图" 
                className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const HighScoreRecords = () => {
  const politicsRecords = [
    { name: "跟紧课程考试so easy", score: "74",  screenshot: "https://oimageb6.ydstatic.com/image?id=5243773072688255493&product=xue" },
    { name: "早报名得高分", score: "71",  screenshot: "https://oimageb5.ydstatic.com/image?id=-7637747156272021188&product=xue" },
    { name: "有道政治超给力!", score: "72",  screenshot: "https://oimageb3.ydstatic.com/image?id=5354312702836515984&product=xue" },
    { name: "比去年高30分", score: "74",  screenshot: "https://oimagea5.ydstatic.com/image?id=647388191135207135&product=xue" },
    { name: "感谢老师陪伴", score: "70",  screenshot: "https://oimageb7.ydstatic.com/image?id=-1591561487760192815&product=xue" },
    { name: "对老师超满意", score: "77",  screenshot: "https://oimagec1.ydstatic.com/image?id=-5308442647359822160&product=xue" },
    { name: "跟紧姥政治没问题", score: "74",  screenshot: "https://oimagea6.ydstatic.com/image?id=-5656071281528801016&product=xue" },
    { name: "学习方法很实用", score: "73",  screenshot: "https://oimageb4.ydstatic.com/image?id=-2288995064901986766&product=xue" },
    { name: "姥姥背诵营超好用", score: "76",  screenshot: "https://oimagea6.ydstatic.com/image?id=4717532889148320148&product=xue" },   
    { name: "政治学习要按部就班", score: "76",  screenshot: "https://oimagec1.ydstatic.com/image?id=6750651209365518070&product=xue" },
  ];

  const totalRecords = [
    { name: "黄同学", score: "441", school: "天津大学", screenshot: "https://oimagec5.ydstatic.com/image?id=-2715022800124275890&product=xue" },
    { name: "夏同学", score: "437", school: "南京航空航天大学", screenshot: "https://oimagec5.ydstatic.com/image?id=6261351883657199667&product=xue" },
    { name: "杨同学", score: "422", school: "贵州民族大学", screenshot: "https://oimageb5.ydstatic.com/image?id=-2313012617024427302&product=xue" },
    { name: "葛同学", score: "420", school: "武汉理工大学", screenshot: "https://oimageb5.ydstatic.com/image?id=-7974328190546897071&product=xue" },
    { name: "尚同学", score: "408", school: "清华大学", screenshot: "https://oimageb1.ydstatic.com/image?id=4746275366720415651&product=xue" },
    { name: "姚同学", score: "405", school: "复旦大学", screenshot: "https://oimagea5.ydstatic.com/image?id=3096806703513945236&product=xue" },
    { name: "曾同学", score: "394", school: "西南交大", screenshot: "https://oimagec6.ydstatic.com/image?id=7148793870411900679&product=xue" },
    { name: "李同学", score: "392", school: "吉林大学", screenshot: "https://oimagea4.ydstatic.com/image?id=7040289542787107880&product=xue" },
    { name: "肖同学", score: "389", school: "四川大学", screenshot: "https://oimagea1.ydstatic.com/image?id=-2996888849386097731&product=xue" },
    { name: "王同学", score: "387", school: "北京航空航天大学", screenshot: "https://oimagec1.ydstatic.com/image?id=-3086105129828248561&product=xue" },
  ];

  const ScrollingRow = ({ data, direction = 1, speed = 20, label }) => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 px-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <span className="text-base font-mono text-neon-cyan uppercase tracking-widest bg-black/40 px-4 py-2 rounded-full border border-white/5">
          {label}
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>
      <div className="flex overflow-hidden whitespace-nowrap py-4">
        <motion.div
          animate={{ x: direction > 0 ? [0, -1200] : [-1200, 0] }}
          transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 shrink-0"
        >
          {[...data, ...data].map((item, idx) => (
            <div key={idx} className="relative group w-56 h-[474px] rounded-xl overflow-hidden border border-white/10 bg-system-panel flex flex-col shadow-lg shadow-black/50">
              <img 
                src={item.screenshot} 
                alt="真实成绩截图" 
                className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 p-4 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                <div className="text-neon-green font-black text-3xl italic tracking-tighter mb-1">{item.score}分</div>
                <div className="text-white text-sm font-bold truncate">{item.name}</div>
                <div className="text-gray-400 text-[10px] font-mono truncate">{item.school}</div>
              </div>
              <div className="absolute top-2 right-2">
                <Trophy size={16} className="text-neon-orange opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );

  return (
    <section className="mb-20 bg-black/60 py-16 -mx-4 px-4 border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="grid-bg h-full w-full" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center gap-2 mb-12">
          <div className="flex items-center gap-3">
            <Trophy className="text-neon-orange" />
            <h2 className="text-2xl font-bold text-white uppercase tracking-widest text-center">
              26考研高分实录
            </h2>
          </div>
          <div className="text-[10px] font-mono text-neon-orange opacity-60 uppercase tracking-[0.3em]">HIGH_SCORE_LOGS_DATABASE</div>
        </div>
        <div className="space-y-12">
          <ScrollingRow data={politicsRecords} direction={1} speed={40} label="政治高分排行" />
          <ScrollingRow data={totalRecords} direction={-1} speed={35} label="总分排行" />
        </div>
      </div>
    </section>
  );
};

const CourseRecommendations = () => {
  const courses = [
    { title: "【27考研·强化抢跑】全科400分备考提升营",  price: "￥0", icon: BookOpen, link: "https://ke.study.163.com/course/detail/100163142?courseId=1473682173&outVendor=zw_mooc_kaoyan_pcbanner_1068&tid=1475361492", image: "https://oimagea8.ydstatic.com/image?id=3142901116950254289&product=xue" },
    { title: "【27考研米鹏】分数解析&专业院校指南", price: "￥0", icon: Target, link: "https://ke.study.163.com/course/detail/100163114?outVendor=zw_mooc_kaoyan_pckclb_27_1", image: "https://oimagea8.ydstatic.com/image?id=7793687305128056508&product=xue" },
    { title: "【暑期集训】27考研政治定制SVIP领学班",  price: "￥4990", icon: Zap, link: "https://ke.study.163.com/course/detail/100163103?inLoc=MocWebpd&Pdt=Moc.Web&outVendor=zw_mooc_kaoyan_pckclb__4", image: "https://oimagec6.ydstatic.com/image?id=-4694226103563181269&product=xue" },
    { title: "【NV1专享小群】27考研政治全程护航班", price: "￥5690", icon: Cpu, link: "https://ke.study.163.com/course/detail/100162691?inLoc=MocWebpd&Pdt=Moc.Web&outVendor=zw_mooc_kaoyan_pckclb_27_4", image: "https://oimagea3.ydstatic.com/image?id=-4951183915861517753&product=xue" },
    { title: "【双集训】28考研政治定制SVIP长线领学1班",  price: "￥4990", icon: Activity, link: "https://ke.study.163.com/course/detail/100161988?inLoc=MocWebpd&Pdt=Moc.Web&outVendor=zw_mooc_kaoyan_pckclb_28_1", image: "https://oimageb6.ydstatic.com/image?id=-1689373198895319816&product=xue" },
  ];

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-8">
        <Sparkles className="text-neon-green" />
        <h2 className="text-xl font-bold text-white uppercase tracking-widest">
          好课推荐 <span className="text-xs font-normal text-gray-500 ml-2">PREMIUM_COURSES</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {courses.map((course, idx) => (
          <motion.a
            key={idx}
            href={course.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -10, borderColor: "rgba(0,255,102,0.5)" }}
            className="bg-system-panel border border-white/10 rounded-2xl flex flex-col group transition-all overflow-hidden relative"
          >
            {/* 课程图片 */}
            <div className="w-full aspect-[660/402] overflow-hidden relative">
              <img 
                src={course.image} 
                alt={course.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="p-4 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neon-green mb-3 group-hover:bg-neon-green group-hover:text-black transition-colors">
                <course.icon size={20} />
              </div>
              <h3 className="font-bold text-white mb-2 text-sm line-clamp-2 h-10 flex items-center justify-center">{course.title}</h3>
              <div className="flex flex-col items-center mt-2">
                <span className="text-neon-orange font-bold text-xl mb-2">{course.price}</span>
                <div className="flex items-center gap-1 text-[10px] text-gray-500 font-mono group-hover:text-neon-green transition-colors">
                  <span>GO_TO_COURSE</span>
                  <ExternalLink size={10} />
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen grid-bg relative overflow-hidden selection:bg-neon-green selection:text-black">
      <div className="scanline" />
      
      <AnimatePresence>
        {loading ? (
          <motion.div 
            key="loader"
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-50 bg-system-bg flex flex-col items-center justify-center"
          >
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="mb-8"
            >
              <Cpu size={64} className="text-neon-green" />
            </motion.div>
            <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5 }}
                className="h-full bg-neon-green shadow-[0_0_15px_rgba(0,255,102,0.5)]"
              />
            </div>
            <p className="mt-4 font-mono text-neon-green animate-pulse">
              INITIALIZING_CHEAT_SYSTEM...
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12 relative z-10">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-neon-green font-mono text-xs mb-2">
              <Activity size={14} />
              <span>CONNECTION_ESTABLISHED: STABLE</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter text-white uppercase leading-none">
              一战成硕 <span className="text-neon-green">政治高分系统</span>
            </h1>
          </div>
          <div className="flex items-center gap-4 bg-system-panel border border-white/10 p-4 rounded-xl">
            <div className="w-12 h-12 rounded-full bg-neon-cyan/20 flex items-center justify-center text-neon-cyan border border-neon-cyan/40">
              <User size={24} />
            </div>
            <div>
              <div className="text-[10px] font-mono text-neon-cyan opacity-60">NPC_NAVIGATOR</div>
              <div className="font-bold text-white">米老师 (米鹏)</div>
            </div>
          </div>
        </header>

        <SystemWarning />

        <TeacherProfile />

        {/* Skill Tree */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Terminal className="text-neon-green" />
            <h2 className="text-xl font-bold text-white uppercase tracking-widest">
              技能树已全部点亮 <span className="text-xs font-normal text-gray-500 ml-2">SKILL_TREE_V2.5</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SkillCard 
              icon={Sword}
              title="原题召唤术"
              type="终极奥义"
              description="技能载体：装备神器《米六》+《米三》。考前开启“预测眼”。"
              effect="在考场发卷的那一刻，你会心一笑：“这题米鹏讲过！这题老米又押中了！”"
              colorClass="text-neon-orange"
            />
            <SkillCard 
              icon={ShieldCheck}
              title="水旱区压分免疫护盾"
              type="被动技能"
              description="还在怕北京、上海、浙江等旱区主观题压分？米鹏独家【踩分词提取法】为你套上金钟罩。"
              effect="不用写满整页，字字写在阅卷老师的心坎上，旱区一样拿高分。"
              colorClass="text-neon-cyan"
            />
            <SkillCard 
              icon={Zap}
              title="政治思维降维打击"
              type="进阶技能"
              description="还在死记硬背厚厚的考纲？一站式梳理政治底层逻辑，把书本读薄。"
              effect="为你的大脑内存腾出空间去背专业课！"
              colorClass="text-neon-green"
            />
            
          </div>
        </section>

        {/* Comparison */}
        <ComparisonSection />

        <StudentReviews />

        <HighScoreRecords />

        <CourseRecommendations />

        {/* CTA Section */}
        <section className="mt-20 text-center">
          <div className="mb-8">
            <p className="text-neon-green font-mono text-sm mb-4">
              👇 拒绝陪跑，立刻绑定你的政治MVP导师 👇
            </p>
            <a 
              href="https://oimagea3.ydstatic.com/image?id=1128585912348029371&product=xue" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,255,102,0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="group relative bg-neon-green text-black font-black text-xl px-12 py-5 rounded-full overflow-hidden transition-all"
              >
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                <span className="relative flex items-center gap-3">
                  <Sparkles size={24} />
                  获取原题之力
                  <MousePointer2 size={20} className="animate-bounce" />
                </span>
              </motion.button>
            </a>
          </div>
          
          <div className="flex justify-center gap-8 text-[10px] font-mono text-gray-600 uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-neon-green rounded-full animate-pulse" />
              System_Active
            </div>
            <div>Build_v2026.03.13</div>
            <div>Secure_Connection_SSL</div>
          </div>
        </section>
      </main>

      {/* Footer Decorative Elements */}
      <footer className="mt-20 border-t border-white/5 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 opacity-30 text-[10px] font-mono text-gray-500">
          <p>© 2026 MI_PENG_EDUCATION_SYSTEM. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4">
            <span>LAT: 39.9042° N</span>
            <span>LNG: 116.4074° E</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
