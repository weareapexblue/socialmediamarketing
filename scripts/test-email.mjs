import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import nodemailer from "nodemailer";
import ts from "typescript";

const environment = {
  SMTP_HOST: "smtp.resend.com",
  SMTP_PORT: "587",
  RESEND_API_KEY: "offline-test-only",
  SMTP_FROM: "team@socialmediamarketing.vip",
  LEAD_NOTIFICATION_TO: "team@socialmediamarketing.vip"
};
let transportOptions;
let message;
const exports = {};
const code = ts.transpileModule(fs.readFileSync(new URL("../lib/email.ts", import.meta.url), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true }
}).outputText;

// Render the real notification in memory without contacting SMTP or the database.
vm.runInNewContext(code, {
  exports,
  process: { env: environment },
  require(name) {
    if (name === "@/lib/site") return { siteConfig: { name: "SocialMediaMarketing.VIP", email: "team@socialmediamarketing.vip" } };
    if (name === "nodemailer") return {
      createTransport(options) {
        transportOptions = options;
        const transport = nodemailer.createTransport({ streamTransport: true, buffer: true, newline: "unix" });
        return { async sendMail(mail) { const result = await transport.sendMail(mail); message = result.message.toString(); return result; } };
      }
    };
    throw new Error(`Unexpected dependency: ${name}`);
  }
});

const result = await exports.sendLeadNotification({
  createdAt: "2026-10-02T12:00:00Z",
  fullName: "Offline Test",
  businessName: "Local Shop",
  email: "test@example.com",
  phone: null,
  preferredReply: "email",
  businessType: "Local business",
  currentPlatforms: ["Facebook", "Instagram"],
  primaryGoal: "Stay consistent with posting",
  adBudget: null,
  notes: "<script>unsafe</script> & details"
});
assert.equal(result.sent, true);
assert.equal(transportOptions.host, "smtp.resend.com");
assert.equal(transportOptions.port, 587);
assert.equal(transportOptions.secure, false);
assert.equal(transportOptions.auth.user, "resend");
assert.equal(transportOptions.auth.pass, "offline-test-only");
assert.ok(message.includes("Reply-To: test@example.com"));
assert.ok(message.includes("To: team@socialmediamarketing.vip"));
assert.ok(message.includes("Subject: New SMM Lead: Local Shop"));
const decodedMessage = message.replace(/=\r?\n/g, "");
assert.ok(decodedMessage.includes("&lt;script&gt;unsafe&lt;/script&gt; &amp; details"));
assert.ok(message.includes("Current Ad Budget: Not provided"));

delete environment.SMTP_HOST;
assert.equal((await exports.sendLeadNotification({})).reason, "missing_smtp_config");
console.log("Offline lead notification passed: Resend configuration, reply-to, optional budget, HTML escaping, and MIME rendering. No email sent; no database writes.");
