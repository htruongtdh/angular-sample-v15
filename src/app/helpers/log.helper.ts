export const customLog = Function.prototype.bind.call(console.log, console, "[MY-PREFIX]");

export function log(text: string, level: number = 0, color: string = '') {
    const levelStr = '\t'.repeat(Math.max(0, level));
    // console.log(`%c${levelStr}${text}`, `color: ${color}; font-weight: bold;`);
    console.log.apply(console, [`%c${levelStr}${text}`, `${color && `color: ${color}; ` || ''}font-weight: bold;`]);
}

export interface Log2Options {
    name: string;
    hook: string;
    level?: number;
    cdStr?: string;
    color?: string;
}

// export function log2({ name, hook, level = 0, cdStr = '', color = '' }: Log2Options) {
//     const levelStr = '\t'.repeat(Math.max(0, level));
//     const text = `${name}${cdStr && `[${cdStr}]` || ''}: ${hook}`;
//     console.log.apply(console, [`%c${levelStr}${text}`, `${color && `color: ${color}; ` || ''}font-weight: bold;`]);
// }

export function log3(name: string, hook: string, level = 0, cdStr = '', color = '') {
    const levelStr = '\t'.repeat(Math.max(0, level));
    const text = `${name}${cdStr && `[${cdStr}]` || ''}: ${hook}`;
    console.log.apply(console, [`%c${levelStr}${text}`, `${color && `color: ${color}; ` || ''}font-weight: bold;`]);
    // customLog(console, [`%c${levelStr}${text}`, `${color && `color: ${color}; ` || ''}font-weight: bold;`]);
}
