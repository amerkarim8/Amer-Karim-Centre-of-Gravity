# Amer Karim — Centre of Gravity and Stability (مركز الثقل والاتزان)

An Arabic worksheet page for the mechanics part of the Thanawiya Amma physics course: the centre of gravity of a composite lamina, the toppling-versus-sliding question on an inclined plane, and the resting position of a lamina hung from a point.

Live page: https://amerkarim8.github.io/Amer-Karim-Centre-of-Gravity/

## What it does

**Card 1 — centre of gravity of a composite lamina.** Each line is one rectangle: a sign (`+` adds, `−` cuts a hole), then the width, the height, and the x and y of its lower-left corner in metres. The page shows a table of every part with its signed area and its own centroid, then the total area and the centre of gravity

    x̄ = Σ A x / Σ A        ȳ = Σ A y / Σ A

This is how the exam builds an L-shaped or T-shaped plate, and how it cuts a window out of a rectangular plate.

**Card 2 — topple or slide.** Give the width of the base, the height of the centre of gravity above the base, the slope angle and the coefficient of friction. The body starts to topple when the vertical through its centre of gravity passes outside the base, that is when

    tan θ > (b / 2) / h

and it starts to slide when `tan θ > μ`. The page compares the two thresholds and says which happens first at the angle you gave, and it names the case where both thresholds coincide.

**Card 3 — a lamina hung from a point.** Give the horizontal and vertical distances from the point of suspension to the centre of gravity. The lamina turns until the line from the point of suspension to the centre of gravity is vertical, a turn of

    φ = atan(x / y)

and the page also reports the angle the horizontal edge then makes with the vertical.

## Refusals (all in Arabic)

- Fewer than two rectangles, a line that is not five tokens, or a line that does not start with `+` or `−`.
- A width or height of zero or less, or a token that is not a number.
- Cuts that remove the whole area, or cuts larger than the added area.
- A base width or a centre-of-gravity height of zero or less.
- A slope angle outside 0 to 90 degrees, or a negative coefficient of friction.
- A negative horizontal distance in card 3, or a vertical distance of zero or less.

## Limits

- Card 1 handles rectangles only. A triangle, a quarter circle or any other shape has to be split into rectangles by the student, which is what the exam asks for anyway.
- The plate is treated as uniform, so the centre of gravity of the area is the centre of gravity of the mass. There is no density input.
- Card 2 treats the body as a block on a plane with a single coefficient of friction and no rolling, no deformation and no wind. It compares thresholds; it does not integrate the motion.
- Card 3 assumes the lamina is free to turn about the point of suspension with no friction there, and that the centre of gravity is the only thing that decides the resting position.
- Nothing here covers metacentric height or floating bodies; that is the buoyancy page.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions. The page loads the same `lib.js` the tests load.

## Licence

MIT.
