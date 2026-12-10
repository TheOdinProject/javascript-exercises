const contains = require("./contains");

describe("simple object", () => {
  test("finds present number", () => {
    const object = { property: 44 };

    expect(contains(object, 44)).toBe(true);
  });

  test.skip("finds present string", () => {
    const object = { property: "foo" };

    expect(contains(object, "foo")).toBe(true);
  });

  test.skip("finds present NaN value", () => {
    const object = { property: NaN };

    expect(contains(object, NaN)).toBe(true);
  });

  test.skip("finds present null value", () => {
    const object = { property: null };

    expect(contains(object, null)).toBe(true);
  });

  test.skip("finds value when present but not in 'first' property", () => {
    const object = { property1: "foo", property2: "bar" };

    expect(contains(object, "bar")).toBe(true);
  });

  test.skip("finds a present array", () => {
    const arrayToFind = [42];
    const object = { property: arrayToFind };

    expect(contains(object, arrayToFind)).toBe(true);
  });

  test.skip("finds a present object", () => {
    const objectToFind = { property: 42 };
    const object = { property: objectToFind };

    expect(contains(object, objectToFind)).toBe(true);
  });

  test.skip("detects when given value is not present", () => {
    const object = { property: "foo" };

    expect(contains(object, "bar")).toBe(false);
  });

  test.skip("does not mistake strings for numbers", () => {
    const object = { property: 44 };

    expect(contains(object, "44")).toBe(false);
  });

  test.skip("only finds non-primitive if referentially equal", () => {
    const objectToFind = { property: 42 };
    const differentObjectThatOnlyLooksTheSame = { property: 42 };
    const object = { property: differentObjectThatOnlyLooksTheSame };

    expect(contains(object, objectToFind)).toBe(false);
  });
});

describe("nested objects", () => {
  test.skip("finds present number", () => {
    const object = { property: { nestedProperty: 44 } };

    expect(contains(object, 44)).toBe(true);
  });

  test.skip("finds present string", () => {
    const object = { property: { nestedProperty: "foo" } };

    expect(contains(object, "foo")).toBe(true);
  });

  test.skip("finds present null", () => {
    const object = { property: { nestedProperty: null } };

    expect(contains(object, null)).toBe(true);
  });

  test.skip("finds value when present but not in the 'first' nested object", () => {
    const object = {
      property1: { nestedProperty: "foo" },
      property2: { nestedProperty: "bar" },
    };

    expect(contains(object, "bar")).toBe(true);
  });

  test.skip("finds value when present and nested within an array", () => {
    const object = { property: ["bar"] };

    expect(contains(object, "bar")).toBe(true);
  });

  test.skip("finds a present array", () => {
    const nonPrimitive = [42];
    const object = { property: { nestedProperty: nonPrimitive } };

    expect(contains(object, nonPrimitive)).toBe(true);
  });

  test.skip("detects when given value is not present", () => {
    const object = {
      property1: { nestedProperty: "foo" },
      property2: { nestedProperty: "bar" },
    };

    expect(contains(object, "not here!")).toBe(false);
  });

  test.skip("finds value present in a very deeply nested object", () => {
    const object = {
      property: {
        nestedProperty: {
          deeplyNestedProperty: {
            veryDeeplyNestedProperty: "foo",
          },
        },
      },
    };

    expect(contains(object, "foo")).toBe(true);
  });

  test.skip("finds value present in a very complex object", () => {
    const object = {
      property1: {
        nestedProperty: {
          deeplyNestedProperty1: 42,
          deeplyNestedProperty2: {
            veryDeeplyNestedProperty: "foo",
          },
          deeplyNestedProperty3: "bar",
        },
      },
      property2: [
        "e",
        {
          deeplyNestedProperty1: NaN,
          deeplyNestedProperty2: {
            veryDeeplyNestedProperty: "find me!",
          },
          deeplyNestedProperty3: null,
        },
      ],
    };

    expect(contains(object, "find me!")).toBe(true);
  });
});

