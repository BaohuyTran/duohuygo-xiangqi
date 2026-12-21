import { sample } from '../src/content/i03-patterns';
import { toFen } from '../src/engine';
for (const s of process.argv.slice(2)) console.log(s, toFen(sample(s)!));
