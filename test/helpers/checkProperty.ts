import { expect } from "bun:test";

import { Arbitrary, Effect, Schema } from "effect";

export async function checkProperty<S extends Schema.Constraint, E = never>(
	schema: S,
	property: Parameters<typeof Arbitrary.checkEffect<S["Type"], E>>[1],
	runs = 100,
) {
	const result = await Effect.runPromise(
		Arbitrary.checkEffect(Arbitrary.schema(schema), property, { runs }),
	);
	expect(Arbitrary.formatCheckFailure(result)).toBeUndefined();
}
