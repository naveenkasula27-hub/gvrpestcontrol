// Handler contract checks without credentials, a database connection or outbound requests.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {transformSync} = require('esbuild');
const path = require('node:path');
async function main() {
  let operations = 0;
  const Lead = {
    async aggregate(pipeline) {
      operations++;
      assert.deepEqual(pipeline, [{$group:{_id:{source:'$source',status:'$status'},count:{$sum:1}}}]);
      return [
        {_id:{source:'booking',status:'contacted'},count:4},
        {_id:{source:'contact',status:'contacted'},count:2},
        {_id:{source:'booking'},count:1},
        {_id:{source:'other',status:'closed'},count:3}
      ];
    },
    find(filter,fields) {
      operations++;
      assert.equal(fields,'createdAt fullName phoneNumber serviceRequired message source status');
      return {
        sort(order){assert.deepEqual(order,{createdAt:-1,_id:-1});return this},
        skip(n){assert.equal(n,100);return this},
        limit(n){assert.equal(n,100);return this},
        lean(){return []}
      };
    },
    countDocuments(){operations++;return 102}
  };
  for(const endpoint of ['leads/stats','leads']) {
    const mod = {};
    const code = transformSync(fs.readFileSync(path.join(__dirname,'web/pages/api/'+endpoint+'.js'),'utf8'),{format:'cjs'}).code;
    Function('module','require','process',code)(mod,id=>id.endsWith('Lead.js')?Lead:{connectDB:async()=>{}},{env:{ADMIN_API_KEY:'test'}});
    let status,body;
    const res={setHeader(k,v){if(k==='Cache-Control')assert.match(v,/no-store/)},status(s){status=s;return this},json(value){body=value}};
    const req={headers:{},method:'GET',query:{view:'table',page:'2',limit:'999'}};
    const start=operations;
    await mod.exports.default(req,res);
    assert.equal(status,401);
    assert.equal(operations,start);
    req.headers['x-admin-key']='test';
    await mod.exports.default(req,res);
    if(endpoint==='leads/stats'){
      assert.deepEqual(body,{ok:true,total:10,bySource:{booking:5,contact:2,other:3},byStatus:{new:1,contacted:6,booked:0,closed:3}});
      assert.equal(operations-start,1);
    }else assert.deepEqual(body,{ok:true,items:[],total:102,page:2,limit:100});
  }
  console.log('Passed handler contracts');
}
main().catch(err=>{console.error(err);process.exitCode=1});
