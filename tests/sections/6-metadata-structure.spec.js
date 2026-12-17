import * as chai from 'chai';
import {addQueryParametersToUrl, cachedFetch, forEachTestCase, pending,
  resolvers, sectionTitle, statementTest, testedDidMethods}
  from '../helpers.js';
import {isMap, metadataEntries} from '../assertions.js';
import {helpers} from 'mocha-w3c-interop-reporter';

const expect = chai.expect;
const DID_RESOLUTION_MEDIA_TYPE = 'application/did-resolution';
const STRUCTURES = ['didResolutionMetadata', 'didDocumentMetadata'];

describe(sectionTitle('6'), function() {
  helpers.setupMatrix.call(this, resolvers);
  // read by matrix.hbs to offer a DID method filter
  this.didMethods = testedDidMethods;
  for(const [name, {endpoint, validDids, notFoundDids, deactivatedDids}]
    of resolvers) {
    const resolve = ({did, resolutionOptions}) => cachedFetch(
      addQueryParametersToUrl(`${endpoint}/${did}`, resolutionOptions),
      DID_RESOLUTION_MEDIA_TYPE);
    // successful, deactivated and not-found results all carry metadata
    const testCases = [...validDids, ...deactivatedDids, ...notFoundDids];

    // Pass each metadata structure in the test case's resolution result to
    // `check`. A successful (2xx) response whose body is not JSON fails: its
    // metadata cannot follow these rules. A failed response that is not JSON
    // carries no metadata structure, so the test case is pending, as is one
    // with no metadata structure.
    const forEachStructure = (context, check) => forEachTestCase(
      context, testCases, async testCase => {
        const rv = await resolve(testCase);
        let resolutionResult;
        try {
          resolutionResult = await rv.json();
        } catch(e) {
          if(rv.ok) {
            throw new Error(
              `successful response body is not JSON: ${e.message}`, {cause: e});
          }
          return pending(
            `failed response (HTTP ${rv.status}) body is not JSON`);
        }
        const present = STRUCTURES.filter(
          s => resolutionResult?.[s] !== undefined);
        if(present.length === 0) {
          return pending('no didResolutionMetadata or didDocumentMetadata');
        }
        for(const structure of present) {
          check(structure, resolutionResult[structure]);
        }
      });

    describe(name, function() {
      beforeEach(helpers.setupRow);

      statementTest('6 (1)', async function() {
        await forEachStructure(this, (structure, value) => {
          expect(isMap(value), `${structure} is a map`).to.be.true;
        });
      });

      statementTest('6 (2)', async function() {
        await forEachStructure(this, (structure, value) => {
          if(!isMap(value)) {
            return;
          }
          const names = [...Object.keys(value), ...[...metadataEntries(value)]
            .filter(({value: v}) => isMap(v))
            .flatMap(({value: v}) => Object.keys(v))];
          for(const n of names) {
            expect(n, `property name in ${structure}`).to.be.a('string');
          }
        });
      });

      statementTest('6 (3)', async function() {
        await forEachStructure(this, (structure, value) => {
          if(!isMap(value)) {
            return;
          }
          for(const {path, value: v} of metadataEntries(value)) {
            const ok = v === null || Array.isArray(v) ||
              ['string', 'number', 'boolean', 'object'].includes(typeof v);
            expect(ok, `${structure}.${path} is a string, number, map, ` +
              'list, set, boolean or null').to.be.true;
          }
        });
      });

      statementTest('6 (4)', async function() {
        await forEachStructure(this, (structure, value) => {
          expect(JSON.parse(JSON.stringify(value)),
            `${structure} serializes to JSON and back unchanged`)
            .to.deep.equal(value);
        });
      });
    });
  }
});
