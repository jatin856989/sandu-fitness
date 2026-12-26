export interface Tool {
  slug: string;
  name: string;
  tone: 'gold' | 'red' | 'blue' | 'green' | 'chalk' | 'rubber';
  short: string;
  h1: string;
  title: string;
  description: string;
  lead: string;
  how: string[];
  faq: { q: string; a: string }[];
  next: string[];
}

export const groups: { heading: string; slugs: string[] }[] = [
  { heading: 'Where am I now?', slugs: ['bmi-calculator', 'body-fat-calculator'] },
  { heading: 'What should I eat?', slugs: ['calorie-calculator', 'protein-counter', 'water-calculator'] },
  { heading: 'How do I train?', slugs: ['one-rep-max-calculator', 'plate-calculator', 'calories-burned-calculator', 'rest-timer'] },
  { heading: 'When will I get there?', slugs: ['goal-date-calculator'] },
];

export const tools: Tool[] = [
  {
    slug: 'bmi-calculator', name: 'BMI calculator', tone: 'chalk',
    short: 'See where your weight sits for your height, on the cut-offs used for Indian adults.',
    h1: 'BMI calculator for Indian adults',
    title: 'BMI calculator for Indian adults (kg, cm) | Sandhu Fitness',
    description: 'Free BMI calculator in kg and cm, using the lower cut-offs recommended for Indian adults. See your healthy weight range for your height.',
    lead: 'BMI compares your weight with your height. Indian adults use lower cut-offs, because health risks start at a lower BMI.',
    how: [
      'BMI is your weight in kilos divided by your height in metres, squared. Someone who is 170 cm and 65 kg has a BMI of 22.5.',
      'For Indian adults, 18.5 to 22.9 is the healthy range, 23 to 24.9 is overweight, and 25 or more is obese. Many foreign calculators only call it overweight from 25.',
      'BMI cannot tell muscle from fat. If you lift seriously, check your waist or body fat as well.',
    ],
    faq: [
      { q: 'I lift weights and my BMI says overweight. Is that wrong?', a: 'It may be. Muscle is heavy, so trained lifters often score high. If your waist is less than half your height, your BMI is probably counting muscle.' },
      { q: 'Can I use this for a child?', a: 'No. Children and teenagers under 18 need age-based growth charts. Ask a doctor.' },
    ],
    next: ['body-fat-calculator', 'calorie-calculator', 'goal-date-calculator'],
  },
  {
    slug: 'body-fat-calculator', name: 'Body fat calculator', tone: 'red',
    short: 'Estimate your body fat with a measuring tape. No machine needed.',
    h1: 'Body fat calculator',
    title: 'Body fat calculator with a measuring tape | Sandhu Fitness',
    description: 'Estimate body fat percentage from your height, neck and waist in cm, using the US Navy tape method. Works for men and women.',
    lead: 'All you need is a tailor’s tape. Measure in the morning, standing relaxed, without pulling your stomach in.',
    how: [
      'This uses the US Navy tape method, which estimates body fat from your height, neck and waist. For women it also uses the hips.',
      'Neck: just below the Adam’s apple. Waist: at the navel for men, at the narrowest point for women. Hips: at the widest point.',
      'Expect it to be off by 3 to 4 points either way. Use it to follow your own trend, measured the same way each month.',
    ],
    faq: [
      { q: 'How often should I measure?', a: 'Once a month is plenty. Day-to-day changes are mostly water and how tightly you hold the tape.' },
      { q: 'Is lower always better?', a: 'No. Very low body fat harms hormones, sleep and strength. Most people feel and train best well above competition levels.' },
    ],
    next: ['bmi-calculator', 'calorie-calculator', 'goal-date-calculator'],
  },
  {
    slug: 'calorie-calculator', name: 'Calorie calculator', tone: 'blue',
    short: 'Your daily calories, protein, carbs and fat for gaining, losing or staying the same.',
    h1: 'Daily calorie calculator',
    title: 'Calorie calculator for weight gain and fat loss | Sandhu Fitness',
    description: 'Work out your daily calories, protein, carbs and fat for weight gain, fat loss or maintenance. In kg and cm, using the Mifflin-St Jeor formula.',
    lead: 'A starting point for healthy adults. Eat this for two weeks, watch the scale, then adjust by 100 to 200 calories.',
    how: [
      'The Mifflin-St Jeor formula estimates what your body burns at rest. We multiply that by how active your week is.',
      'For weight gain we add 400 calories a day. For fat loss we take away 400, but never go below what you burn at rest.',
      'Protein is set at 1.6 g per kg of body weight and fat at a quarter of your calories. Carbs fill the rest.',
    ],
    faq: [
      { q: 'I eat this much and my weight is not moving. What now?', a: 'Every formula is an estimate. If your weekly average has not moved in two weeks, change your intake by 150 calories and check again.' },
      { q: 'Who should not use this?', a: 'Anyone who is pregnant, under 18, diabetic, on medication that affects weight, or recovering from an eating disorder. Please ask a doctor or dietitian.' },
    ],
    next: ['protein-counter', 'goal-date-calculator', 'water-calculator'],
  },
  {
    slug: 'protein-counter', name: 'Ghar ka protein counter', tone: 'green',
    short: 'Tap what you ate today: dal, paneer, eggs, roti. See how far you are from your protein.',
    h1: 'Ghar ka protein counter',
    title: 'Protein counter for Indian food | Sandhu Fitness Center',
    description: 'Count the protein in dal, paneer, curd, eggs, roti, chana and soya chunks. Tap what you ate and see how much more you need today.',
    lead: 'Tap what you ate today. The bar fills up as you get closer to your target.',
    how: [
      'Your target is 1.6 g of protein per kg of body weight, which suits most people who lift.',
      'Protein values are averages for a normal home serving. Your katori may be bigger or your dal thinner, so treat the total as close, not exact.',
      'The count starts fresh each day and stays on this phone.',
    ],
    faq: [
      { q: 'Is roti a source of protein?', a: 'A little, about 3 g each. Four rotis give you around 12 g, which helps, but dal, dairy, soya or eggs have to do most of the work.' },
      { q: 'Can I eat all my protein in one meal?', a: 'You can, but spreading it over three or four meals is easier on your stomach and good for building muscle.' },
    ],
    next: ['calorie-calculator', 'water-calculator', 'one-rep-max-calculator'],
  },
  {
    slug: 'water-calculator', name: 'Water calculator', tone: 'blue',
    short: 'How many glasses a day, counting your workout and the Haryana summer.',
    h1: 'How much water should I drink?',
    title: 'Water intake calculator: glasses a day | Sandhu Fitness',
    description: 'Work out how much water to drink a day from your weight, workout time and the weather. Shown in litres and 250 ml glasses.',
    lead: 'Set your weight, your training and the weather. We turn it into glasses.',
    how: [
      'We start from 35 ml per kg of body weight, add 500 ml for each hour of training, and add another 500 ml on a hot day.',
      'This is a rule of thumb. Thirst and pale yellow urine are better signs than any number.',
      'Spread it through the day. Drinking several litres at once can be dangerous.',
    ],
    faq: [
      { q: 'Do chai and lassi count?', a: 'Yes. Chai, milk, lassi and nimbu pani all count towards your fluids. Watch the sugar if you are losing fat.' },
      { q: 'Is there anyone who should drink less?', a: 'People with kidney or heart disease are often told to limit fluids. Follow your doctor’s number, not this one.' },
    ],
    next: ['calorie-calculator', 'protein-counter', 'calories-burned-calculator'],
  },
  {
    slug: 'one-rep-max-calculator', name: 'One-rep max calculator', tone: 'red',
    short: 'Estimate the most you could lift once, and what to load for each kind of set.',
    h1: 'One-rep max calculator',
    title: 'One-rep max calculator in kg | Sandhu Fitness Center',
    description: 'Estimate your one-rep max in kg from a set you have already done, and get working weights for strength, size and warm-up sets.',
    lead: 'Enter a hard set you finished with good form. You get your estimated max without having to risk it.',
    how: [
      'This uses the Epley formula: weight × (1 + reps ÷ 30). A set of 5 at 60 kg gives an estimated max of 70 kg.',
      'It works best with 10 reps or fewer. Longer sets test stamina more than strength.',
      'Working weights are rounded to the nearest 2.5 kg, so you can load them with normal plates.',
    ],
    faq: [
      { q: 'Should I test my real max?', a: 'Only if you have trained for several months, are warmed up and have a spotter. The estimate is enough to plan training.' },
      { q: 'How often should I redo this?', a: 'Every four to six weeks, or whenever your usual sets start to feel easy.' },
    ],
    next: ['plate-calculator', 'rest-timer', 'protein-counter'],
  },
  {
    slug: 'plate-calculator', name: 'Plate calculator', tone: 'gold',
    short: 'Type a weight and see which plates go on each side of the bar.',
    h1: 'Barbell plate calculator',
    title: 'Barbell plate calculator in kg | Sandhu Fitness Center',
    description: 'Type your target weight and see which plates to load on each side of a 20 kg barbell. Quick, visual and made for the gym floor.',
    lead: 'For a standard 20 kg bar. The biggest plates go on first, closest to the collar.',
    how: [
      'We take away the 20 kg bar, halve what is left, and fill each side with the biggest plates that fit.',
      'Plates used are 25, 20, 15, 10, 5, 2.5 and 1.25 kg. If your weight cannot be made exactly, we show the closest one below it.',
    ],
    faq: [
      { q: 'Does the bar count in the total?', a: 'Yes. When someone says they squat 100 kg, that is the bar plus both sides: 20 + 40 + 40.' },
      { q: 'Why use collars?', a: 'They stop plates sliding when the bar tilts. Use them on every set except when you bench alone without a spotter.' },
    ],
    next: ['one-rep-max-calculator', 'rest-timer', 'calories-burned-calculator'],
  },
  {
    slug: 'calories-burned-calculator', name: 'Calories burned', tone: 'red',
    short: 'What an hour of lifting, skipping, cricket or khet ka kaam burns.',
    h1: 'Calories burned calculator',
    title: 'Calories burned calculator: gym, sport, work | Sandhu Fitness',
    description: 'Estimate the calories you burn lifting weights, walking, running, skipping, playing cricket or hockey, or working in the fields.',
    lead: 'Pick what you did and for how long. See the calories, and what that is in rotis.',
    how: [
      'Each activity has a MET value, which says how much harder it is than sitting still. Calories = MET × your weight in kg × hours.',
      'The result includes what you would have burned sitting down. Real numbers vary with effort, so read it as a rough guide.',
      'One medium roti without ghee is counted as 100 calories.',
    ],
    faq: [
      { q: 'Should I eat back what I burn?', a: 'Usually no. The calorie calculator already counts your gym days, so eating it back counts it twice.' },
      { q: 'Why does lifting burn less than running?', a: 'You rest between sets. Lifting earns its place by keeping and building muscle, which a run does not do as well.' },
    ],
    next: ['calorie-calculator', 'goal-date-calculator', 'water-calculator'],
  },
  {
    slug: 'rest-timer', name: 'Rest timer', tone: 'rubber',
    short: 'A big countdown between sets. It beeps, buzzes and counts your sets.',
    h1: 'Rest timer for the gym',
    title: 'Gym rest timer with set counter | Sandhu Fitness Center',
    description: 'A simple rest timer for between sets. Pick 60, 90, 120 or 180 seconds, get a beep and a buzz, and keep count of your sets.',
    lead: 'Finish a set, tap start, put the phone down. The screen stays on where your phone allows it.',
    how: [
      'Heavy sets of 1 to 5 reps: rest 2 to 3 minutes. Sets of 8 to 12: 60 to 90 seconds. Conditioning: 30 to 60 seconds.',
      'The set counter goes up each time a rest finishes. It resets when you tap reset.',
      'Turn your ringer on if you want to hear the beep.',
    ],
    faq: [
      { q: 'Is a shorter rest better for fat loss?', a: 'Not really. Short rests make you use lighter weights. Rest long enough to do the next set well.' },
    ],
    next: ['one-rep-max-calculator', 'plate-calculator', 'calories-burned-calculator'],
  },
  {
    slug: 'goal-date-calculator', name: 'Goal date calculator', tone: 'gold',
    short: 'Enter your target weight and get an honest date for reaching it.',
    h1: 'When will I reach my goal weight?',
    title: 'Goal weight date calculator | Sandhu Fitness Center',
    description: 'Enter your weight, your target and your pace to see the date you could reach it. Uses safe weekly rates for weight gain and fat loss.',
    lead: 'Shaadi, trials or summer: see if the date is realistic before you promise it to anyone.',
    how: [
      'For losing, a steady pace is 0.5% of your body weight a week and a fast one is 1%. For gaining, it is 0.25 kg or 0.5 kg a week.',
      'Weight never moves in a straight line. Festivals, travel and illness all cost a week or two, so add some slack.',
      'We do not give a date for targets below a healthy weight for your height.',
    ],
    faq: [
      { q: 'Can I go faster than 1% a week?', a: 'You can, but you lose more muscle and the weight tends to come back. Very fast plans need a doctor watching.' },
      { q: 'What if I miss a few weeks?', a: 'Come back and enter your new weight. The date moves, the plan does not change.' },
    ],
    next: ['calorie-calculator', 'bmi-calculator', 'protein-counter'],
  },
];

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug)!;
