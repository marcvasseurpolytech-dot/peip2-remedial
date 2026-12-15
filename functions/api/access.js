import { adapt } from '../../cf/adapt.js';
import handler from '../../api/access.js';
export const onRequest = adapt(handler);
