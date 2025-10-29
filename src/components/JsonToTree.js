let NODE_ID = 1;
const nextId = () => `node_${NODE_ID++}`;

export function convertJsonToNodesAndEdges(json, rootKey = '$') {
    NODE_ID = 1;
    const nodes = [];
    const edges = [];

    const GAP_X = 200;
    const GAP_Y = 120;
    let currentX = 0;

    function walk(value, path, depth = 0, parentId = null, label = null) {
        const id = nextId();
        const type = Array.isArray(value)
            ? 'array'
            : value !== null && typeof value === 'object'
                ? 'object'
                : 'primitive';

        const nodeLabel = label || (path === '$' ? 'root' : path.split('.').pop());

        const node = {
            id,
            data: { label: nodeLabel, path, value, type },
            position: { x: 0, y: depth * GAP_Y },
            style: {
                minWidth: 100,
                padding: 8,
                borderRadius: 8,
                border: '1px solid #ccc',
                background:
                    type === 'object'
                        ? '#a0b7ff'
                        : type === 'array'
                            ? '#98f5d0'
                            : '#ffd27f',
                textAlign: 'center',
            },
        };
        nodes.push(node);

        if (parentId) {
            edges.push({ id: `e_${parentId}_${id}`, source: parentId, target: id });
        }

        // --- OBJECT ---
        if (type === 'object') {
            const childXs = [];
            for (const [key, val] of Object.entries(value)) {
                const { x: childX } = walk(val, `${path}.${key}`, depth + 1, id, key);
                childXs.push(childX);
            }

            if (childXs.length) {
                const minX = Math.min(...childXs);
                const maxX = Math.max(...childXs);
                node.position.x = (minX + maxX) / 2;
            } else {
                node.position.x = currentX;
                currentX += GAP_X;
            }
        }

        // --- ARRAY ---
        else if (type === 'array') {
            const childXs = [];
            for (const val of value) {
                const valType =
                    val !== null && typeof val === 'object'
                        ? (Array.isArray(val) ? 'array' : 'object')
                        : 'primitive';

                if (valType === 'primitive') {
                    // directly attach primitive values under the array
                    const valId = nextId();
                    const valueNode = {
                        id: valId,
                        data: { label: String(val), path: `${path}[]`, value: val, type: 'value' },
                        position: { x: currentX, y: (depth + 1) * GAP_Y },
                        style: {
                            padding: 8,
                            borderRadius: 8,
                            border: '1px solid #ccc',
                            background: '#ffeaa7',
                        },
                    };
                    nodes.push(valueNode);
                    edges.push({ id: `e_${id}_${valId}`, source: id, target: valId });
                    childXs.push(currentX);
                    currentX += GAP_X;
                } else {
                    // recursively process objects or nested arrays
                    const { x: childX } = walk(val, `${path}[]`, depth + 1, id, null);
                    childXs.push(childX);
                }
            }

            if (childXs.length) {
                const minX = Math.min(...childXs);
                const maxX = Math.max(...childXs);
                node.position.x = (minX + maxX) / 2;
            } else {
                node.position.x = currentX;
                currentX += GAP_X;
            }
        }

        // --- PRIMITIVE (key-value pair) ---
        else {
            const valId = nextId();
            const valueNode = {
                id: valId,
                data: { label: String(value), path: `${path}.value`, value, type: 'value' },
                position: { x: currentX, y: (depth + 1) * GAP_Y },
                style: {
                    padding: 8,
                    borderRadius: 8,
                    border: '1px solid #ccc',
                    background: '#ffeaa7',
                },
            };
            nodes.push(valueNode);
            edges.push({ id: `e_${id}_${valId}`, source: id, target: valId });

            node.position.x = currentX;
            currentX += GAP_X;
        }

        return { x: node.position.x };
    }

    walk(json, rootKey, 0);
    return { nodes, edges };
}
