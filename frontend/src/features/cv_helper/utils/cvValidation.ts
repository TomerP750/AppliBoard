/**
 * Letters from any alphabet (so Hebrew, accents, etc. work), with single spaces, hyphens or
 * apostrophes between words: "Dana Levi", "Jean-Luc O'Neil". No digits or symbols: "1user" fails.
 * Same rule as CreateNewCvRequest.PERSON_NAME_PATTERN on the backend.
 */
export const PERSON_NAME_PATTERN = /^\p{L}+(?:[ '-]\p{L}+)*$/u;

/** Matches the backend @NotBlank: a value of only spaces doesn't count as filled in. */
export function isNotBlank(value: string) {
    return value.trim().length > 0 || "This field can't be empty";
}
