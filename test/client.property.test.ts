import { afterAll, beforeAll, describe, expect, test } from "bun:test";

import { Effect, Layer, Schema } from "effect";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as HttpClientError from "effect/http/HttpClientError";

import { isApiNotFoundError, PostcodesClient } from "../src/index.ts";
import { checkProperty } from "./helpers/checkProperty.ts";
import {
	getSpikeMockServerBaseUrl,
	startSpikeMockServer,
	stopSpikeMockServer,
} from "./helpers/mockServer.ts";

let server: ReturnType<typeof startSpikeMockServer>;
let baseUrl: string;

beforeAll(() => {
	server = startSpikeMockServer();
	baseUrl = getSpikeMockServerBaseUrl(server);
});

afterAll(() => {
	stopSpikeMockServer(server);
});

describe("client behavioral properties", () => {
	test("lookupPostcode confines valid input to one segment and rejects invalid paths", async () => {
		// Build the layer once outside the property so it is not rebuilt per iteration.
		const layer = PostcodesClient.layer({ baseUrl }).pipe(Layer.provide(FetchHttpClient.layer));

		await checkProperty(
			Schema.NonEmptyString,
			(postcode) =>
				PostcodesClient.pipe(
					Effect.flatMap((client) => client.lookupPostcode(postcode)),
					Effect.match({
						onFailure: (error) =>
							isApiNotFoundError(error) ||
							((!postcode.isWellFormed() || /^(?:\.|%2e){1,2}$/i.test(postcode)) &&
								HttpClientError.isHttpClientError(error) &&
								error.reason._tag === "InvalidUrlError"),
						onSuccess: () => true,
					}),
					Effect.provide(layer),
				),
			25,
		);
	});

	test("bulkLookupPostcodes always returns an array for any non-empty input", async () => {
		const layer = PostcodesClient.layer({ baseUrl }).pipe(Layer.provide(FetchHttpClient.layer));

		await checkProperty(
			Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
			(postcodes) =>
				PostcodesClient.pipe(
					Effect.flatMap((client) => client.bulkLookupPostcodes(postcodes)),
					Effect.map(Array.isArray),
					Effect.provide(layer),
				),
			25,
		);
	});

	test("PostcodesClient.Default provides the complete public operation surface", async () => {
		const service = await Effect.runPromise(
			Effect.gen(function* () {
				return yield* PostcodesClient;
			}).pipe(Effect.provide(PostcodesClient.Default)),
		);
		expect(typeof service.lookupPostcode).toBe("function");
		expect(typeof service.bulkLookupPostcodes).toBe("function");
		expect(typeof service.findOutcode).toBe("function");
		expect(typeof service.findPlace).toBe("function");
		expect(typeof service.randomPostcode).toBe("function");
		expect(typeof service.searchPostcodes).toBe("function");
		expect(typeof service.findNearestPostcodes).toBe("function");
		expect(typeof service.searchPlaces).toBe("function");
		expect(typeof service.randomPlace).toBe("function");
		expect(typeof service.lookupTerminatedPostcode).toBe("function");
		expect(typeof service.lookupScottishPostcode).toBe("function");
	});
});
