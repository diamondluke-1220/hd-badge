// The band's own departments, titles and access level. Fans cannot put these
// on a badge: the badge routes refuse them, and GET /api/reserved hands the
// same lists to the editor so it can refuse them while the fan types.
// Values are stored in upper case; checks compare the trimmed, upper-cased input.

export const RESERVED_DEPARTMENTS: readonly string[] = [
  'TICKET ESCALATION BUREAU',
  'RIFF SHREDDING DEPARTMENT',
  'DIVISION OF TEMPO ENFORCEMENT',
  'DEPT. OF DOWNSTROKE GOVERNANCE',
  'LOW FREQUENCY OPERATIONS',
];

export const RESERVED_TITLES: readonly string[] = [
  'CHIEF ESCALATION OFFICER',
  'CHIEF STRING TICKLER',
  'CHIEF IMPACT OFFICER',
  'PRESIDENT OF MUTES AND STRUMS',
  'VP OF BOTTOM LINE OPERATIONS',
];

export const RESERVED_ACCESS_LEVELS: readonly string[] = [
  'ALL ACCESS',
];

/** The badge field a refusal is about; the editor opens the popover of that name. */
export type ReservedField = 'department' | 'title' | 'access';

export interface ReservedRefusal {
  field: ReservedField;
  message: string;
}

const departments = new Set(RESERVED_DEPARTMENTS);
const titles = new Set(RESERVED_TITLES);
const accessLevels = new Set(RESERVED_ACCESS_LEVELS);

const normalize = (value: string) => value.trim().toUpperCase();

/**
 * Returns the refusal for the first reserved value among the three fields
 * (department, then title, then access level), or null when none is reserved.
 */
export function findReservedValue(department: string, title: string, accessLevel: string): ReservedRefusal | null {
  if (departments.has(normalize(department))) {
    return { field: 'department', message: 'That department is reserved for executive staff.' };
  }
  if (titles.has(normalize(title))) {
    return { field: 'title', message: 'That title is reserved for executive staff.' };
  }
  if (accessLevels.has(normalize(accessLevel))) {
    return { field: 'access', message: 'ALL ACCESS clearance requires executive authorization.' };
  }
  return null;
}
