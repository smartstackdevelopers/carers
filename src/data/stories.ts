// Scroll-driven photo stories. Frames live in /public/sequences/<folder>/{lg,sm}/frame_XX.webp

export interface StoryFrame {
  title: string;
  text: string;
  alt: string;
  /** Horizontal focus point (0 = left, 1 = right) used when the frame is cropped on narrow screens. */
  focusX?: number;
}

export interface Story {
  id: string;
  folder: string;
  eyebrow: string;
  title: string;
  intro: string;
  frames: StoryFrame[];
}

export const HOME_VISIT_STORY: Story = {
  id: 'home-visit',
  folder: 'home-visit',
  eyebrow: 'A home visit · scroll to play',
  title: 'One visit, from the front door to a happy goodbye',
  intro: 'This is what a Smart Stack carer brings into someone\'s home, every single day.',
  frames: [
    { title: 'Arriving on time', text: 'Every visit starts at the front door, with a carer the client knows by name.', alt: 'A carer in a navy uniform walks up to a red-brick family home.' , focusX: 0.68 },
    { title: 'A warm hello', text: 'A friendly greeting and a quick check on how the night went.', alt: 'The carer is welcomed into the hallway by an older woman.' , focusX: 0.45 },
    { title: 'Health checks, done properly', text: 'Blood pressure and wellbeing checks, recorded straight into the care plan.', alt: 'The carer checks the client\'s blood pressure in the living room.' , focusX: 0.55 },
    { title: 'Medication on time', text: 'Prompting and recording medication safely, with a glass of water and a biscuit.', alt: 'The carer hands the client her tablets and a glass of water.' , focusX: 0.55 },
    { title: 'Moving safely', text: 'Steady support around the home to keep falls away and confidence up.', alt: 'The carer helps the client walk along the hallway.' , focusX: 0.5 },
    { title: 'A healthy meal', text: 'Fresh, home-cooked food made the way the client likes it.', alt: 'The carer prepares fresh vegetables in the kitchen while the client watches.' , focusX: 0.42 },
    { title: 'Time to talk', text: 'Looking at old photos and sharing stories is part of the care, not extra.', alt: 'The carer and client look at a framed family photo together.' , focusX: 0.5 },
    { title: 'Comfort and rest', text: 'Settling in for a rest, warm and comfortable in her own room.', alt: 'The carer tucks a blanket around the client in a bedroom armchair.' , focusX: 0.55 },
    { title: 'Notes that keep everyone informed', text: 'Visit notes on the care app keep family and the office up to date.', alt: 'The carer shows the client notes on a tablet.' , focusX: 0.5 },
    { title: 'Leaving them smiling', text: 'Off to the next visit, knowing today made a real difference.', alt: 'The client smiles in her armchair as the carer says goodbye at sunset.' , focusX: 0.6 },
  ],
};

export const CARE_TREATMENT_STORY: Story = {
  id: 'care-treatment',
  folder: 'care-treatment',
  eyebrow: 'Care & treatment at home · scroll to play',
  title: 'Proper care and treatment, without leaving home',
  intro: 'Health checks, medication and real companionship, delivered by a team that talks to each other.',
  frames: [
    { title: 'Knock, knock', text: 'Our carers and nurses come to the client, so they do not have to travel for care.', alt: 'A carer knocks on the front door of a house with ivy around the porch.' , focusX: 0.36 },
    { title: 'Checking vital signs', text: 'Blood pressure and other observations taken at home and shared with the nurse.', alt: 'The carer takes the client\'s blood pressure while she sits in an armchair.' , focusX: 0.55 },
    { title: 'Breakfast and a cuppa', text: 'Good food and drink are part of good health.', alt: 'The carer brings a mug of tea and biscuits to the client in the kitchen.' , focusX: 0.6 },
    { title: 'Medication, checked twice', text: 'Every dose matched to the care plan and recorded.', alt: 'The carer hands the client tablets and a glass of water.' , focusX: 0.55 },
    { title: 'Steady on her feet', text: 'Mobility support and gentle exercise to stay independent.', alt: 'The carer walks beside the client in the hallway.' , focusX: 0.6 },
    { title: 'Laughter is care too', text: 'A good chat on the sofa lifts the whole day.', alt: 'The carer and the client laugh together on the sofa.' , focusX: 0.5 },
    { title: 'Memories that matter', text: 'We get to know the person, their family and their story.', alt: 'The carer and client look at a family photo together.' , focusX: 0.5 },
    { title: 'Warm and comfortable', text: 'A blanket, a cushion, and a carer who notices the little things.', alt: 'The carer places a blanket over the client\'s knees.' , focusX: 0.5 },
    { title: 'Team handover', text: 'Carers and clinical staff share updates on the care app before the next visit.', alt: 'The carer and a colleague in navy scrubs review notes on a tablet.' , focusX: 0.5 },
    { title: 'Peace of mind for families', text: 'Safe, happy and at home: that is the goal of every visit.', alt: 'The client smiles in her armchair while the carer rests a hand on her shoulder.' , focusX: 0.6 },
  ],
};
