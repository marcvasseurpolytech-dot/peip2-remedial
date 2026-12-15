import { adapt } from '../../cf/adapt.js';
import handler from '../../api/auth.js';
export const onRequest = adapt(handler);
