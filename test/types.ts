import { symbiote, type SymbioteController, type SymbioteOptions } from 'symbiote-toggle'

const options: SymbioteOptions = { duration: 200, storageKey: null, darkClass: 'dark' }
const controller: SymbioteController = symbiote(document.createElement('button'), options)
controller.toggle()
controller.destroy()
symbiote('#theme')
// @ts-expect-error milliseconds must be numeric
symbiote('#theme', { duration: '1s' })
