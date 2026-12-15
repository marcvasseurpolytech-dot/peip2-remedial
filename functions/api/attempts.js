import { adapt } from '../../cf/adapt.js';
import handler from '../../api/attempts.js';
export const onRequest = adapt(handler);
