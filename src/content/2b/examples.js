
// min_cells includes the start and destination. Update it when changing the grid.
export default [
  { id: 'example_1', image: 'examples/example_1_2b.png', start: [0,1], end: [3,2], min_cells: 5, maze: [
    ['white','green','white','purple'], ['white','white','blue','white'],
    ['white','orange','white','red'], ['blue','white','red','yellow']
  ]},
  { id: 'example_2', image: 'examples/example_2_2b.png', start: [0,2], end: [2,3], min_cells: 4, maze: [
    ['yellow','white','red','white'], ['white','purple','yellow','white'],
    ['blue','orange','blue','white'], ['white','white','green','purple']
  ]}
];
