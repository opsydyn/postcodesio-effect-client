import { Effect, Schema } from "effect";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";

import * as PostcodesFull from "../../generated/PostcodesFull.ts";
import { makeApiConfig } from "../ApiConfig.ts";
import { OutcodeResult } from "../Results.ts";

const configureHttpClient = (
	client: HttpClient.HttpClient,
	baseUrl: string,
): HttpClient.HttpClient =>
	client.pipe(HttpClient.mapRequest(HttpClientRequest.prependUrl(baseUrl)));

const program = Effect.gen(function* () {
	const httpClient = yield* HttpClient.HttpClient;
	const client = PostcodesFull.make(configureHttpClient(httpClient, makeApiConfig().baseUrl));

	const [outcode, outcodeResponse] = yield* client.FindOutcode("SW1A", {
		config: { includeResponse: true },
	});
	const resultData = yield* Schema.decodeUnknownEffect(OutcodeResult)(outcode.result);

	return {
		outcode: {
			status: outcodeResponse.status,
			outcode: resultData.outcode,
			countries: resultData.country,
			districts: resultData.admin_district,
			latitude: resultData.latitude,
			longitude: resultData.longitude,
		},
	};
});

const result = await Effect.runPromise(program.pipe(Effect.provide(FetchHttpClient.layer)));

console.log(JSON.stringify(result, null, 2));
