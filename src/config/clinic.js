/* =====================================================================
   CLINIC CONFIGURATION — THE ONLY FILE YOU NEED TO EDIT
   ---------------------------------------------------------------------
   All website content (doctor details, clinic info, contact links,
   treatments, photo paths, testimonials, social links) lives here.

   NOTE ON TREATMENTS: The list below is a SUGGESTED set of orthodontic
   services. Please confirm actual availability with the clinic before
   publishing the website.

   NOTE ON PHOTOS: Image paths point to files inside public/images/.
   If a photo file is missing, the website automatically shows a neat
   placeholder — never a broken image icon.
   ===================================================================== */

export const clinicConfig = {
  doctor: {
    name: 'Dr. Prachi Pragya',
    qualifications: 'BDS, MDS – Orthodontics',
    specialisation: 'Orthodontist',
    experienceOverall: '8 Years',
    experienceSpecialist: '2 Years',
    education: [
      {
        degree: 'BDS',
        place: 'Darshan Dental College Hospital',
        year: '2015',
      },
      {
        degree: 'MDS – Orthodontics',
        place: 'Budha Institute of Dental Sciences, Patrakarnagar, Kankarbagh',
        year: '2020',
      },
    ],
    registration: {
      number: 'A-6486',
      council: 'Bihar State Dental Council',
      year: '2020',
    },
  },

  clinic: {
    name: 'Ramkrishna Memorial Medical And Dental Center',
    area: 'Kankarbagh, Patna, Bihar',
    address: 'Near Sara Hospital, Malai Pakdi, Hanuman Nagar, Patna, Bihar – 800020',
    timings: 'Every day, 11:00 AM – 7:00 PM',
    timingsShort: '11 AM – 7 PM',
  },

  contact: {
    phoneDisplay: '+91 87898 93504',
    phoneTel: '+918789893504',
    whatsappNumber: '918789893504',
    whatsappMessage:
      'Hello Dr. Prachi Pragya, I would like to enquire about booking a dental/orthodontic consultation. Please share the available appointment slots.',
    feedbackMessage:
      'Hello Dr. Prachi Pragya, I recently visited Ramkrishna Memorial Medical And Dental Center and would like to share my feedback about my experience.',
    // Paste the real Google Maps link here when available, for example:
    //   googleMapsUrl: 'https://maps.app.goo.gl/xxxxxxxx'
    // While this is empty, the "View on Google Maps" button stays hidden.
    googleMapsUrl: '',
  },

  images: {
    doctorHero: 'images/doctor-prachi.jpg',
    doctorAbout: 'images/doctor-prachi-about.jpg',
    gallery: [
      {
        src: 'images/clinic-exterior.jpg',
        alt: 'Clinic exterior — Ramkrishna Memorial Medical And Dental Center, Kankarbagh, Patna',
        label: 'Clinic Exterior',
        icon: 'building',
        featured: true,
      },
      {
        src: 'images/clinic-reception.jpg',
        alt: 'Reception and waiting area of the clinic',
        label: 'Reception Area',
        icon: 'sofa',
      },
      {
        src: 'images/treatment-room.jpg',
        alt: 'Dental treatment room',
        label: 'Treatment Room',
        icon: 'stethoscope',
      },
      {
        src: 'images/doctor-prachi.jpg',
        alt: 'Dr. Prachi Pragya, Orthodontist',
        label: "Doctor's Photograph",
        icon: 'user',
      },
      {
        src: 'images/clinic-additional.jpg',
        alt: 'Inside Ramkrishna Memorial Medical And Dental Center',
        label: 'Clinic Photograph',
        icon: 'images',
      },
    ],
  },

  // SUGGESTED services — confirm actual availability with the clinic
  // before publishing. Edit titles/descriptions freely.
  treatments: [
    {
      icon: 'consultation',
      title: 'Orthodontic Consultation',
      description:
        'A thorough assessment of your teeth, bite and oral health to understand your orthodontic needs and discuss suitable options.',
    },
    {
      icon: 'metal',
      title: 'Metal Braces',
      description:
        'Traditional metal braces — a reliable and widely used option for correcting teeth alignment and bite issues.',
    },
    {
      icon: 'ceramic',
      title: 'Ceramic Braces',
      description:
        'Tooth-coloured ceramic brackets that work like metal braces while offering a more discreet appearance.',
    },
    {
      icon: 'alignment',
      title: 'Teeth Alignment',
      description:
        'Care for crowded, spaced or misaligned teeth, aimed at a healthier bite and a more confident smile.',
    },
    {
      icon: 'malocclusion',
      title: 'Malocclusion Correction',
      description:
        'Management of bite problems such as overbite, underbite and crossbite through orthodontic treatment.',
    },
    {
      icon: 'retainers',
      title: 'Retainers & Post-Treatment Care',
      description:
        'Retainers and follow-up care to help maintain the results achieved after orthodontic treatment.',
    },
  ],

  whyChooseUs: [
    {
      icon: 'qualification',
      title: 'Specialist Qualifications',
      text: 'BDS and MDS in Orthodontics, with dedicated specialist training in braces and alignment care.',
    },
    {
      icon: 'planning',
      title: 'Personalised Treatment Planning',
      text: 'Every patient is assessed individually, and treatment is planned around their specific orthodontic needs.',
    },
    {
      icon: 'professional',
      title: 'Professional Dental Care',
      text: 'Care provided by a qualified dental professional registered with the Bihar State Dental Council.',
    },
    {
      icon: 'timings',
      title: 'Convenient Clinic Timings',
      text: 'Open every day from 11 AM to 7 PM, making it easier to plan your visits.',
    },
    {
      icon: 'location',
      title: 'Accessible Location',
      text: 'Located in Kankarbagh, Patna, near Sara Hospital — easy to reach from across the city.',
    },
  ],

  // Add real patient feedback here later — ONLY with the patient's consent.
  // Each item looks like:  { name: 'R. Kumar', text: 'My braces treatment was...' }
  // While the list is empty, the website shows a neutral invitation to
  // share feedback (no fake reviews or ratings are ever displayed).
  testimonials: [],

  // Paste social media links here when available. While empty, the icons
  // stay hidden in the footer.
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
};

export const whatsappLink = (message) =>
  `https://wa.me/${clinicConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    message || clinicConfig.contact.whatsappMessage
  )}`;

export const telLink = `tel:${clinicConfig.contact.phoneTel}`;
