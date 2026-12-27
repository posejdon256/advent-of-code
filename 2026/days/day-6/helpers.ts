import { type GRAPH2, type Coord, type EDGE, type GRAPH } from "./types.ts";

export const buildGraph = (edges: Array<EDGE>): GRAPH => {
    const graph: GRAPH = new Map<number, Set<number>>();
    for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        if (!graph.has(edge.start)) {
            graph.set(edge.start, new Set<number>());
        }
        if (!graph.has(edge.end)) {
            graph.set(edge.end, new Set<number>());
        }
        graph.get(edge.start)!.add(edge.end);
        graph.get(edge.end)!.add(edge.start);

    }
    return graph;
}


export const buildGraphOnCoords = (edges: Array<EDGE>): GRAPH2 => {
    const graph: GRAPH2 = new Map<number, Array<number>>();
    for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        if (!graph.has(edge.start)) {
            graph.set(edge.start, new Array<number>());
        }
        if (!graph.has(edge.end)) {
            graph.set(edge.end, new Array<number>());
        }
        graph.get(edge.start)!.push(edge.end);
        graph.get(edge.end)!.push(edge.start);

    }
    const vertices = Array.from(graph);
    for (let i = 0; i < vertices.length; i++) {
        const len = Array.from(vertices[i][1]).length;
        if (len === 2) {
            fillFromTheCorner(vertices[i][0], graph);
            break;
        }
    }
    return graph;
}

const fillFromTheCorner = (cornerId: number, graph: GRAPH2) => {
    const coordGraph = new Array<Array<number>>();

    const visited = new Set<number>();
    const len = Math.sqrt(Array.from(graph).length);
    for (let i = 0; i < len; i++) {
        coordGraph.push(new Array<number>(len).fill(-1));
    }
    let current = cornerId;
    coordGraph[0][0] = cornerId;
    visited.add(cornerId);
    for (let i = 1; i < len; i++) {
        let neighbours = graph.get(current)!;
        let goodNeighbour = neighbours.find(x => {
            const neighbour = graph.get(x)!;
            return neighbour.length < 4 && !visited.has(x)
        })!;
        coordGraph[0][i] = goodNeighbour;
        visited.add(goodNeighbour);
        current = goodNeighbour;
    }
    for (let i = 1; i < len; i++) {
        let higher = coordGraph[i - 1][0];
        current = graph.get(higher)!.find(x => !visited.has(x) && graph.get(x)!.length <= 3)!;
        for (let j = 0; j < len; j++) {
            let neighbours = graph.get(current)!;
            coordGraph[i][j] = current;
            if (current === 1 || current === 2 || current === 3 || current === 2026) {
                console.log(current, i, j);
            }
            visited.add(current);
            let goodNeighbour = neighbours.find(x => {
                const neighbour = graph.get(x)!;
                if (neighbour.filter(y => !visited.has(x) && visited.has(y)).length === 2) {
                    return true
                }
                return false;
            })!;
            current = goodNeighbour;
        }
    }
    // console.log(coordGraph)
}