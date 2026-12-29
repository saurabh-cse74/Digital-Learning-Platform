import { libraries } from "../server/catalog.mjs";
import { searchLibrary } from "../server/search.mjs";
export async function get(path, data) {
  const library = libraries.find((l) => l._id === path.split("/")[0]);
  if (!data)
    return {
      ...library,
      stored: false,
      ai: false,
      saved: [],
      notes: [],
      done: [],
    };
  const { reply, matches } = searchLibrary(library, data.question);
  return { reply, matches, mode: "Library search" };
}
