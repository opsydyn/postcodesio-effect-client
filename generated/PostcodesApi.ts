import * as Data from "effect/Data"
import * as Effect from "effect/Effect"
import type { SchemaError } from "effect/Schema"
import * as Schema from "effect/Schema"
import type * as HttpClient from "effect/http/HttpClient"
import * as HttpClientError from "effect/http/HttpClientError"
import * as HttpClientRequest from "effect/http/HttpClientRequest"
import * as HttpClientResponse from "effect/http/HttpClientResponse"

export type PostcodeCodes = { readonly "admin_district": string, readonly "admin_ward": string, readonly "parish": string, readonly "parliamentary_constituency": string, readonly "ccg": string, readonly "ccg_id": string, readonly "ced": string, readonly "lau2": string, readonly "lsoa": string, readonly "msoa": string, readonly "nuts": string, readonly "pfa": string }

export const PostcodeCodes = Schema.Struct({ "admin_district": Schema.String, "admin_ward": Schema.String, "parish": Schema.String, "parliamentary_constituency": Schema.String, "ccg": Schema.String, "ccg_id": Schema.String, "ced": Schema.String, "lau2": Schema.String, "lsoa": Schema.String, "msoa": Schema.String, "nuts": Schema.String, "pfa": Schema.String }).annotate({ "identifier": "PostcodeCodes" })

export type PostcodeResult = { readonly "postcode": string, readonly "quality": 1 | 2 | 3 | 4 | 5 | 6 | 9, readonly "eastings": number | null, readonly "northings": number | null, readonly "country": string, readonly "nhs_ha": string | null, readonly "longitude": number | null, readonly "latitude": number | null, readonly "european_electoral_region": string | null, readonly "primary_care_trust": string | null, readonly "region": string | null, readonly "lsoa": string | null, readonly "msoa": string | null, readonly "parish"?: string | null, readonly "parliamentary_constituency": string | null, readonly "admin_county"?: string | null, readonly "admin_district": string | null, readonly "admin_ward": string | null, readonly "ccg": string | null, readonly "ced"?: string | null, readonly "nuts": string, readonly "pfa": string | null, readonly "codes": PostcodeCodes }

export const PostcodeResult = Schema.Struct({ "postcode": Schema.String, "quality": Schema.Literals([1, 2, 3, 4, 5, 6, 9]), "eastings": Schema.Union([Schema.Int, Schema.Null]), "northings": Schema.Union([Schema.Int, Schema.Null]), "country": Schema.String, "nhs_ha": Schema.Union([Schema.String, Schema.Null]), "longitude": Schema.Union([Schema.Finite, Schema.Null]), "latitude": Schema.Union([Schema.Finite, Schema.Null]), "european_electoral_region": Schema.Union([Schema.String, Schema.Null]), "primary_care_trust": Schema.Union([Schema.String, Schema.Null]), "region": Schema.Union([Schema.String, Schema.Null]), "lsoa": Schema.Union([Schema.String, Schema.Null]), "msoa": Schema.Union([Schema.String, Schema.Null]), "parish": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "parliamentary_constituency": Schema.Union([Schema.String, Schema.Null]), "admin_county": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "admin_district": Schema.Union([Schema.String, Schema.Null]), "admin_ward": Schema.Union([Schema.String, Schema.Null]), "ccg": Schema.Union([Schema.String, Schema.Null]), "ced": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "nuts": Schema.String, "pfa": Schema.Union([Schema.String, Schema.Null]), "codes": PostcodeCodes }).annotate({ "identifier": "PostcodeResult" })

export type PostcodeEnvelope = { readonly "status": 200, readonly "result": PostcodeResult }

export const PostcodeEnvelope = Schema.Struct({ "status": Schema.Literal(200), "result": PostcodeResult }).annotate({ "identifier": "PostcodeEnvelope" })

export type ErrorEnvelope = { readonly "status": 404, readonly "error": string }

export const ErrorEnvelope = Schema.Struct({ "status": Schema.Literal(404), "error": Schema.String }).annotate({ "identifier": "ErrorEnvelope" })

export type BulkLookupRequest = { readonly "postcodes": globalThis.ReadonlyArray<string> }

export const BulkLookupRequest = Schema.Struct({ "postcodes": Schema.Array(Schema.String).check(Schema.isMinLength(1).annotate({ "expected": "a value with a length of at least 1" })) }).annotate({ "identifier": "BulkLookupRequest" })

export type BulkLookupItem = { readonly "query": string, readonly "result": PostcodeResult | null }

export const BulkLookupItem = Schema.Struct({ "query": Schema.String, "result": Schema.Union([PostcodeResult, Schema.Null], { mode: "oneOf" }) }).annotate({ "identifier": "BulkLookupItem" })

export type BulkPostcodeEnvelope = { readonly "status": 200, readonly "result": globalThis.ReadonlyArray<BulkLookupItem> }

export const BulkPostcodeEnvelope = Schema.Struct({ "status": Schema.Literal(200), "result": Schema.Array(BulkLookupItem) }).annotate({ "identifier": "BulkPostcodeEnvelope" })

export type OutcodeResult = { readonly "outcode": string, readonly "longitude": number | null, readonly "latitude": number | null, readonly "northings": number | null, readonly "eastings": number | null, readonly "admin_county": globalThis.ReadonlyArray<string>, readonly "admin_district": globalThis.ReadonlyArray<string>, readonly "admin_ward": globalThis.ReadonlyArray<string>, readonly "country": globalThis.ReadonlyArray<string>, readonly "parish": globalThis.ReadonlyArray<string>, readonly "parliamentary_constituency": globalThis.ReadonlyArray<string> }

export const OutcodeResult = Schema.Struct({ "outcode": Schema.String, "longitude": Schema.Union([Schema.Finite, Schema.Null]), "latitude": Schema.Union([Schema.Finite, Schema.Null]), "northings": Schema.Union([Schema.Int, Schema.Null]), "eastings": Schema.Union([Schema.Int, Schema.Null]), "admin_county": Schema.Array(Schema.String), "admin_district": Schema.Array(Schema.String), "admin_ward": Schema.Array(Schema.String), "country": Schema.Array(Schema.String), "parish": Schema.Array(Schema.String), "parliamentary_constituency": Schema.Array(Schema.String) }).annotate({ "identifier": "OutcodeResult" })

export type OutcodeEnvelope = { readonly "status": 200, readonly "result": OutcodeResult }

export const OutcodeEnvelope = Schema.Struct({ "status": Schema.Literal(200), "result": OutcodeResult }).annotate({ "identifier": "OutcodeEnvelope" })

export type PlaceResult = { readonly "code": string, readonly "name_1": string, readonly "name_1_lang"?: string | null, readonly "name_2"?: string | null, readonly "name_2_lang"?: string | null, readonly "local_type": string, readonly "outcode": string, readonly "county_unitary": string, readonly "county_unitary_type": string, readonly "district_borough"?: string | null, readonly "district_borough_type"?: string | null, readonly "region": string, readonly "country": string, readonly "longitude": number, readonly "latitude": number, readonly "eastings": number, readonly "northings": number, readonly "min_eastings": number, readonly "min_northings": number, readonly "max_eastings": number, readonly "max_northings": number }

export const PlaceResult = Schema.Struct({ "code": Schema.String, "name_1": Schema.String, "name_1_lang": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "name_2": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "name_2_lang": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "local_type": Schema.String, "outcode": Schema.String, "county_unitary": Schema.String, "county_unitary_type": Schema.String, "district_borough": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "district_borough_type": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "region": Schema.String, "country": Schema.String, "longitude": Schema.Finite, "latitude": Schema.Finite, "eastings": Schema.Int, "northings": Schema.Int, "min_eastings": Schema.Int, "min_northings": Schema.Int, "max_eastings": Schema.Int, "max_northings": Schema.Int }).annotate({ "identifier": "PlaceResult" })

export type PlaceEnvelope = { readonly "status": 200, readonly "result": PlaceResult }

export const PlaceEnvelope = Schema.Struct({ "status": Schema.Literal(200), "result": PlaceResult }).annotate({ "identifier": "PlaceEnvelope" })

export type LookupPostcodePathParams = { readonly "postcode": string }

export const LookupPostcodePathParams = Schema.Struct({ "postcode": Schema.String })

export type LookupPostcode200 = PostcodeEnvelope

export const LookupPostcode200 = PostcodeEnvelope

export type LookupPostcode404 = ErrorEnvelope

export const LookupPostcode404 = ErrorEnvelope

export type BulkLookupPostcodesRequestJson = BulkLookupRequest

export const BulkLookupPostcodesRequestJson = BulkLookupRequest

export type BulkLookupPostcodes200 = BulkPostcodeEnvelope

export const BulkLookupPostcodes200 = BulkPostcodeEnvelope

export type FindOutcodePathParams = { readonly "outcode": string }

export const FindOutcodePathParams = Schema.Struct({ "outcode": Schema.String })

export type FindOutcode200 = OutcodeEnvelope

export const FindOutcode200 = OutcodeEnvelope

export type FindOutcode404 = ErrorEnvelope

export const FindOutcode404 = ErrorEnvelope

export type FindPlacePathParams = { readonly "code": string }

export const FindPlacePathParams = Schema.Struct({ "code": Schema.String })

export type FindPlace200 = PlaceEnvelope

export const FindPlace200 = PlaceEnvelope

export type FindPlace404 = ErrorEnvelope

export const FindPlace404 = ErrorEnvelope

export interface OperationConfig {
  /**
   * Whether or not the response should be included in the value returned from
   * an operation.
   *
   * If set to `true`, a tuple of `[A, HttpClientResponse]` will be returned,
   * where `A` is the success type of the operation.
   *
   * If set to `false`, only the success type of the operation will be returned.
   */
  readonly includeResponse?: boolean | undefined
}

/**
 * A utility type which optionally includes the response in the return result
 * of an operation based upon the value of the `includeResponse` configuration
 * option.
 */
export type WithOptionalResponse<A, Config extends OperationConfig | undefined> = Config extends {
  readonly includeResponse: true
} ? [A, HttpClientResponse.HttpClientResponse]
  : Config extends { readonly includeResponse?: false | undefined } | undefined ? A
  : A | [A, HttpClientResponse.HttpClientResponse]

export const make = <E, R>(
  httpClient: HttpClient.HttpClient.With<E, R>,
  options: {
    readonly transformClient?: ((client: HttpClient.HttpClient.With<E, R>) => Effect.Effect<HttpClient.HttpClient.With<E, R>>) | undefined
  } = {}
): PostcodesApi<E, R> => {
  const unexpectedStatus = (response: HttpClientResponse.HttpClientResponse) =>
    Effect.flatMap(
      Effect.orElseSucceed(response.json, () => "Unexpected status code"),
      (description) =>
        Effect.fail(
          new HttpClientError.HttpClientError({
            reason: new HttpClientError.StatusCodeError({
              request: response.request,
              response,
              description: typeof description === "string" ? description : JSON.stringify(description),
            }),
          }),
        ),
    )
  const withResponse = <Config extends OperationConfig>(config: Config | undefined) => (
    f: (response: HttpClientResponse.HttpClientResponse) => Effect.Effect<any, any>,
  ): (request: HttpClientRequest.HttpClientRequest) => Effect.Effect<any, any, R> => {
    const withOptionalResponse = (
      config?.includeResponse
        ? (response: HttpClientResponse.HttpClientResponse) => Effect.map(f(response), (a) => [a, response])
        : (response: HttpClientResponse.HttpClientResponse) => f(response)
    ) as any
    return options?.transformClient
      ? (request) =>
          Effect.flatMap(
            Effect.flatMap(options.transformClient!(httpClient), (client) => client.execute(request)),
            withOptionalResponse
          )
      : (request) => Effect.flatMap(httpClient.execute(request), withOptionalResponse)
  }
  const __encodePathParam = (
    name: string,
    value: unknown,
    style: "simple" | "label" | "matrix",
    explode: boolean,
  ): string => {
    const encode = (value: unknown): string => {
      if (typeof value !== "string" && typeof value !== "number" && typeof value !== "boolean") {
        throw new TypeError("Path parameters must be scalars or arrays of scalars")
      }
      return encodeURIComponent(String(value)).replace(/[!'()*]/g, (char) => "%" + char.charCodeAt(0).toString(16).toUpperCase())
    }
    const values = Array.isArray(value) ? value.map(encode) : [encode(value)]
    if (values.length === 0) throw new TypeError("Path parameter arrays must be non-empty")
    switch (style) {
      case "simple": {
        const result = values.join(",")
        if (result === "") throw new TypeError("Path parameters must be non-empty")
        return result
      }
      case "label": return "." + values.join(explode ? "." : ",")
      case "matrix": {
        const prefix = ";" + encode(name)
        return explode
          ? values.map((value) => prefix + (value === "" ? "" : "=" + value)).join("")
          : prefix + "=" + values.join(",")
      }
    }
  }
  const __makePathRequest = (
    method: (url: string) => HttpClientRequest.HttpClientRequest,
    parameters: ReadonlyArray<unknown>,
    getPath: () => string,
  ) => Effect.suspend(() => {
    const fail = (description: string, cause?: unknown) => Effect.fail(
      new HttpClientError.HttpClientError({
        reason: new HttpClientError.InvalidUrlError({
          request: method(""),
          cause,
          description,
        }),
      }),
    )
    if (parameters.some((value) => typeof value === "string" && (value === "" || /^(?:\.|%2e){1,2}$/i.test(value)))) {
      return fail("Path parameters must be non-empty and cannot be dot segments")
    }
    let path: string
    try {
      path = getPath()
    } catch (cause) {
      return fail("Failed to encode path parameter", cause)
    }
    if (path.split("/").some((segment) => /^(?:\.|%2e){1,2}$/i.test(segment))) {
      return fail("Request paths cannot contain dot segments")
    }
    return Effect.succeed(method(path))
  })
  const decodeSuccess =
    <Schema extends Schema.Constraint>(schema: Schema) =>
    (response: HttpClientResponse.HttpClientResponse) =>
      HttpClientResponse.schemaBodyJson(schema)(response)
  const decodeError =
    <const Tag extends string, Schema extends Schema.Constraint>(tag: Tag, schema: Schema) =>
    (response: HttpClientResponse.HttpClientResponse) =>
      Effect.flatMap(
        HttpClientResponse.schemaBodyJson(schema)(response),
        (cause) => Effect.fail(PostcodesApiError(tag, cause, response)),
      )
  return {
    httpClient,
    "lookupPostcode": (postcode, options: Parameters<PostcodesApi["lookupPostcode"]>[1]) => __makePathRequest(HttpClientRequest.get, [postcode], () => "/postcodes/" + __encodePathParam("postcode", postcode, "simple", false) + "").pipe(
    Effect.flatMap((request) => request.pipe(
      withResponse(options?.config)(HttpClientResponse.matchStatus({
      "2xx": decodeSuccess(LookupPostcode200),
      "404": decodeError("LookupPostcode404", LookupPostcode404),
      orElse: unexpectedStatus
    }))
    ))
  ),
    "bulkLookupPostcodes": (options: Parameters<PostcodesApi["bulkLookupPostcodes"]>[0]) => HttpClientRequest.post("/postcodes").pipe(
      HttpClientRequest.bodyJsonUnsafe(options.payload),
      withResponse(options.config)(HttpClientResponse.matchStatus({
      "2xx": decodeSuccess(BulkLookupPostcodes200),
      orElse: unexpectedStatus
    }))
    ),
    "findOutcode": (outcode, options: Parameters<PostcodesApi["findOutcode"]>[1]) => __makePathRequest(HttpClientRequest.get, [outcode], () => "/outcodes/" + __encodePathParam("outcode", outcode, "simple", false) + "").pipe(
    Effect.flatMap((request) => request.pipe(
      withResponse(options?.config)(HttpClientResponse.matchStatus({
      "2xx": decodeSuccess(FindOutcode200),
      "404": decodeError("FindOutcode404", FindOutcode404),
      orElse: unexpectedStatus
    }))
    ))
  ),
    "findPlace": (code, options: Parameters<PostcodesApi["findPlace"]>[1]) => __makePathRequest(HttpClientRequest.get, [code], () => "/places/" + __encodePathParam("code", code, "simple", false) + "").pipe(
    Effect.flatMap((request) => request.pipe(
      withResponse(options?.config)(HttpClientResponse.matchStatus({
      "2xx": decodeSuccess(FindPlace200),
      "404": decodeError("FindPlace404", FindPlace404),
      orElse: unexpectedStatus
    }))
    ))
  )
  }
}

export interface PostcodesApi<E = HttpClientError.HttpClientError, R = never> {
  readonly httpClient: HttpClient.HttpClient.With<E, R>
  /**
* Lookup a postcode
*/
readonly "lookupPostcode": {
    <Config extends OperationConfig | undefined = undefined>(postcode: (typeof LookupPostcodePathParams.Encoded)["postcode"], options: { readonly config: Config }): Effect.Effect<WithOptionalResponse<LookupPostcode200, Config>, E | HttpClientError.HttpClientError | SchemaError | PostcodesApiError<"LookupPostcode404", LookupPostcode404>, R>;
    <Config extends OperationConfig | undefined = undefined>(postcode: (typeof LookupPostcodePathParams.Encoded)["postcode"], options: { readonly config?: Config | undefined } | undefined): Effect.Effect<WithOptionalResponse<LookupPostcode200, Config | undefined>, E | HttpClientError.HttpClientError | SchemaError | PostcodesApiError<"LookupPostcode404", LookupPostcode404>, R>;
  }
  /**
* Bulk postcode lookup
*/
readonly "bulkLookupPostcodes": {
    <Config extends OperationConfig | undefined = undefined>(options: { readonly payload: typeof BulkLookupPostcodesRequestJson.Encoded; readonly config: Config }): Effect.Effect<WithOptionalResponse<BulkLookupPostcodes200, Config>, E | HttpClientError.HttpClientError | SchemaError, R>;
    <Config extends OperationConfig | undefined = undefined>(options: { readonly payload: typeof BulkLookupPostcodesRequestJson.Encoded; readonly config?: Config | undefined }): Effect.Effect<WithOptionalResponse<BulkLookupPostcodes200, Config | undefined>, E | HttpClientError.HttpClientError | SchemaError, R>;
  }
  /**
* Find an outward code
*/
readonly "findOutcode": {
    <Config extends OperationConfig | undefined = undefined>(outcode: (typeof FindOutcodePathParams.Encoded)["outcode"], options: { readonly config: Config }): Effect.Effect<WithOptionalResponse<FindOutcode200, Config>, E | HttpClientError.HttpClientError | SchemaError | PostcodesApiError<"FindOutcode404", FindOutcode404>, R>;
    <Config extends OperationConfig | undefined = undefined>(outcode: (typeof FindOutcodePathParams.Encoded)["outcode"], options: { readonly config?: Config | undefined } | undefined): Effect.Effect<WithOptionalResponse<FindOutcode200, Config | undefined>, E | HttpClientError.HttpClientError | SchemaError | PostcodesApiError<"FindOutcode404", FindOutcode404>, R>;
  }
  /**
* Find a place by ID
*/
readonly "findPlace": {
    <Config extends OperationConfig | undefined = undefined>(code: (typeof FindPlacePathParams.Encoded)["code"], options: { readonly config: Config }): Effect.Effect<WithOptionalResponse<FindPlace200, Config>, E | HttpClientError.HttpClientError | SchemaError | PostcodesApiError<"FindPlace404", FindPlace404>, R>;
    <Config extends OperationConfig | undefined = undefined>(code: (typeof FindPlacePathParams.Encoded)["code"], options: { readonly config?: Config | undefined } | undefined): Effect.Effect<WithOptionalResponse<FindPlace200, Config | undefined>, E | HttpClientError.HttpClientError | SchemaError | PostcodesApiError<"FindPlace404", FindPlace404>, R>;
  }
}

export interface PostcodesApiError<Tag extends string, E> {
  readonly _tag: Tag
  readonly request: HttpClientRequest.HttpClientRequest
  readonly response: HttpClientResponse.HttpClientResponse
  readonly cause: E
}

class PostcodesApiErrorImpl extends Data.Error<{
  _tag: string
  cause: any
  request: HttpClientRequest.HttpClientRequest
  response: HttpClientResponse.HttpClientResponse
}> {}

export const PostcodesApiError = <Tag extends string, E>(
  tag: Tag,
  cause: E,
  response: HttpClientResponse.HttpClientResponse,
): PostcodesApiError<Tag, E> =>
  new PostcodesApiErrorImpl({
    _tag: tag,
    cause,
    response,
    request: response.request,
  }) as any

