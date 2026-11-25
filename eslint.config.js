'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	apiTesting: [ 'tests/api-testing/**' ],
	qunit: [ 'tests/qunit/**' ],
	selenium: [ 'tests/selenium/**' ]
};

module.exports = defineConfig( [
	globalIgnores( [
		'**/coverage/',
		'**/vendor/'
	] ),

	// Code which runs in MediaWiki, Gruntfile.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'client', 'mediawiki', 'jquery' ) ],
		rules: {
			'no-jquery/no-parse-html-literal': 'off',
			'no-jquery/no-global-selector': 'off',
			'mediawiki/msg-doc': 'off'
		}
	},

	// Tests
	{
		files: rootDirs.apiTesting,
		extends: [ wikimedia( 'server', 'mocha' ) ],
		rules: {
			camelcase: 'off',
			'mocha/no-setup-in-describe': 'off'
		}
	},
	{
		files: rootDirs.qunit,
		extends: [ wikimedia( 'qunit' ) ],
		languageOptions: {
			// The eslintrc default, as 'qunit' sets no ecmaVersion
			ecmaVersion: 5
		}
	},
	{
		files: rootDirs.selenium,
		extends: [ wikimedia( 'selenium' ) ],
		languageOptions: {
			ecmaVersion: 2021,
			sourceType: 'module'
		}
	}
] );
