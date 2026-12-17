SurveyCAD for Android and iPhone/iPad
=====================================

Same app as the desktop version, wrapped as a phone app (Capacitor).
GitHub builds it for you. Nothing to install on your computer.

ANDROID (free, no account needed)
1. Make a private GitHub repository called surveycad-mobile.
2. Upload everything from this folder (package.json, capacitor.config.json, the www
   and assets folders, README.txt). Then add the two build files:
   Add file > Create new file, name  .github/workflows/android.yml  , paste the text of
   android.yml, Commit. Do the same for ios.yml (name .github/workflows/ios.yml).
   If you can drag the .github folder in, that works too.
3. Actions tab > "Build Android app" > Run workflow. Wait about 10 minutes.
4. Open the finished run, scroll to Artifacts, download SurveyCAD-android, unzip it.
   You get app-debug.apk.
5. Send app-debug.apk to the phone (WhatsApp to yourself, Google Drive, USB cable).
   Tap it. Android will ask to allow installing from this source: allow it.
   If Play Protect warns, choose Install anyway. The app is not on the Play Store.

IPHONE / IPAD
Apple only lets an app run on your own phone if it is signed by Apple. Choose one:
  A) Free: sign it yourself with your Apple ID using Sideloadly (works from Windows).
     The app stops opening after 7 days and you sign it again (same steps, takes 2 minutes).
  B) Paid: Apple Developer Program (about 99 US dollars a year). Gives apps that last
     a year, plus TestFlight. This needs a Mac to upload, or a cloud build service.
  C) Keep using the Home Screen version: Safari > Share > Add to Home Screen. It already
     opens full screen, works offline and keeps your projects. This is free and does not
     expire. Only the look is different (no real app icon in app lists or App Store).

Steps for A:
1. Actions tab > "Build iPhone app (unsigned)" > Run workflow. Wait about 10 minutes.
2. Download SurveyCAD-iphone-unsigned, unzip, you get SurveyCAD-unsigned.ipa.
3. On Windows install iTunes and iCloud from apple.com (not the Microsoft Store versions),
   then Sideloadly from sideloadly.io.
4. Plug the iPhone in with a cable. Open Sideloadly, drag the .ipa in, type your Apple ID,
   press Start, enter the password.
5. On the iPhone: Settings > General > VPN & Device Management > your Apple ID > Trust.

SAVING FILES
On phones, Save PDF / Save image / Save project file open the normal share sheet.
Choose Save to Files (iPhone) or Drive/Files (Android).

CLOUD SYNC
Works the same as in the desktop app: folder icon > Cloud sync > private repository and token.

UPDATING THE APP LATER
Replace www/index.html in the repository with the newest one and run the workflow again.
Your projects stay on the phone when you install the new version over the old one.
