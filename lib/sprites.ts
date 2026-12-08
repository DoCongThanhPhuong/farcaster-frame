// Endesga-32 pixel sprites. Each char maps to a palette colour; '.' is transparent.
export const PAL: Record<string, string> = {
  o: '#181425', r: '#e43b44', R: '#a22633', s: '#e8b796', k: '#3e2731',
  w: '#ffffff', b: '#0099db', B: '#124e89', y: '#fee761', n: '#733e39',
};

const TOP = [
  '..oooooo..',
  '.orrrwrro.',
  'orrrrrrrro',
  'oRRRRRRRoo',
  '.osssskso.',
  '.osssssso.',
  '.oskkkkso.',
  '.orbbbbro.',
  '.orbybbro.',
];
const BODY = ['.osBBBBso.', '..oBBBBo..'];
// 10x13 runner: red cap, blue overalls, brown boots
export const RUNNER = {
  idle: [...TOP, ...BODY, '..oBBBBo..', '.onnoonno.'],
  runA: [...TOP, ...BODY, '.oBBo.oBBo', 'onno..onno'],
  runB: [...TOP, ...BODY, '..oBBBBo..', '..onnnno..'],
  runC: [...TOP, ...BODY, 'oBBo.oBBo.', 'onno.onno.'],
  jump: [...TOP.slice(0, 7), 'orrbbbbrro', 'osrbybbrso', ...BODY, '.oBBo.oBBo', 'onno..onno'],
};
