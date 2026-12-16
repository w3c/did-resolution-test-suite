import * as chai from 'chai';
import {addQueryParametersToUrl, cachedFetch, forEachTestCase, resolvers,
  sectionTitle, statement, statementTest, testedDidMethods}
  from '../helpers.js';
import {checkConformantDidDocument, checkErrorResolutionResult,
  checkSuccessfulResolutionResult} from '../assertions.js';
import {helpers} from 'mocha-w3c-interop-reporter';

// eslint-disable-next-line no-unused-vars
const should = chai.should();
const DID_RESOLUTION_MEDIA_TYPE = 'application/did-resolution';

describe(sectionTitle('4'), function() {
  helpers.setupMatrix.call(this, resolvers);
  // read by matrix.hbs to offer a DID method filter
  this.didMethods = testedDidMethods;
  for(const [name, {endpoint, validDids, notFoundDids, deactivatedDids}]
    of resolvers) {
    const resolve = ({did, resolutionOptions}) => cachedFetch(
      addQueryParametersToUrl(`${endpoint}/${did}`, resolutionOptions),
      DID_RESOLUTION_MEDIA_TYPE);

    describe(name, function() {
      beforeEach(helpers.setupRow);

      if(validDids.length > 0) {
        statementTest('4 (1)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.true;
            checkSuccessfulResolutionResult(await rv.json());
          });
        });

        // Not testable over the HTTPS binding, which always supplies
        // resolutionOptions (empty if no query parameters are given)
        it.skip(statement('4 (3)').text);

        statementTest('4 (4)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.true;
            const resolutionResult = await rv.json();
            resolutionResult.should.have.property('didResolutionMetadata');
          });
        });

        statementTest('4 (6)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.true;
            const resolutionResult = await rv.json();
            resolutionResult.should.have.property('didDocument');
            checkConformantDidDocument(resolutionResult.didDocument);
          });
        });

        statementTest('4 (7)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.true;
            const resolutionResult = await rv.json();
            resolutionResult.should.have.property('didDocument');
            resolutionResult.didDocument.id.should.equal(testCase.did);
          });
        });

        statementTest('4 (9)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.true;
            const resolutionResult = await rv.json();
            resolutionResult.should.have.property('didDocumentMetadata');
            resolutionResult.didDocumentMetadata.should.be.an('object');
          });
        });

        // versionTime MUST be a datetime (see #did-parameters), so a
        // non-datetime value is an invalid option. A resolver that doesn't
        // support versionTime at all correctly stops earlier, at the
        // FEATURE_NOT_SUPPORTED step, so either error is accepted
        statementTest('4.4 (4)', async function() {
          await forEachTestCase(this, validDids, async ({did}) => {
            const rv = await resolve(
              {did, resolutionOptions: {versionTime: 'not-a-datetime'}});
            rv.ok.should.be.false;
            const resolutionResult = await rv.json();
            checkErrorResolutionResult(resolutionResult);
            resolutionResult.didResolutionMetadata.error.type.should.be.oneOf([
              'https://www.w3.org/ns/did#INVALID_OPTIONS',
              'https://www.w3.org/ns/did#FEATURE_NOT_SUPPORTED'
            ]);
          });
        });
      }

      const unconformantDids = ['not-a-did', 'did:example'];
      for(const badDid of unconformantDids) {
        const qualifier = `(input: "${badDid}")`;

        statementTest('4.4 (1)', async function() {
          const url = `${endpoint}/${badDid}`;
          const rv = await cachedFetch(url, DID_RESOLUTION_MEDIA_TYPE);
          rv.ok.should.be.false;
          const resolutionResult = await rv.json();
          checkErrorResolutionResult(resolutionResult, 'https://www.w3.org/ns/did#INVALID_DID');
        }, {qualifier});

        statementTest('4 (5)', async function() {
          const url = `${endpoint}/${badDid}`;
          const rv = await cachedFetch(url, DID_RESOLUTION_MEDIA_TYPE);
          rv.ok.should.be.false;
          const resolutionResult = await rv.json();
          resolutionResult.should.have.property('didResolutionMetadata');
          resolutionResult.didResolutionMetadata
            .should.have.property('error');
        }, {qualifier});

        statementTest('4 (10)', async function() {
          const url = `${endpoint}/${badDid}`;
          const rv = await cachedFetch(url, DID_RESOLUTION_MEDIA_TYPE);
          rv.ok.should.be.false;
          const resolutionResult = await rv.json();
          resolutionResult.should.have.property('didDocumentMetadata');
          resolutionResult.didDocumentMetadata.should.deep.equal({});
        }, {qualifier});
      }

      const unsupportedDidMethod = 'did:unsupported:123456789abcdefghi';
      statementTest('4.4 (2)', async function() {
        const url = `${endpoint}/${unsupportedDidMethod}`;
        const rv = await cachedFetch(url, DID_RESOLUTION_MEDIA_TYPE);
        rv.ok.should.be.false;
        const resolutionResult = await rv.json();
        checkErrorResolutionResult(resolutionResult, 'https://www.w3.org/ns/did#METHOD_NOT_SUPPORTED');
      });

      if(notFoundDids.length > 0) {
        // Checks the whole error result (NOT_FOUND error type, null
        // didDocument, empty didDocumentMetadata), not only 4 (8)'s
        // didDocument. The 9.1 (5) NOT_FOUND test checks the HTTP status
        // first and stops there when it is wrong, so this is the only place
        // the body of a not-found response is always checked.
        statementTest('4 (8)', async function() {
          await forEachTestCase(this, notFoundDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.false;
            const resolutionResult = await rv.json();
            checkErrorResolutionResult(resolutionResult, 'https://www.w3.org/ns/did#NOT_FOUND');
          });
        }, {qualifier: '(DID not found)'});
      }

      if(deactivatedDids.length > 0) {
        statementTest('4.3 (6)', async function() {
          await forEachTestCase(this, deactivatedDids, async testCase => {
            const rv = await resolve(testCase);
            const resolutionResult = await rv.json();
            resolutionResult.should.have.property('didDocumentMetadata');
            resolutionResult.didDocumentMetadata.should.have.property(
              'deactivated', true);
          });
        });
      }
    });
  }
});
