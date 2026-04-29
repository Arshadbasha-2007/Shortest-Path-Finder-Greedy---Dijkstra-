#include <iostream>
#include <vector>
using namespace std;

#define INF 1e9

int main() {
    int n;
    cin >> n;

    vector<vector<int>> g(n, vector<int>(n));
    for(int i = 0; i < n; i++) {
        for(int j = 0; j < n; j++) {
            cin >> g[i][j];
            if(g[i][j] == 0 && i != j)
                g[i][j] = INF;
        }
    }

    int s;
    cin >> s;

    vector<int> d(n, INF), vis(n, 0), p(n, -1);
    d[s] = 0;

    for(int i = 0; i < n - 1; i++) {
        int u = -1;
        for(int j = 0; j < n; j++) {
            if(!vis[j] && (u == -1 || d[j] < d[u])) {
                u = j;
            }
        }
        vis[u] = 1;

        for(int v = 0; v < n; v++) {
            if(!vis[v] && d[u] + g[u][v] < d[v]) {
                d[v] = d[u] + g[u][v];
                p[v] = u;
            }
        }
    }

    for(int i = 0; i < n; i++) {
        cout << "To " << i << " Cost: " << d[i] << " Path: ";
        vector<int> path;
        for(int v = i; v != -1; v = p[v])
            path.push_back(v);

        for(int j = path.size() - 1; j >= 0; j--) {
            cout << path[j];
            if(j) cout << "->";
        }
        cout << endl;
    }

    return 0;
}
