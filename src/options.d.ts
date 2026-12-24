type Kind = "buy" | "inline" | "timer";
type Data = Record<string, string>;
export function checkElement(file: string, kind: Kind, input: Data): Data;
export function settings(
  input?: {
    host?: string | null;
    mode?: string | null;
    everywhere?: boolean | null;
  } | null,
): { host: string; mode: string; everywhere: boolean };
export function validate(
  kind: Kind,
  input: Data,
): { data: Data | null; errors: Data };
export const controls: Record<
  Kind,
  Array<{
    key: string;
    title: string;
    initial: string;
    choices?: Data;
    help?: string;
  }>
>;
