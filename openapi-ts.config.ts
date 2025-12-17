import { defaultPlugins, defineConfig } from '@hey-api/openapi-ts'

export default defineConfig({
  input:
    'https://gist.githubusercontent.com/lenage/08964335de9064540c8c335fb849c5da/raw/6d63e3546897356882ed7e30cd48891a24e2b354/feature.swagger.json', // path to your OpenAPI spec
  output: {
    format: 'biome',
    lint: 'biome',
    path: './src/client',
    clean: true,
  },
  plugins: [
    ...defaultPlugins,
    '@tanstack/react-query',
    '@hey-api/client-next',
    {
      name: '@hey-api/sdk',

      classNameBuilder: '{{name}}Service',
      asClass: true,
      throwOnError: true,
    },
  ],
})
