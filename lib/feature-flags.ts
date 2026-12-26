/**
 * Public tour packages are disabled by default unless explicitly enabled
 * via NEXT_PUBLIC_ENABLE_TOURS="true".
 */
export const isToursEnabled = process.env.NEXT_PUBLIC_ENABLE_TOURS === "true";
