import { media } from './mediaData.js'

const emilyPhone = {
  label: 'Manager',
  name: 'Emily Geels',
  number: '972-310-4674',
}

export const business = {
  name: 'The Regimen Trained',
  shortName: 'The Regimen',
  city: 'Wylie',
  state: 'TX',
  address: '1141 Bozman Rd, Unit 102, Wylie, TX 75098',
  addressLines: ['1141 Bozman Rd, Unit 102', 'Wylie, TX 75098'],
  mapsUrl:
    'https://www.google.com/maps?q=1141+Bozman+Rd+Unit+102+Wylie+TX+75098',
  mapEmbedUrl:
    'https://www.google.com/maps?q=1141+Bozman+Rd+Unit+102+Wylie+TX+75098&output=embed',
  email: 'contact@theregimentrained.com',
  googleMapsProfileUrl:
    'https://www.google.com/maps/place/The+Regimen+Trained/@32.9897629,-96.522357,17z/data=!3m1!4b1!4m6!3m5!1s0x864c0522139f0987:0x78f9aff803b8b12!8m2!3d32.9897584!4d-96.5197821!16s%2Fg%2F11p5hjvqjb',
  googleReviewsUrl: 'https://g.page/r/CRKLO4D_mo8HEBM/review',
  primaryPhone: emilyPhone,
  phones: [emilyPhone],
  socials: [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/the__regimen__/',
      handle: '@the__regimen__',
    },
    {
      label: 'Facebook',
      url: 'https://www.facebook.com/RejoiceGym',
      handle: 'RejoiceGym',
    },
    {
      label: 'YouTube',
      url: 'https://www.youtube.com/@theregimentrained',
      handle: '@theregimentrained',
    },
  ],
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Our Services', to: '/services' },
  { label: 'Coaches', to: '/coaches' },
  { label: 'Our Community', to: '/community' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Location', to: '/location' },
  { label: 'Contact', to: '/contact' },
]

export const heroStats = [
  { value: '5x', label: 'CrossFit Games athlete founder' },
  { value: '6 days', label: 'of coach-led training each week' },
  { value: '1 goal', label: 'build stronger, healthier lives' },
]

export const groupClasses = {
  name: 'Group Classes',
  kicker: 'Coach-led functional fitness',
  image: media.groupClasses,
  imagePosition: 'center 40%',
  description:
    'Build strength and conditioning in a coach-led group class. Every workout has a clear plan and can be adjusted to your experience.',
}

export const schedule = [
  { day: 'Monday', sessions: ['5:00 AM', '6:30 AM', '9:30 AM', '4:30 PM', '5:30 PM'] },
  {
    day: 'Tuesday',
    sessions: ['5:00 AM', '9:30 AM', '4:30 PM', '5:30 PM'],
  },
  { day: 'Wednesday', sessions: ['5:00 AM', '6:30 AM', '9:30 AM', '4:30 PM', '5:30 PM'] },
  {
    day: 'Thursday',
    sessions: ['5:00 AM', '9:30 AM', '4:30 PM', '5:30 PM'],
  },
  { day: 'Friday', sessions: ['5:00 AM', '6:30 AM', '9:30 AM', '4:30 PM', '5:30 PM'] },
  { day: 'Saturday', sessions: ['9:00 AM Community Workout'] },
  { day: 'Sunday', sessions: ['Closed'] },
]

export const coaches = [
  {
    name: 'Logan Collins',
    role: 'Owner',
    image: media.coachLogan,
    imagePosition: 'center 32%',
    highlight: '5x CrossFit Games athlete',
    bio: 'Logan leads The Regimen with a coaching style built on discipline, movement quality, and steady long-term progress. The gym\'s programming philosophy and community culture both start with him.',
  },
  {
    name: 'Emily Geels',
    role: 'Manager / Coach',
    image: media.coachEmily,
    imagePosition: 'center 18%',
    highlight: 'Former Division I collegiate soccer player',
    bio: 'Emily brings a balanced, supportive coaching presence and helps members connect training to real life. Her leadership reinforces accountability, encouragement, and everyday consistency.',
  },
  {
    name: 'Jordan Adams',
    role: 'Coach',
    image: media.coachJordanAdams,
    imagePosition: 'center 22%',
    highlight: 'High-energy class leader',
    bio: 'Jordan is known for bringing energy to the floor and helping members stay motivated through hard sessions. Her presence adds fun, confidence, and momentum to the training environment.',
  },
  {
    name: 'Mandy Ward',
    role: 'Coach',
    image: media.coachMandy,
    imagePosition: 'center 18%',
    highlight: 'Mobility and soft-tissue specialist',
    bio: 'Mandy combines charisma, detail, and movement knowledge to help athletes move better, recover better, and perform with greater efficiency.',
  },
  {
    name: 'Valerie Hunt',
    role: 'Coach',
    image: media.coachValerie,
    imagePosition: 'center 16%',
    highlight: 'Running-focused performance insight',
    bio: 'Valerie adds depth to the coaching team with her running expertise and her commitment to helping members become stronger, healthier, and more capable overall.',
  },
  {
    name: 'Lindsey Ferrell',
    role: 'Coach',
    image: media.coachLindsey,
    imagePosition: 'center 18%',
    highlight: 'Coach',
    bio: 'Lindsey helps create a welcoming class environment and enjoys encouraging members as they build confidence and consistency.',
  },
  {
    name: 'Michael Payne',
    role: 'Coach',
    image: media.coachMichael,
    imagePosition: 'center 20%',
    highlight: 'Coach',
    bio: 'Michael brings a straightforward coaching style and enjoys helping people move well, stay focused, and make steady progress over time.',
  },
]
