import test from "node:test"
import assert from "node:assert/strict"
import {local,fit} from './model.mjs'
test('distributed fit equals pooled regression',()=>{
const a="5,8\n10,13\n15,18\n20,23",b="8,7\n12,9\n16,11\n20,13"
assert.deepEqual(fit(local(a).summary,local(b).summary),fit(local(a+'\n'+b).summary))
assert.equal(fit(local(a).summary).slope,1)
assert.throws(()=>fit(local(a).summary,[4,35,8,10,3,2]))
assert.throws(()=>local("1,a"))
})
