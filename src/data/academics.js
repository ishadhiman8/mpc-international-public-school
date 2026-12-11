import prePrimary from '../assets/pre-primary.webp';
import primary from '../assets/primary.webp';
import middle from '../assets/middle.webp';

export const academicLevels = [
  {
    id: 'pre-primary',
    title: 'Pre-Primary Education',
    classes: 'Play Group, Nursery, LKG, UKG',
    ageGroup: '3 to 5 Years',
    image: prePrimary,
    description: 'A playful, activity-rich environment that stimulates wonder, early motor skills, language fluency, and foundational numeracy through hands-on discovery.',
    highlights: [
      'Play-way method & sensory learning kits',
      'Phonics, basic vocabulary & storytelling',
      'Motor skills development & creative expression',
      'Gentle ethics and social sharing habits'
    ]
  },
  {
    id: 'primary',
    title: 'Primary Education',
    classes: 'Class 1st to Class 5th',
    ageGroup: '6 to 10 Years',
    image: primary,
    description: 'Building strong conceptual foundations in Mathematics, Environmental Studies, Languages, and Basic Science experiments, nurturing curious problem solvers.',
    highlights: [
      'Activity-based science demonstration modules',
      'NEP-2020 experiential learning framework',
      'Computer fundamentals & digital literacy',
      'Character building & value-based assemblies'
    ]
  },
  {
    id: 'middle',
    title: 'Middle School',
    classes: 'Class 6th to Class 8th',
    ageGroup: '11 to 14 Years',
    image: middle,
    description: 'Advancing analytical thinking, scientific laboratory inquiry, mathematics applications, social studies, and ethical decision-making for future academic success.',
    highlights: [
      'Hands-on laboratory experiments (Chemistry, Physics, Biology)',
      'Mathematics lab & logic puzzles',
      'Nasha Mukt Vidhyalaya community awareness projects',
      'Inter-house competitions & personality development'
    ]
  }
];

export const coreSubjects = [
  { title: "Science & Technology", desc: "Interactive lab sessions, physical experiments, observation skills, and scientific method application.", icon: "FlaskConical" },
  { title: "Mathematics & Logic", desc: "Conceptual understanding, pattern recognition, lab-based math tools, and problem-solving strategies.", icon: "Calculator" },
  { title: "Languages & Communication", desc: "English fluency, Hindi literature, public speaking, creative writing, and expression.", icon: "BookOpen" },
  { title: "Ethics & Social Studies", desc: "Environmental ethics, civics, history, empathy, community projects, and moral values.", icon: "HeartHandshake" }
];
