// SPDX-License-Identifier: ISC

import assert from 'node:assert';

import {describe, it} from 'mocha';

import {configRecommended} from '../../lib/configs/recommended';
import {configStrict} from '../../lib/configs/strict';
import * as plugin from '../../lib/index';

describe('presets', function () {
  for (const [name, config] of [
    ['recommended', configRecommended],
    ['strict', configStrict]
  ] as const) {
    describe(name, () => {
      it('has a name', () => {
        assert.match(config.name, /^top\/[a-z]+$/);
      });

      it('sets the plugin', () => {
        assert.deepEqual(config.plugins, {top: plugin});
      });

      it('sets all rules', () => {
        const actual = Object.keys(config.rules);
        const expected = Object.keys(plugin.rules).map((rule) => `top/${rule}`);
        actual.sort();
        expected.sort();
        assert.deepEqual(actual, expected);
      });
    });
  }
});
