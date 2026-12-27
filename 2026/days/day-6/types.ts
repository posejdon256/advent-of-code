export type EDGE = {
    start: number,
    end: number
}
export type GRAPH = Map<number, Set<number>>;
export type GRAPH2 = Map<number, Array<number>>;

export type Coord = {
    x: number,
    y: number
}