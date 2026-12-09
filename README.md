# Polynomial and Rational Explorer

Graph and solve polynomial and rational equations and inequalities with sign intervals, holes, and poles.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/polynomial-rational-explorer/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

Enter a sum of monomials up to degree 10 or a list of coefficients starting with the highest power. Decimal and scientific notation are allowed. Use the target to solve P(x)/Q(x) = c or one of the four one-sided inequalities. For example, (x²−1)/(x−1) = 2 has no solution because x = 1 is excluded.

The solver isolates real roots using derivative roots and bisection, then samples the sign between boundary points. It retains the zeros of the original denominator after cancellation. Hollow circles mark removable holes and dashed pink lines mark poles. Shading marks solution intervals, and the sign table shows which intervals meet the requested relation. The graph spans the chosen viewport, while the solution covers the full real domain. Enter an x value in **Inspect x** to see the rational value, domain exclusions, and whether that point satisfies the relation.

Boundaries are numerical estimates. Closely spaced or ill-conditioned roots can merge within the tolerance. A zero denominator is rejected.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
