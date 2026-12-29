const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert').strict
const ctx = vm.createContext({assert, fs, document:{querySelector:()=>null, addEventListener:()=>{}}, setInterval:()=>{}, localStorage:{getItem:()=>null}})
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
  vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file})
}
function checks(){
  assert.equal(pyqs.length,455)
  assert.equal(new Set(pyqs.map(q=>q.id)).size,455)
  assert.equal(units.length,125)
  assert.equal(unitMap.size,455)
  assert.equal(units.flatMap(u=>u.list).length,455)
  for (const q of pyqs) {
    assert(unitOf(q))
    assert(fs.statSync('q/'+q.id+'.webp').size>1000)
    assert(sources[q.y] && sources[q.y+'k'])
    assert(q.sol && q.p)
    for(const k of q.key.split(' OR ')){
      const [l,h=l]=k.split(' to ')
      assert(correct(q,l)&&correct(q,h),q.id)
      if(q.type==='NAT'){
        assert(!correct(q,String(+h+1)))
        assert(!correct(q,String(+l-1)))
      }
    }
    assert.equal(grade(q,''),q.key==='MTA'?q.m:0)
  }
  const ids=range(24).map(i=>'m:'+i).concat(range(30).flatMap(t=>range(10).map(v=>'t:'+t+':'+v)),range(10).map(i=>'s:'+i),range(30).map(i=>'c:'+i))
  for(const id of ids){
    const {qs}=build(id)
    assert(qs.length>0)
    if(id.startsWith('m:')){
      assert.equal(qs.length,65)
      assert.equal(total(qs),100)
      assert.equal(total(qs.filter(q=>q.t<3)),15)
      assert.equal(total(qs.filter(q=>q.t>=3&&q.t<6)),13)
      assert.equal(new Set(qs.map(q=>q.stem)).size,65)
    }
    if(id.startsWith('t:'))assert.equal(qs.length,10)
    for(const q of qs){
      assert.deepEqual(q,byId(q.id))
      assert(correct(q,q.key))
      assert.equal(grade(q,''),0)
      assert(q.sol&&q.stem)
      assert(!/undefined|NaN|Infinity|@/.test(JSON.stringify(q)))
      if(q.opts)assert.equal(new Set(q.opts).size,4)
    }
  }
  for(const y of years){const {qs}=build('y:'+y);assert.equal(qs.length,65);assert.equal(total(qs),100)}
  for(const u of units)if(u.list.length)assert(build('r:'+u.i).qs.every(q=>q.t===u.t))
  assert.equal(grade({type:'MCQ',key:'A',m:2},'C'),-2/3)
  assert(!correct(byId('2024-56'),'A'))
  assert(!correct(byId('2023-63'),'300'))
  assert(!correct(byId('2026-64'),'0'))
}
vm.runInContext('('+checks.toString()+')()',ctx)
console.log('Passed checks for 455 PYQs, 125 syllabus areas, 24 mocks, 300 topic tests and 10 subject tests.')
