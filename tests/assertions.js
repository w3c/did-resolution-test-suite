import * as chai from 'chai';
import Ajv from 'ajv';
import didSchema from './did-schema.json' with {type: 'json'};

const expect = chai.expect;
const ajv = new Ajv({allErrors: true, strict: false, validateSchema: false});
const validateDidDocument = ajv.compile(didSchema);

export function checkSuccessfulResolutionResult(resolutionResult) {
  expect(resolutionResult,
    'DID resolution result must be an object').to.be.an('object');
  expect(resolutionResult.didResolutionMetadata,
    'didResolutionMetadata must be an object').to.be.an('object');
  checkConformantDidDocument(resolutionResult.didDocument);
  expect(resolutionResult.didDocumentMetadata,
    'didDocumentMetadata must be an object').to.be.an('object');
}

export function checkErrorResolutionResult(resolutionResult,
  expectedErrorType) {

  expect(resolutionResult,
    'DID resolution result must be an object').to.be.an('object');
  expect(resolutionResult.didResolutionMetadata,
    'didResolutionMetadata must be an object').to.be.an('object');
  const {error} = resolutionResult.didResolutionMetadata;
  expect(error, 'didResolutionMetadata.error must be an object with a ' +
    '`type` property (e.g. {type: "https://www.w3.org/ns/did#NOT_FOUND"})')
    .to.be.an('object').that.has.property('type');
  if(expectedErrorType) {
    expect(error.type, 'didResolutionMetadata.error.type')
      .to.equal(expectedErrorType);
  }
  expect(resolutionResult,
    'didDocument must be present and null on error')
    .to.have.property('didDocument', null);
  expect(resolutionResult.didDocumentMetadata,
    'didDocumentMetadata must be an empty object on error')
    .to.deep.equal({});
}

export function checkConformantDidDocument(didDocument) {
  expect(didDocument, 'didDocument must be an object').to.be.an('object');
  const isValid = validateDidDocument(didDocument);
  expect(isValid, 'didDocument does not conform to the DID document ' +
    'schema: ' + ajv.errorsText(validateDidDocument.errors)).to.be.true;
}

// XML Schema dateTimeStamp, the regular expression in Verifiable
// Credentials Data Model v2.0 (Example 32), which DID Resolution 3.1 refers to
const XML_DATETIME = new RegExp('^-?([1-9][0-9]{3,}|0[0-9]{3})' +
  '-(0[1-9]|1[0-2])' +
  '-(0[1-9]|[12][0-9]|3[01])' +
  'T(([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\\.[0-9]+)?|(24:00:00(\\.0+)?))' +
  '(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00))$');

export function isXmlDatetime(value) {
  return typeof value === 'string' && XML_DATETIME.test(value);
}

// UTC ("Z") and no fractional seconds, per DID Resolution 3.1
export function isUtcWithoutSubseconds(value) {
  return isXmlDatetime(value) && value.endsWith('Z') &&
    !/\.[0-9]+Z$/.test(value);
}

export function isAsciiString(value) {
  return typeof value === 'string' &&
    [...value].every(c => c.codePointAt(0) <= 0x7F);
}

// The did rule of the DID Syntax (DID v1.0 ABNF)
const DID_SYNTAX = new RegExp('^did:[a-z0-9]+:' +
  '(?:(?:[A-Za-z0-9._-]|%[0-9A-Fa-f]{2})*:)*' +
  '(?:[A-Za-z0-9._-]|%[0-9A-Fa-f]{2})+$');

export function isDid(value) {
  return typeof value === 'string' && DID_SYNTAX.test(value);
}

// The DID method name of a DID, e.g. "key" for "did:key:..."
export function didMethodOf(did) {
  return did.split(':')[1];
}

export function isAbsoluteUrl(value) {
  if(typeof value !== 'string') {
    return false;
  }
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

// type/subtype (RFC 6838 restricted names), optionally with parameters
const NAME = '[A-Za-z0-9][\\w!#$&^.+-]{0,126}';
const MEDIA_TYPE = new RegExp(`^${NAME}/${NAME}(\\s*;.*)?$`);

export function isMediaType(value) {
  return isAsciiString(value) && MEDIA_TYPE.test(value);
}

// A map in a parsed JSON body: an object that is not an array or null
export function isMap(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// A set where each item is a map: a list of objects
export function isSetOfMaps(value) {
  return Array.isArray(value) && value.every(isMap);
}

// Every value in a metadata structure, nested ones included, with the key
// it sits under. 6. Metadata Structure applies its rules to all of them.
export function* metadataEntries(structure, path = '') {
  for(const [key, value] of Object.entries(structure)) {
    const at = path ? `${path}.${key}` : key;
    yield {key, value, path: at};
    if(isMap(value)) {
      yield* metadataEntries(value, at);
    } else if(Array.isArray(value)) {
      for(const [i, item] of value.entries()) {
        yield {key: String(i), value: item, path: `${at}[${i}]`};
        if(isMap(item)) {
          yield* metadataEntries(item, `${at}[${i}]`);
        }
      }
    }
  }
}
