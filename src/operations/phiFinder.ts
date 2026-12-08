export function phiFinder(text: string): string[] {
    return [text];
}

const isHL7 = (text: string): boolean => {
    return text.startsWith('MSH|');
}

const mrnFinder = (text: string): string => {
    return text;
}

const nameFinder = (text: string): string => {
    return text;
}

const addressFinder = (text: string): string => {
    return text;
}

