import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

async function readJson(path) {
  return JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
}

const ajv = new Ajv2020({ strict: true, allErrors: true, validateFormats: true });
addFormats(ajv, { mode: 'full', formats: ['date-time'] });
const validateSlot = ajv.compile(await readJson('../schemas/runtime-slot.schema.json'));
const validateAuthorization = ajv.compile(await readJson('../schemas/subscription-slot-authorization.schema.json'));
const validators = new Map([
  ['runtime-slot', validateSlot],
  ['subscription-slot-authorization', validateAuthorization],
]);
const valid = await readJson('../fixtures/portal-slot/valid.json');
const invalid = await readJson('../fixtures/portal-slot/invalid.json');
const fixedNow = '2030-01-15T12:00:00Z';

function assertSchemaValid(validate, value) {
  assert.equal(validate(value), true, JSON.stringify(validate.errors));
}

function assertFixtureContext(context) {
  assert.deepEqual(Object.keys(context).sort(), ['now', 'organization_id']);
  assert.equal(typeof context.organization_id, 'string');
  assert.notEqual(context.organization_id, '');
  assert.equal(context.now, fixedNow);
}

for (const { name, input } of valid.runtime_slots) {
  test(`Slot shape accepts ${name}`, () => {
    assertSchemaValid(validateSlot, input);
  });
}

test('initial projection fixture binds the assigned Slot and has exactly four output fields', () => {
  const { input, context, expected_output } = valid.initial_projection;
  assertSchemaValid(validateAuthorization, input);
  assertFixtureContext(context);
  assertSchemaValid(validateSlot, expected_output);
  assert.deepEqual(expected_output, {
    slot_id: input.slot_id,
    entitlement_id: input.entitlement_id,
    status: 'AVAILABLE',
    generation: input.generation,
  });
});

for (const { name, schema, input, expected_errors } of invalid.structural) {
  test(`schema rejects ${name}`, () => {
    const validate = validators.get(schema);
    assert.ok(validate, `unknown fixture schema: ${schema}`);
    assert.equal(validate(input), false);
    assert.ok(expected_errors.length > 0);
    const errors = validate.errors;
    for (const { keyword, instancePath } of expected_errors) {
      assert.ok(errors.some((error) => error.keyword === keyword && error.instancePath === instancePath),
        `expected ${keyword} at ${instancePath || '<root>'}; got ${JSON.stringify(errors)}`);
    }
  });
}

test('semantic fixtures record the required Portal rejection categories', () => {
  assert.deepEqual([...new Set(invalid.semantic.map(({ expected_rejection }) => expected_rejection))].sort(), [
    'AT_OR_AFTER_VALID_UNTIL',
    'BEFORE_VALID_FROM',
    'INVALID_VALIDITY_WINDOW',
    'ORGANIZATION_MISMATCH',
    'SUBSCRIPTION_NOT_ACTIVE',
  ]);
});

for (const { name, input, context } of invalid.semantic) {
  test(`Portal-only rejection fixture passes shape validation: ${name}`, () => {
    // These tests do not make an authorization decision. Portal must execute the semantic cases.
    assertSchemaValid(validateAuthorization, input);
    assertFixtureContext(context);
  });
}
