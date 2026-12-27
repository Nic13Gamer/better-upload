import { XMLParser } from 'fast-xml-parser';

export function parseXml<T = Record<string, any>>(
  xml: string,
  params?: {
    ignoreAttributes?: boolean;
    arrayPath?: string[];
  }
): T {
  const parser = new XMLParser({
    jPath: true,
    ignoreAttributes: params?.ignoreAttributes ?? true,
    isArray: (_, path) => params?.arrayPath?.includes(path as string) ?? false,
  });
  return parser.parse(xml) as T;
}

const XML_ESCAPE: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

export function cleanXml(value: string | number): string {
  return String(value)
    .replace(/\x00/g, '')
    .replace(/[&<>"']/g, (c) => XML_ESCAPE[c]!);
}
