// sampleGraph.js
// Sample circuit graph used for testing the solver
const sampleGraph = {
    nodes: [
        {
            id: "N1",
            connectedComponents: ["Battery1", "R1"]
        },
        {
            id: "N2",
            connectedComponents: ["R1"]
        }
    ],
    branches: [
        {
            id: "B1",
            from: "N1",
            to: "N2",
            component: "R1"
        }
    ],
    components: [
        {
            id: "Battery1",
            type: "battery",
            voltage: 10
        },
        {
            id: "R1",
            type: "resistor",
            resistance: 100
        }
    ]
};
export default sampleGraph;