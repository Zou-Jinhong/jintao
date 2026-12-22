import {defineConfig} from 'vite'
import {viteSingleFile} from 'vite-plugin-singlefile'
export default defineConfig(({mode})=>({base:'./',plugins:mode==='host'?[]:[viteSingleFile()],build:{target:'es2022',chunkSizeWarningLimit:30000,assetsInlineLimit:mode==='host'?0:4096}}))
