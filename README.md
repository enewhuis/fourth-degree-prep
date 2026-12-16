# Sir Knight Prep

A mobile-first web app (PWA) for preparing for the Knights of Columbus Exemplification of Patriotism (Fourth Degree) in seven days. A sibling of Knight Prep (the Third Degree app), built the same way.

- Static site in public/: plain HTML, CSS and JS. No build step.
- The user sets his own Exemplification date in the app (Today, or More > My Exemplification date). The countdown, the suggested daily pace and the Your week page follow it. No date is set by default.
- Progress is saved in the browser's localStorage under the key koc-fourth-prep-v1, on one device and browser. Use More > Progress > Copy backup to move it.
- The service worker (public/sw.js) caches the app so it works offline once opened. When you change cached files, bump CACHE in public/sw.js.
- Facts come from official Knights of Columbus documents (More > Sources in the app), mainly the Revised Exemplification of Patriotism script #1354, its song book, and the Laws and Rules Governing the Fourth Degree. Ceremony content is paraphrased; the oath appears only as a paraphrase.
- Independent study aid, not an official product of the Order.
- tools/shots.mjs takes phone-width screenshots with Playwright and checks date setting, persistence, installability and the offline cache: node tools/shots.mjs <base-url> <out-dir> [prefix] (run npm ci in tools/ first).

Hosted on DigitalOcean App Platform as a free static site (app sir-knight-prep, id 0d89f136-546a-4f48-948f-d81d130c0930), live at https://sir-knight-prep-w776v.ondigitalocean.app. The app spec is in do-spec.yaml. It builds from this public repo by clone URL, so a push does not redeploy on its own. After pushing, run: doctl apps create-deployment 0d89f136-546a-4f48-948f-d81d130c0930 --wait
