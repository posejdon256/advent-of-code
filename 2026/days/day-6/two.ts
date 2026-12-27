
import { buildGraph, buildGraphOnCoords } from "./helpers.ts";
import { splitData } from "./splitter.ts";
import type { GRAPH } from "./types.ts";

export const two = (data: string): number => {
    const edges = splitData(data);
    const graph = buildGraphOnCoords(edges);
    return 0;
}