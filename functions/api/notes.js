import { adapt } from '../../cf/adapt.js';
import handler from '../../api/notes.js';
export const onRequest = adapt(handler);
