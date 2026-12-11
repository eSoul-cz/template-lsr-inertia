import prettier from 'eslint-config-prettier';
import vue from 'eslint-plugin-vue';

import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
// @esoul-addon design-system
import designSystem from './assets/js/design-system/lint/eslint-config.mjs';
// @esoul-addon-end design-system
// @esoul-slot eslint-imports

export default defineConfigWithVueTs(
    vue.configs['flat/essential'],
    vueTsConfigs.recommended,
    {
        // `.agents`, `.claude` and `.codex` hold the installed agent skills (eSoul skills installer), not project code.
        // Generated or vendored code is not linted.
        ignores: [
            '.agents/',
            '.claude/',
            '.codex/',
            'vendor',
            'node_modules',
            'build',
            'temp',
            'tmp',
            'logs',
            'upload',
            // @esoul-slot eslint-ignores
        ],
    },
    {
        rules: {
            'vue/multi-word-component-names': 'off',
        },
    },
    // @esoul-addon design-system
    // The design system's rules (rule prefix design-system/, the project's own): no inline styles, no <style> or :style outside the design system, no engine or component-file imports.
    designSystem,
    // The static Storybook build is output, not source.
    { ignores: ['storybook-static'] },
    // @esoul-addon-end design-system
    // @esoul-slot eslint-configs
    prettier,
);
