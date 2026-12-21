import test from "node:test";
import assert from "node:assert/strict";
import { validateSnapshotRequest as validate } from "../lib/snapshot/validation.ts";
import { buildSnapshotEmail } from "../lib/snapshot/delivery.ts";
import { POST } from "../app/api/snapshot-requests/route.ts";

const valid = {
  firstName: "Jamie", lastName: "Smith", company: "Test firm", email: "js@example.com",
  company_url_confirm: "", termsAccepted: true, elapsedMs: 2000,
  submissionId: "0b019039-7641-430c-925e-05e786f6476d",
};

test("snapshot accepts minimum required fields and enforces all length limits", () => {
  assert.ok(validate(valid));
  for (const key of ["firstName","lastName","email","company","termsAccepted","submissionId","company_url_confirm","elapsedMs"]) {
    assert.equal(validate({...valid,[key]:undefined}), null, key);
  }
  for (const [key,max] of Object.entries({firstName:80,lastName:80,company:160,bottleneck:1000,website:200,email:254})) {
    const prefix = key === "website" ? "https://example.com/" : key === "email" ? "a@b.co" : "";
    const value = prefix.padEnd(max, "a");
    assert.ok(validate({...valid,[key]:value}),key);
    assert.equal(validate({...valid,[key]:value+"a"}),null,key);
  }
});

test("snapshot rejects invalid inputs, header injection, fake consent and fast submissions", () => {
  for (const [key,bad] of Object.entries({
    firstName:[" ",false],lastName:["",4], company:["","a\nb"], bottleneck:[{},false],
    email:["foo","a@b","a@b..com","@test.net","a b@c.net","a@b.com\r\ncc:x"],
    phone:["123456789","1234567890123456","abc1234567890",123],
    website:["ftp://example.com","bad","//example.com","https://","http://a b"],
    termsAccepted:["true",false,1],company_url_confirm:["bot"],elapsedMs:[1999,"2000",NaN],
    submissionId:["bad",null],
  })) for (const value of bad) assert.equal(validate({...valid,[key]:value}),null,key);
  for (const phone of ["(517) 555-0100","+123456789012345"]) {
    assert.ok(validate({...valid,phone,website:"http://example.com",bottleneck:"One\nTwo"}));
  }
});

test("snapshot mail is addressed only to Brett with a plain text source and request ID", () => {
  const source = "https://www.dreki-solutions.ai/snapshot";
  const data = validate({...valid,website:"https://example.org",phone:"5175550100",bottleneck:"slow quotes"});
  const mail = buildSnapshotEmail(data,source);
  assert.deepEqual(mail.to,["brett@dreki-solutions.ai"]);
  assert.equal(mail.reply_to,data.email);
  assert.equal(mail.subject,"Free snapshot request: Test firm");
  for (const value of [source,data.submissionId,data.email,data.company,data.website,data.phone,data.bottleneck,"agreement: yes","Jamie Smith"]) assert.ok(mail.text.includes(value));
  assert.equal(mail.html,undefined);
});

const origin = "https://example.test";
function post(body, headers={}) {
  return POST(new Request(origin+"/api/snapshot-requests", {
    method:"POST",headers:{"content-type":"application/json",origin,...headers},body
  }));
}
test("snapshot API checks origin, media type, streamed size, syntax, speed, honeypot and throttle",async () => {
  assert.equal((await post("{}",{origin:"https://other.test"})).status,403);
  assert.equal((await post("{}",{"content-type":"text/plain"})).status,415);
  assert.equal((await post("{}",{"content-length":"8193"})).status,413);
  assert.equal((await post("x".repeat(8193))).status,413);
  assert.equal((await post("{")).status,400);
  assert.equal((await post(JSON.stringify({...valid,elapsedMs:1999}))).status,400);
  const trap = JSON.stringify({...valid,company_url_confirm:"filled"});
  for(let i=0;i<5;i++) {
    const result = await post(trap,{"x-forwarded-for":"192.0.2.1"});
    assert.equal(result.status,200);
    assert.equal((await result.json()).ok,true);
  }
  assert.equal((await post(trap,{"x-forwarded-for":"192.0.2.1"})).status,429);
});
