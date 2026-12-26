import { messages } from "../store";

import type { TextKey } from "../types";

export const t = (key: TextKey) => messages.value?.ui[key] ?? "";
