import { media } from './mediaData.js'

export const serviceLandingPages = [
  {
    slug: 'group-fitness-wylie-tx',
    serviceName: 'Group Fitness Classes',
    eyebrow: 'Group Fitness | Wylie, Texas',
    title: 'Coach-led group fitness that meets you where you are.',
    intro:
      'Train with a clear plan, attentive coaching, and a community that makes consistency easier. Every class can be adjusted for your current ability while keeping the purpose of the workout intact.',
    image: media.groupClasses,
    imageAlt:
      'Members of The Regimen Trained community gathering together in Wylie',
    imagePosition: 'center 42%',
    quickFacts: [
      'Beginner-friendly scaling',
      'Morning and evening options',
      'Six training days each week',
    ],
    audienceTitle: 'A structured class for real people—not one fitness level.',
    audienceBody:
      'Group training works best when the coach understands the goal of the session and helps each person choose the right version. That means a first-timer and an experienced athlete can train beside one another without doing the exact same load, pace, or movement.',
    audiencePoints: [
      'Adults beginning a fitness routine for the first time',
      'Former athletes who miss purposeful, coached training',
      'Busy people who want a plan instead of wandering the gym',
      'Experienced members who value standards and accountability',
    ],
    steps: [
      {
        title: 'Arrive and connect',
        body: 'Meet the coach, share anything affecting your training, and understand the goal for the day.',
      },
      {
        title: 'Prepare with purpose',
        body: 'Warm up the movements and positions you will use instead of rushing directly into intensity.',
      },
      {
        title: 'Train at the right level',
        body: 'Your coach helps adjust movements, loads, and pacing so the workout stays productive.',
      },
      {
        title: 'Build on the work',
        body: 'Consistent attendance, coaching feedback, and sensible progress matter more than one hard day.',
      },
    ],
    scheduleNote:
      'Group classes are offered Monday through Friday in early-morning, mid-morning, and afternoon or evening windows, plus a Saturday community workout.',
    faqs: [
      {
        question: 'Do I need to be in shape before joining a group class?',
        answer:
          'No. The point of joining is to build fitness. Let the coach know that you are new, and the session can be adjusted to an appropriate starting level.',
      },
      {
        question: 'Will I be expected to keep up with experienced members?',
        answer:
          'You will be coached toward the intended stimulus of the workout, not asked to copy someone else’s weight or pace.',
      },
      {
        question: 'What should I bring to my first class?',
        answer:
          'Wear comfortable training clothes and athletic shoes, bring water, and arrive a little early so the team can help you settle in.',
      },
      {
        question: 'Where is the gym?',
        answer:
          'The Regimen Trained is located at 1141 Bozman Rd, Unit 102, Wylie, TX 75098.',
      },
    ],
  },
  {
    slug: 'functional-fitness-wylie-tx',
    serviceName: 'How Functional Fitness Works',
    eyebrow: 'Group Classes | Functional Fitness',
    title: 'How functional fitness works in a group class.',
    intro:
      'Our group classes combine strength, conditioning, coordination, and movement practice in a coached plan. The goal is durable progress—more capacity in the gym and more confidence outside it.',
    image: media.coachLogan,
    imageAlt:
      'Functional fitness coach and founder Logan Collins training at The Regimen',
    imagePosition: 'center 29%',
    quickFacts: [
      'Strength and conditioning',
      'Movement-first coaching',
      'Scalable daily training',
    ],
    audienceTitle: 'Training built around capability, not a single machine.',
    audienceBody:
      'A functional program uses movements and training formats that develop several qualities together. Sessions vary, but the coaching standard stays consistent: understand the movement, choose the right challenge, and make the next training day possible.',
    audiencePoints: [
      'Improve general strength and work capacity',
      'Move with more control and confidence',
      'Train across different movements and energy systems',
      'Develop habits that support long-term consistency',
    ],
    steps: [
      {
        title: 'Learn the intent',
        body: 'Every session begins with a purpose so you know what quality the workout is designed to develop.',
      },
      {
        title: 'Practice the movement',
        body: 'Coaches demonstrate positions, offer feedback, and help select an appropriate variation.',
      },
      {
        title: 'Apply useful intensity',
        body: 'Effort matters, but it is applied within movement and pacing standards that fit the individual.',
      },
      {
        title: 'Repeat consistently',
        body: 'Progress comes from accumulating well-coached sessions rather than chasing a single perfect workout.',
      },
    ],
    scheduleNote:
      'Functional fitness is the foundation of our group-class schedule, with weekday and Saturday training options.',
    faqs: [
      {
        question: 'How is functional fitness different from a traditional gym?',
        answer:
          'Instead of leaving you to choose equipment and programming alone, classes follow a coached plan that combines movement practice, strength work, and conditioning.',
      },
      {
        question: 'Is functional fitness only for competitive athletes?',
        answer:
          'No. Competitive athletes may train here, but the movements, loads, and pace can be adapted for everyday adults and beginners.',
      },
      {
        question: 'Does every workout involve maximum intensity?',
        answer:
          'No. Productive training includes skill, strength, controlled pacing, and recovery. The intended effort changes from session to session.',
      },
      {
        question: 'Can I ask about an injury or limitation?',
        answer:
          'Yes. Share relevant limitations before training so the coach can discuss available modifications. Medical concerns should also be reviewed with your healthcare professional.',
      },
    ],
  },
]

export function getServiceLandingPage(slug) {
  return serviceLandingPages.find((page) => page.slug === slug)
}
