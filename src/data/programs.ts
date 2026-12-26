import strength from '../assets/strength.jpg';
import weightGain from '../assets/weight-gain.jpg';
import fatLoss from '../assets/fat-loss.jpg';
import personal from '../assets/personal.jpg';
import beginners from '../assets/beginners.jpg';

export interface Program {
  slug: string;
  name: string;
  /** Plate that stands for this program: weight in kg and colour token. */
  kg: 25 | 20 | 15 | 10 | 5;
  tone: 'red' | 'blue' | 'gold' | 'green' | 'chalk';
  short: string;
  title: string;
  description: string;
  lead: string;
  image: ImageMetadata;
  alt: string;
  fit: string[];
  weekNote: string;
  week: { day: string; work: string; detail: string }[];
  signs: { when: string; what: string }[];
  advice: { heading: string; body: string }[];
  faq: { q: string; a: string }[];
}

export const programs: Program[] = [
  {
    slug: 'strength-training',
    name: 'Strength training',
    kg: 25,
    tone: 'red',
    short:
      'Squat, bench, deadlift, press, row. A few big lifts, done often, with a little more on the bar each time.',
    title: 'Strength training in Shahabad Markanda',
    description:
      'Barbell strength training at Sandhu Fitness Center, New Anaj Mandi Road, Shahabad Markanda. See a sample week, how progress is measured and how to start.',
    lead: 'Strength is the easiest thing in a gym to measure. Either the bar went up or it did not. This program is built around five lifts and one habit: writing down what you did.',
    image: strength,
    alt: 'Lifter setting up for a deadlift with a loaded barbell',
    fit: [
      'You train already, but your weights have not moved in months.',
      'You play kabaddi, hockey or cricket and want to be harder to push around.',
      'You want one clear number to chase instead of ten machines to choose from.',
    ],
    weekNote: 'A sample week for someone past their first month. A trainer sets your starting weights.',
    week: [
      { day: 'Monday', work: 'Squat', detail: '5 sets of 5, then leg curls and planks' },
      { day: 'Tuesday', work: 'Bench press', detail: '5 sets of 5, then rows and dips' },
      { day: 'Thursday', work: 'Deadlift', detail: '3 sets of 5, then lunges and back extensions' },
      { day: 'Friday', work: 'Overhead press', detail: '5 sets of 5, then pull-ups and curls' },
    ],
    signs: [
      { when: 'Week 2', what: 'The same weight feels lighter and your form stops wobbling.' },
      { when: 'Week 6', what: 'You have added weight to every main lift, often 2.5 kg at a time.' },
      { when: 'Week 12', what: 'Your old working weight is now your warm-up.' },
    ],
    advice: [
      {
        heading: 'Add the smallest plate',
        body: 'A 1.25 kg plate on each side looks like nothing. Added every week for ten weeks, it is 25 kg. Big jumps are how people stall.',
      },
      {
        heading: 'Rest like you mean it',
        body: 'Take two to three minutes between heavy sets. If you can chat easily after 30 seconds, the set was too light.',
      },
    ],
    faq: [
      {
        q: 'Will lifting heavy hurt my back?',
        a: 'Poor form and rushed weight cause most trouble. Learn the hinge and the brace with a light bar first. If you already have a back problem, speak to your doctor and tell the trainer before you lift.',
      },
      {
        q: 'How many days a week do I need?',
        a: 'Three is enough to get stronger. Four works well if you sleep and eat properly.',
      },
    ],
  },
  {
    slug: 'weight-gain',
    name: 'Weight gain',
    kg: 20,
    tone: 'blue',
    short:
      'For anyone who eats and still stays thin. Heavy compound training, plus a plan for ghar ka khana that adds up.',
    title: 'Weight gain program in Shahabad Markanda',
    description:
      'Weight gain and muscle building program at Sandhu Fitness Center, Shahabad Markanda. Training split, home food ideas, and how fast to expect the scale to move.',
    lead: 'If you stay thin whatever you eat, you are usually eating less than you think and training without a plan. This program fixes both, using food that is already in your kitchen.',
    image: weightGain,
    alt: 'Hands lifting a pair of heavy dumbbells off the rack',
    fit: [
      'You have been called patla since school and you are tired of it.',
      'You train, but the scale has read the same number for a year.',
      'You want size from food and lifting, not from a mystery powder.',
    ],
    weekNote: 'A sample week. Each muscle gets worked twice, with rest in between.',
    week: [
      { day: 'Monday', work: 'Chest, shoulders, triceps', detail: '4 exercises, 3 to 4 sets of 8 to 12' },
      { day: 'Tuesday', work: 'Back and biceps', detail: '4 exercises, 3 to 4 sets of 8 to 12' },
      { day: 'Wednesday', work: 'Legs', detail: 'Squats first, then leg press and curls' },
      { day: 'Friday', work: 'Upper body', detail: 'Heavier sets of 6 to 8' },
      { day: 'Saturday', work: 'Lower body', detail: 'Deadlifts, lunges, calves' },
    ],
    signs: [
      { when: 'Week 2', what: 'You are hungrier, and you finish meals you used to leave.' },
      { when: 'Week 4', what: 'The scale is up about 1 kg, measured on the same day at the same time.' },
      { when: 'Week 12', what: 'Your shirts are tight at the shoulders, not at the belly.' },
    ],
    advice: [
      {
        heading: 'Eat a little extra, every day',
        body: 'Around 300 to 500 extra calories is enough. That is two rotis with ghee and a glass of full cream milk, not a second dinner.',
      },
      {
        heading: 'Put protein in every meal',
        body: 'Aim for about 1.6 g per kg of body weight. Paneer, curd, dal, soya chunks, eggs, chicken and milk will get most people there.',
      },
      {
        heading: 'Go slower than you want to',
        body: 'About 0.25 to 0.5 kg a week is a good pace. Faster than that is mostly fat.',
      },
    ],
    faq: [
      {
        q: 'Do I need a mass gainer or protein powder?',
        a: 'No. They are food in a packet. If you cannot reach your protein from meals, a plain whey can help. Start with the kitchen.',
      },
      {
        q: 'Can a vegetarian gain muscle?',
        a: 'Yes. Milk, curd, paneer, dal, chana and soya cover it. You just have to plan the amounts.',
      },
    ],
  },
  {
    slug: 'fat-loss',
    name: 'Fat loss',
    kg: 15,
    tone: 'gold',
    short:
      'Keep the muscle, lose the rest. Lifting three days a week, conditioning on the others, and no crash diets.',
    title: 'Fat loss training in Shahabad Markanda',
    description:
      'Fat loss training at Sandhu Fitness Center, Shahabad Markanda. Lifting plus conditioning, a sample week, and realistic numbers for how fast weight comes off.',
    lead: 'An hour of cardio and no dinner works for two weeks. Then it stops. Lifting keeps your muscle while a small, steady calorie gap takes the fat, and you can hold it through wedding season.',
    image: fatLoss,
    alt: 'Person training outdoors with heavy battle ropes',
    fit: [
      'Your weight has crept up since you started a desk job or a shop.',
      'You have lost weight before and it came straight back.',
      'You want to feel lighter on the stairs, not only look thinner in photos.',
    ],
    weekNote: 'A sample week. Walking on rest days counts more than people think.',
    week: [
      { day: 'Monday', work: 'Full body lifting', detail: 'Squat, press, row, 3 sets of 10' },
      { day: 'Tuesday', work: 'Conditioning', detail: '20 to 25 minutes of intervals' },
      { day: 'Wednesday', work: 'Full body lifting', detail: 'Deadlift, push-ups, pulldowns' },
      { day: 'Friday', work: 'Full body lifting', detail: 'Lunges, bench, rows' },
      { day: 'Saturday', work: 'Conditioning', detail: 'Longer and easier, 30 to 40 minutes' },
    ],
    signs: [
      { when: 'Week 1', what: 'The scale drops fast. Most of it is water, so do not celebrate yet.' },
      { when: 'Week 4', what: 'Your belt closes one hole tighter, even if the scale is slow.' },
      { when: 'Week 12', what: 'You have lost several kilos and kept your lifts.' },
    ],
    advice: [
      {
        heading: 'Aim for half a kilo a week',
        body: 'Between 0.5% and 1% of your body weight a week is quick enough. Faster usually costs muscle and patience.',
      },
      {
        heading: 'Change the plate, not the kitchen',
        body: 'Same sabzi, same dal. Less oil, one roti fewer, more curd and salad. You can eat with your family.',
      },
    ],
    faq: [
      {
        q: 'Can I lose fat only from my stomach?',
        a: 'No exercise picks where fat leaves from. Crunches build the muscle underneath. The calorie gap takes the fat, and the stomach is often last.',
      },
      {
        q: 'Should I do cardio or weights?',
        a: 'Both, with weights first. Lifting protects muscle while you eat less, and cardio adds to the calories you burn.',
      },
    ],
  },
  {
    slug: 'personal-training',
    name: 'Personal training',
    kg: 10,
    tone: 'green',
    short:
      'A trainer beside you for the whole session. They count, correct and decide when you are ready for more.',
    title: 'Personal trainer in Shahabad Markanda',
    description:
      'Train one to one with a personal trainer at Sandhu Fitness Center, Shahabad Markanda. What a session looks like, who it suits and how to ask for a slot.',
    lead: 'Most people do not need more motivation. They need someone who notices the knee caving in on rep four. That is what a personal trainer is for.',
    image: personal,
    alt: 'Lifter pressing a barbell overhead inside a rack',
    fit: [
      'You are coming back after an injury, a long break or a baby, with your doctor’s go-ahead.',
      'You have a date to be ready for: a trial, a physical test or a wedding.',
      'You have tried alone, and you skip when nobody is waiting for you.',
    ],
    weekNote: 'What one session looks like, start to finish. It takes about an hour.',
    week: [
      { day: 'First 5 min', work: 'Check in', detail: 'Sleep, soreness, anything that hurts' },
      { day: 'Next 10 min', work: 'Warm-up', detail: 'Mobility for the joints you will load' },
      { day: 'Next 30 min', work: 'Main work', detail: 'Two or three lifts, corrected as you go' },
      { day: 'Next 10 min', work: 'Finisher', detail: 'Short conditioning or weak-point work' },
      { day: 'Last 5 min', work: 'Write it down', detail: 'Today’s weights and the plan for next time' },
    ],
    signs: [
      { when: 'Session 1', what: 'You know your starting weights and the two things to fix.' },
      { when: 'Week 4', what: 'You set up for each lift without being told.' },
      { when: 'Week 12', what: 'You could train alone, and you stay because you are progressing.' },
    ],
    advice: [
      {
        heading: 'Say what you want in one line',
        body: '“Get fit” is hard to train for. “Deadlift my body weight by Holi” gives your trainer something to plan.',
      },
      {
        heading: 'Tell them about old injuries',
        body: 'Knee, shoulder, lower back, blood pressure. Say it on the first day so the plan works around it.',
      },
    ],
    faq: [
      {
        q: 'Do I need personal training every day?',
        a: 'No. Many people take two or three guided sessions a week and train alone on the other days.',
      },
      {
        q: 'How do I book a slot?',
        a: 'Call or send a WhatsApp message with the time that suits you. The gym will tell you which slots are open.',
      },
    ],
  },
  {
    slug: 'beginners',
    name: 'First-timers',
    kg: 5,
    tone: 'chalk',
    short:
      'Never held a barbell? Start here. Four simple weeks to learn the moves before the weights get serious.',
    title: 'Gym for beginners in Shahabad Markanda',
    description:
      'New to the gym? A four-week beginner plan at Sandhu Fitness Center, Shahabad Markanda: what to bring, what you will do and what not to worry about.',
    lead: 'Everyone on the heavy bench once had to ask how to adjust it. Your first month is for learning six movements and getting used to turning up. Heavy comes later.',
    image: beginners,
    alt: 'Long rack of dumbbells in a gym',
    fit: [
      'You have never joined a gym, or you joined once and stopped in a week.',
      'You feel everyone will be watching. They are counting their own reps.',
      'You would rather be shown properly than copy a reel.',
    ],
    weekNote: 'Three days a week, with a rest day after each one.',
    week: [
      { day: 'Day 1', work: 'Squat, push, plank', detail: '2 sets of 10, light enough to talk through' },
      { day: 'Day 2', work: 'Hinge, pull, carry', detail: '2 sets of 10, slow on the way down' },
      { day: 'Day 3', work: 'All six moves', detail: '1 set each, then 15 minutes of easy cardio' },
    ],
    signs: [
      { when: 'Week 1', what: 'You will be sore for a day or two. That is normal and it fades.' },
      { when: 'Week 2', what: 'You walk in and know where to go.' },
      { when: 'Week 4', what: 'You can do all six moves cleanly and pick your next program.' },
    ],
    advice: [
      {
        heading: 'Bring four things',
        body: 'Clean shoes for indoors, a towel, a water bottle and a phone to note your weights. You do not need gloves or a belt yet.',
      },
      {
        heading: 'Eat something first',
        body: 'A banana and some water 45 minutes before is enough. Training on an empty stomach makes some people dizzy.',
      },
    ],
    faq: [
      {
        q: 'What is the right age to start?',
        a: 'Teenagers can learn the movements with light weights and supervision. If you are over 40 or have a medical condition, check with your doctor first.',
      },
      {
        q: 'What if I miss a week?',
        a: 'Come back and repeat the last week you finished. Missing one week costs very little. Quitting costs all of it.',
      },
    ],
  },
];
