import * as chai from 'chai';
import {addQueryParametersToUrl, cachedFetch, forEachTestCase, resolvers,
  testedDidMethods} from '../helpers.js';
import {helpers} from 'mocha-w3c-interop-reporter';

// eslint-disable-next-line no-unused-vars
const should = chai.should();
const expect = chai.expect;
const DID_RESOLUTION_MEDIA_TYPE = 'application/did-resolution';

// Checks that match no normative statement: the suite's own configuration,
// and spec behavior that is not stated with an RFC 2119 keyword
describe('Additional checks (no normative statement)', function() {
  helpers.setupMatrix.call(this, resolvers);
  // read by matrix.hbs to offer a DID method filter
  this.didMethods = testedDidMethods;
  for(const [name, {endpoint, validDids, deactivatedDids, missingDidMethods}]
    of resolvers) {
    const resolve = ({did, resolutionOptions}) => cachedFetch(
      addQueryParametersToUrl(`${endpoint}/${did}`, resolutionOptions),
      DID_RESOLUTION_MEDIA_TYPE);

    describe(name, function() {
      beforeEach(helpers.setupRow);

      it('Implementation has at least one valid DID to test', function() {
        expect(validDids.length).to.be.greaterThan(0);
      });

      it('Every supported DID method has test DIDs defined', function() {
        expect(missingDidMethods,
          'no did-methods/ file for these supported DID methods')
          .to.be.empty;
      });

      // The spec's 4.4 step "If the input DID has been deactivated, return
      // the following result: ... didDocument: null ..." has no RFC 2119
      // keyword, unlike the neighbouring steps ("the DID resolver MUST
      // return the following result"). A deactivated DID is not an error, so
      // 4 (8) ("If the resolution is unsuccessful, this value MUST be empty.")
      // does not clearly cover it either.
      if(deactivatedDids.length > 0) {
        it('If the DID has been deactivated, the didDocument is null',
          async function() {
            this.test.link = `https://w3c.github.io/did-resolution/#types:~:text=${encodeURIComponent('has been deactivated, return the following result:')}`;
            await forEachTestCase(this, deactivatedDids, async testCase => {
              const rv = await resolve(testCase);
              const resolutionResult = await rv.json();
              resolutionResult.should.have.property('didDocument', null);
            });
          });
      }
    });
  }
});
