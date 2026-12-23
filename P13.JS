function largestOfThree(a, b, c) {
  let largest = a;
  if (b > largest) {
    largest = b;
  }
  if (c > largest) {
    largest = c;
  }
  return largest;
}

console.log(largestOfThree(78854858458458, 12342532543453452, 758798749872398472975)); // 输出 12
