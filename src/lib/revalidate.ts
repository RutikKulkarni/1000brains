import { revalidatePath } from "next/cache";

/**
 * Purge every cached public page after admin content changes, so edits show
 * up on the next request instead of after the pages' ISR window.
 */
export function revalidateSite() {
  revalidatePath("/", "layout");
}
