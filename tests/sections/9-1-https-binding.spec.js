import * as chai from 'chai';
import {addQueryParametersToUrl, cachedFetch, forEachTestCase, resolvers,
  sectionTitle, statementTest, testedDidMethods} from '../helpers.js';
import {checkErrorResolutionResult,
  checkSuccessfulResolutionResult} from '../assertions.js';
import {helpers} from 'mocha-w3c-interop-reporter';

// eslint-disable-next-line no-unused-vars
const should = chai.should();
const expect = chai.expect;

const DID_RESOLUTION_MEDIA_TYPE = 'application/did-resolution';

// Per spec table: error type → required HTTP status code
const ERROR_STATUS_CODES = {
  INVALID_DID: 400,
  INVALID_OPTIONS: 400,
  NOT_FOUND: 404,
  REPRESENTATION_NOT_SUPPORTED: 406,
  INVALID_DID_DOCUMENT: 500,
  METHOD_NOT_SUPPORTED: 501,
  FEATURE_NOT_SUPPORTED: 501,
  INTERNAL_ERROR: 500
};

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
        statementTest('9.1 (1)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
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

        // Requests application/did-resolution, the case 9.1 (7) covers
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
              return 'pending';
            }
            rv.ok.should.be.true;
            const body = await rv.json();
            // A bare DID document has an 'id' property; a full resolution
            // result would have 'didResolutionMetadata' instead
            body.should.have.property('id');
            body.should.not.have.property('didResolutionMetadata');
          });
        });

        // 9.1 (4) binds the client: it MUST URL-encode the DID when it sends
        // resolution options other than accept. The suite is the client, so
        // this checks the resolver's side: it accepts a URL-encoded DID.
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

      // 9.1 (5): one test per row of the spec's error → status table
      for(const badDid of ['not-a-did', 'did:example']) {
        statementTest('9.1 (5)', async function() {
          const url = `${endpoint}/${badDid}`;
          const rv = await cachedFetch(url, DID_RESOLUTION_MEDIA_TYPE);
          rv.status.should.equal(ERROR_STATUS_CODES.INVALID_DID);
        }, {qualifier: `(INVALID_DID → 400, input: "${badDid}")`});
      }

      statementTest('9.1 (5)', async function() {
        const unsupportedDid = 'did:unsupported:123456789abcdefghi';
        const url = `${endpoint}/${unsupportedDid}`;
        const rv = await cachedFetch(url, DID_RESOLUTION_MEDIA_TYPE);
        rv.status.should.equal(ERROR_STATUS_CODES.METHOD_NOT_SUPPORTED);
      }, {qualifier: '(METHOD_NOT_SUPPORTED → 501)'});

      if(notFoundDids.length > 0) {
        statementTest('9.1 (5)', async function() {
          await forEachTestCase(this, notFoundDids, async testCase => {
            const rv = await resolve(testCase);
            rv.status.should.equal(ERROR_STATUS_CODES.NOT_FOUND);
            checkErrorResolutionResult(await rv.json(),
              'https://www.w3.org/ns/did#NOT_FOUND');
          });
        }, {qualifier: '(NOT_FOUND → 404)'});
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
