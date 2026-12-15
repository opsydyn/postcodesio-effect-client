import { Schema } from "effect";
import * as HttpApi from "effect/http-api/HttpApi";
import * as HttpApiEndpoint from "effect/http-api/HttpApiEndpoint";
import * as HttpApiGroup from "effect/http-api/HttpApiGroup";

import { BulkLookupRequest } from "../../generated/PostcodesProduction.ts";
import { BulkLookupItem, OutcodeResult, PlaceResult, PostcodeResult } from "../Results.ts";

export class PostcodeNotFound extends Schema.TaggedError<PostcodeNotFound>()(
	"PostcodeNotFound",
	{ postcode: Schema.String },
	{ httpApiStatus: 404 },
) {}

export class OutcodeNotFound extends Schema.TaggedError<OutcodeNotFound>()(
	"OutcodeNotFound",
	{ outcode: Schema.String },
	{ httpApiStatus: 404 },
) {}

export class PlaceNotFound extends Schema.TaggedError<PlaceNotFound>()(
	"PlaceNotFound",
	{ code: Schema.String },
	{ httpApiStatus: 404 },
) {}

export class PostcodesApiGroup extends HttpApiGroup.make("postcodes")
	.add(
		HttpApiEndpoint.get("lookupPostcode", "/postcodes/:postcode", {
			params: { postcode: Schema.String },
			success: PostcodeResult,
			error: PostcodeNotFound,
		}),
	)
	.add(
		HttpApiEndpoint.post("bulkLookupPostcodes", "/postcodes", {
			payload: BulkLookupRequest,
			success: Schema.Array(BulkLookupItem),
		}),
	)
	.add(
		HttpApiEndpoint.get("findOutcode", "/outcodes/:outcode", {
			params: { outcode: Schema.String },
			success: OutcodeResult,
			error: OutcodeNotFound,
		}),
	)
	.add(
		HttpApiEndpoint.get("findPlace", "/places/:code", {
			params: { code: Schema.String },
			success: PlaceResult,
			error: PlaceNotFound,
		}),
	) {}

export class Api extends HttpApi.make("postcodes-spike-api").add(PostcodesApiGroup) {}
