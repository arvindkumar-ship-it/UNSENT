import {DatabaseSync} from 'node:sqlite';import bcrypt from 'bcryptjs';import crypto from 'crypto';import path from 'path';import {fileURLToPath} from 'url';
const db=new DatabaseSync(path.join(process.env.DATA_DIR||path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),'unsent.db'));
const a=db.prepare('SELECT id,admin_id FROM admins LIMIT 1').get();if(!a){console.log('No admin yet. Start the server once first.');process.exit(1)}
const pw=crypto.randomBytes(12).toString('base64url');db.prepare('UPDATE admins SET hash=?,must_change=1 WHERE id=?').run(bcrypt.hashSync(pw,12),a.id);db.prepare('DELETE FROM sessions').run();
console.log(`\nAdmin ID: ${a.admin_id}\nNew password: ${pw}\n(You must change it after login.)\n`);
