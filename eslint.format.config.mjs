/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import stylistic from '@stylistic/eslint-plugin'
import parser from '@typescript-eslint/parser'

const formatting =
{
  files: ['superset-embedded-sdk/**/*.{ts,tsx,jsx,js,cjs,mjs}'],
  ignores: ['**/dist/**', '**/coverage/**', '**/vendor/**', '**/*.min.*', '**/test-data/**'],
  languageOptions: { parser },
  plugins: { '@stylistic': stylistic },
  rules:
  {
    '@stylistic/brace-style': ['error', 'allman'],
    '@stylistic/indent': ['error', 2,
      {
        SwitchCase: 1,
        offsetTernaryExpressions: true,
        ignoreComments: true,
        ignoredNodes: ['TSTypeParameterInstantiation', 'TSUnionType', 'TSIntersectionType', 'TSConditionalType', 'TemplateLiteral *', 'JSXText'],
      },
    ],
  },
}

export default [formatting]
