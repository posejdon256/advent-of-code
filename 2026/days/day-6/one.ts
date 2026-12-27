
import { buildGraph } from "./helpers.ts";
import { splitData } from "./splitter.ts";
import type { GRAPH } from "./types.ts";

export const one = (data: string): number => {
    const edges = splitData(data);
    const graph = buildGraph(edges);
    const vertices = Array.from(graph);
    let minimalDepth = { vertex: -1, depth: Infinity };
    for (let i = 0; i < vertices.length; i++) {
        let maxDepth = visitGraphFromVertex(vertices[i][0], graph);
        if (maxDepth < minimalDepth.depth) {
            minimalDepth.depth = maxDepth;
            minimalDepth.vertex = vertices[i][0];
        }
    }
    return minimalDepth.vertex;
}


export const visitGraphFromVertex = (current: number, graph: GRAPH): number => {
    const visited = new Set<number>();
    const queue = new Array<{ vertex: number, depth: number }>();
    queue.push({ vertex: current, depth: 0 });
    let maxDepth = 0;
    while (queue.length > 0) {
        const vertex = queue.splice(0, 1)[0];
        if (visited.has(vertex.vertex)) {
            continue;
        }
        visited.add(vertex.vertex);
        const vertices = Array.from(graph.get(vertex.vertex)!);
        if (maxDepth < vertex.depth) {
            maxDepth = vertex.depth;
        }
        for (let i = 0; i < vertices.length; i++) {
            queue.push({ vertex: vertices[i], depth: vertex.depth + 1 });
        }
    }
    return maxDepth;
}