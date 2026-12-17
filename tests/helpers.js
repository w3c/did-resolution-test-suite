import {readdirSync, readFileSync} from 'node:fs';
import {sections, spec} from './normative-statements.js';

// Statement key → {key, level, text, link}, linking to its spec section
const statements = new Map(sections.flatMap(({id, statements}) =>
  statements.map(s => [s.key, {...s, link: `${spec.url}#${id}`}])));

// The spec's normative statement with this key, for test titles and links
export function statement(key) {
  const found = statements.get(key);
  if(!found) {
    throw new Error(`No normative statement with key "${key}".`);
  }
  return found;
}

// A test titled with the spec's statement, linking to its section. A
// qualifier after the text keeps report rows apart when several tests
// check one statement.
export function statementTest(key, fn, {qualifier} = {}) {
  const {text, link} = statement(key);
  return it(qualifier ? `${text} ${qualifier}` : text, function(...args) {
    this.test.link = link;
    return fn.apply(this, args);
  });
}

// The spec's heading for a section number, for describe titles, for example
// "4. DID Resolution" or "9.1 HTTP(S) Binding"
export function sectionTitle(number) {
  const found = sections.find(s => s.number === number);
  if(!found) {
    throw new Error(`No spec section numbered "${number}".`);
  }
  return `${number}${number.includes('.') ? '' : '.'} ${found.title}`;
}

// [filename without .json, parsed JSON] for each file in a top-level folder
function readJsonDir(dir) {
  const url = new URL(`../${dir}/`, import.meta.url);
  return readdirSync(url).filter(f => f.endsWith('.json')).map(f => [
    f.slice(0, -'.json'.length),
    JSON.parse(readFileSync(new URL(f, url), 'utf8'))
  ]);
}

// did:<method> → shared test DIDs from did-methods/<method>.json
export const didMethods = new Map(readJsonDir('did-methods')
  .map(([method, dids]) => [`did:${method}`,
    {valid: [], notFound: [], deactivated: [], ...dids}]));

// Resolver name → resolver from resolvers/*.json, plus its test cases: the
// test DIDs of every DID method it supports, each tagged with its method
export const resolvers = new Map(readJsonDir('resolvers').map(([, r]) => {
  const methods = r.supportedDidMethods.filter(m => didMethods.has(m));
  const testCases = category => methods.flatMap(method =>
    didMethods.get(method)[category].map(c => ({...c, method})));
  return [r.name, {
    ...r,
    missingDidMethods: r.supportedDidMethods.filter(m => !didMethods.has(m)),
    validDids: testCases('valid'),
    notFoundDids: testCases('notFound'),
    deactivatedDids: testCases('deactivated')
  }];
}));

// DID methods with test DIDs and at least one resolver, offered as the
// report's DID method filter (see matrix.hbs)
export const testedDidMethods = [...didMethods.keys()].filter(m =>
  [...resolvers.values()].some(r => r.supportedDidMethods.includes(m)));

// A skipped test case, with the reason the report shows for it. Return it
// from a `check` (see forEachTestCase) instead of 'pending'.
class Pending {
  constructor(reason) {
    this.reason = reason;
  }
}
export function pending(reason) {
  return new Pending(reason);
}

// The reason a `check` result skips its test case, or undefined if it does
// not skip it. A plain 'pending' gives the reporter's default text. Checks
// can return anything, such as a chai assertion, which throws on reading an
// unknown property, so this only uses instanceof.
export function skipReason(outcome) {
  if(outcome === 'pending') {
    return 'Test skipped.';
  }
  return outcome instanceof Pending ? outcome.reason : undefined;
}

// Skip the test, showing `reason` in its report cell
export function skipWith(context, reason) {
  // read by the reporter for a skipped cell (makeRows in lib/handlers.js)
  context.test.cell.skipMessage = reason;
  context.skip();
}

// Run `check` against every test case, recording a result per DID method on
// the mocha test (`byMethod`) for the report's DID method filter. The test
// fails if any test case fails. `check` may return pending(reason) (or
// 'pending') to skip a test case; if every test case is skipped, the test is
// skipped, and the report shows each test case's reason. The test cases are
// checked one after another, so the test gets mocha's timeout once for each.
export async function forEachTestCase(context, testCases, check) {
  context.timeout(context.timeout() * Math.max(testCases.length, 1));
  const byMethod = context.test.byMethod = {};
  const failures = [];
  // reasons for skipped test cases, per DID method
  const skipped = {};
  for(const testCase of testCases) {
    const result = byMethod[testCase.method] ??= {state: 'pending'};
    try {
      const reason = skipReason(await check(testCase));
      if(reason !== undefined) {
        (skipped[testCase.method] ??= []).push(`${testCase.did}: ${reason}`);
      } else if(result.state === 'pending') {
        result.state = 'passed';
      }
    } catch(e) {
      const message = `${testCase.did}: ${e.message}`;
      if(result.state !== 'failed') {
        Object.assign(result, {state: 'failed', err: {message}});
      }
      failures.push(message);
    }
  }
  // a DID method whose test cases were all skipped shows why in the filter
  for(const [method, result] of Object.entries(byMethod)) {
    if(result.state === 'pending') {
      result.err = {message: skipped[method].join('; ')};
    }
  }
  if(failures.length > 0) {
    throw new Error(failures.join('\n'));
  }
  const results = Object.values(byMethod);
  if(results.length === 0) {
    skipWith(context, 'No test DIDs for this test.');
  }
  if(results.every(({state}) => state === 'pending')) {
    skipWith(context, Object.values(skipped).flat().join('; '));
  }
}

// Like forEachTestCase, but passes when every test case of at least one DID
// method passes, for statements that hold if a resolver handles at least one
// DID method. Results per DID method are still recorded for the report's DID
// method filter, so a failing method stays visible there.
export async function forAnyDidMethod(context, testCases, check) {
  try {
    await forEachTestCase(context, testCases, check);
  } catch(e) {
    const methods = Object.values(context.test.byMethod);
    if(!methods.some(({state}) => state === 'passed')) {
      throw e;
    }
  }
}

// Resolve each test case and pass the parsed resolution result to `check`,
// for statements about the shape of a successful result. A deactivated DID
// (410) counts as successful: its result carries no error. A test case whose
// resolution failed (any other non-2xx status, or a body that is not JSON) is
// pending: other statements report that failure. `check` may also return
// pending(reason), for example when an OPTIONAL property is absent.
export async function forEachResult(context, testCases, resolve, check) {
  await forEachTestCase(context, testCases, async testCase => {
    const rv = await resolve(testCase);
    if(!rv.ok && rv.status !== 410) {
      return pending(`resolution failed (HTTP ${rv.status})`);
    }
    let resolutionResult;
    try {
      resolutionResult = await rv.json();
    } catch {
      return pending('response body is not JSON');
    }
    return check(resolutionResult, testCase);
  });
}

// Add resolutionOptions as query parameters to a base URL
export function addQueryParametersToUrl(baseUrl, parameters = {}) {
  const url = new URL(baseUrl);
  for(const [key, value] of Object.entries(parameters)) {
    url.searchParams.append(key, value);
  }
  return url.toString();
}

// GET each url + Accept pair once per run, so tests making the same request
// share a response rather than hammering (often rate-limited) resolvers
const responses = new Map();
export async function cachedFetch(url, accept) {
  const key = `${accept} ${url}`;
  if(!responses.has(key)) {
    responses.set(key, fetch(url, {headers: {Accept: accept}}));
  }
  // each caller gets its own clone so the body can be read more than once
  return (await responses.get(key)).clone();
}
