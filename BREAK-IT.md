# Creating real setup errors for the demo video

Use this sample project to produce **real** errors on your own PC, then paste them into
DevStart. Every scenario starts in a terminal opened in `samples/notes-app`.
(The sample uses port 5050 so it does not clash with DevStart itself on 5000.)

| # | Category | How to cause it | Error you should see |
|---|----------|-----------------|----------------------|
| 1 | Packages not installed | Do **not** run `npm install`. Run `node server.js` | `Error: Cannot find module 'dotenv'` |
| 2 | Packages not installed | Do not run `npm install`. Run `npm run dev` | `'nodemon' is not recognized as an internal or external command` |
| 3 | Node.js version | Run `npm install` with Node.js 22 or newer (the project says `18.x \|\| 20.x`) | `npm warn EBADENGINE Unsupported engine` |
| 4 | Missing .env | Run `npm install`, but do **not** create `.env`. Run `npm start` | `MongooseError: The 'uri' parameter to 'openUri()' must be a string, got "undefined"` |
| 5 | Database not running | Create `.env` (copy `.env.example`). Stop MongoDB: open **Services**, stop "MongoDB Server" (or `net stop MongoDB` as administrator). Run `npm start` | `MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017` |
| 6 | Port in use | Start MongoDB again. Run `npm start` in one terminal, then run `npm start` again in a second terminal | `Error: listen EADDRINUSE: address already in use :::5050` |
| 7 | Not recognised (code bug) | Change `require('mongoose')` to `require('./mongoose')` in server.js, run `npm start` (undo afterwards) | `Cannot find module './mongoose'` - DevStart should say "not recognised" and use the AI only |

For each scenario, also run `node -v`, `npm -v` and `npm ls --depth=0` in this folder and
paste them into step 3 of DevStart, so the pre-check is shown in the video.

The `server/fixtures/logs` folder contains ready-made example logs for the same
categories (plus MongoDB Atlas, PowerShell and react-scripts cases you cannot easily
reproduce). You can paste those too.