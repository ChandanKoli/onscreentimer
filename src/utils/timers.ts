export interface TimerUseCase {
	title: string;
	detail: string;
}

export interface TimerFAQ {
	question: string;
	answer: string;
}

export interface TimerPreset {
	slug: string;
	minutes: number;
	seconds: number;
	title: string;
	metaDescription: string;
	overview: [string, string];
	useCases: TimerUseCase[];
	setupNotes: string[];
	relatedGuideSlugs: string[];
	relatedDurations: string[];
	faqs: [TimerFAQ, TimerFAQ, TimerFAQ];
}

export const PRESET_TIMER_MINUTES = [
	1, 2, 3, 4, 5, 7, 8, 10, 12, 15, 18, 20, 25, 30, 40, 45, 50, 60, 90, 120,
] as const;

export type PresetMinute = (typeof PRESET_TIMER_MINUTES)[number];

interface PresetDetail {
	title?: string;
	metaDescription: string;
	overview: [string, string];
	useCases: TimerUseCase[];
	setupNotes: string[];
	relatedGuideSlugs: string[];
	relatedDurations: string[];
	faqs: [TimerFAQ, TimerFAQ, TimerFAQ];
}

const PRESET_DETAILS: Record<PresetMinute, PresetDetail> = {
	1: {
		metaDescription: 'Free 1 minute (60 second) online countdown timer for planks, quick breathing resets, lightning pitches, and short kitchen checks directly in your browser.',
		overview: [
			'A 1 minute (60 second) countdown timer is built for crisp, single-minute commitments where counting in your head distracts from the activity itself.',
			'Press Start—or tap the Spacebar when the input box is unfocused—to run a clean 60-second countdown, with optional sound alerts when the timer reaches 00:00.',
		],
		useCases: [
			{
				title: 'Isometric holds & mobility drills',
				detail: 'Time 60-second planks, wall sits, or shoulder stretches without craning your neck to count seconds.',
			},
			{
				title: 'Elevator pitches & speed drills',
				detail: 'Practice delivering a crisp introduction, standup update, or classroom icebreaker within a strict 60-second cap.',
			},
			{
				title: 'One-minute box breathing reset',
				detail: 'Fit three to four slow 4-4-4-4 breathing cycles between meetings to clear residual tension before your next call.',
			},
			{
				title: 'Quick kitchen & tea checks',
				detail: 'Time short second tea infusions, flash-searing steps, or microwave rests accurately.',
			},
		],
		setupNotes: [
			'Enable the speaker button in the top header before pressing Start if you plan to close your eyes during a 60-second breathing reset.',
			'Switch SIZE to Big or Full and STYLE to Digital when timing planks or floor stretches so seconds stay readable from a yoga mat.',
			'After 00:00 finishes, click Reset (or press Space after Reset) to re-arm 01:00 immediately for repeat rounds.',
		],
		relatedGuideSlugs: ['short-breathing-and-mental-resets', 'interval-training-and-circuit-timing'],
		relatedDurations: ['2-minutes', '3-minutes', '5-minutes'],
		faqs: [
			{
				question: 'How many breathing cycles fit inside a 1 minute timer?',
				answer: 'At a standard 4-second inhale, 4-second hold, 4-second exhale, and 4-second pause (16 seconds per cycle), a 1 minute countdown holds three complete cycles plus a steady final exhale.',
			},
			{
				question: 'How can I make the 60 second countdown visible across a room?',
				answer: 'Select STYLE → Digital and SIZE → Full in the lower toolbar. Non-essential navigation hides automatically, enlarging the countdown digits across your viewport.',
			},
			{
				question: 'How quickly can I restart another 1 minute round?',
				answer: 'When the countdown ends or is paused, press Reset to restore 01:00 immediately, then press Start or Spacebar to run the next minute.',
			},
		],
	},
	2: {
		metaDescription: 'Free 2 minute online timer for daily standups, toothbrushing, two-minute task starts, strength rest intervals, and calm breathing breaks.',
		overview: [
			'A 2 minute timer strikes an effective balance between urgency and calm: short enough to stay effortless, yet long enough to complete a meaningful micro-action.',
			'Use it as a visible pacing clock for daily team updates, two-minute anti-procrastination starts, or steady rest periods between gym sets.',
		],
		useCases: [
			{
				title: 'Two-minute rule & task inertia breakers',
				detail: 'Commit two minutes to opening a difficult file or filing a small errand—short enough that resistance rarely pushes back.',
			},
			{
				title: 'Daily standups & speaking turns',
				detail: 'Keep individual status updates focused under two minutes so ten-person standups stay crisp and predictable.',
			},
			{
				title: 'Strength-training rest intervals',
				detail: 'Time 120 seconds between moderate compound sets so recovery stays consistent instead of drifting into five-minute phone checks.',
			},
			{
				title: 'Thorough toothbrushing & cold exposure',
				detail: 'Run a clear two-minute visual timer for dentist-recommended brushing or timed cold-shower cooldowns.',
			},
		],
		setupNotes: [
			'For shared team standups, open Full mode on a shared screen so every speaker sees remaining turn time at a glance.',
			'Remember that audio chimes are muted on first visit; toggle the top-right speaker icon once if you want an audible cue at 00:00.',
			'Pair with the Mini To-do panel when clearing quick two-minute errands so each small win checks off cleanly.',
		],
		relatedGuideSlugs: ['short-breathing-and-mental-resets', 'interval-training-and-circuit-timing'],
		relatedDurations: ['1-minute', '3-minutes', '4-minutes'],
		faqs: [
			{
				question: 'What is the best way to use a 2 minute timer for strength training?',
				answer: 'Set SIZE to Big or Full, unmute sound if desired, and hit Start as soon as you finish a set. Reset restores 02:00 with a single click for the next set.',
			},
			{
				question: 'Can I track multiple two-minute speaker turns back to back?',
				answer: 'Yes. When one turn finishes, press Reset to jump straight back to 02:00 and press Spacebar to begin the next speaker.',
			},
			{
				question: 'Why does the timer mute completion sound by default?',
				answer: 'Sound starts muted so opening a timer in a quiet office, classroom, or library never causes surprises. Click the speaker icon in the header anytime to enable the chime.',
			},
		],
	},
	3: {
		metaDescription: 'Free 3 minute online countdown timer for soft-boiled eggs, pour-over coffee, boxing or sparring rounds, debate rebuttals, and quick resets.',
		overview: [
			'Three minutes is a classic interval across kitchens, gyms, and classrooms—long enough for full coffee extraction or a three-minute round, short enough to hold full intensity.',
			'On Screen Timer loads pre-configured to 03:00 so you can launch immediately with one click or Spacebar tap.',
		],
		useCases: [
			{
				title: 'Boxing, shadowboxing & conditioning rounds',
				detail: 'Run classic 3-minute combat sports rounds or heavy-bag intervals with crisp second-by-second visibility.',
			},
			{
				title: 'Coffee steeping, tea & soft-boiled eggs',
				detail: 'Time instant noodles, ramen, French press blooms, or soft-boiled egg stages accurately without checking a phone.',
			},
			{
				title: 'Debate speeches & timed classroom drills',
				detail: 'Keep three-minute rebuttals, flashcards, or mental arithmetic sprints fair and consistent for every participant.',
			},
			{
				title: 'Three-minute desk & inbox reset',
				detail: 'Spend exactly 180 seconds tidying stray cups, closing stale browser tabs, and setting up your next task cleanly.',
			},
		],
		setupNotes: [
			'Need multi-stage cooking cues? Check Settings → Cooking Presets for built-in Perfect Egg and Instant Noodles sequences.',
			'In Modern or Digital style, remaining seconds stay crisp from across a kitchen counter when SIZE is set to Big or Full.',
			'If you need to pause mid-round, Spacebar pauses and resumes without losing your remaining seconds.',
		],
		relatedGuideSlugs: ['short-breathing-and-mental-resets', 'interval-training-and-circuit-timing'],
		relatedDurations: ['2-minutes', '4-minutes', '5-minutes'],
		faqs: [
			{
				question: 'Are there built-in 3 minute cooking presets in On Screen Timer?',
				answer: 'Yes. Open the Settings drawer from the top-right menu and expand Cooking Presets to find multi-phase timers like Instant Noodles (2m boil + 3m cook) and Perfect Egg.',
			},
			{
				question: 'Can I pause a 3 minute round if someone interrupts me?',
				answer: 'Yes. Press Pause or tap Spacebar (when not focused inside an input field) to freeze the countdown and resume cleanly when ready.',
			},
			{
				question: 'Does refreshing the browser wipe my active 3 minute timer?',
				answer: 'On Screen Timer persists supported session state in localStorage, so refreshing the tab preserves your active countdown and preferences locally.',
			},
		],
	},
	4: {
		metaDescription: 'Free 4 minute online timer ideal for Tabata HIIT workouts (8 rounds of 20s/10s), French press coffee extraction, and focused breathing resets.',
		overview: [
			'A 4 minute timer is the exact standard length for Tabata high-intensity interval training (8 intervals of 20 seconds work and 10 seconds rest) as well as classic French press coffee brewing.',
			'Instead of setting up noisy multi-timer apps, a clean 04:00 countdown keeps minute and 30-second cues unambiguous in Full mode.',
		],
		useCases: [
			{
				title: 'Tabata 4-minute HIIT circuits',
				detail: 'Follow 20s work / 10s rest blocks straight down the clock at each :40, :30, :10, and :00 mark for eight total rounds.',
			},
			{
				title: 'French press coffee extraction',
				detail: 'Brew consistently without bitter over-extraction by plunging right as 04:00 finishes.',
			},
			{
				title: '15-cycle box breathing session',
				detail: 'Complete roughly fifteen slow 16-second breathing cycles to bring heart rate and focus back to baseline after tense calls.',
			},
			{
				title: 'Vocal or instrument warm-ups',
				detail: 'Keep scales, rudiments, or posture warm-ups bounded to four deliberate minutes before starting repertoire practice.',
			},
		],
		setupNotes: [
			'For Tabata circuits, switch STYLE → Digital and SIZE → Full so you can catch every :30 and :00 transition mid-burpee or kettlebell swing.',
			'Adjust volume smoothly via the Settings drawer slider if you train alongside background music.',
			'Check Settings → Cooking Presets → Boil Milk if you want a structured 4m warm-up + 2m watch-closely sequence.',
		],
		relatedGuideSlugs: ['interval-training-and-circuit-timing', 'short-breathing-and-mental-resets'],
		relatedDurations: ['3-minutes', '5-minutes', '7-minutes'],
		faqs: [
			{
				question: 'How do I pace Tabata intervals on a single 4 minute timer?',
				answer: 'Start at 04:00 and work hard on the top and bottom of each minute—pushing from :00 to :40 (rest to :30) and again from :30 to :10 (rest to :00). That produces eight clean 20s/10s rounds.',
			},
			{
				question: 'Why use a browser timer instead of a dedicated workout app?',
				answer: 'A browser timer opens instantly with zero account prompts, scales cleanly onto a laptop or TV screen across the room, and leaves no tracking clutter.',
			},
			{
				question: 'Can I switch to Analog display style for a 4 minute timer?',
				answer: 'Yes. Open STYLE → Analog to view a sweep clock dial paired with a crisp numerical readout underneath.',
			},
		],
	},
	5: {
		metaDescription: 'Free 5 minute online countdown timer for Pomodoro breaks, anti-procrastination 5-minute starts, eye-strain rests, and short timed classroom transitions.',
		overview: [
			'Five minutes is the cornerstone duration for short restorative breaks between work sprints, quick task starts when motivation feels stuck, and crisp classroom or meeting transitions.',
			'Launching straight into a pre-set 05:00 countdown prevents short rests from silently turning into twenty-minute distraction spirals.',
		],
		useCases: [
			{
				title: 'Pomodoro 5-minute restorative break',
				detail: 'Step away from your screen, hydrate, and rest your eyes after a 25-minute sprint without worrying about coming back late.',
			},
			{
				title: 'The 5-minute anti-procrastination rule',
				detail: 'Promise yourself just five minutes on an avoided chore; once inertia breaks, finishing becomes far easier.',
			},
			{
				title: 'Timed Q&A or meeting buffer',
				detail: 'Cap the final five minutes of a meeting for next-step owners and action items before everyone disconnects.',
			},
			{
				title: 'Classroom & workshop transitions',
				detail: 'Display a Big or Full-mode 5-minute clock on a projector so groups wrap up discussion and return to seats on time.',
			},
		],
		setupNotes: [
			'Avoid scrolling news feeds during a 5-minute break; step away from the desk and enable the header chime so you hear when 00:00 hits.',
			'Running a full 25/5/25/5 hour? Open Settings → Study Block Presets and choose Learn → Recall → Solve → Review.',
			'Minimize the Mini To-do panel on the left whenever you want a pure break screen with zero pending tasks staring at you.',
		],
		relatedGuideSlugs: ['5-minute-reset-breaks', 'pomodoro-25-minute-sprint-workflow'],
		relatedDurations: ['25-minutes', '10-minutes', '15-minutes'],
		faqs: [
			{
				question: 'Does a 5 minute timer automatically switch back to a 25 minute work block?',
				answer: 'Single preset timer pages run one clean 5-minute countdown. If you want sequential automatic transitions (25m / 5m / 25m / 5m), pick the Learn → Recall → Solve → Review preset inside Settings.',
			},
			{
				question: 'How do I make a 5 minute break actually refreshing?',
				answer: 'Look out a window at distant objects, stand up, stretch, or grab water instead of scrolling social media on your phone.',
			},
			{
				question: 'Can I hide the To-do list during a 5 minute break?',
				answer: 'Yes. Click the minimize arrow on the To-do panel (or switch SIZE to Full) to hide tasks temporarily without deleting anything.',
			},
		],
	},
	7: {
		metaDescription: 'Free 7 minute online timer for scientific 7-minute bodyweight circuits, medium-boiled eggs, morning planning sprints, and calm breathing breaks.',
		overview: [
			'A 7 minute timer fits the classic 12-station high-intensity bodyweight circuit as well as quick morning planning rituals before opening your inbox.',
			'With clean minute boundaries from 07:00 down to 00:00, tracking seven sequential movements or short sub-tasks requires zero extra equipment.',
		],
		useCases: [
			{
				title: '7-minute bodyweight workout',
				detail: 'Run seven 1-minute stations (or twelve 30s work / 5s transition exercises) with clear large digits across your living room.',
			},
			{
				title: 'Jammy / medium-boiled eggs',
				detail: 'Drop eggs into simmering water and pull them promptly at 7 minutes for custard-soft yolks.',
			},
			{
				title: 'Morning priority triage',
				detail: 'Spend seven focused minutes writing your top three deliverables into the Mini To-do before opening chat or email.',
			},
			{
				title: 'Short mindfulness & decompression',
				detail: 'Seven quiet minutes between morning and afternoon blocks gives enough room to unplug without feeling rushed.',
			},
		],
		setupNotes: [
			'Set SIZE to Full and STYLE to Digital when using this timer across a workout mat so every 30-second mark stands out clearly.',
			'For multi-stage egg timing from gooey to hard-boiled, check Settings → Cooking Presets → Perfect Egg.',
			'Add three starter tasks into Mini To-do during a morning 7-minute plan so they are immediately ready when you switch to a 25- or 50-minute block.',
		],
		relatedGuideSlugs: ['interval-training-and-circuit-timing'],
		relatedDurations: ['4-minutes', '8-minutes', '12-minutes'],
		faqs: [
			{
				question: 'Why is 7 minutes popular for quick bodyweight workouts?',
				answer: 'Seven minutes covers roughly 12 thirty-second bodyweight exercises with brief 5-second transitions—enough to elevate heart rate when short on time.',
			},
			{
				question: 'How do I adjust the alarm volume for a 7 minute kitchen or workout timer?',
				answer: 'Unmute the speaker button in the header, then open the Settings menu (top-right icon) and expand Sound to drag the volume slider.',
			},
			{
				question: 'Can I switch directly to another duration without returning to the home page?',
				answer: 'Yes. Type any new duration (such as 10 or 15m) into the timer input box next to Start and submit.',
			},
		],
	},
	8: {
		metaDescription: 'Free 8 minute online countdown timer for pasta al dente boiling, short strength supersets, reading warmups, and focused daily planning.',
		overview: [
			'Eight minutes sits right at the sweet spot for common al dente pasta cook times, paired exercise supersets, and concise morning review check-ins.',
			'Loading 08:00 directly lets you start counting in a single click while keeping tasks or presets tucked out of the way.',
		],
		useCases: [
			{
				title: 'Al dente pasta & stovetop timing',
				detail: 'Many dried spaghetti, penne, and fusilli packages specify an 8-minute rolling boil for firm al dente texture.',
			},
			{
				title: '8-minute core or superset finisher',
				detail: 'Time four 2-minute rounds of alternating push/pull or core movements at the end of a workout.',
			},
			{
				title: 'Pre-work reading warmup',
				detail: 'Read eight uninterrupted minutes of background documentation or notes before opening an editor or meeting.',
			},
			{
				title: 'Daily calendar & task audit',
				detail: 'Review today’s schedule, clear completed tasks, and queue tomorrow’s priorities in eight tidy minutes.',
			},
		],
		setupNotes: [
			'Cooking pasta from cold-to-boil? Open Settings → Cooking Presets → Pasta for a 5m Boil Water + 10m Cook Pasta sequence, or run 08:00 once water boils.',
			'If your kitchen is noisy, verify sound is unmuted and raise the Sound slider in Settings before walking away from your screen.',
			'Use Mini To-do during a planning sprint to organize pending tasks for your upcoming deep-work block.',
		],
		relatedGuideSlugs: ['interval-training-and-circuit-timing', 'eliminating-multitasking-context-switches'],
		relatedDurations: ['7-minutes', '10-minutes', '12-minutes'],
		faqs: [
			{
				question: 'Can I adjust the timer to 8 minutes 30 seconds if my pasta box recommends 8.5 minutes?',
				answer: 'Yes. Type 08:30 or 8m 30s into the input box beside Start and press Enter to set an exact 8:30 countdown.',
			},
			{
				question: 'Does the timer keep counting accurately if I switch tabs briefly?',
				answer: 'Yes. On Screen Timer calculates remaining time against a target timestamp rather than naive tick increments, preventing drift when backgrounded.',
			},
			{
				question: 'Can I turn on dark mode for evening kitchen or desk use?',
				answer: 'Click the circular moon/sun button in the top-right header to toggle between calm light mode and dark mode.',
			},
		],
	},
	10: {
		metaDescription: 'Free 10 minute online timer for batch inbox sweeps, presentation rehearsal segments, quick study drills, tea breaks, and focused micro-sprints.',
		overview: [
			'Ten minutes is long enough to clear a batch of small administrative chores or rehearse a presentation section, yet short enough to fit neatly between scheduled calls.',
			'Using a bounded 10-minute container keeps routine tasks like Slack replies and email triage from bleeding across the rest of your workday.',
		],
		useCases: [
			{
				title: 'Batch email & chat triage',
				detail: 'Quarantine quick replies, approvals, and calendar updates into two dedicated 10-minute windows instead of checking constantly.',
			},
			{
				title: 'Presentation & lecture rehearsal',
				detail: 'Time a 10-minute talk segment or Q&A drill to tighten pacing and trim meandering slides.',
			},
			{
				title: 'Vocabulary & flashcard sprint',
				detail: 'Run a concentrated 10-minute spaced-repetition pass with zero distractions before closing your study app.',
			},
			{
				title: 'Brisk afternoon walk or rest',
				detail: 'Step away for a clean ten-minute walk or coffee break and return promptly when the timer hits zero.',
			},
		],
		setupNotes: [
			'Keep chat tabs closed during focus blocks and bookmark /timer/10-minutes/ specifically for scheduled 11:30 AM and 4:00 PM message sweeps.',
			'Pair with Mini To-do to knock out 3–4 small errands in one go while tracking how long each takes.',
			'Minimize the To-do panel or use Big mode when rehearsing slides so your gaze stays anchored to pacing.',
		],
		relatedGuideSlugs: ['eliminating-multitasking-context-switches', '5-minute-reset-breaks'],
		relatedDurations: ['5-minutes', '12-minutes', '15-minutes'],
		faqs: [
			{
				question: 'How does a 10 minute timer help reduce multitasking?',
				answer: 'Instead of answering messages intermittently all morning, dedicating one explicit 10-minute batch window lets you leave notifications closed during deeper work blocks.',
			},
			{
				question: 'Can I track individual errands inside a 10 minute sprint?',
				answer: 'Yes. Add each small errand in the Mini To-do panel on the left, start the timer, and check each off as you finish—their elapsed times save automatically.',
			},
			{
				question: 'Does 10 minutes fit well between meetings?',
				answer: 'Yes. Ten minutes gives enough margin to jot down notes from the previous meeting, stand up for water, and prepare for the next call.',
			},
		],
	},
	12: {
		metaDescription: 'Free 12 minute online timer for Cooper fitness tests, conditioning AMRAPs, rapid code reviews, lightning talk practice, and short stretching routines.',
		overview: [
			'Twelve minutes is a classic fitness and pacing benchmark—best known for the 12-minute Cooper run/treadmill test and 12-minute AMRAP conditioning blocks—while also working cleanly for crisp technical reviews.',
			'At 12:00, every three minutes marks an intuitive quarter-way checkpoint (`09:00`, `06:00`, `03:00`, `00:00`).',
		],
		useCases: [
			{
				title: '12-minute Cooper test & conditioning AMRAPs',
				detail: 'Measure steady aerobic output or complete as many quality circuit rounds as possible inside 12 minutes.',
			},
			{
				title: 'Quarter-hour-minus-buffer lightning talks',
				detail: 'Practice a 10-minute keynote with two built-in minutes for transitions or audience questions.',
			},
			{
				title: 'Focused pull-request or document review',
				detail: 'Read carefully through a colleague’s diff or short draft without getting pulled into unscheduled refactoring.',
			},
			{
				title: 'Full-body mobility flow',
				detail: 'Give yourself four 3-minute stretches (hips, hamstrings, thoracic spine, shoulders) to undo hours of desk sitting.',
			},
		],
		setupNotes: [
			'For 12-minute AMRAP circuits where you also want round-by-round split times, try switching MODE to Stopwatch and tapping Lap each round.',
			'Use Modern or Digital style in Full mode on a tablet or laptop across the room for effortless pacing checks.',
			'Add a single review item to Mini To-do before starting so your task log captures the block.',
		],
		relatedGuideSlugs: ['interval-training-and-circuit-timing'],
		relatedDurations: ['10-minutes', '15-minutes', '20-minutes'],
		faqs: [
			{
				question: 'What checkpoints work well inside a 12 minute conditioning timer?',
				answer: 'Check your pace every three minutes—09:00, 06:00, and 03:00 remaining split 12 minutes into four clean quarters.',
			},
			{
				question: 'Should I use Timer or Stopwatch for multi-round workouts?',
				answer: 'Use the 12 minute Timer when chasing a fixed time cap (EMOM or AMRAP). Switch MODE to Stopwatch if you have a fixed number of rounds and want per-round Lap splits.',
			},
			{
				question: 'Will pausing the 12 minute timer pause my active Current Task timer too?',
				answer: 'Yes. Pausing the main Timer freezes active Current Task elapsed tracking at the exact same moment so task logs stay accurate.',
			},
		],
	},
	15: {
		metaDescription: 'Free 15 minute online countdown timer for quarter-hour standups, Pomodoro long breaks, active recall quizzes, and short reading blocks.',
		overview: [
			'Fifteen minutes is one quarter of an hour—long enough for meaningful reading, a full team sync, or genuine cognitive recovery after four Pomodoro sprints.',
			'Whether you need a sharp cap for a daily meeting or a structured study break, 15:00 keeps pacing clear without crowding your calendar.',
		],
		useCases: [
			{
				title: 'Pomodoro long recovery break',
				detail: 'Take a complete 15-minute reset after finishing four 25-minute sprints—step outdoors, snack, and rest your eyes.',
			},
			{
				title: 'Hard-capped 15-minute team standup',
				detail: 'Keep morning syncs brisk and focused on blockers rather than sliding into 40-minute tangents.',
			},
			{
				title: 'Focused reading or recall drill',
				detail: 'Read 10–15 pages deeply or close your notebook and write down everything you recall from today’s lecture.',
			},
			{
				title: 'Baking checks & kitchen prep',
				detail: 'Time dough rests, preheating checks, or mid-bake tray rotations reliably while doing other cleanup.',
			},
		],
		setupNotes: [
			'In a shared team sync, open SIZE → Full on the meeting monitor so everyone naturally wraps up before 00:00.',
			'Pair a 45-minute study session with a 15-minute timer break to create an effortless 60-minute study cycle.',
			'Toggle dark mode in the header if sharing a screen in a dimly lit room or evening study setup.',
		],
		relatedGuideSlugs: ['45-minute-study-sessions', 'pomodoro-25-minute-sprint-workflow'],
		relatedDurations: ['10-minutes', '20-minutes', '45-minutes'],
		faqs: [
			{
				question: 'When should I take a 15 minute break instead of a 5 minute break?',
				answer: 'A 15 minute break works best after 90 to 120 minutes of focused sprints (such as three or four 25-minute blocks) or immediately after finishing a 45-minute study session.',
			},
			{
				question: 'How do I keep a 15 minute meeting from running long?',
				answer: 'Share or display the timer in Big or Full mode right at the start of the call and leave the last 2–3 minutes explicitly for action items.',
			},
			{
				question: 'Can I change display style from Modern to Analog on this page?',
				answer: 'Yes. Use the STYLE dropdown below the timer to switch freely between Modern, Digital, and Analog at any time.',
			},
		],
	},
	18: {
		metaDescription: 'Free 18 minute online timer tailored for TED-style keynote rehearsals, focused writing warmups, brisk micro-naps, and structured recall sprints.',
		overview: [
			'Eighteen minutes is famously the maximum length of a classic TED-style talk—long enough to develop one core narrative thoroughly without losing audience attention.',
			'Beyond speaking rehearsals, 18:00 also works neatly for brisk afternoon rest intervals (just under deep-sleep inertia) or compact study drills.',
		],
		useCases: [
			{
				title: 'TED-style keynote rehearsal',
				detail: 'Rehearse your talk from opening hook to closing takeaway against an authentic 18-minute ceiling.',
			},
			{
				title: 'Grogginess-free power rest',
				detail: 'Set 18 minutes (allowing a few minutes to settle) for a refreshing midday rest that stops before deep-sleep inertia.',
			},
			{
				title: 'Timed analytical essay outline',
				detail: 'Draft an argument structure, thesis, and supporting evidence under deliberate 18-minute pressure.',
			},
			{
				title: 'Quick language immersion burst',
				detail: 'Listen to a foreign-language podcast segment and write a brief summary without switching into translation habits.',
			},
		],
		setupNotes: [
			'When rehearsing a talk, switch SIZE → Big or Full and place the laptop near your speaking sightline so you spot `05:00` and `02:00` remaining smoothly.',
			'Note your section timestamps (`12:00`, `06:00`, `02:00`) on your index cards so you know immediately if the intro ran slow.',
			'If using 18 minutes for a midday rest, enable the header speaker toggle beforehand and verify device volume is comfortable.',
		],
		relatedGuideSlugs: ['45-minute-study-sessions', 'short-breathing-and-mental-resets'],
		relatedDurations: ['15-minutes', '20-minutes', '25-minutes'],
		faqs: [
			{
				question: 'Why is 18 minutes used for keynote talks?',
				answer: 'Eighteen minutes is brief enough to maintain high audience focus and discipline speakers to stay on one clear narrative, yet long enough to explore real evidence and examples.',
			},
			{
				question: 'How does an 18 minute timer differ from a 20 minute power nap timer?',
				answer: 'Eighteen minutes leaves a crisp two-minute buffer compared to twenty minutes, helping many people wake up alert before entering deeper sleep stages.',
			},
			{
				question: 'Can I log how many rehearsal takes I completed?',
				answer: 'Add each take as a row in the Mini To-do panel (e.g., "Run-through #1", "Run-through #2") and check them off after each run.',
			},
		],
	},
	20: {
		metaDescription: 'Free 20 minute online countdown timer for power naps, restorative deep-work recovery, short study sprints, conditioning workouts, and oven checks.',
		overview: [
			'Twenty minutes is one of the most versatile timer blocks: short enough to slot cleanly between tasks, yet long enough for a restorative power nap, a steady conditioning circuit, or a focused chapter review.',
			'Starting at 20:00 gives clear 5-minute pacing landmarks (`15:00`, `10:00`, `05:00`) without requiring mental overhead.',
		],
		useCases: [
			{
				title: 'Power nap & NSDR recovery window',
				detail: 'Rest for 20 minutes after intense morning work or a 90-minute deep-work block without slipping into groggy sleep inertia.',
			},
			{
				title: '20-minute mobility or cardio session',
				detail: 'Complete a steady rowing, cycling, or core conditioning block with one clear finish line.',
			},
			{
				title: 'Fast study or reading sprint',
				detail: 'Read one academic article or solve a compact problem set cleanly without losing energy halfway through.',
			},
			{
				title: 'Roasting, baking & kitchen prep',
				detail: 'Track 20-minute oven checks, bread proofing stages, or simmering reductions reliably.',
			},
		],
		setupNotes: [
			'Using 20 minutes for a nap or eye rest? Enable sound in the header, test the volume slider in Settings, and keep your device awake or speakers unmuted.',
			'After a 90-minute deep-work block, bookmark /timer/20-minutes/ as your dedicated screen-free recovery break.',
			'Pair with Mini To-do when tackling a quick 20-minute household or admin cleanup sprint.',
		],
		relatedGuideSlugs: ['90-minute-deep-work-blocks', 'interval-training-and-circuit-timing'],
		relatedDurations: ['15-minutes', '25-minutes', '90-minutes'],
		faqs: [
			{
				question: 'Why is 20 minutes recommended for breaks after 90-minute deep work?',
				answer: 'After a demanding 90-minute session, a 5-minute pause rarely clears mental fatigue. Twenty minutes gives enough time to step outside, hydrate, and reset executive attention.',
			},
			{
				question: 'Does the completion chime keep ringing loudly if I use a 20 minute timer for a nap?',
				answer: 'On Screen Timer plays a smooth, calm completion tone (when unmuted) rather than an aggressive klaxon. Test the volume in Settings before resting.',
			},
			{
				question: 'Can I switch the clock to dark theme before resting?',
				answer: 'Yes. Click the circular theme toggle in the top header to switch immediately to low-glare dark mode.',
			},
		],
	},
	25: {
		metaDescription: 'Free 25 minute online Pomodoro timer with built-in task tracking, Full mode display, and optional Study Block Presets directly in your browser.',
		overview: [
			'The 25 minute timer is the classic Pomodoro work sprint—long enough to make concrete headway on writing, coding, or homework, yet short enough that ignoring chat and phone pings stays realistic.',
			'Pair the 25:00 countdown with a single clear deliverable inside the Mini To-do panel so your session measures both block pacing and task completion.',
		],
		useCases: [
			{
				title: 'Pomodoro single-task work sprints',
				detail: 'Isolate one bounded task—drafting a section, fixing one bug, or grading a stack—until the 25-minute countdown ends.',
			},
			{
				title: 'Overcoming large-project overwhelm',
				detail: 'Break intimidating assignments into digestible 25-minute pushes followed by intentional 5-minute resets.',
			},
			{
				title: 'Active learning & problem sets',
				detail: 'Complete four to eight homework problems per sprint, then check mistakes during a short pause.',
			},
			{
				title: 'Contained admin or inbox clearing',
				detail: 'Keep bookkeeping, expense reports, and routine correspondence strictly inside one 25-minute boundary.',
			},
		],
		setupNotes: [
			'Write one specific task in Mini To-do before clicking Start so it promotes automatically to the Current Task bar.',
			'When 25:00 ends, take a genuine screen-free 5-minute break rather than immediately launching another sprint or checking feeds.',
			'Want a 1-hour sequence with breaks built in? Open Settings → Study Block Presets → Learn → Recall → Solve → Review (25 / 5 / 25 / 5).',
		],
		relatedGuideSlugs: ['pomodoro-25-minute-sprint-workflow', '5-minute-reset-breaks'],
		relatedDurations: ['5-minutes', '15-minutes', '50-minutes'],
		faqs: [
			{
				question: 'Does this 25 minute timer automatically start a 5 minute break afterward?',
				answer: 'Not on the standalone 25-minute page—it completes cleanly at 00:00 so you stay in control. For automated transitions (25m / 5m / 25m / 5m), select the Learn → Recall → Solve → Review preset inside Settings.',
			},
			{
				question: 'What kind of tasks fit best into a 25 minute sprint?',
				answer: 'Specific, verifiable deliverables like "Draft 400 words of Section 2" or "Solve problems 1–6" work far better than vague goals like "Work on report."',
			},
			{
				question: 'When should I move from 25 minute sprints to 50 or 90 minute blocks?',
				answer: 'If your work takes 10–15 minutes just to load context (such as complex debugging or synthesis), a 25-minute cutoff can break flow early. Try 50 or 90 minutes instead.',
			},
		],
	},
	30: {
		metaDescription: 'Free 30 minute online countdown timer for half-hour focus blocks, practice sessions, music drills, and Learn → Solve study pacing.',
		overview: [
			'Thirty minutes is one of the cleanest universal time blocks: half an hour fits comfortably between meetings, maps cleanly to daily workout or music routines, and gives more breathing room than 25 minutes without feeling heavy.',
			'Use Mini To-do to list two or three concrete steps for your half hour so progress stays visible from start to finish.',
		],
		useCases: [
			{
				title: 'Half-hour single-task execution blocks',
				detail: 'Draft proposals, review pull requests, or finish a compact deliverable cleanly in the 30 minutes between calls.',
			},
			{
				title: 'Instrument, language, or skill practice',
				detail: 'Split 30 minutes into 10 minutes of fundamentals and 20 minutes of focused repertoire or conversation drills.',
			},
			{
				title: '30-minute workout or indoor ride',
				detail: 'Display a clear countdown in Big or Full mode for steady-state cardio, mobility, or strength sessions.',
			},
			{
				title: 'Half of a Learn → Solve hour',
				detail: 'Spend 30 minutes absorbing new concepts followed by 30 minutes solving problems without peeking at notes.',
			},
		],
		setupNotes: [
			'Check Settings → Study Block Presets → Learn → Solve if you want an automatic 30m Learn + 30m Solve hour.',
			'Press Spacebar to pause or resume if a quick interruption occurs; Press Stop only when ending the session and recording completed Current Tasks.',
			'Keep two tasks max in Current Task view—or stick to one active task at a time to eliminate context-switching drag.',
		],
		relatedGuideSlugs: ['eliminating-multitasking-context-switches', '45-minute-study-sessions'],
		relatedDurations: ['15-minutes', '45-minutes', '60-minutes'],
		faqs: [
			{
				question: 'How does a 30 minute timer compare to a 25 minute Pomodoro sprint?',
				answer: 'Thirty minutes provides five extra minutes for ramp-up and clean wrap-up notes while aligning effortlessly with half-hour calendar slots.',
			},
			{
				question: 'Can I track multiple sub-tasks inside a single 30 minute timer?',
				answer: 'Yes. Add several pending items in Mini To-do, mark each complete with the checkmark as you finish, and the next pending task automatically steps into the Current Task bar.',
			},
			{
				question: 'How do I run a 30 minute Learn followed by 30 minute Solve sequence?',
				answer: 'Open the top-right Settings menu, expand Study Block Presets, and choose Learn → Solve (30m / 30m).',
			},
		],
	},
	40: {
		metaDescription: 'Free 40 minute online countdown timer for class-length study blocks, timed test sections, 40/20 work cycles, and focused writing drafts.',
		overview: [
			'Forty minutes matches many school class periods and standardized test sections, making it ideal for students practicing exam pacing as well as writers who want longer uninterrupted flow than 25 minutes.',
			'Paired with a 20-minute break or review window, a 40-minute block creates a balanced 60-minute rhythm.',
		],
		useCases: [
			{
				title: 'Timed exam section simulation',
				detail: 'Practice 40-minute reading, quantitative, or essay sections under genuine time visibility before test day.',
			},
			{
				title: '40/20 extended focus-and-recovery rhythm',
				detail: 'Work steadily for 40 minutes on demanding tasks, then recover thoroughly for 20 minutes to complete a crisp hour.',
			},
			{
				title: 'First-draft writing sprints',
				detail: 'Push past early hesitation and draft a full article outline or 800-word section before editing.',
			},
			{
				title: 'Classroom activity & seminar pacing',
				detail: 'Project a Full-mode 40-minute clock during lab exercises or timed in-class essays.',
			},
		],
		setupNotes: [
			'For 2-hour mock exams, use 40-minute checkpoints (120 → 80 → 40 → 0) to keep pacing evenly distributed across three sections.',
			'Switch SIZE to Full during timed practice tests so tasks and navigation links stay hidden from view.',
			'Check your computer sleep settings before starting a 40-minute hands-off writing or reading session.',
		],
		relatedGuideSlugs: ['120-minute-exam-and-mock-test-pacing', '45-minute-study-sessions'],
		relatedDurations: ['20-minutes', '45-minutes', '120-minutes'],
		faqs: [
			{
				question: 'Who benefits most from a 40 minute timer over 25 minutes?',
				answer: 'Writers, students simulating 40-minute exam sections, and professionals who prefer fewer context switches across an hour often find 40 minutes hits a comfortable stride.',
			},
			{
				question: 'Can I use Analog clock style for a 40 minute exam drill?',
				answer: 'Yes. Choosing STYLE → Analog helps recreate the experience of glancing up at an exam hall wall clock while still showing a numeric readout beneath the dial.',
			},
			{
				question: 'How does Progress Calendar count completed 40 minute sessions?',
				answer: 'Your daily progress indicator on the homepage tracks completed focus sessions and tasks locally in your browser without sending data off your device.',
			},
		],
	},
	45: {
		metaDescription: 'Free 45 minute online countdown timer for university-length study blocks, 45/15 study-break cycles, workouts, and focused work sessions.',
		overview: [
			'Forty-five minutes is the classic academic session length: long enough to move from reading into active recall and problem-solving, yet compact enough to repeat across multiple hours with 15-minute breaks.',
			'Use a 45-minute timer to structure serious study without slipping into passive, un-timed re-reading.',
		],
		useCases: [
			{
				title: '20 / 15 / 10 study-recall-review blocks',
				detail: 'Spend 20 minutes encoding new material, 15 minutes testing yourself closed-book, and 10 minutes checking gaps.',
			},
			{
				title: '45/15 hourly study cadence',
				detail: 'Pair 45 minutes of focused study with a 15-minute screen-free break to sustain crisp attention for hours.',
			},
			{
				title: '45-minute endurance or gym block',
				detail: 'Keep warmup, main lifts, and cooldown bounded inside a reliable 45-minute window.',
			},
			{
				title: 'Deep meeting or workshop cap',
				detail: 'Schedule 45-minute meetings instead of 60-minute defaults so participants gain a 15-minute transition buffer.',
			},
		],
		setupNotes: [
			'Inside a 45-minute study session, glance at 25:00 and 10:00 remaining as natural cues to close your book and shift into recall.',
			'Want a 2-hour structured exam prep sequence? Choose Settings → Study Block Presets → Study → Solve → Review (45 / 45 / 30).',
			'Log each chapter or problem set in Mini To-do so you discover how long subjects genuinely take.',
		],
		relatedGuideSlugs: ['45-minute-study-sessions', '120-minute-exam-and-mock-test-pacing'],
		relatedDurations: ['15-minutes', '30-minutes', '50-minutes'],
		faqs: [
			{
				question: 'How should I divide a 45 minute study session for better retention?',
				answer: 'Try 20 minutes of active reading or video notes, 15 minutes of closed-book recall or problem solving, and 10 minutes reviewing errors and tagging weak topics.',
			},
			{
				question: 'Is there a Study Block Preset built around 45 minute segments?',
				answer: 'Yes. Open Settings → Study Block Presets and select Study → Solve → Review, which runs 45 minutes Study, 45 minutes Solve, and 30 minutes Review.',
			},
			{
				question: 'What break length pairs best with a 45 minute session?',
				answer: 'A 15 minute timer rounds out a clean 60-minute hour and leaves enough time to stretch, hydrate, and reset away from screens.',
			},
		],
	},
	50: {
		metaDescription: 'Free 50 minute online timer for 50/10 deep focus cycles, complex coding or writing blocks, tutoring hours, and single-task execution.',
		overview: [
			'A 50 minute timer pairs naturally with a 10-minute reset to form a disciplined 60-minute work hour—favored by programmers, analysts, writers, and therapists who need uninterrupted runway without burning out.',
			'Fifty minutes gives complex work enough depth to stay loaded in working memory while enforcing a reliable top-of-the-hour breather.',
		],
		useCases: [
			{
				title: '50/10 deep-work hourly cycle',
				detail: 'Work uninterrupted for 50 minutes on high-leverage deliverables, then step back for 10 minutes before the next hour begins.',
			},
			{
				title: 'Complex debugging & architectural design',
				detail: 'Hold multi-file logic cleanly in mind twice as long as a 25-minute sprint allows.',
			},
			{
				title: '50-minute tutoring, coaching, or client hour',
				detail: 'Leave an automatic 10-minute buffer at the end of every hour for wrap-up notes and room turnover.',
			},
			{
				title: 'Focused coding interview or case-study prep',
				detail: 'Simulate a full 45–50 minute technical problem and edge-case walkthrough from start to finish.',
			},
		],
		setupNotes: [
			'Close email and Slack before clicking Start on 50:00, knowing a dedicated 10-minute message check waits right after the block.',
			'Use Mini To-do to anchor a single primary Current Task so your brain stays committed to one thread for all 50 minutes.',
			'Switch to Dark Mode and Big or Full size for calm, low-glare visibility during long sessions.',
		],
		relatedGuideSlugs: ['eliminating-multitasking-context-switches', '90-minute-deep-work-blocks'],
		relatedDurations: ['10-minutes', '25-minutes', '60-minutes'],
		faqs: [
			{
				question: 'Why do many deep-work practitioners prefer 50/10 over 25/5?',
				answer: 'Tasks like writing, software engineering, and mathematical proofs often need 10–15 minutes just to load context; 50 minutes preserves flow once you enter it while still enforcing hourly breaks.',
			},
			{
				question: 'How do I pair a 50 minute block with a 10 minute break?',
				answer: 'Complete your 50-minute countdown, note your exact stopping point in a task row, and immediately click the 10-minute preset (or enter 10 into the input) to time your break.',
			},
			{
				question: 'Will On Screen Timer block distracting websites during my 50 minute timer?',
				answer: 'No. On Screen Timer focuses on keeping its own interface calm and distraction-free in Full mode; closing distracting tabs or silencing device notifications remains up to you.',
			},
		],
	},
	60: {
		title: '60 Minute (1 Hour) Timer',
		metaDescription: 'Free 60 minute (1 hour) online countdown timer for full-hour deep work, workshops, timed exam sections, and 1-hour Learn → Recall → Solve → Review sessions.',
		overview: [
			'A 60 minute (1 hour) countdown timer provides a clean, recognizable boundary for focused studio work, single-hour exam papers, workshops, and slow culinary prep.',
			'If you want an hour broken into active study phases automatically, On Screen Timer also offers structured 60-minute Study Block Presets in Settings.',
		],
		useCases: [
			{
				title: 'One-hour deep work or creative studio block',
				detail: 'Protect sixty uninterrupted minutes on your calendar for writing, design, coding, or strategic planning.',
			},
			{
				title: 'Single-hour exam section or seminar',
				detail: 'Keep test sections, guest talks, and facilitated workshops strictly within a clear 60-minute wall clock.',
			},
			{
				title: '1-hour Learn → Recall → Solve → Review',
				detail: 'Divide one hour cleanly across learning, active recall, problem-solving, and mistake checking.',
			},
			{
				title: 'Slow-roasting, baking & simmering checks',
				detail: 'Monitor one-hour braises, baked casseroles, or bread resting times calmly from across the kitchen.',
			},
		],
		setupNotes: [
			'To run four built-in study phases inside an hour, open Settings → Study Block Presets and choose Learn → Recall → Solve → Review (25/5/25/5) or Learn → Solve (30/30).',
			'Before leaving a 1-hour timer unattended on screen, check your computer or phone display sleep timeout so it stays visible.',
			'Toggle Full mode when projecting a 1-hour timer for a classroom, lab, or workshop room.',
		],
		relatedGuideSlugs: ['90-minute-deep-work-blocks', '120-minute-exam-and-mock-test-pacing'],
		relatedDurations: ['30-minutes', '50-minutes', '90-minutes'],
		faqs: [
			{
				question: 'How can I split a 60 minute timer into structured study phases?',
				answer: 'Open the Settings drawer in the top-right corner and expand Study Block Presets. Both Learn → Recall → Solve → Review (25/5/25/5) and Learn → Solve (30/30) total exactly 60 minutes.',
			},
			{
				question: 'How does a 60 minute timer format on the display?',
				answer: 'A 60-minute timer counts down from 60:00 (or 01:00:00 depending on display mode) cleanly with tabular numerals so digits never shift sideways.',
			},
			{
				question: 'Can I keep track of several tasks completed inside one hour?',
				answer: 'Yes. Enter multiple tasks in the Mini To-do panel before pressing Start; each task records its own active duration while the 60-minute timer runs.',
			},
		],
	},
	90: {
		metaDescription: 'Free 90 minute online timer for ultradian deep-work blocks, full university lectures, Deep Study → Practice sessions, and extended creative sprints.',
		overview: [
			'A 90 minute timer supports sustained, uninterrupted deep work—giving complex coding, writing, and analytical research enough runway to ramp up, reach peak depth, and wrap up cleanly.',
			'If you prefer splitting ninety minutes into structured study and hands-on application, On Screen Timer also provides a 60/30 Deep Study → Practice preset.',
		],
		useCases: [
			{
				title: 'Ultradian 90-minute deep-work block',
				detail: 'Tackle your hardest morning project—coding architecture, thesis writing, or research synthesis—in one protected stretch.',
			},
			{
				title: '60m Study + 30m Practice session',
				detail: 'Dedicate an hour to understanding theory or reading, then spend thirty minutes solving problems immediately.',
			},
			{
				title: '90-minute seminar, lecture, or screening',
				detail: 'Display an understated ambient countdown on a room monitor without distracting ads or menus.',
			},
			{
				title: 'Extended technical or design assessment',
				detail: 'Pace 90-minute take-home coding challenges or mock test papers reliably from start to submission.',
			},
		],
		setupNotes: [
			'Spend three minutes gathering documents, water, and a single clear Mini To-do target *before* starting a 90-minute timer.',
			'Plan a genuine 15- to 20-minute screen-free break immediately after 00:00 rather than jumping straight into another long block.',
			'Adjust your computer’s display-sleep timer beforehand if you rely on glancing at the countdown passively during 90 minutes.',
		],
		relatedGuideSlugs: ['90-minute-deep-work-blocks', 'eliminating-multitasking-context-switches'],
		relatedDurations: ['60-minutes', '20-minutes', '120-minutes'],
		faqs: [
			{
				question: 'Why use a 90 minute deep-work timer instead of shorter 25 minute sprints?',
				answer: 'Complex work often takes 15 minutes just to load into working memory. Ninety minutes lets you enter deep immersion and finish meaningful milestones without mid-flow chimes.',
			},
			{
				question: 'Is there a built-in 90 minute Study Block Preset?',
				answer: 'Yes. Open Settings → Study Block Presets and choose Deep Study → Practice, which runs 60 minutes of Study followed automatically by 30 minutes of Practice.',
			},
			{
				question: 'Will my laptop display automatically stay awake for 90 minutes?',
				answer: 'Browser timers are still subject to your operating system’s power settings unless you keep interacting. For hands-free 90-minute sessions, temporarily extend display sleep in OS settings.',
			},
		],
	},
	120: {
		title: '120 Minute (2 Hour) Timer',
		metaDescription: 'Free 120 minute (2 hour) online countdown timer for mock exams, 2-hour standardized test simulations, Study → Solve → Review blocks, and long projects.',
		overview: [
			'A 120 minute (2 hour) timer is ideal for full-length mock exam practice, extended creative or engineering blocks, and slow culinary timings where a full two-hour runway matters.',
			'Pair Full mode with handwritten section checkpoints so pacing across two hours stays deliberate instead of reactive.',
		],
		useCases: [
			{
				title: '2-hour mock exam & test simulation',
				detail: 'Train stamina and pacing across full 120-minute standardized exams, law/medical practice blocks, or coding assessments.',
			},
			{
				title: 'Study → Solve → Review (45 / 45 / 30)',
				detail: 'Use Settings → Study Block Presets to divide two hours into structured learning, problem-solving, and review.',
			},
			{
				title: 'Long-form writing or studio session',
				detail: 'Track a full two-hour morning creation window with zero login friction or workspace clutter.',
			},
			{
				title: 'Slow-cooking, baking & fermentation',
				detail: 'Keep track of two-hour braises, dough bulk fermentation, or slow roasts on a kitchen screen.',
			},
		],
		setupNotes: [
			'Write checkpoint times on your scratch paper (for example `01:20:00`, `00:40:00`, `00:15:00` remaining) before starting a 2-hour mock exam.',
			'Switch SIZE to Full (and try Analog style if your real exam hall uses a wall clock) to mimic authentic test-day conditions.',
			'Verify device power and screen-sleep settings before a 2-hour hands-off exam run so your countdown stays visible throughout.',
		],
		relatedGuideSlugs: ['120-minute-exam-and-mock-test-pacing', '90-minute-deep-work-blocks'],
		relatedDurations: ['60-minutes', '40-minutes', '90-minutes'],
		faqs: [
			{
				question: 'How should I pace a 120 minute mock exam so I do not run out of time?',
				answer: 'Split 120 minutes into checkpoints—such as 40 minutes per major section plus a 15-minute final verification buffer—and flag stubborn items after 90 seconds rather than stalling early.',
			},
			{
				question: 'Does On Screen Timer have a structured 2 hour Study Block Preset?',
				answer: 'Yes. Open Settings → Study Block Presets and choose Study → Solve → Review, which automatically transitions through 45 minutes Study, 45 minutes Solve, and 30 minutes Review.',
			},
			{
				question: 'How can I make a 2 hour timer look like a distraction-free exam clock?',
				answer: 'Click SIZE → Full in the bottom-right control bar to hide the header, task list, and footer links, leaving only clean countdown digits on screen.',
			},
		],
	},
};

export const TIMER_PRESETS: TimerPreset[] = PRESET_TIMER_MINUTES.map((minutes) => {
	const detail = PRESET_DETAILS[minutes];
	return {
		slug: minutes === 1 ? '1-minute' : `${minutes}-minutes`,
		minutes,
		seconds: minutes * 60,
		title: detail.title ?? (minutes === 1 ? '1 Minute Timer' : `${minutes} Minute Timer`),
		metaDescription: detail.metaDescription,
		overview: detail.overview,
		useCases: detail.useCases,
		setupNotes: detail.setupNotes,
		relatedGuideSlugs: detail.relatedGuideSlugs,
		relatedDurations: detail.relatedDurations,
		faqs: detail.faqs,
	};
});

export function getTimerStaticPaths() {
	return TIMER_PRESETS.map((preset) => ({
		params: { duration: preset.slug },
		props: { seconds: preset.seconds, minutes: preset.minutes, preset },
	}));
}
