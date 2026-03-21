export function log(text: string, level: number = 0, color: string = '') {
    const levelStr = '\t'.repeat(Math.max(0, level));
    // console.log(`%c${levelStr}${text}`, `color: ${color}; font-weight: bold;`);
    console.log.apply(console, [`%c${levelStr}${text}`, `${color && `color: ${color}; ` || ''}font-weight: bold;`]);
}

// Define the new method on the existing console.log function
(console as any).log2 = (text: string, level: number = 0, color: string = '') => {
    const levelStr = '\t'.repeat(Math.max(0, level));
    // console.log(`%c${levelStr}${text}`, `color: ${color}; font-weight: bold;`);
    console.log.apply(console, [`%c${levelStr}${text}`, `color: ${color}; font-weight: bold;`]);
};
