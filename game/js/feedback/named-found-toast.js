// Named feedback: a find is never just "+100". The toast names the exact
// lie that was caught, the points, and how many remain.
export function foundToast(diff, points, remaining) {
  const tail = remaining === 0 ? 'SCENE CLEAR' : `${remaining} TO GO`;
  return `FOUND: ${diff.name} +${points} · ${tail}`;
}

export function wrongToast(streetName, tide, maxTide) {
  return `WRONG TAP: ${streetName} flooded · tide ${tide}/${maxTide}`;
}

export function decoyToast() {
  return 'DECOY: that was only a reflection · tide rises';
}
