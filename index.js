const { of, from, merge, concat, zip } = require('rxjs');
const { map, filter, mergeMap, reduce } = require('rxjs/operators');

const numbers = of(1, 2, 3, 4, 5);

numbers.pipe(
  map(n => n * 2)
).subscribe(n => console.log('Map Output:', n));

numbers.pipe(
  filter(n => n % 2 === 0)
).subscribe(n => console.log('Filter Output:', n));

numbers.pipe(
  mergeMap(n => of(n, n * 10))
).subscribe(n => console.log('FlatMap Output:', n));

numbers.pipe(
  reduce((acc, val) => acc + val, 0)
).subscribe(sum => console.log('Reduce Output:', sum));

const flux1 = of(1, 2, 3);
const flux2 = of(4, 5, 6);

merge(flux1, flux2).subscribe(n => console.log('Merge Output:', n));

const letters = of('A', 'B', 'C');

zip(flux1, letters).subscribe(([n, l]) => 
  console.log('Zip Output:', n + '-' + l)
);

concat(flux1, flux2).subscribe(n => console.log('Concat Output:', n));

