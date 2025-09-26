/* eslint-disable no-undef */
import { expect } from "chai";
import { shuffle } from "../src/shuffle.js";

describe("Shuffle Function Tests", () => {
  it("should return an array of the same length", () => {
    const originalArray = [1, 2, 3, 4, 5];
    const shuffledArray = shuffle(originalArray);

    expect(shuffledArray).to.have.lengthOf(originalArray.length);
  });

  it("should contain all the same elements", () => {
    const originalArray = [1, 2, 3, 4, 5];
    const shuffledArray = shuffle(originalArray);

    originalArray.forEach((item) => {
      expect(shuffledArray).to.include(item);
    });
  });

  it("should not modify the original array", () => {
    const originalArray = [1, 2, 3, 4, 5];
    const originalCopy = [...originalArray];

    shuffle(originalArray);

    expect(originalArray).to.deep.equal(originalCopy);
  });

  it("should shuffle array indexes", () => {
    const originalArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const shuffledArray = shuffle(originalArray);

    let hasChanged = false;
    for (let i = 0; i < originalArray.length; i++) {
      if (originalArray[i] !== shuffledArray[i]) {
        hasChanged = true;
        break;
      }
    }

    expect(hasChanged).to.be.true;
  });
});
