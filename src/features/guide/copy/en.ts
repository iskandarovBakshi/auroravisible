import type { ScoreGuideCopy } from '../guideBands';

export const en: ScoreGuideCopy = {
  heading: 'What to do with the score',
  intro: 'The number tells you how likely it is. Here is what to do about it.',
  bands: {
    go: {
      range: '8–10',
      title: 'Go now',
      body: 'Get outside within the hour. Leave the town lights behind, give your eyes 15 minutes to adjust and look north. Phone on night mode, about a 3-second exposure.',
    },
    'head-out': {
      range: '6–8',
      title: 'Head out',
      body: 'Good odds. Get to a dark spot before the best window starts and dress for a long wait.',
    },
    ready: {
      range: '4–6',
      title: 'Stay ready',
      body: 'Possible. Keep your boots by the door and check again in an hour. Activity comes in bursts.',
    },
    glance: {
      range: '2–4',
      title: 'Glance outside',
      body: 'A long shot. Worth a look out of the window during the best window, not worth a long drive.',
    },
    rest: {
      range: '0–2',
      title: 'Rest up',
      body: 'Not tonight. Check the next seven nights for a better one.',
    },
  },
  reasonsHeading: 'When something is holding the night back',
  reasons: {
    sky: {
      title: 'Clouds',
      body: 'Chase a gap. Check a cloud map and drive toward the clearest patch. Fifty kilometres can change the night.',
    },
    darkness: {
      title: 'Not dark enough',
      body: 'Too close to the light season, or the dark window is short. Nothing to fix tonight. Aim for a darker part of the season.',
    },
    geomagnetic: {
      title: 'Quiet sun',
      body: 'Wait it out. Activity can pick up within hours, and the best odds usually come around local midnight.',
    },
    moon: {
      title: 'Bright moon',
      body: 'A strong aurora still shows through. Face away from the moon and let its light fill the landscape in your photos.',
    },
  },
  tonightChip: 'Tonight',
};
