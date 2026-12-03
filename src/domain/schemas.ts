import { z } from 'zod';
import { OBTestSetSchema } from './models';

export const testSetJsonSchema = {
  title: 'OBTestSet',
  ...z.toJSONSchema(OBTestSetSchema),
};

export { OBTestSetSchema, TestStatusSchema, AppConfigSchema } from './models';
