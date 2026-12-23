import test from 'node:test'
import assert from 'node:assert/strict'
import {steps} from '../js/scenario.js'
import {stateAt} from '../js/engine.js'
test('handoff and resumption are reversible',()=>{
  assert.deepEqual([3,6,9,6].map(i=>stateAt(steps,i).sessionOwner),['Agenda','Transporte','Agenda','Transporte'])
})
test('side effect follows consent, exactly once',()=>{
  assert.equal(steps.filter(s=>s.to==='Calendário').length,1)
  assert.equal(stateAt(steps,10).current.chat.text,'Sim, confirme.')
  assert.equal(stateAt(steps,11).current.to,'Calendário')
  assert.equal(stateAt(steps,13).chat.length,8)
})
