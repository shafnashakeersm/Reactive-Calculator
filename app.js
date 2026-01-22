const { fromEvent, combineLatest } = rxjs;
const { map, startWith } = rxjs.operators;

const numA = document.getElementById('numA');
const numB = document.getElementById('numB');
const operation = document.getElementById('operation');
const resultEl = document.getElementById('result');

// Create streams for inputs
const numA$ = fromEvent(numA, 'input').pipe(
  map(e => Number(e.target.value)),
  startWith(0)
);

const numB$ = fromEvent(numB, 'input').pipe(
  map(e => Number(e.target.value)),
  startWith(0)
);

const operation$ = fromEvent(operation, 'change').pipe(
  map(e => e.target.value),
  startWith('add')
);

// Combine all streams
combineLatest([numA$, numB$, operation$]).pipe(
  map(([a, b, op]) => {
    switch (op) {
      case 'add':
        return a + b;
      case 'sub':
        return a - b;
      case 'mul':
        return a * b;
      case 'div':
        return b === 0 ? 'Cannot divide by 0' : a / b;
      default:
        return 0;
    }
  })
).subscribe(result => {
  resultEl.textContent = result;
});
