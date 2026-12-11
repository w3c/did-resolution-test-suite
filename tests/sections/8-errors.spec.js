import * as chai from 'chai';
import {addQueryParametersToUrl, cachedFetch, forEachTestCase, pending,
  resolvers, sectionTitle, skipReason, skipWith, statementTest,
  testedDidMethods} from '../helpers.js';
import {helpers} from 'mocha-w3c-interop-reporter';
import {isAbsoluteUrl} from '../assertions.js';

const expect = chai.expect;
const DID_RESOLUTION_MEDIA_TYPE = 'application/did-resolution';

// 8 (2) applies to an error object: check its type is a URL. Returns
// pending(reason) when the response carries no error object with a type (no
// resolution result, or no error); other statements report that.
async function checkErrorTypeIsUrl(rv) {
  let resolutionResult;
  try {
    resolutionResult = await rv.json();
  } catch {
    return pending(`response body (HTTP ${rv.status}) is not JSON`);
  }
  const error = resolutionResult?.didResolutionMetadata?.error;
  if(error?.type === undefined) {
    return pending(
      `no error object with a type in the response (HTTP ${rv.status})`);
  }
  expect(isAbsoluteUrl(error.type),
    `error type ${JSON.stringify(error.type)} is a URL`).to.be.true;
}

describe(sectionTitle('8'), function() {
  helpers.setupMatrix.call(this, resolvers);
  // read by matrix.hbs to offer a DID method filter
  this.didMethods = testedDidMethods;
  for(const [name, {endpoint, notFoundDids}] of resolvers) {
    const resolve = ({did, resolutionOptions}) => cachedFetch(
      addQueryParametersToUrl(`${endpoint}/${did}`, resolutionOptions),
      DID_RESOLUTION_MEDIA_TYPE);

    describe(name, function() {
      beforeEach(helpers.setupRow);

      // One row per request that should fail
      for(const badDid of ['not-a-did', 'did:example']) {
        statementTest('8 (2)', async function() {
          const rv = await cachedFetch(`${endpoint}/${badDid}`,
            DID_RESOLUTION_MEDIA_TYPE);
          const reason = skipReason(await checkErrorTypeIsUrl(rv));
          if(reason !== undefined) {
            skipWith(this, reason);
          }
        }, {qualifier: `(input: "${badDid}")`});
      }

      statementTest('8 (2)', async function() {
        const rv = await cachedFetch(
          `${endpoint}/did:unsupported:123456789abcdefghi`,
          DID_RESOLUTION_MEDIA_TYPE);
        const reason = skipReason(await checkErrorTypeIsUrl(rv));
        if(reason !== undefined) {
          skipWith(this, reason);
        }
      }, {qualifier: '(unsupported DID method)'});

      if(notFoundDids.length > 0) {
        statementTest('8 (2)', async function() {
          await forEachTestCase(this, notFoundDids,
            async testCase => checkErrorTypeIsUrl(await resolve(testCase)));
        }, {qualifier: '(DID not found)'});
      }
    });
  }
});
