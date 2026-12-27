import type { EDGE } from "./types.ts";

export const splitData = (data: string): Array<EDGE> => {
    const edges = new Array<EDGE>();
    data.split('\n').map(row => {
        const parts = row.split('-');
        const toWhat = parts[1].split(',');
        for (let i = 0; i < toWhat.length; i++) {
            edges.push({ start: parseInt(parts[0], 10), end: parseInt(toWhat[i], 10) });
        }
    })
    return edges;
}
