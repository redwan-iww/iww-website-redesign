import { blogPage, blogTypes } from "./blog";
import { documentTypes } from "./documents";
import { objectTypes } from "./objects";
import { singletonTypes } from "./singletons";

export const schemaTypes = [...objectTypes, ...documentTypes, ...blogTypes, ...singletonTypes, blogPage];
import { SINGLETONS as PAGE_SINGLETONS } from "./singletons";

/** Singleton types (one document each, fixed id = type name). */
export const SINGLETONS: string[] = [...PAGE_SINGLETONS, blogPage.name];
