import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Tv,
  BookOpen,
  Users,
  GraduationCap,
  Award,
  ClipboardCheck,
  School,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Clock,
  ArrowRight,
  BookMarked,
  Atom,
  Calculator,
  Languages,
  Globe,
  FileSpreadsheet
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import PageHeader from '../components/PageHeader';
import { schoolInfo } from '../data/navigation';

// 8 Highlight Features from Screenshot
const highlightFeatures = [
  {
    id: 1,
    title: "Smart Classes",
    description: "We use smart classrooms with digital learning tools to make lessons interactive and easy to understand.",
    icon: Tv,
    btnText: "Learn More",
    btnLink: "/contact",
    color: "bsa-secondary"
  },
  {
    id: 2,
    title: "English Instruction",
    description: "All subjects are taught in English to improve communication skills and academic confidence.",
    icon: BookOpen,
    btnText: "Learn More",
    btnLink: "/contact",
    color: "bsa-primary"
  },
  {
    id: 3,
    title: "Student Support",
    description: "Personal attention and regular assessments for students help every student improve and succeed.",
    icon: Users,
    btnText: "Learn More",
    btnLink: "/contact",
    color: "bsa-green"
  },
  {
    id: 4,
    title: "Qualified Faculty",
    description: "Our experienced teachers use effective methods to teach students and give personal academic guidance.",
    icon: GraduationCap,
    btnText: "Learn More",
    btnLink: "/contact",
    color: "bsa-primary"
  },
  {
    id: 5,
    title: "Board Preparation",
    description: "Strong focus on core subjects to prepare students for higher classes and future competitive exams.",
    icon: Award,
    btnText: "Learn More",
    btnLink: "/contact",
    color: "bsa-accent"
  },
  {
    id: 6,
    title: "Regular Tests",
    description: "Frequent tests and detailed feedback help track progress and consistently improve performance.",
    icon: ClipboardCheck,
    btnText: "Learn More",
    btnLink: "/contact",
    color: "bsa-secondary"
  },
  {
    id: 7,
    title: "Admissions Open",
    description: "Admissions are now open at MPC International Public School for Pre-Nursery to Class 8. Apply Now!",
    icon: School,
    btnText: "Register Now",
    btnLink: "/admissions",
    color: "bsa-green",
    highlight: true
  },
  {
    id: 8,
    title: "Student Discipline",
    description: "Emphasis on discipline, self-confidence, ethics, and strong study habits for long-term success.",
    icon: ShieldCheck,
    btnText: "Learn More",
    btnLink: "/contact",
    color: "bsa-primary"
  }
];

// Detailed Class Categories & Course Breakdown
const classLevelsData = [
  {
    id: "pre-primary",
    badge: "FOUNDATION STAGE",
    levelTitle: "Pre-Primary Wing",
    classes: "Play Group, Nursery, LKG, UKG",
    age: "3 – 5 Years",
    description: "A joyful, activity-driven environment nurturing curiosity, early motor skills, language, and social ethics.",
    subjects: [
      "English Phonics & Early Reading",
      "Foundational Mathematics & Number Sense",
      "Environmental Awareness (EVS)",
      "Art, Craft & Creative Expression",
      "Rhymes, Storytelling & Moral Values",
      "Gross & Fine Motor Skill Games"
    ],
    teachingMethod: "Play-way & sensory exploration method using modern learning kits and interactive toys.",
    evaluation: "Continuous informal observation & progress portfolio without exam stress."
  },
  {
    id: "primary",
    badge: "ELEMENTARY STAGE",
    levelTitle: "Primary Wing",
    classes: "Class 1st to Class 5th",
    age: "6 – 10 Years",
    description: "Developing conceptual clarity in Science, Mathematics, Languages, and Digital Literacy while building disciplined habits.",
    subjects: [
      "English Language & Literature",
      "Hindi Language & Grammar",
      "Mathematics & Logical Reasoning",
      "Environmental Studies (EVS) / General Science",
      "Social Studies & Cultural Heritage",
      "Computer Science & Digital Basics",
      "General Knowledge & Current Affairs",
      "Moral Education & Value Systems"
    ],
    teachingMethod: "Experiential learning aligned with NEP-2020, visual smart boards, and hands-on science activities.",
    evaluation: "Periodic unit tests, term assessments, project work, and co-curricular feedback."
  },
  {
    id: "middle",
    badge: "ADVANCED STAGE",
    levelTitle: "Middle School Wing",
    classes: "Class 6th to Class 8th",
    age: "11 – 14 Years",
    description: "Fostering analytical thinking, scientific inquiry, mathematical applications, and moral leadership for future board exams.",
    subjects: [
      "English Literature & Advanced Composition",
      "Hindi Literature & Grammar",
      "Sanskrit Language Basics",
      "Mathematics (Algebra, Geometry, Arithmetic)",
      "Physics (Fundamental Concepts & Lab Demonstrations)",
      "Chemistry (Elements, Reactions & Practical Safety)",
      "Biology (Life Sciences & Ecology)",
      "History, Civics & Geography",
      "Computer Applications & Basic Coding",
      "Ethics, Discipline & Community Projects"
    ],
    teachingMethod: "Laboratory-based practical sessions, smart class presentations, group discussions, and competitive exam readiness.",
    evaluation: "Formal term examinations, monthly unit evaluations, practical lab tests, and assignment submissions."
  }
];

const CourseDetails = () => {
  const [activeTab, setActiveTab] = useState("pre-primary");

  return (
    <PageTransition>
      <SEO
        title="Course & Class Details | MPC International Public School - Pre-Nursery to 8th Class"
        description="Detailed course structure, subjects, smart classes, and class specifications from Pre-Nursery to Class 8 at MPC International Public School, Karmaha Dhani, District Maharajganj."
        keywords="MPC International Public School courses, class details karmaha dhani, pre nursery to class 8 syllabus, smart classes maharajganj, school subjects"
      />

      <PageHeader
        eyebrow="ACADEMIC FRAMEWORK & HIGHLIGHTS"
        title="Course & Class Details"
        subtitle="Explore our comprehensive curriculum, smart learning facilities, and class-wise subjects from Pre-Nursery up to Class 8th."
      />

      <section className="py-16 md:py-24 bg-white relative">
        <div className="px-4 sm:px-6 lg:px-8">

          <SectionHeading
            eyebrow="CLASS-WISE SYLLABUS & DETAILS"
            title="Explore Curriculum for"
            highlight="Every Class Level"
            highlightColor="green"
            subtitle="Select a grade level below to view subjects, age criteria, teaching methodology, and assessment patterns."
            as="h2"
          />

          {/* Level Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {classLevelsData.map((level) => (
              <button
                key={level.id}
                onClick={() => setActiveTab(level.id)}
                className={`px-6 py-3 rounded-2xl font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 ${activeTab === level.id
                    ? 'bg-bsa-primary text-white shadow-bsa-card scale-105 border-2 border-bsa-primary'
                    : 'bg-bsa-bg-neutral text-bsa-muted border-2 border-gray-200 hover:border-bsa-primary/40 hover:text-bsa-primary'
                  }`}
              >
                {level.levelTitle}
              </button>
            ))}
          </div>

          {/* Tab Content Panel */}
          <AnimatePresence mode="wait">
            {classLevelsData
              .filter((lvl) => lvl.id === activeTab)
              .map((level) => (
                <motion.div
                  key={level.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-bsa-bg-neutral rounded-3xl p-3 sm:p-6 border border-gray-200 shadow-bsa-subtle"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Left Column: Overview & Badge */}
                    <div className="lg:col-span-5 space-y-3">
                      <span className="inline-block px-3 py-1 bg-bsa-accent/20 text-bsa-primary border border-bsa-accent/40 rounded-full text-xs font-extrabold uppercase tracking-wider">
                        {level.badge}
                      </span>

                      <h3 className="text-3xl font-extrabold text-bsa-primary font-heading">
                        {level.levelTitle}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-bsa-darktext">
                        <span className="px-3 py-1 bg-white rounded-lg border border-gray-200 flex items-center gap-1.5">
                          <GraduationCap className="w-4 h-4 text-bsa-green" />
                          Classes: {level.classes}
                        </span>
                        <span className="px-3 py-1 bg-white rounded-lg border border-gray-200 flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-bsa-secondary" />
                          Age Group: {level.age}
                        </span>
                      </div>

                      <p className="text-sm text-bsa-muted leading-relaxed font-medium">
                        {level.description}
                      </p>

                      <div className="p-4 rounded-2xl bg-white border border-gray-200 space-y-2">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-bsa-primary flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-bsa-accent" />
                          Teaching Methodology
                        </h4>
                        <p className="text-xs text-bsa-muted leading-relaxed font-medium">
                          {level.teachingMethod}
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-white border border-gray-200 space-y-2">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-bsa-primary flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-bsa-green" />
                          Evaluation & Assessment
                        </h4>
                        <p className="text-xs text-bsa-muted leading-relaxed font-medium">
                          {level.evaluation}
                        </p>
                      </div>
                    </div>

                    {/* Right Column: Subjects & Modules List */}
                    <div className="lg:col-span-7 bg-white p-4 sm:p-5 rounded-3xl border border-gray-200 shadow-sm space-y-6">
                      <div className="flex items-center justify-between border-b pb-4 border-gray-100">
                        <h4 className="text-lg font-extrabold text-bsa-primary font-heading flex items-center gap-2">
                          <BookMarked className="w-5 h-5 text-bsa-accent" />
                          Core Subjects & Curriculum Modules
                        </h4>
                        <span className="text-xs text-bsa-muted font-bold">English Medium</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {level.subjects.map((sub, idx) => (
                          <div key={idx} className="p-3.5 rounded-xl bg-bsa-bg-neutral border border-gray-150 flex items-start gap-2.5 hover:border-bsa-primary/30 transition-colors">
                            <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0 mt-0.5" />
                            <span className="text-xs font-bold text-bsa-darktext leading-snug">
                              {sub}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <span className="text-xs text-bsa-muted font-medium text-center sm:text-left">
                          Need class-wise syllabus copy or booklist? Contact school office.
                        </span>
                        <Link
                          to="/admissions"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-bsa-accent hover:bg-bsa-accent/90 text-bsa-primary font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-sm shrink-0"
                        >
                          <span>Apply for Class</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                  </div>
                </motion.div>
              ))}
          </AnimatePresence>

        </div>
      </section>

      <section className="py-16 md:py-24 bg-bsa-bg-neutral relative overflow-hidden">
        <div className=" px-4 sm:px-6 lg:px-8 relative z-10">

          <SectionHeading
            eyebrow="WHY OUR ACADEMIC SYSTEM EXCELS"
            title="Key Features of Our"
            highlight="Academic Experience"
            highlightColor="yellow"
            subtitle="Designed to support every child with modern infrastructure, personal attention, and value-based discipline."
            as="h2"
          />

          <motion.div
            variants={staggerContainer(0.1, 0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 gap-y-8 sm:gap-y-10 pt-6"
          >
            {highlightFeatures.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  variants={fadeIn('up', index * 0.08)}
                  className={`relative bg-white rounded-2xl p-3.5 sm:p-6 pt-7 sm:pt-10 border shadow-sm hover:shadow-bsa-card transition-all duration-300 flex flex-col justify-between group ${item.highlight
                      ? 'border-bsa-accent bg-gradient-to-b from-bsa-accent/10 via-white to-white'
                      : 'border-gray-200 hover:border-bsa-primary/30'
                    }`}
                >
                  {/* Top Floating Badge Icon (Centered for 2-Column Mobile & Desktop) */}
                  <div className="absolute -top-5 sm:-top-6 left-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white border-2 border-bsa-accent text-bsa-primary shadow-md flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-bsa-accent group-hover:text-bsa-primary shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
                  </div>

                  {/* Card Content */}
                  <div className="text-center space-y-1.5 sm:space-y-3 pt-1 sm:pt-2">
                    <h3 className="text-sm sm:text-xl font-extrabold font-heading text-bsa-primary tracking-tight group-hover:text-bsa-secondary transition-colors leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-bsa-muted leading-relaxed font-sans font-medium">
                      {item.description}
                    </p>
                  </div>

                  {/* Read More / Register Button */}
                  <div className="pt-3 sm:pt-6 mt-3 sm:mt-4 border-t border-gray-100 text-center">
                    <Link
                      to={item.btnLink}
                      className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 py-1.5 sm:px-5 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-extrabold uppercase tracking-wider transition-all duration-300 max-w-full ${item.highlight
                          ? 'bg-bsa-accent text-bsa-primary shadow-sm hover:bg-bsa-accent/90'
                          : 'border border-bsa-accent sm:border-2 text-bsa-primary hover:bg-bsa-accent hover:text-bsa-primary'
                        }`}
                    >
                      <span className="truncate">{item.btnText}</span>
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>




      {/* CTA Registration Footer Block */}
      <section className="py-12 bg-bsa-primary text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-bsa-accent bg-white/10 px-4 py-1.5 rounded-full inline-block">
            Admissions Open
          </span>

          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-white">
            Give Your Child the Advantage of Quality Education
          </h2>

          <p className="text-sm sm:text-base text-gray-200 max-w-2xl mx-auto font-medium">
            Admissions are open for Pre-Nursery to Class 8th. Visit our campus in Karmaha Dhani, District Maharajganj or apply online today.
          </p>

          <div className="pt-4 flex flex-row items-center justify-center gap-2.5 sm:gap-4 w-full max-w-xl mx-auto">
            <Link
              to="/admissions"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-7 py-3 sm:py-3.5 bg-bsa-accent hover:bg-bsa-accent/90 text-bsa-primary font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-xl sm:rounded-2xl shadow-bsa-card transition-all text-center"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span className="truncate">Apply Admission</span>
            </Link>
            <Link
              to="/contact"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-7 py-3 sm:py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-xl sm:rounded-2xl transition-all text-center"
            >
              <span className="truncate">Contact School Desk</span>
              <ArrowRight className="w-4 h-4 shrink-0 hidden xs:inline" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default CourseDetails;
