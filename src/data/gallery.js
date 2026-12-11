import gallery1 from '../assets/gallery/new-images/bright-star-academy16.webp';
import gallery2 from '../assets/gallery/new-images/bright-star-academy19.webp';
import gallery3 from '../assets/gallery/new-images/bright-star-academy-gallery-photo64.webp';
import gallery4 from '../assets/gallery/new-images/bright-star-academy-gallery-photo66.webp';
import gallery5 from '../assets/gallery/new-images/bright-star-academy-gallery-photo79.jpg';
import gallery6 from '../assets/gallery/new-images/bright-star-academy15.webp';
import gallery7 from '../assets/gallery/new-images/bright-star-academy-gallery-photo81.webp';
import gallery8 from '../assets/gallery/new-images/bright-star-academy-gallery-photo68.webp';

export const galleryCategories = [
  'All',
  'Campus',
  'Science Activities',
  'Classrooms',
  'Sports & Events',
  'Tours & Excursions'
];

export const galleryItems = [
  {
    id: 1,
    title: 'Interactive Science Experiment Session',
    category: 'Science Activities',
    image: gallery1,
    caption: 'Students demonstrating chemical reaction basics under faculty supervision.'
  },
  {
    id: 2,
    title: 'Modern Smart Classroom Learning',
    category: 'Classrooms',
    image: gallery2,
    caption: 'Interactive digital lesson delivery for primary students.'
  },
  {
    id: 3,
    title: 'Annual Sports Day Competition',
    category: 'Sports & Events',
    image: gallery3,
    caption: 'Students participating enthusiastically in outdoor athletic races.'
  },
  {
    id: 4,
    title: 'School Campus Front Courtyard',
    category: 'Campus',
    image: gallery4,
    caption: 'Clean, green, and secure school infrastructure in Karmaha Dhani, District Maharajganj.'
  },
  {
    id: 5,
    title: 'Educational Tour & Outing Excursion',
    category: 'Tours & Excursions',
    image: gallery5,
    caption: 'Students exploring historical heritage sites, science centers, and outdoor excursion destinations.'
  },
  {
    id: 6,
    title: 'Nasha Mukt Vidhyalaya Awareness Rally',
    category: 'Sports & Events',
    image: gallery6,
    caption: 'Community ethics drive organized by students and faculty.'
  },
  {
    id: 7,
    title: 'Computer Lab Practical Session',
    category: 'Classrooms',
    image: gallery7,
    caption: 'Hands-on IT literacy for middle school students.'
  },
  {
    id: 8,
    title: 'Art & Science Craft Exhibition',
    category: 'Science Activities',
    image: gallery8,
    caption: 'Creative scientific models made from recycled materials.'
  }
];

// Dynamically import ONLY images from assets/gallery/new-images folder
const galleryAssetModules = import.meta.glob('../assets/gallery/new-images/*.{jpeg,jpg,JPG,png,webp}', { eager: true });

export const allGalleryAssets = Object.keys(galleryAssetModules).map((key, index) => {
  const mod = galleryAssetModules[key];
  const imgSrc = typeof mod === 'string' ? mod : (mod.default || mod);
  return {
    id: index + 1,
    image: imgSrc,
    title: `MPC International Public School Photo ${index + 1}`
  };
});
