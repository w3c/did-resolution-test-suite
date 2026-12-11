# Normative statements

Every sentence with an RFC 2119 keyword in
[Decentralized Identifier Resolution (DID Resolution) v1](https://www.w3.org/TR/did-resolution/),
W3C Candidate Recommendation Draft, 30 November 2026. The statement text
is the spec's, verbatim. The same list is in
[`tests/normative-statements.js`](../tests/normative-statements.js).

- 96 statements, 64 of them MUST or REQUIRED.
- 25 of the 64 MUST or REQUIRED statements have an existing test.
- SHOULD, MAY, OPTIONAL and NOT REQUIRED statements are listed but not tested.

The key is the section number and the statement's position in that
section. It links to the section in the spec. "Test" names the existing
test, by file and title, that covers the statement.


## 3. DID Parameters

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [3 (1)](https://www.w3.org/TR/did-resolution/#did-parameters) | MUST | For each DID parameter that is present, its associated value MUST be a scalar value string serialized into ASCII according to section 3.1 of RFC3987. | none |
| [3 (2)](https://www.w3.org/TR/did-resolution/#did-parameters) | SHOULD | Some DID parameters are completely independent of any specific DID method and SHOULD function the same way for all DIDs. | not tested (SHOULD/MAY) |
| [3 (3)](https://www.w3.org/TR/did-resolution/#did-parameters) | OPTIONAL | Support for all DID Parameters is OPTIONAL. | not tested (SHOULD/MAY) |
| [3 (4)](https://www.w3.org/TR/did-resolution/#did-parameters) | MUST | If present, the associated value MUST be represented in the datetime format as defined in 3.1 Datetime. | none |
| [3 (5)](https://www.w3.org/TR/did-resolution/#did-parameters) | RECOMMENDED | For maximum interoperability, it is RECOMMENDED that DID parameters use the DID Document Properties Extensions mechanism [DID-EXTENSIONS-PROPERTIES], to avoid collision with other uses of the same DID parameter with different semantics. | not tested (SHOULD/MAY) |

## 3.1 Datetime

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [3.1 (1)](https://www.w3.org/TR/did-resolution/#datetime) | MUST | All datetime values in this specification MUST be an ASCII string which is a valid XML datetime value defined by the [VC-DATA-MODEL] in Verifiable Credentials Data Model v2.0. | none |
| [3.1 (2)](https://www.w3.org/TR/did-resolution/#datetime) | MUST | Additionally, timestamps used in DID Resolution MUST be adjusted to UTC without sub-second decimal precision. | none |

## 4. DID Resolution

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [4 (1)](https://www.w3.org/TR/did-resolution/#resolving) | MUST | All conforming DID resolvers MUST implement the DID resolution function for at least one DID method and MUST be able to return a DID document. | `4-did-resolution.js`: All conformant DID resolvers MUST implement the DID resolution function for at least one DID method |
| [4 (2)](https://www.w3.org/TR/did-resolution/#resolving) | REQUIRED, MUST | This input is REQUIRED and the value MUST be a conformant DID as defined in Decentralized Identifiers (DIDs) v1.0. | `4-did-resolution.js`: The did input MUST be a conformant DID; otherwise produces an INVALID_DID error and conformant resolution result |
| [4 (3)](https://www.w3.org/TR/did-resolution/#resolving) | REQUIRED, MAY | This input is REQUIRED, but the structure MAY be empty. | `4-did-resolution.js`: The resolutionOptions input is REQUIRED, but the structure MAY be empty. (skipped: not testable over the HTTPS binding) |
| [4 (4)](https://www.w3.org/TR/did-resolution/#resolving) | REQUIRED, MUST NOT | This structure is REQUIRED, and in the case of an error in the resolution process, this MUST NOT be empty. | `4-did-resolution.js`: The didResolutionMetadata structure is REQUIRED. |
| [4 (5)](https://www.w3.org/TR/did-resolution/#resolving) | MUST | If the resolution is unsuccessful, this structure MUST contain an error property describing the error. | `4-did-resolution.js`: The error property in DID Resolution Metadata is REQUIRED when there is an error in the resolution process. |
| [4 (6)](https://www.w3.org/TR/did-resolution/#resolving) | MUST | If the resolution is successful, this MUST be a DID document that is capable of being represented in one of the conformant representations of the Decentralized Identifiers (DIDs) v1.0 specification. | `4-did-resolution.js`: If resolution is successful, the didDocument MUST be a conformant DID document |
| [4 (7)](https://www.w3.org/TR/did-resolution/#resolving) | MUST | The value of id in the resolved DID document MUST be string equal to the DID that was resolved. | `4-did-resolution.js`: The value of id in the resolved DID document MUST match the DID that was resolved |
| [4 (8)](https://www.w3.org/TR/did-resolution/#resolving) | MUST | If the resolution is unsuccessful, this value MUST be empty. | `4-did-resolution.js`: checked inside the error tests (INVALID_DID, METHOD_NOT_SUPPORTED, NOT_FOUND); no test of its own |
| [4 (9)](https://www.w3.org/TR/did-resolution/#resolving) | MUST | If the resolution is successful, this MUST be a metadata structure. | `4-did-resolution.js`: If the resolution is successful, the `didDocumentMetadata` MUST be a metadata structure |
| [4 (10)](https://www.w3.org/TR/did-resolution/#resolving) | MUST | If the resolution is unsuccessful, this output MUST be an empty metadata structure. | `4-did-resolution.js`: If the resolution is unsuccessful, the `didDocumentMetadata` output MUST be an empty metadata structure |

## 4.1 DID Resolution Options

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [4.1 (1)](https://www.w3.org/TR/did-resolution/#did-resolution-options) | SHOULD | The possible properties within this structure and their possible values SHOULD be registered in the DID Resolution Extensions [DID-EXTENSIONS-RESOLUTION]. | not tested (SHOULD/MAY) |
| [4.1 (2)](https://www.w3.org/TR/did-resolution/#did-resolution-options) | MUST | The value MUST be expressed according to the Accept header value as defined in HTTP Semantics, Section 12.5.1. | none |
| [4.1 (3)](https://www.w3.org/TR/did-resolution/#did-resolution-options) | SHOULD | The DID resolver implementation SHOULD use this value to determine the representation of the returned didDocument if such a representation is supported and available. | not tested (SHOULD/MAY) |
| [4.1 (4)](https://www.w3.org/TR/did-resolution/#did-resolution-options) | OPTIONAL | This property is OPTIONAL. | not tested (SHOULD/MAY) |

## 4.2 DID Resolution Metadata

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [4.2 (1)](https://www.w3.org/TR/did-resolution/#did-resolution-metadata) | SHOULD | The possible properties within this structure and their possible values SHOULD be registered in the DID Resolution Extensions [DID-EXTENSIONS-RESOLUTION]. | not tested (SHOULD/MAY) |
| [4.2 (2)](https://www.w3.org/TR/did-resolution/#did-resolution-metadata) | OPTIONAL | This property is OPTIONAL. | not tested (SHOULD/MAY) |
| [4.2 (3)](https://www.w3.org/TR/did-resolution/#did-resolution-metadata) | MUST | If present, the value of this property MUST be an ASCII string that is the Media Type of the conformant representations. | none |
| [4.2 (4)](https://www.w3.org/TR/did-resolution/#did-resolution-metadata) | MUST | In this case, the caller of the resolve function MUST use this value when determining how to parse and process the didDocument. | none |
| [4.2 (5)](https://www.w3.org/TR/did-resolution/#did-resolution-metadata) | SHOULD | Additional errors SHOULD be registered in the DID Resolution Extensions [DID-EXTENSIONS-RESOLUTION], together with the URL that their defining specification gives them (see Section 8. Errors). | not tested (SHOULD/MAY) |
| [4.2 (6)](https://www.w3.org/TR/did-resolution/#did-resolution-metadata) | MAY | DID resolution metadata MAY include a proof property. | not tested (SHOULD/MAY) |
| [4.2 (7)](https://www.w3.org/TR/did-resolution/#did-resolution-metadata) | MUST | If present, the value MUST be a set where each item is a map that represents a proof. | none |

## 4.3 DID Document Metadata

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [4.3 (1)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | SHOULD | The possible properties within this structure and their possible values SHOULD be registered in the DID Document Properties Extensions [DID-EXTENSIONS-PROPERTIES]. | not tested (SHOULD/MAY) |
| [4.3 (2)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | SHOULD | DID document metadata SHOULD include a created property to indicate the timestamp of the Create operation. | not tested (SHOULD/MAY) |
| [4.3 (3)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | The value of the property MUST be represented in the datetime format as defined in 3.1 Datetime. | none |
| [4.3 (4)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | SHOULD | DID document metadata SHOULD include an updated property to indicate the timestamp of the last Update operation for the document version which was resolved. | not tested (SHOULD/MAY) |
| [4.3 (5)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | The value of the property MUST be represented in the datetime format as defined in 3.1 Datetime. | none |
| [4.3 (6)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | If a DID has been deactivated, DID document metadata MUST include this property with the boolean value true. | `4-did-resolution.js`: If a DID has been deactivated, DID document metadata MUST include the deactivated property with the boolean value true |
| [4.3 (7)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | OPTIONAL, MUST | If a DID has not been deactivated, this property is OPTIONAL, but if included, MUST have the boolean value false. | none |
| [4.3 (8)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MAY | DID document metadata MAY include a nextUpdate property if the resolved document version is not the latest version of the document. | not tested (SHOULD/MAY) |
| [4.3 (9)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | The value of the property MUST be represented in the datetime format as defined in 3.1 Datetime. | none |
| [4.3 (10)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | SHOULD | DID document metadata SHOULD include a versionId property to indicate the version of the last Update operation for the document version which was resolved. | not tested (SHOULD/MAY) |
| [4.3 (11)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | The value of the property MUST be an ASCII string. | none |
| [4.3 (12)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MAY | DID document metadata MAY include a nextVersionId property if the resolved document version is not the latest version of the document. | not tested (SHOULD/MAY) |
| [4.3 (13)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | The value of the property MUST be an ASCII string. | none |
| [4.3 (14)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MAY | DID document metadata MAY include an equivalentId property. | not tested (SHOULD/MAY) |
| [4.3 (15)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | If present, the value MUST be a set where each item is a string that conforms to the rules in Section Decentralized Identifiers (DIDs) v1.0. | none |
| [4.3 (16)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | Each equivalentId DID value MUST be produced by, and a form of, the same DID method as the id property value. | none |
| [4.3 (17)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | A conforming DID method specification MUST guarantee that each equivalentId value is logically equivalent to the id property value. | none |
| [4.3 (18)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | equivalentId is a much stronger form of equivalence than alsoKnownAs because the equivalence MUST be guaranteed by the governing DID method. | none |
| [4.3 (19)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MAY | DID document metadata MAY include a canonicalId property. | not tested (SHOULD/MAY) |
| [4.3 (20)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | If present, the value MUST be a string that conforms to the rules in Section Decentralized Identifiers (DIDs) v1.0. | none |
| [4.3 (21)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | A canonicalId value MUST be produced by, and a form of, the same DID method as the id property value. | none |
| [4.3 (22)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | A conforming DID method specification MUST guarantee that the canonicalId value is logically equivalent to the id property value. | none |
| [4.3 (23)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MAY | DID document metadata MAY include a proof property. | not tested (SHOULD/MAY) |
| [4.3 (24)](https://www.w3.org/TR/did-resolution/#did-document-metadata) | MUST | If present, the value MUST be a set where each item is a map that represents a proof. | none |

## 4.4 DID Resolution Algorithm

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [4.4 (1)](https://www.w3.org/TR/did-resolution/#resolving-algorithm) | MUST | Validate that the input DID conforms to the did rule of the DID Syntax. If not, the DID resolver MUST return the following result: | `4-did-resolution.js`: The did input MUST be a conformant DID; otherwise produces an INVALID_DID error and conformant resolution result |
| [4.4 (2)](https://www.w3.org/TR/did-resolution/#resolving-algorithm) | MUST | Determine whether the DID method of the input DID is supported by the DID resolver that implements this algorithm. If not, the DID resolver MUST return the following result: | `4-did-resolution.js`: If the DID method is not supported, produces a METHOD_NOT_SUPPORTED error and conformant resolution result |
| [4.4 (3)](https://www.w3.org/TR/did-resolution/#resolving-algorithm) | MUST | Determine whether the input DID resolution options are supported by the DID resolver that implements this algorithm. If not, the DID resolver MUST return the following result: | `4-did-resolution.js`: If the resolution options are invalid, produces an INVALID_OPTIONS (or FEATURE_NOT_SUPPORTED) error and conformant resolution result |
| [4.4 (4)](https://www.w3.org/TR/did-resolution/#resolving-algorithm) | MUST | Determine whether the input DID resolution options are valid. If not, the DID resolver MUST return the following result: | `4-did-resolution.js`: If the resolution options are invalid, produces an INVALID_OPTIONS (or FEATURE_NOT_SUPPORTED) error and conformant resolution result |
| [4.4 (5)](https://www.w3.org/TR/did-resolution/#resolving-algorithm) | MUST | This result MUST be represented in a conformant representation. | none |
| [4.4 (6)](https://www.w3.org/TR/did-resolution/#resolving-algorithm) | MUST | If the DID resolver encounters any unexpected errors during the execution of the DID Resolution algorithm, it MUST return the following result: | none |

## 5. DID URL Dereferencing

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [5 (1)](https://www.w3.org/TR/did-resolution/#dereferencing) | MUST | All conformant DID-enabled applications MUST execute the steps in this algorithm. | none |
| [5 (2)](https://www.w3.org/TR/did-resolution/#dereferencing) | MUST | All conforming DID-enabled applications MUST allow DID URL Users to set the resolvers they trust to be used for any specific DID Method. | none |
| [5 (3)](https://www.w3.org/TR/did-resolution/#dereferencing) | SHOULD | Similarly, conforming DID-enabled applications SHOULD allow DID URL Users to set the handlers to be used for any specific handling strategy. | not tested (SHOULD/MAY) |

## 5.1.1 Prepare for Resolution

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [5.1.1 (1)](https://www.w3.org/TR/did-resolution/#prepare-for-resolution) | MUST | Validate that the input DID URL conforms to the did-url rule of the DID URL Syntax. If not, the DID-enabled application MUST end DID URL processing, indicating a failure due to an https://www.w3.org/ns/did#INVALID_DID_URL | none |

## 5.1.4 Invoke the Handler

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [5.1.4 (1)](https://www.w3.org/TR/did-resolution/#invoke-the-handler) | MAY | In addition to any query parameters defined by the specification for the determined handling strategy, a handler MAY process strategy-independent parameters: DID URL query parameters that are not tied to any one handling strategy, and that are defined in 3. DID Parameters, by a DID parameter extension, or by the DID method. | not tested (SHOULD/MAY) |
| [5.1.4 (2)](https://www.w3.org/TR/did-resolution/#invoke-the-handler) | MUST, MAY | A handler MUST ignore query parameters it does not support, and MAY report a warning identifying them. | none |

## 5.1.5 Use the Handler Result

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [5.1.5 (1)](https://www.w3.org/TR/did-resolution/#use-the-handler-result) | MAY | A DID-enabled application MAY apply to the handler result any strategy-independent parameters (see 5.1.4 Invoke the Handler) that it supports and that the handler did not already apply, such as parameters that transform the returned resource. | not tested (SHOULD/MAY) |

## 5.3 Default Service Handler

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [5.3 (1)](https://www.w3.org/TR/did-resolution/#default-service-handler) | MUST | Implementations MUST keep track of each endpoint as it is attempted, so that each is exercised until either a successful result is returned or the complete set of endpoints has been attempted. | none |
| [5.3 (2)](https://www.w3.org/TR/did-resolution/#default-service-handler) | MUST | Any resulting resource URL MUST again satisfy the check in the Normalize Path step. | none |

## 5.5 Return DID Document

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [5.5 (1)](https://www.w3.org/TR/did-resolution/#return-did-document-dereferencing-algorithm) | MUST | If this strategy was set by the Default DID Document Step after an earlier step of 5.1.3 Determine Handling Strategy raised an error, the DID-enabled application MUST make those errors available, along with the DID document, to the context in which dereferencing was initiated. | none |

## 5.6 Dereferencing Errors

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [5.6 (1)](https://www.w3.org/TR/did-resolution/#dereferencing-errors) | SHOULD | DID-enabled applications SHOULD use these errors when appropriate. | not tested (SHOULD/MAY) |

## 6. Metadata Structure

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [6 (1)](https://www.w3.org/TR/did-resolution/#metadata-structure) | MUST | The structure used to communicate this metadata MUST be a map of properties. | none |
| [6 (2)](https://www.w3.org/TR/did-resolution/#metadata-structure) | MUST | Each property name MUST be a string. | none |
| [6 (3)](https://www.w3.org/TR/did-resolution/#metadata-structure) | MUST | Each property value, and each value within any complex data structure such as a map or list, MUST be a string, number, map, list, set, boolean, or null. | none |
| [6 (4)](https://www.w3.org/TR/did-resolution/#metadata-structure) | MUST | The entire metadata structure MUST be serializable according to the JSON serialization rules in the [INFRA] specification. | none |
| [6 (5)](https://www.w3.org/TR/did-resolution/#metadata-structure) | MAY | Implementations MAY serialize the metadata structure to other data formats. | not tested (SHOULD/MAY) |

## 8. Errors

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [8 (1)](https://www.w3.org/TR/did-resolution/#errors) | SHOULD | Implementers SHOULD use [RFC9457] to encode the error data structure. | not tested (SHOULD/MAY) |
| [8 (2)](https://www.w3.org/TR/did-resolution/#errors) | MUST | The type value of the error object MUST be a URL. | none |
| [8 (3)](https://www.w3.org/TR/did-resolution/#errors) | SHOULD | The title value SHOULD provide a short but specific human-readable string for the error. | not tested (SHOULD/MAY) |
| [8 (4)](https://www.w3.org/TR/did-resolution/#errors) | SHOULD | The detail value SHOULD provide a longer human-readable string for the error. | not tested (SHOULD/MAY) |
| [8 (5)](https://www.w3.org/TR/did-resolution/#errors) | MUST, MAY | A specification that defines an error type not defined in this section MUST define the URL to use as its type value, and MAY declare that it refines one of the error types defined in this section. | none |
| [8 (6)](https://www.w3.org/TR/did-resolution/#errors) | SHOULD | The value of the detail field SHOULD provide a longer description of the feature that is not supported by the resolver. | not tested (SHOULD/MAY) |

## 9.1 HTTP(S) Binding

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [9.1 (1)](https://www.w3.org/TR/did-resolution/#bindings-https) | MUST, MAY | All conforming network-based DID resolvers MUST implement the GET version of the HTTPS binding and MAY implement the POST version. | `10-bindings.js`: All conforming DID resolvers MUST implement the GET version of the HTTPS binding |
| [9.1 (2)](https://www.w3.org/TR/did-resolution/#bindings-https) | MUST | All HTTPS bindings MUST use TLS. | `10-bindings.js`: All HTTPS bindings MUST use TLS |
| [9.1 (3)](https://www.w3.org/TR/did-resolution/#bindings-https) | NOT REQUIRED, MAY | Use of DNS names in certificates is NOT REQUIRED; resolvers MAY use TLS certificates issued for IP addresses. | not tested (SHOULD/MAY) |
| [9.1 (4)](https://www.w3.org/TR/did-resolution/#bindings-https) | MUST | The input DID MUST be URL-encoded (as specified in RFC3986 Section 2.1). | `10-bindings.js`: GET binding: resolver MUST accept URL-encoded DIDs |
| [9.1 (5)](https://www.w3.org/TR/did-resolution/#bindings-https) | MUST | If the DID resolution function returns an error metadata property in the didResolutionMetadata, then the HTTP response status code MUST correspond to the type property of the error object, according to the following table: | `10-bindings.js`: INVALID_DID error MUST map to HTTP status 400; METHOD_NOT_SUPPORTED error MUST map to HTTP status 501; NOT_FOUND error MUST map to HTTP status 404 |
| [9.1 (6)](https://www.w3.org/TR/did-resolution/#bindings-https) | MUST | The HTTP response status code MUST be 410, even if a step below requires a different status code. | `10-bindings.js`: If deactivated metadata property is true, HTTP response status MUST be 410 |
| [9.1 (7)](https://www.w3.org/TR/did-resolution/#bindings-https) | MUST | If the function is successful, the HTTP response status code MUST be 200. | `10-bindings.js`: If function is successful and returns a didDocument, HTTP response status code MUST be 200 |
| [9.1 (8)](https://www.w3.org/TR/did-resolution/#bindings-https) | MUST | The HTTP body MUST contain a DID resolution result (see 7. DID Resolution Result) that is the result of the DID resolution function. | `10-bindings.js`: If Accept is application/did-resolution, HTTP body MUST contain a DID resolution result |
| [9.1 (9)](https://www.w3.org/TR/did-resolution/#bindings-https) | MUST | The HTTP response status code MUST be 200. | none |
| [9.1 (10)](https://www.w3.org/TR/did-resolution/#bindings-https) | MUST | The HTTP response MUST contain a Content-Type HTTP response header. | `10-bindings.js`: HTTP response MUST contain a Content-Type header whose value MUST equal contentType in didResolutionMetadata |
| [9.1 (11)](https://www.w3.org/TR/did-resolution/#bindings-https) | MUST | Its value MUST be the value of the contentType metadata property in the didResolutionMetadata (see 4.2 DID Resolution Metadata). | `10-bindings.js`: HTTP response MUST contain a Content-Type header whose value MUST equal contentType in didResolutionMetadata |
| [9.1 (12)](https://www.w3.org/TR/did-resolution/#bindings-https) | MUST | The HTTP response body MUST contain the didDocument that is the result of the DID resolution function, in the representation corresponding to the Content-Type HTTP response header. | `10-bindings.js`: If Accept is set to a DID representation media type, response body MUST contain only the didDocument |

## 10.2 Caching

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [10.2 (1)](https://www.w3.org/TR/did-resolution/#caching) | OPTIONAL | This resolution option is OPTIONAL. | not tested (SHOULD/MAY) |
| [10.2 (2)](https://www.w3.org/TR/did-resolution/#caching) | MUST | Resolvers that deny resolution without caching MUST respond with a FEATURE_NOT_SUPPORTED error that makes it clear that bypassing the cache was not permitted so the DID-enabled application can attempt to resolve without using noCache. | none |

## 10.4 Versioning

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [10.4 (1)](https://www.w3.org/TR/did-resolution/#versioning) | MAY | DID document metadata MAY contain a versionId property that changes with each Update operation that is performed on a DID document. | not tested (SHOULD/MAY) |

## 10.5 VDR Network Forks

| Key | Keywords | Statement | Test |
| --- | --- | --- | --- |
| [10.5 (1)](https://www.w3.org/TR/did-resolution/#vdr-forks) | SHOULD | Therefore, the specification of a DID method that uses a distributed system as a VDR SHOULD specify a means by which the VDR they are using can be disambiguated from such forks. | not tested (SHOULD/MAY) |
