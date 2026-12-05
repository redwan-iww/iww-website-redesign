import { documentTypes } from "./documents";
import { objectTypes } from "./objects";
import { singletonTypes } from "./singletons";

export const schemaTypes = [...objectTypes, ...documentTypes, ...singletonTypes];
export { SINGLETONS } from "./singletons";
