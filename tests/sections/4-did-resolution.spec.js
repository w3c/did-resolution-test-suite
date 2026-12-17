import * as chai from 'chai';
import {addQueryParametersToUrl, cachedFetch, forAnyDidMethod,
  forEachResult, forEachTestCase, pending, resolvers, sectionTitle, statement,
  statementTest, testedDidMethods} from '../helpers.js';
import {checkConformantDidDocument, checkErrorResolutionResult,
  checkSuccessfulResolutionResult, didMethodOf, isAsciiString, isDid,
  isMediaType, isSetOfMaps, isXmlDatetime} from '../assertions.js';
import {helpers} from 'mocha-w3c-interop-reporter';

// eslint-disable-next-line no-unused-vars
const should = chai.should();
const expect = chai.expect;
const DID_RESOLUTION_MEDIA_TYPE = 'application/did-resolution';
// Not conformant DIDs: no method-specific id, or not a DID at all
const UNCONFORMANT_DIDS = ['not-a-did', 'did:example'];
const UNSUPPORTED_OPTION = 'testSuiteUnsupportedOption';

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
        // The statement needs one DID method: the test passes when every
        // test DID of at least one method resolves. A failing method still
        // shows in the report's DID method filter.
        statementTest('4 (1)', async function() {
          await forAnyDidMethod(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.true;
            checkSuccessfulResolutionResult(await rv.json());
          });
        });

        // Not testable over the HTTPS binding, which always supplies
        // resolutionOptions (empty if no query parameters are given)
        it.skip(statement('4 (3)').text);

        statementTest('4 (4)', async function() {
          // "in the case of an error in the resolution process, this MUST
          // NOT be empty"
          for(const badDid of UNCONFORMANT_DIDS) {
            const url = `${endpoint}/${badDid}`;
            const rv = await cachedFetch(url, DID_RESOLUTION_MEDIA_TYPE);
            const resolutionResult = await rv.json();
            expect(resolutionResult.didResolutionMetadata,
              `didResolutionMetadata for "${badDid}"`)
              .to.be.an('object').that.is.not.empty;
          }
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.true;
            const resolutionResult = await rv.json();
            resolutionResult.should.have.property('didResolutionMetadata');
          });
        });

        // "Capable of being represented in a conformant representation" is
        // checked by validating against tests/did-schema.json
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

        // Checks that it is an object; the rules for a metadata structure
        // are statements of their own in 6. Metadata Structure
        statementTest('4 (9)', async function() {
          await forEachTestCase(this, validDids, async testCase => {
            const rv = await resolve(testCase);
            rv.ok.should.be.true;
            const resolutionResult = await rv.json();
            resolutionResult.should.have.property('didDocumentMetadata');
            resolutionResult.didDocumentMetadata.should.be.an('object');
          });
        });

        // An option no specification defines, so no resolver supports it. The
        // algorithm checks the options before it resolves the DID, so one
        // test DID is enough.
        statementTest('4.4 (3)', async function() {
          const rv = await resolve({
            did: validDids[0].did,
            resolutionOptions: {[UNSUPPORTED_OPTION]: 'true'}
          });
          rv.ok.should.be.false;
          const resolutionResult = await rv.json();
          checkErrorResolutionResult(resolutionResult,
            'https://www.w3.org/ns/did#FEATURE_NOT_SUPPORTED');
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

      for(const badDid of UNCONFORMANT_DIDS) {
        const qualifier = `(input: "${badDid}")`;

        // The suite supplies the input, so this checks the resolver's side:
        // it refuses an input that is not a conformant DID, for that reason.
        // 4.4 (1) checks the whole error result.
        statementTest('4 (2)', async function() {
          const url = `${endpoint}/${badDid}`;
          const rv = await cachedFetch(url, DID_RESOLUTION_MEDIA_TYPE);
          rv.ok.should.be.false;
          const resolutionResult = await rv.json();
          expect(resolutionResult.didResolutionMetadata?.error?.type,
            'error type').to.equal('https://www.w3.org/ns/did#INVALID_DID');
        }, {qualifier});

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

      // Shape checks on successful results (forEachResult). Each OPTIONAL
      // property is checked where present; a test case without it is
      // pending, and a row with no such property anywhere is skipped, with
      // the absent property as the reason. `read` names the property it
      // reads in its `path`. Some
      // statements share their wording, so the qualifier names the property
      // and keeps their report rows apart.
      const withDeactivated = [...validDids, ...deactivatedDids];
      const propertyTest = (key, testCases, read, check, qualifier) =>
        statementTest(key, async function() {
          await forEachResult(this, testCases, resolve,
            (resolutionResult, testCase) => {
              const value = read(resolutionResult);
              if(value === undefined) {
                return pending(`${read.path} is absent`);
              }
              return check(value, resolutionResult, testCase);
            });
        }, {qualifier});
      const reader = (path, read) => Object.assign(read, {path});
      const resolutionMetadata = property => reader(
        `didResolutionMetadata.${property}`,
        r => r.didResolutionMetadata?.[property]);
      const documentMetadata = property => reader(
        `didDocumentMetadata.${property}`,
        r => r.didDocumentMetadata?.[property]);
      // the method of the DID document's id, or of the resolved DID
      const methodOfId = (resolutionResult, testCase) =>
        didMethodOf(resolutionResult.didDocument?.id ?? testCase.did);

      propertyTest('4.2 (3)', validDids, resolutionMetadata('contentType'),
        value => expect(isMediaType(value),
          `contentType ${JSON.stringify(value)} is an ASCII media type`)
          .to.be.true);

      propertyTest('4.2 (7)', validDids, resolutionMetadata('proof'),
        value => expect(isSetOfMaps(value),
          'didResolutionMetadata.proof is a set of maps').to.be.true,
        '(didResolutionMetadata.proof)');

      // The datetime format of 3.1 (1); the UTC rule is 3.1 (2)'s row
      for(const [key, property] of
        [['4.3 (3)', 'created'], ['4.3 (5)', 'updated'],
          ['4.3 (9)', 'nextUpdate']]) {
        propertyTest(key, withDeactivated, documentMetadata(property),
          value => expect(isXmlDatetime(value),
            `${property} ${JSON.stringify(value)} is an XML datetime`)
            .to.be.true, `(${property})`);
      }

      // Only DIDs that are not deactivated
      propertyTest('4.3 (7)', validDids, documentMetadata('deactivated'),
        value => expect(value, 'deactivated').to.equal(false));

      for(const [key, property] of
        [['4.3 (11)', 'versionId'], ['4.3 (13)', 'nextVersionId']]) {
        propertyTest(key, withDeactivated, documentMetadata(property),
          value => expect(isAsciiString(value),
            `${property} ${JSON.stringify(value)} is an ASCII string`)
            .to.be.true, `(${property})`);
      }

      propertyTest('4.3 (15)', withDeactivated,
        documentMetadata('equivalentId'),
        value => expect(Array.isArray(value) && value.every(isDid),
          `equivalentId ${JSON.stringify(value)} is a set of DIDs`)
          .to.be.true);

      propertyTest('4.3 (16)', withDeactivated,
        documentMetadata('equivalentId'),
        (value, resolutionResult, testCase) => {
          const method = methodOfId(resolutionResult, testCase);
          const dids = [value].flat().filter(isDid);
          if(dids.length === 0) {
            // nothing to compare; 4.3 (15) reports the value
            return pending('equivalentId has no DID to compare (see 4.3 (15))');
          }
          for(const did of dids) {
            expect(didMethodOf(did), `DID method of equivalentId ${did}`)
              .to.equal(method);
          }
        });

      propertyTest('4.3 (20)', withDeactivated,
        documentMetadata('canonicalId'),
        value => expect(isDid(value),
          `canonicalId ${JSON.stringify(value)} is a DID`).to.be.true);

      propertyTest('4.3 (21)', withDeactivated,
        documentMetadata('canonicalId'),
        (value, resolutionResult, testCase) => {
          if(!isDid(value)) {
            // nothing to compare; 4.3 (20) reports the value
            return pending('canonicalId is not a DID (see 4.3 (20))');
          }
          expect(didMethodOf(value), `DID method of canonicalId ${value}`)
            .to.equal(methodOfId(resolutionResult, testCase));
        });

      propertyTest('4.3 (24)', withDeactivated, documentMetadata('proof'),
        value => expect(isSetOfMaps(value),
          'didDocumentMetadata.proof is a set of maps').to.be.true,
        '(didDocumentMetadata.proof)');

      // "This result" is the output DID document; checked like 4 (6),
      // against tests/did-schema.json. A failed resolution, or a result
      // without a DID document, is pending; 4 (6) reports those.
      statementTest('4.4 (5)', async function() {
        await forEachResult(this, validDids, resolve, ({didDocument}) => {
          if(!didDocument) {
            return pending('didDocument is absent');
          }
          checkConformantDidDocument(didDocument);
        });
      });
    });
  }
});
