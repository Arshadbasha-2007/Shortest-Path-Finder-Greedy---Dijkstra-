function run() {
    let output = document.getElementById("output");
    let matrixInput = document.getElementById("matrix").value;
    let source = parseInt(document.getElementById("source").value);

    try {
        // Parse the adjacency matrix
        let lines = matrixInput.trim().split('\n');
        let matrix = lines.map(line => line.trim().split(/\s+/).map(Number));
        
        let n = matrix.length;
        
        // Validate input
        if (isNaN(source) || source < 0 || source >= n) {
            output.innerText = "Error: Invalid source node!";
            return;
        }

        // Create graph (replace 0 with INF for non-diagonal elements)
        const INF = 1e9;
        let g = matrix.map(row => [...row]);
        
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (g[i][j] === 0 && i !== j) {
                    g[i][j] = INF;
                }
            }
        }

        // Dijkstra's algorithm
        let d = new Array(n).fill(INF);
        let vis = new Array(n).fill(0);
        let p = new Array(n).fill(-1);
        
        d[source] = 0;

        for (let i = 0; i < n - 1; i++) {
            let u = -1;
            for (let j = 0; j < n; j++) {
                if (!vis[j] && (u === -1 || d[j] < d[u])) {
                    u = j;
                }
            }
            vis[u] = 1;

            for (let v = 0; v < n; v++) {
                if (!vis[v] && d[u] + g[u][v] < d[v]) {
                    d[v] = d[u] + g[u][v];
                    p[v] = u;
                }
            }
        }

        // Build output
        let result = "";
        for (let i = 0; i < n; i++) {
            let cost = d[i] === INF ? "INF" : d[i];
            result += `To ${i} Cost: ${cost} Path: `;
            
            let path = [];
            for (let v = i; v !== -1; v = p[v]) {
                path.push(v);
            }
            
            for (let j = path.length - 1; j >= 0; j--) {
                result += path[j];
                if (j) result += "->";
            }
            result += "\n";
        }
        
        output.innerText = result;
    } catch (error) {
        output.innerText = `Error: ${error.message}\n\nPlease ensure the input format is correct:\n- Adjacency matrix (one row per line, space-separated)\n- Source node number`;
    }
}
