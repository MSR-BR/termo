// Equação de Van der Waals em variáveis reduzidas, como no capítulo 4.
// Script clássico para funcionar também ao abrir o simulador por file://.
(function (root) {
  'use strict';

  function reducedPressure(v, t) {
    return (8 * t / 3) / (v - 1 / 3) - 3 / (v * v);
  }

  function pressureSlope(v, t) {
    return -(8 * t / 3) / ((v - 1 / 3) ** 2) + 6 / (v ** 3);
  }

  function bisect(fn, lower, upper) {
    let left = lower;
    let right = upper;
    let leftValue = fn(left);
    for (let iteration = 0; iteration < 72; iteration += 1) {
      const middle = (left + right) / 2;
      const middleValue = fn(middle);
      if (Math.sign(middleValue) === Math.sign(leftValue)) {
        left = middle;
        leftValue = middleValue;
      } else {
        right = middle;
      }
    }
    return (left + right) / 2;
  }

  // Para t < 1, impõe áreas iguais entre as duas raízes externas da isoterma.
  function maxwellCoexistence(t) {
    if (!Number.isFinite(t) || t <= 0 || t >= 1) return null;

    const liquidSpinodal = bisect((v) => pressureSlope(v, t), 1 / 3 + 1e-6, 1);
    const vaporSpinodal = bisect((v) => pressureSlope(v, t), 1, 20);
    const lowerPressure = Math.max(0, reducedPressure(liquidSpinodal, t)) + 1e-9;
    const upperPressure = reducedPressure(vaporSpinodal, t) - 1e-9;
    if (lowerPressure >= upperPressure) return null;

    function outerVolumes(pressure) {
      const liquid = bisect(
        (v) => reducedPressure(v, t) - pressure,
        1 / 3 + 1e-9,
        liquidSpinodal
      );
      let vaporUpper = 4;
      while (reducedPressure(vaporUpper, t) > pressure && vaporUpper < 1e6) {
        vaporUpper *= 2;
      }
      const vapor = bisect(
        (v) => reducedPressure(v, t) - pressure,
        vaporSpinodal,
        vaporUpper
      );
      return { liquid, vapor };
    }

    function signedArea(pressure) {
      const { liquid, vapor } = outerVolumes(pressure);
      return (8 * t / 3) * Math.log((vapor - 1 / 3) / (liquid - 1 / 3))
        + 3 / vapor - 3 / liquid - pressure * (vapor - liquid);
    }

    const pressure = bisect(signedArea, lowerPressure, upperPressure);
    const { liquid, vapor } = outerVolumes(pressure);
    return { pressure, liquid, vapor, signedArea: signedArea(pressure) };
  }

  root.TermoVdwMaxwell = Object.freeze({ reducedPressure, maxwellCoexistence });
})(globalThis);
