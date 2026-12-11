import * as chai from 'chai';
import {addQueryParametersToUrl, cachedFetch, forAnyDidMethod,
  forEachTestCase, pending, resolvers, sectionTitle, skipReason, skipWith,
  statement, statementTest, testedDidMethods} from '../helpers.js';
import {checkSuccessfulResolutionResult} from '../assertions.js';
import {helpers} from 'mocha-w3c-interop-reporter';

// eslint-disable-next-line no-unused-vars
const should = chai.should();
const expect = chai.expect;

const DID_RESOLUTION_MEDIA_TYPE = 'application/did-resolution';
const NOT_SUPPORTED_406 = 'application/did not supported (HTTP 406)';

// The spec's 9.1 table: error type → HTTP status code. A type not in the
// table leaves the status to the implementation.
const ERROR_STATUS_CODES = new Map([
  ['https://www.w3.org/ns/did#INVALID_DID', 400],
  ['https://www.w3.org/ns/did#INVALID_DID_URL', 400],
  ['https://www.w3.org/ns/did#INVALID_OPTIONS', 400],
  ['https://www.w3.org/ns/did#NOT_FOUND', 404],
  ['https://www.w3.org/ns/did#REPRESENTATION_NOT_SUPPORTED', 406],
  ['https://www.w3.org/ns/did#INVALID_DID_DOCUMENT', 500],
  ['https://www.w3.org/ns/did#METHOD_NOT_SUPPORTED', 501],
  ['https://www.w3.org/ns/did#FEATURE_NOT_SUPPORTED', 501],
  ['https://www.w3.org/ns/did#INTERNAL_ERROR', 500]
]);

// 9.1 (5) applies only when the response carries an error type: check the
// status against the table for the type the resolver returned. Returns
// pending(reason) when there is no resolution result, no error type, or a
// type the table does not list.
async function checkErrorStatus(rv) {
  let resolutionResult;
  try {
    resolutionResult = await rv.json();
  } catch {
    return pending(`response body (HTTP ${rv.status}) is not JSON`);
  }
  const type = resolutionResult?.didResolutionMetadata?.error?.type;
  if(type === undefined) {
    return pending(`no error type in the response (HTTP ${rv.status})`);
  }
  if(!ERROR_STATUS_CODES.has(type)) {
    return pending(
      `error type ${JSON.stringify(type)} is not in the 9.1 table`);
  }
  rv.status.should.equal(ERROR_STATUS_CODES.get(type),
    `HTTP status for error type ${type}`);
}

describe(sectionTitle('9.1'), function() {
  helpers.setupMatrix.call(this, resolvers);
  // read by matrix.hbs to offer a DID method filter
  this.didMethods = testedDidMethods;
  for(const [name, {endpoint, validDids, notFoundDids, deactivatedDids}]
    of resolvers) {
    const resolve = ({did, resolutionOptions}, accept =
      DID_RESOLUTION_MEDIA_TYPE) => cachedFetch(
      addQueryParametersToUrl(`${endpoint}/${did}`, resolutionOptions),
      accept);

    describe(name, function() {
      beforeEach(helpers.setupRow);

      statementTest('9.1 (2)', function() {
        expect(endpoint).to.match(/^https:\/\//);
      });

      if(validDids.length > 0) {
        // GET is implemented if it serves at least one DID method: the test
        // passes when every test DID of at least one method resolves. A
        // failing method still shows in the report's DID method filter.
        statementTest('9.1 (1)', async function() {
          await forAnyDidMethod(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.true;
          });
        });

        // Requests application/did-resolution, the case 9.1 (8) covers
        statementTest('9.1 (8)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.true;
            checkSuccessfulResolutionResult(await rv.json());
          });
        });

        // Requests application/did-resolution, the case 9.1 (7) covers. Does
        // not check that the response Content-Type is that media type.
        statementTest('9.1 (7)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.status.should.equal(200);
          });
        });

        // The spec's Content-Type rules (9.1 (10), (11)) apply when only the
        // DID document is returned, but this test requests the full
        // resolution result (application/did-resolution). Its title stays as
        // it is until the test requests a DID document media type instead.
        it('HTTP response MUST contain a Content-Type header ' +
          'whose value MUST equal ' +
          'contentType in didResolutionMetadata', async function() {
          this.test.link =
            'https://w3c.github.io/did-resolution/#bindings-https';
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.true;
            const contentTypeHeader = rv.headers.get('Content-Type');
            expect(contentTypeHeader,
              'Content-Type response header must be present').to.not.be.null;
            const resolutionResult = await rv.json();
            expect(resolutionResult.didResolutionMetadata,
              'didResolutionMetadata must contain a contentType property')
              .to.have.property('contentType');
            contentTypeHeader.should.include(
              resolutionResult.didResolutionMetadata.contentType);
          });
        });

        statementTest('9.1 (12)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
            // application/did is the DID document media type in DID 1.1
            const rv = await resolve(testCase, 'application/did');
            if(rv.status === 406) {
              // application/did is not supported, so nothing to test
              return pending(NOT_SUPPORTED_406);
            }
            rv.ok.should.be.true;
            // The representation corresponds to the Content-Type header: a
            // DID document media type, not application/did-resolution
            expect(rv.headers.get('Content-Type'), 'Content-Type header')
              .to.match(/^application\/did(\+[\w.+-]+)?\s*(;|$)/i);
            const body = await rv.json();
            // A bare DID document, not a full resolution result, and the
            // document of the DID that was resolved
            body.should.not.have.property('didResolutionMetadata');
            body.should.have.property('id', testCase.did);
          });
        });

        // 9.1 (9)-(11) cover a request for only the DID document. Like
        // 9.1 (12), these request application/did, and a 406 (not supported)
        // leaves the test case pending.
        statementTest('9.1 (9)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase, 'application/did');
            if(rv.status === 406) {
              return pending(NOT_SUPPORTED_406);
            }
            rv.status.should.equal(200);
          });
        });

        statementTest('9.1 (10)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase, 'application/did');
            if(!rv.ok) {
              // not a successful response; 9.1 (9) reports the status
              return pending(
                `application/did request failed (HTTP ${rv.status}); ` +
                'see 9.1 (9)');
            }
            expect(rv.headers.get('Content-Type'), 'Content-Type header')
              .to.be.a('string').that.is.not.empty;
          });
        });

        // The header must equal contentType in the same resolution's
        // metadata, but a response with only the DID document carries no
        // metadata, and a second request for the full result need not use
        // the same representation. Not testable from outside the resolver.
        it.skip(statement('9.1 (11)').text);

        // 9.1 (4) binds the client: it MUST URL-encode the DID when it sends
        // resolution options other than accept. The suite is the client, so
        // this checks the resolver's side: it accepts a URL-encoded DID. It
        // encodes every DID, with or without such options.
        statementTest('9.1 (4)', async function() {
          await forEachTestCase(this, validDids,
            async ({did, resolutionOptions}) => {
              const rv = await resolve(
                {did: encodeURIComponent(did), resolutionOptions});
              rv.ok.should.be.true;
              checkSuccessfulResolutionResult(await rv.json());
            });
        });
      }

      // 9.1 (5): requests that should fail, each its own row. The status is
      // checked against the error type the resolver returned (see
      // checkErrorStatus); 4 and 4.4 check that the error type is the right
      // one.
      for(const badDid of ['not-a-did', 'did:example']) {
        statementTest('9.1 (5)', async function() {
          const url = `${endpoint}/${badDid}`;
          const rv = await cachedFetch(url, DID_RESOLUTION_MEDIA_TYPE);
          const reason = skipReason(await checkErrorStatus(rv));
          if(reason !== undefined) {
            skipWith(this, reason);
          }
        }, {qualifier: `(input: "${badDid}")`});
      }

      statementTest('9.1 (5)', async function() {
        const unsupportedDid = 'did:unsupported:123456789abcdefghi';
        const url = `${endpoint}/${unsupportedDid}`;
        const rv = await cachedFetch(url, DID_RESOLUTION_MEDIA_TYPE);
        const reason = skipReason(await checkErrorStatus(rv));
        if(reason !== undefined) {
          skipWith(this, reason);
        }
      }, {qualifier: '(unsupported DID method)'});

      if(notFoundDids.length > 0) {
        statementTest('9.1 (5)', async function() {
          await forEachTestCase(this, notFoundDids,
            async testCase => checkErrorStatus(await resolve(testCase)));
        }, {qualifier: '(DID not found)'});
      }

      if(deactivatedDids.length > 0) {
        statementTest('9.1 (6)', async function() {
          await forEachTestCase(this, deactivatedDids, async testCase => {
            const rv = await resolve(testCase);
            rv.status.should.equal(410);
          });
        });
      }
    });
  }
});
