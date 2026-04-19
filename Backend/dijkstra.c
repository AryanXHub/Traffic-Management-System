#include <stdio.h>
#include <limits.h>
#include <stdlib.h>

#define V 6

int graph[V][V] = {
    {0, 10, 0, 5, 0, 0},
    {10, 0, 1, 2, 0, 0},
    {0, 1, 0, 9, 4, 0},
    {5, 2, 9, 0, 2, 3},
    {0, 0, 4, 2, 0, 6},
    {0, 0, 0, 3, 6, 0}
};

int minDistance(int dist[], int sptSet[]) {
    int min = INT_MAX, min_index = -1;

    for (int v = 0; v < V; v++) {
        if (!sptSet[v] && dist[v] <= min) {
            min = dist[v];
            min_index = v;
        }
    }
    return min_index;
}

int dijkstra(int src, int dest) {
    int dist[V];
    int sptSet[V];

    for (int i = 0; i < V; i++) {
        dist[i] = INT_MAX;
        sptSet[i] = 0;
    }

    dist[src] = 0;

    for (int count = 0; count < V - 1; count++) {
        int u = minDistance(dist, sptSet);
        if (u == -1) break;

        sptSet[u] = 1;

        for (int v = 0; v < V; v++) {
            if (!sptSet[v] && graph[u][v] &&
                dist[u] != INT_MAX &&
                dist[u] + graph[u][v] < dist[v]) {
                dist[v] = dist[u] + graph[u][v];
            }
        }
    }

    return dist[dest];
}

int main(int argc, char *argv[]) {

    if (argc != 3) {
        printf("Invalid Input");
        return 1;
    }

    int src = atoi(argv[1]);
    int dest = atoi(argv[2]);

    // validate node numbers
    if (src < 0 || src >= V || dest < 0 || dest >= V) {
        printf("Invalid Node");
        return 1;
    }

    int result = dijkstra(src, dest);

    if (result == INT_MAX)
        printf("No Path");
    else
        printf("%d", result);

    return 0;
}