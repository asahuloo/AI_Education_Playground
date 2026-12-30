export function transform(matrix: readonly number[], x: number, y: number) {
  const [a, b, c, d] = matrix;
  return { x: a * x + b * y, y: c * x + d * y };
}
export function determinant(matrix: readonly number[]) {
  return matrix[0] * matrix[3] - matrix[1] * matrix[2];
}
