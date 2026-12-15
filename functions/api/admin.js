import { adapt } from '../../cf/adapt.js';
import handler from '../../api/admin.js';
export const onRequest = adapt(handler);
