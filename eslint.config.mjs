import js from '@eslint/js';

export default [
 { ignores: ['.next/**','node_modules/**'] },
 { files: ['app/**/*.{js,jsx}', 'data/**/*.{js,mjs}', 'lib/**/*.{js,mjs}', 'tests/**/*.mjs', '*.js'],
   ...js.configs.recommended,
   languageOptions: {
    ecmaVersion:'latest',
    parserOptions:{ecmaFeatures:{jsx:true}},
    globals:Object.fromEntries('AbortController Buffer URL URLSearchParams TextEncoder TextDecoder Headers Request Response ReadableStream Uint8Array structuredClone FormData cancelAnimationFrame requestAnimationFrame fetch performance setTimeout clearTimeout localStorage matchMedia window document console module require process'.split(' ').map(name=>[name,'readonly']))
   },
   rules:{...js.configs.recommended.rules,'no-unused-vars':'off'}
 }
];
