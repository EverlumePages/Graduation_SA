// ──────────────────────────────────────────────────────────────────────────────
// EDIT ME → personalize the celebration here.
// Change GRADUATE_NAME to the graduate's first name (or nickname) and it will
// flow through every page of the site automatically.
// ──────────────────────────────────────────────────────────────────────────────

export const GRADUATE_NAME = 'Pathum';

// Short label used in places that need a smaller word (e.g., nav greeting).
export const SHORT_LABEL = 'the Grad';

// Caption text shown under the two gallery photos.
export const GALLERY = {
  ceremonyCaption: 'The day the work paid off — cap, gown, diploma, legend.',
  momentCaption: 'Every late night, every win, every step. Earned.',
};

// Heartfelt letter shown on the Message page.
// The text is split on whitespace and revealed word-by-word.
// Wrap words in {{shimmer:word}} or {{underline:word}} to apply effects.
export const MESSAGE_LETTER = `
Hey ${GRADUATE_NAME} — you actually did it.
All those late nights, the impossible deadlines, the moments you wanted to quit but didn't —
they all led here. {{shimmer:Today}} you stand at the finish line of one massive chapter,
and the {{underline:start}} of an even bigger one.
I'm so {{shimmer:proud}} of you, brother. Not just for the diploma —
for the grit, the brain, the heart you put into earning it.
The world is wide open now, and honestly? It has no idea what's coming.
Go {{underline:build}} something legendary.
`;

// Personalized reveal shown inside the Achievement Gift on the Surprise page.
export const SURPRISE_REVEAL = {
  headline: `For ${GRADUATE_NAME}, the legend in the making.`,
  body: 'You levelled up. The trophy is yours, the future is yours, and the best chapters are still unwritten. Go write them.',
  cta: 'Onward to the Finale',
};

// Closing message on the Finale page.
export const FINALE_MESSAGE = {
  big: `Caps up, ${GRADUATE_NAME}!`,
  small:
    'Here\'s to every win ahead. Take the moment. Hug your people. Then go take the world.',
  signoff: '— From your friend, with the loudest cheer in the room 🎓',
};
