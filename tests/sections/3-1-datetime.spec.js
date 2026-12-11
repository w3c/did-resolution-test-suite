import * as chai from 'chai';
import {addQueryParametersToUrl, cachedFetch, forEachResult, pending,
  resolvers, sectionTitle, statementTest, testedDidMethods}
  from '../helpers.js';
import {isUtcWithoutSubseconds, isXmlDatetime} from '../assertions.js';
import {helpers} from 'mocha-w3c-interop-reporter';

const expect = chai.expect;
const DID_RESOLUTION_MEDIA_TYPE = 'application/did-resolution';

// The datetime values in a resolution result: the DID document metadata
// properties the spec defines with the datetime format (4.3)
const DATETIME_PROPERTIES = ['created', 'updated', 'nextUpdate'];
const NO_DATETIME = 'didDocumentMetadata has no created, updated or nextUpdate';

function datetimeValues(resolutionResult) {
  const metadata = resolutionResult.didDocumentMetadata ?? {};
  return DATETIME_PROPERTIES.filter(p => metadata[p] !== undefined)
    .map(p => [p, metadata[p]]);
}

describe(sectionTitle('3.1'), function() {
  helpers.setupMatrix.call(this, resolvers);
  // read by matrix.hbs to offer a DID method filter
  this.didMethods = testedDidMethods;
  for(const [name, {endpoint, validDids, deactivatedDids}] of resolvers) {
    const resolve = ({did, resolutionOptions}) => cachedFetch(
      addQueryParametersToUrl(`${endpoint}/${did}`, resolutionOptions),
      DID_RESOLUTION_MEDIA_TYPE);
    const testCases = [...validDids, ...deactivatedDids];

    describe(name, function() {
      beforeEach(helpers.setupRow);

      // Pending for a test case whose metadata has no datetime value
      statementTest('3.1 (1)', async function() {
        await forEachResult(this, testCases, resolve, resolutionResult => {
          const values = datetimeValues(resolutionResult);
          if(values.length === 0) {
            return pending(NO_DATETIME);
          }
          for(const [property, value] of values) {
            expect(isXmlDatetime(value),
              `didDocumentMetadata.${property} ${JSON.stringify(value)} ` +
              'is an XML datetime').to.be.true;
          }
        });
      });

      statementTest('3.1 (2)', async function() {
        await forEachResult(this, testCases, resolve, resolutionResult => {
          const values = datetimeValues(resolutionResult);
          if(values.length === 0) {
            return pending(NO_DATETIME);
          }
          for(const [property, value] of values) {
            expect(isUtcWithoutSubseconds(value),
              `didDocumentMetadata.${property} ${JSON.stringify(value)} ` +
              'is in UTC without sub-second precision').to.be.true;
          }
        });
      });
    });
  }
});
