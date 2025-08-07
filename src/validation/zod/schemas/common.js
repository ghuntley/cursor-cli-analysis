/**
 * Common Zod Schemas
 */

export const CommonSchemas = {
  email: () => ({ type: 'string', format: 'email' }),
  url: () => ({ type: 'string', format: 'url' }),
  uuid: () => ({ type: 'string', format: 'uuid' }),
  date: () => ({ type: 'string', format: 'date' }),
  datetime: () => ({ type: 'string', format: 'date-time' })
};

export default CommonSchemas;
