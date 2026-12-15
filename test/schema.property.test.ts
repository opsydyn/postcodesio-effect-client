import { describe, test } from "bun:test";

import { Schema } from "effect";

import { BulkLookupItem, ErrorEnvelope, PostcodeResult } from "../src/index.ts";
import { checkProperty } from "./helpers/checkProperty.ts";

describe("schema properties", () => {
	test("PostcodeResult region is always string | null — never undefined", () => {
		return checkProperty(
			PostcodeResult,
			(value) => value.region === null || typeof value.region === "string",
		);
	});

	test("PostcodeResult decode is total — arbitrary and decoder are consistent", () => {
		const decode = Schema.decodeUnknownSync(PostcodeResult);
		return checkProperty(PostcodeResult, (value) => {
			decode(value); // throws if generated value doesn't satisfy the schema
			return true;
		});
	});

	test("BulkLookupItem result is PostcodeResult | null — never undefined", () => {
		return checkProperty(BulkLookupItem, (item) => item.result !== undefined);
	});

	test("ErrorEnvelope status is always the literal 404", () => {
		return checkProperty(ErrorEnvelope, (envelope) => envelope.status === 404);
	});

	test("well-formed Unicode path encoding roundtrip: decodeURIComponent(encodeURIComponent(s)) === s", () => {
		return checkProperty(Schema.String.check(Schema.makeFilter((s) => s.isWellFormed())), (s) => {
			const encoded = encodeURIComponent(s);
			const decoded = decodeURIComponent(encoded);
			return decoded === s;
		});
	});
});
