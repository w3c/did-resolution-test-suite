/*
 * Normative statements of Decentralized Identifier Resolution
 * (DID Resolution) v1, W3C Candidate Recommendation Draft,
 * 30 November 2026: https://www.w3.org/TR/did-resolution/
 *
 * Taken from the spec. Update it when the spec changes; see
 * "Normative statements" in README.md.
 *
 * NORMATIVE: key -> the spec sentence, verbatim.
 * SECTION: key -> spec section heading.
 * LINK: key -> link to the statement's section in the TR.
 * REQUIRED: keys of MUST and REQUIRED statements, the ones to test.
 */

export const NORMATIVE = {
  '3 (1)':
    'For each DID parameter that is present, its associated value MUST be a ' +
    'scalar value string serialized into ASCII according to section 3.1 of ' +
    'RFC3987.',
  '3 (2)':
    'Some DID parameters are completely independent of any specific DID ' +
    'method and SHOULD function the same way for all DIDs.',
  '3 (3)':
    'Support for all DID Parameters is OPTIONAL.',
  '3 (4)':
    'If present, the associated value MUST be represented in the datetime ' +
    'format as defined in 3.1 Datetime.',
  '3 (5)':
    'For maximum interoperability, it is RECOMMENDED that DID parameters ' +
    'use the DID Document Properties Extensions mechanism ' +
    '[DID-EXTENSIONS-PROPERTIES], to avoid collision with other uses of the ' +
    'same DID parameter with different semantics.',
  '3.1 (1)':
    'All datetime values in this specification MUST be an ASCII string ' +
    'which is a valid XML datetime value defined by the [VC-DATA-MODEL] in ' +
    'Verifiable Credentials Data Model v2.0.',
  '3.1 (2)':
    'Additionally, timestamps used in DID Resolution MUST be adjusted to ' +
    'UTC without sub-second decimal precision.',
  '4 (1)':
    'All conforming DID resolvers MUST implement the DID resolution ' +
    'function for at least one DID method and MUST be able to return a DID ' +
    'document.',
  '4 (2)':
    'This input is REQUIRED and the value MUST be a conformant DID as ' +
    'defined in Decentralized Identifiers (DIDs) v1.0.',
  '4 (3)':
    'This input is REQUIRED, but the structure MAY be empty.',
  '4 (4)':
    'This structure is REQUIRED, and in the case of an error in the ' +
    'resolution process, this MUST NOT be empty.',
  '4 (5)':
    'If the resolution is unsuccessful, this structure MUST contain an ' +
    'error property describing the error.',
  '4 (6)':
    'If the resolution is successful, this MUST be a DID document that is ' +
    'capable of being represented in one of the conformant representations ' +
    'of the Decentralized Identifiers (DIDs) v1.0 specification.',
  '4 (7)':
    'The value of id in the resolved DID document MUST be string equal to ' +
    'the DID that was resolved.',
  '4 (8)':
    'If the resolution is unsuccessful, this value MUST be empty.',
  '4 (9)':
    'If the resolution is successful, this MUST be a metadata structure.',
  '4 (10)':
    'If the resolution is unsuccessful, this output MUST be an empty ' +
    'metadata structure.',
  '4.1 (1)':
    'The possible properties within this structure and their possible ' +
    'values SHOULD be registered in the DID Resolution Extensions ' +
    '[DID-EXTENSIONS-RESOLUTION].',
  '4.1 (2)':
    'The value MUST be expressed according to the Accept header value as ' +
    'defined in HTTP Semantics, Section 12.5.1.',
  '4.1 (3)':
    'The DID resolver implementation SHOULD use this value to determine the ' +
    'representation of the returned didDocument if such a representation is ' +
    'supported and available.',
  '4.1 (4)':
    'This property is OPTIONAL.',
  '4.2 (1)':
    'The possible properties within this structure and their possible ' +
    'values SHOULD be registered in the DID Resolution Extensions ' +
    '[DID-EXTENSIONS-RESOLUTION].',
  '4.2 (2)':
    'This property is OPTIONAL.',
  '4.2 (3)':
    'If present, the value of this property MUST be an ASCII string that is ' +
    'the Media Type of the conformant representations.',
  '4.2 (4)':
    'In this case, the caller of the resolve function MUST use this value ' +
    'when determining how to parse and process the didDocument.',
  '4.2 (5)':
    'Additional errors SHOULD be registered in the DID Resolution ' +
    'Extensions [DID-EXTENSIONS-RESOLUTION], together with the URL that ' +
    'their defining specification gives them (see Section 8. Errors).',
  '4.2 (6)':
    'DID resolution metadata MAY include a proof property.',
  '4.2 (7)':
    'If present, the value MUST be a set where each item is a map that ' +
    'represents a proof.',
  '4.3 (1)':
    'The possible properties within this structure and their possible ' +
    'values SHOULD be registered in the DID Document Properties Extensions ' +
    '[DID-EXTENSIONS-PROPERTIES].',
  '4.3 (2)':
    'DID document metadata SHOULD include a created property to indicate ' +
    'the timestamp of the Create operation.',
  '4.3 (3)':
    'The value of the property MUST be represented in the datetime format ' +
    'as defined in 3.1 Datetime.',
  '4.3 (4)':
    'DID document metadata SHOULD include an updated property to indicate ' +
    'the timestamp of the last Update operation for the document version ' +
    'which was resolved.',
  '4.3 (5)':
    'The value of the property MUST be represented in the datetime format ' +
    'as defined in 3.1 Datetime.',
  '4.3 (6)':
    'If a DID has been deactivated, DID document metadata MUST include this ' +
    'property with the boolean value true.',
  '4.3 (7)':
    'If a DID has not been deactivated, this property is OPTIONAL, but if ' +
    'included, MUST have the boolean value false.',
  '4.3 (8)':
    'DID document metadata MAY include a nextUpdate property if the ' +
    'resolved document version is not the latest version of the document.',
  '4.3 (9)':
    'The value of the property MUST be represented in the datetime format ' +
    'as defined in 3.1 Datetime.',
  '4.3 (10)':
    'DID document metadata SHOULD include a versionId property to indicate ' +
    'the version of the last Update operation for the document version ' +
    'which was resolved.',
  '4.3 (11)':
    'The value of the property MUST be an ASCII string.',
  '4.3 (12)':
    'DID document metadata MAY include a nextVersionId property if the ' +
    'resolved document version is not the latest version of the document.',
  '4.3 (13)':
    'The value of the property MUST be an ASCII string.',
  '4.3 (14)':
    'DID document metadata MAY include an equivalentId property.',
  '4.3 (15)':
    'If present, the value MUST be a set where each item is a string that ' +
    'conforms to the rules in Section Decentralized Identifiers (DIDs) ' +
    'v1.0.',
  '4.3 (16)':
    'Each equivalentId DID value MUST be produced by, and a form of, the ' +
    'same DID method as the id property value.',
  '4.3 (17)':
    'A conforming DID method specification MUST guarantee that each ' +
    'equivalentId value is logically equivalent to the id property value.',
  '4.3 (18)':
    'equivalentId is a much stronger form of equivalence than alsoKnownAs ' +
    'because the equivalence MUST be guaranteed by the governing DID ' +
    'method.',
  '4.3 (19)':
    'DID document metadata MAY include a canonicalId property.',
  '4.3 (20)':
    'If present, the value MUST be a string that conforms to the rules in ' +
    'Section Decentralized Identifiers (DIDs) v1.0.',
  '4.3 (21)':
    'A canonicalId value MUST be produced by, and a form of, the same DID ' +
    'method as the id property value.',
  '4.3 (22)':
    'A conforming DID method specification MUST guarantee that the ' +
    'canonicalId value is logically equivalent to the id property value.',
  '4.3 (23)':
    'DID document metadata MAY include a proof property.',
  '4.3 (24)':
    'If present, the value MUST be a set where each item is a map that ' +
    'represents a proof.',
  '4.4 (1)':
    'Validate that the input DID conforms to the did rule of the DID ' +
    'Syntax. If not, the DID resolver MUST return the following result:',
  '4.4 (2)':
    'Determine whether the DID method of the input DID is supported by the ' +
    'DID resolver that implements this algorithm. If not, the DID resolver ' +
    'MUST return the following result:',
  '4.4 (3)':
    'Determine whether the input DID resolution options are supported by ' +
    'the DID resolver that implements this algorithm. If not, the DID ' +
    'resolver MUST return the following result:',
  '4.4 (4)':
    'Determine whether the input DID resolution options are valid. If not, ' +
    'the DID resolver MUST return the following result:',
  '4.4 (5)':
    'This result MUST be represented in a conformant representation.',
  '4.4 (6)':
    'If the DID resolver encounters any unexpected errors during the ' +
    'execution of the DID Resolution algorithm, it MUST return the ' +
    'following result:',
  '5 (1)':
    'All conformant DID-enabled applications MUST execute the steps in this ' +
    'algorithm.',
  '5 (2)':
    'All conforming DID-enabled applications MUST allow DID URL Users to ' +
    'set the resolvers they trust to be used for any specific DID Method.',
  '5 (3)':
    'Similarly, conforming DID-enabled applications SHOULD allow DID URL ' +
    'Users to set the handlers to be used for any specific handling ' +
    'strategy.',
  '5.1.1 (1)':
    'Validate that the input DID URL conforms to the did-url rule of the ' +
    'DID URL Syntax. If not, the DID-enabled application MUST end DID URL ' +
    'processing, indicating a failure due to an ' +
    'https://www.w3.org/ns/did#INVALID_DID_URL',
  '5.1.4 (1)':
    'In addition to any query parameters defined by the specification for ' +
    'the determined handling strategy, a handler MAY process ' +
    'strategy-independent parameters: DID URL query parameters that are not ' +
    'tied to any one handling strategy, and that are defined in 3. DID ' +
    'Parameters, by a DID parameter extension, or by the DID method.',
  '5.1.4 (2)':
    'A handler MUST ignore query parameters it does not support, and MAY ' +
    'report a warning identifying them.',
  '5.1.5 (1)':
    'A DID-enabled application MAY apply to the handler result any ' +
    'strategy-independent parameters (see 5.1.4 Invoke the Handler) that it ' +
    'supports and that the handler did not already apply, such as ' +
    'parameters that transform the returned resource.',
  '5.3 (1)':
    'Implementations MUST keep track of each endpoint as it is attempted, ' +
    'so that each is exercised until either a successful result is returned ' +
    'or the complete set of endpoints has been attempted.',
  '5.3 (2)':
    'Any resulting resource URL MUST again satisfy the check in the ' +
    'Normalize Path step.',
  '5.5 (1)':
    'If this strategy was set by the Default DID Document Step after an ' +
    'earlier step of 5.1.3 Determine Handling Strategy raised an error, the ' +
    'DID-enabled application MUST make those errors available, along with ' +
    'the DID document, to the context in which dereferencing was initiated.',
  '5.6 (1)':
    'DID-enabled applications SHOULD use these errors when appropriate.',
  '6 (1)':
    'The structure used to communicate this metadata MUST be a map of ' +
    'properties.',
  '6 (2)':
    'Each property name MUST be a string.',
  '6 (3)':
    'Each property value, and each value within any complex data structure ' +
    'such as a map or list, MUST be a string, number, map, list, set, ' +
    'boolean, or null.',
  '6 (4)':
    'The entire metadata structure MUST be serializable according to the ' +
    'JSON serialization rules in the [INFRA] specification.',
  '6 (5)':
    'Implementations MAY serialize the metadata structure to other data ' +
    'formats.',
  '8 (1)':
    'Implementers SHOULD use [RFC9457] to encode the error data structure.',
  '8 (2)':
    'The type value of the error object MUST be a URL.',
  '8 (3)':
    'The title value SHOULD provide a short but specific human-readable ' +
    'string for the error.',
  '8 (4)':
    'The detail value SHOULD provide a longer human-readable string for the ' +
    'error.',
  '8 (5)':
    'A specification that defines an error type not defined in this section ' +
    'MUST define the URL to use as its type value, and MAY declare that it ' +
    'refines one of the error types defined in this section.',
  '8 (6)':
    'The value of the detail field SHOULD provide a longer description of ' +
    'the feature that is not supported by the resolver.',
  '9.1 (1)':
    'All conforming network-based DID resolvers MUST implement the GET ' +
    'version of the HTTPS binding and MAY implement the POST version.',
  '9.1 (2)':
    'All HTTPS bindings MUST use TLS.',
  '9.1 (3)':
    'Use of DNS names in certificates is NOT REQUIRED; resolvers MAY use ' +
    'TLS certificates issued for IP addresses.',
  '9.1 (4)':
    'The input DID MUST be URL-encoded (as specified in RFC3986 Section ' +
    '2.1).',
  '9.1 (5)':
    'If the DID resolution function returns an error metadata property in ' +
    'the didResolutionMetadata, then the HTTP response status code MUST ' +
    'correspond to the type property of the error object, according to the ' +
    'following table:',
  '9.1 (6)':
    'The HTTP response status code MUST be 410, even if a step below ' +
    'requires a different status code.',
  '9.1 (7)':
    'If the function is successful, the HTTP response status code MUST be ' +
    '200.',
  '9.1 (8)':
    'The HTTP body MUST contain a DID resolution result (see 7. DID ' +
    'Resolution Result) that is the result of the DID resolution function.',
  '9.1 (9)':
    'The HTTP response status code MUST be 200.',
  '9.1 (10)':
    'The HTTP response MUST contain a Content-Type HTTP response header.',
  '9.1 (11)':
    'Its value MUST be the value of the contentType metadata property in ' +
    'the didResolutionMetadata (see 4.2 DID Resolution Metadata).',
  '9.1 (12)':
    'The HTTP response body MUST contain the didDocument that is the result ' +
    'of the DID resolution function, in the representation corresponding to ' +
    'the Content-Type HTTP response header.',
  '10.2 (1)':
    'This resolution option is OPTIONAL.',
  '10.2 (2)':
    'Resolvers that deny resolution without caching MUST respond with a ' +
    'FEATURE_NOT_SUPPORTED error that makes it clear that bypassing the ' +
    'cache was not permitted so the DID-enabled application can attempt to ' +
    'resolve without using noCache.',
  '10.4 (1)':
    'DID document metadata MAY contain a versionId property that changes ' +
    'with each Update operation that is performed on a DID document.',
  '10.5 (1)':
    'Therefore, the specification of a DID method that uses a distributed ' +
    'system as a VDR SHOULD specify a means by which the VDR they are using ' +
    'can be disambiguated from such forks.'
};

export const SECTION = {
  '3 (1)': '3. DID Parameters',
  '3 (2)': '3. DID Parameters',
  '3 (3)': '3. DID Parameters',
  '3 (4)': '3. DID Parameters',
  '3 (5)': '3. DID Parameters',
  '3.1 (1)': '3.1 Datetime',
  '3.1 (2)': '3.1 Datetime',
  '4 (1)': '4. DID Resolution',
  '4 (2)': '4. DID Resolution',
  '4 (3)': '4. DID Resolution',
  '4 (4)': '4. DID Resolution',
  '4 (5)': '4. DID Resolution',
  '4 (6)': '4. DID Resolution',
  '4 (7)': '4. DID Resolution',
  '4 (8)': '4. DID Resolution',
  '4 (9)': '4. DID Resolution',
  '4 (10)': '4. DID Resolution',
  '4.1 (1)': '4.1 DID Resolution Options',
  '4.1 (2)': '4.1 DID Resolution Options',
  '4.1 (3)': '4.1 DID Resolution Options',
  '4.1 (4)': '4.1 DID Resolution Options',
  '4.2 (1)': '4.2 DID Resolution Metadata',
  '4.2 (2)': '4.2 DID Resolution Metadata',
  '4.2 (3)': '4.2 DID Resolution Metadata',
  '4.2 (4)': '4.2 DID Resolution Metadata',
  '4.2 (5)': '4.2 DID Resolution Metadata',
  '4.2 (6)': '4.2 DID Resolution Metadata',
  '4.2 (7)': '4.2 DID Resolution Metadata',
  '4.3 (1)': '4.3 DID Document Metadata',
  '4.3 (2)': '4.3 DID Document Metadata',
  '4.3 (3)': '4.3 DID Document Metadata',
  '4.3 (4)': '4.3 DID Document Metadata',
  '4.3 (5)': '4.3 DID Document Metadata',
  '4.3 (6)': '4.3 DID Document Metadata',
  '4.3 (7)': '4.3 DID Document Metadata',
  '4.3 (8)': '4.3 DID Document Metadata',
  '4.3 (9)': '4.3 DID Document Metadata',
  '4.3 (10)': '4.3 DID Document Metadata',
  '4.3 (11)': '4.3 DID Document Metadata',
  '4.3 (12)': '4.3 DID Document Metadata',
  '4.3 (13)': '4.3 DID Document Metadata',
  '4.3 (14)': '4.3 DID Document Metadata',
  '4.3 (15)': '4.3 DID Document Metadata',
  '4.3 (16)': '4.3 DID Document Metadata',
  '4.3 (17)': '4.3 DID Document Metadata',
  '4.3 (18)': '4.3 DID Document Metadata',
  '4.3 (19)': '4.3 DID Document Metadata',
  '4.3 (20)': '4.3 DID Document Metadata',
  '4.3 (21)': '4.3 DID Document Metadata',
  '4.3 (22)': '4.3 DID Document Metadata',
  '4.3 (23)': '4.3 DID Document Metadata',
  '4.3 (24)': '4.3 DID Document Metadata',
  '4.4 (1)': '4.4 DID Resolution Algorithm',
  '4.4 (2)': '4.4 DID Resolution Algorithm',
  '4.4 (3)': '4.4 DID Resolution Algorithm',
  '4.4 (4)': '4.4 DID Resolution Algorithm',
  '4.4 (5)': '4.4 DID Resolution Algorithm',
  '4.4 (6)': '4.4 DID Resolution Algorithm',
  '5 (1)': '5. DID URL Dereferencing',
  '5 (2)': '5. DID URL Dereferencing',
  '5 (3)': '5. DID URL Dereferencing',
  '5.1.1 (1)': '5.1.1 Prepare for Resolution',
  '5.1.4 (1)': '5.1.4 Invoke the Handler',
  '5.1.4 (2)': '5.1.4 Invoke the Handler',
  '5.1.5 (1)': '5.1.5 Use the Handler Result',
  '5.3 (1)': '5.3 Default Service Handler',
  '5.3 (2)': '5.3 Default Service Handler',
  '5.5 (1)': '5.5 Return DID Document',
  '5.6 (1)': '5.6 Dereferencing Errors',
  '6 (1)': '6. Metadata Structure',
  '6 (2)': '6. Metadata Structure',
  '6 (3)': '6. Metadata Structure',
  '6 (4)': '6. Metadata Structure',
  '6 (5)': '6. Metadata Structure',
  '8 (1)': '8. Errors',
  '8 (2)': '8. Errors',
  '8 (3)': '8. Errors',
  '8 (4)': '8. Errors',
  '8 (5)': '8. Errors',
  '8 (6)': '8. Errors',
  '9.1 (1)': '9.1 HTTP(S) Binding',
  '9.1 (2)': '9.1 HTTP(S) Binding',
  '9.1 (3)': '9.1 HTTP(S) Binding',
  '9.1 (4)': '9.1 HTTP(S) Binding',
  '9.1 (5)': '9.1 HTTP(S) Binding',
  '9.1 (6)': '9.1 HTTP(S) Binding',
  '9.1 (7)': '9.1 HTTP(S) Binding',
  '9.1 (8)': '9.1 HTTP(S) Binding',
  '9.1 (9)': '9.1 HTTP(S) Binding',
  '9.1 (10)': '9.1 HTTP(S) Binding',
  '9.1 (11)': '9.1 HTTP(S) Binding',
  '9.1 (12)': '9.1 HTTP(S) Binding',
  '10.2 (1)': '10.2 Caching',
  '10.2 (2)': '10.2 Caching',
  '10.4 (1)': '10.4 Versioning',
  '10.5 (1)': '10.5 VDR Network Forks'
};

export const LINK = {
  '3 (1)':
    'https://www.w3.org/TR/did-resolution/#did-parameters',
  '3 (2)':
    'https://www.w3.org/TR/did-resolution/#did-parameters',
  '3 (3)':
    'https://www.w3.org/TR/did-resolution/#did-parameters',
  '3 (4)':
    'https://www.w3.org/TR/did-resolution/#did-parameters',
  '3 (5)':
    'https://www.w3.org/TR/did-resolution/#did-parameters',
  '3.1 (1)':
    'https://www.w3.org/TR/did-resolution/#datetime',
  '3.1 (2)':
    'https://www.w3.org/TR/did-resolution/#datetime',
  '4 (1)':
    'https://www.w3.org/TR/did-resolution/#resolving',
  '4 (2)':
    'https://www.w3.org/TR/did-resolution/#resolving',
  '4 (3)':
    'https://www.w3.org/TR/did-resolution/#resolving',
  '4 (4)':
    'https://www.w3.org/TR/did-resolution/#resolving',
  '4 (5)':
    'https://www.w3.org/TR/did-resolution/#resolving',
  '4 (6)':
    'https://www.w3.org/TR/did-resolution/#resolving',
  '4 (7)':
    'https://www.w3.org/TR/did-resolution/#resolving',
  '4 (8)':
    'https://www.w3.org/TR/did-resolution/#resolving',
  '4 (9)':
    'https://www.w3.org/TR/did-resolution/#resolving',
  '4 (10)':
    'https://www.w3.org/TR/did-resolution/#resolving',
  '4.1 (1)':
    'https://www.w3.org/TR/did-resolution/#did-resolution-options',
  '4.1 (2)':
    'https://www.w3.org/TR/did-resolution/#did-resolution-options',
  '4.1 (3)':
    'https://www.w3.org/TR/did-resolution/#did-resolution-options',
  '4.1 (4)':
    'https://www.w3.org/TR/did-resolution/#did-resolution-options',
  '4.2 (1)':
    'https://www.w3.org/TR/did-resolution/#did-resolution-metadata',
  '4.2 (2)':
    'https://www.w3.org/TR/did-resolution/#did-resolution-metadata',
  '4.2 (3)':
    'https://www.w3.org/TR/did-resolution/#did-resolution-metadata',
  '4.2 (4)':
    'https://www.w3.org/TR/did-resolution/#did-resolution-metadata',
  '4.2 (5)':
    'https://www.w3.org/TR/did-resolution/#did-resolution-metadata',
  '4.2 (6)':
    'https://www.w3.org/TR/did-resolution/#did-resolution-metadata',
  '4.2 (7)':
    'https://www.w3.org/TR/did-resolution/#did-resolution-metadata',
  '4.3 (1)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (2)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (3)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (4)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (5)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (6)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (7)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (8)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (9)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (10)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (11)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (12)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (13)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (14)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (15)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (16)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (17)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (18)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (19)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (20)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (21)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (22)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (23)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.3 (24)':
    'https://www.w3.org/TR/did-resolution/#did-document-metadata',
  '4.4 (1)':
    'https://www.w3.org/TR/did-resolution/#resolving-algorithm',
  '4.4 (2)':
    'https://www.w3.org/TR/did-resolution/#resolving-algorithm',
  '4.4 (3)':
    'https://www.w3.org/TR/did-resolution/#resolving-algorithm',
  '4.4 (4)':
    'https://www.w3.org/TR/did-resolution/#resolving-algorithm',
  '4.4 (5)':
    'https://www.w3.org/TR/did-resolution/#resolving-algorithm',
  '4.4 (6)':
    'https://www.w3.org/TR/did-resolution/#resolving-algorithm',
  '5 (1)':
    'https://www.w3.org/TR/did-resolution/#dereferencing',
  '5 (2)':
    'https://www.w3.org/TR/did-resolution/#dereferencing',
  '5 (3)':
    'https://www.w3.org/TR/did-resolution/#dereferencing',
  '5.1.1 (1)':
    'https://www.w3.org/TR/did-resolution/#prepare-for-resolution',
  '5.1.4 (1)':
    'https://www.w3.org/TR/did-resolution/#invoke-the-handler',
  '5.1.4 (2)':
    'https://www.w3.org/TR/did-resolution/#invoke-the-handler',
  '5.1.5 (1)':
    'https://www.w3.org/TR/did-resolution/#use-the-handler-result',
  '5.3 (1)':
    'https://www.w3.org/TR/did-resolution/#default-service-handler',
  '5.3 (2)':
    'https://www.w3.org/TR/did-resolution/#default-service-handler',
  '5.5 (1)':
    'https://www.w3.org/TR/did-resolution/#return-did-document-dereferencing-algorithm',
  '5.6 (1)':
    'https://www.w3.org/TR/did-resolution/#dereferencing-errors',
  '6 (1)':
    'https://www.w3.org/TR/did-resolution/#metadata-structure',
  '6 (2)':
    'https://www.w3.org/TR/did-resolution/#metadata-structure',
  '6 (3)':
    'https://www.w3.org/TR/did-resolution/#metadata-structure',
  '6 (4)':
    'https://www.w3.org/TR/did-resolution/#metadata-structure',
  '6 (5)':
    'https://www.w3.org/TR/did-resolution/#metadata-structure',
  '8 (1)':
    'https://www.w3.org/TR/did-resolution/#errors',
  '8 (2)':
    'https://www.w3.org/TR/did-resolution/#errors',
  '8 (3)':
    'https://www.w3.org/TR/did-resolution/#errors',
  '8 (4)':
    'https://www.w3.org/TR/did-resolution/#errors',
  '8 (5)':
    'https://www.w3.org/TR/did-resolution/#errors',
  '8 (6)':
    'https://www.w3.org/TR/did-resolution/#errors',
  '9.1 (1)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '9.1 (2)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '9.1 (3)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '9.1 (4)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '9.1 (5)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '9.1 (6)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '9.1 (7)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '9.1 (8)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '9.1 (9)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '9.1 (10)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '9.1 (11)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '9.1 (12)':
    'https://www.w3.org/TR/did-resolution/#bindings-https',
  '10.2 (1)':
    'https://www.w3.org/TR/did-resolution/#caching',
  '10.2 (2)':
    'https://www.w3.org/TR/did-resolution/#caching',
  '10.4 (1)':
    'https://www.w3.org/TR/did-resolution/#versioning',
  '10.5 (1)':
    'https://www.w3.org/TR/did-resolution/#vdr-forks'
};

export const REQUIRED = [
  '3 (1)',
  '3 (4)',
  '3.1 (1)',
  '3.1 (2)',
  '4 (1)',
  '4 (2)',
  '4 (3)',
  '4 (4)',
  '4 (5)',
  '4 (6)',
  '4 (7)',
  '4 (8)',
  '4 (9)',
  '4 (10)',
  '4.1 (2)',
  '4.2 (3)',
  '4.2 (4)',
  '4.2 (7)',
  '4.3 (3)',
  '4.3 (5)',
  '4.3 (6)',
  '4.3 (7)',
  '4.3 (9)',
  '4.3 (11)',
  '4.3 (13)',
  '4.3 (15)',
  '4.3 (16)',
  '4.3 (17)',
  '4.3 (18)',
  '4.3 (20)',
  '4.3 (21)',
  '4.3 (22)',
  '4.3 (24)',
  '4.4 (1)',
  '4.4 (2)',
  '4.4 (3)',
  '4.4 (4)',
  '4.4 (5)',
  '4.4 (6)',
  '5 (1)',
  '5 (2)',
  '5.1.1 (1)',
  '5.1.4 (2)',
  '5.3 (1)',
  '5.3 (2)',
  '5.5 (1)',
  '6 (1)',
  '6 (2)',
  '6 (3)',
  '6 (4)',
  '8 (2)',
  '8 (5)',
  '9.1 (1)',
  '9.1 (2)',
  '9.1 (4)',
  '9.1 (5)',
  '9.1 (6)',
  '9.1 (7)',
  '9.1 (8)',
  '9.1 (9)',
  '9.1 (10)',
  '9.1 (11)',
  '9.1 (12)',
  '10.2 (2)'
];
