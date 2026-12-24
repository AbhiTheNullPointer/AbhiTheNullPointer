---
name: Ultra Fast Transfer
tagline: Fast local file transfer
summary: Send files, folders and text from your phone to any PC, Mac, tablet or phone over Wi-Fi or a hotspot. No internet, no account and no ads.
icon: ./icon.png
preview: ./preview.png

package: com.ultrafast.transfer
version: "1.0.0"
minAndroid: "6.0"
price: Free
languages: [en, hi]
source: closed

# coming-soon, released or retired. The download button (Google Play) appears with "released".
status: released

# Leave a link empty and its button is not shown.
play: https://play.google.com/store/apps/details?id=com.ultrafast.transfer
apk:
repo:
website: https://ultrafasttransfer.abhithenullpointer.com/

featured: true
order: 1

# The first one is also shown in the phone at the top, the second one behind it.
screenshots:
  - src: ./screenshots/01-receive-files.jpg
    title: Receive files
    alt: Receive screen with Scan QR and Paste link, and a list of files from another phone
  - src: ./screenshots/03-open-in-browser.jpg
    title: Open in any browser
    alt: The shared files in a phone browser, with Download all, All as ZIP and Send files back
  - src: ./screenshots/02-share-text.jpg
    title: Share text and code
    alt: Text editor with a short Python program and a Share button
  - src: ./screenshots/04-how-to-use.jpg
    title: Built-in guide
    alt: Guide in the app with five steps, from connecting to the same Wi-Fi to tracking transfers

# What the phone with the app can share with. These devices only need a browser.
devices:
  - { icon: desktop, name: Windows PC }
  - { icon: laptop, name: Mac }
  - { icon: terminal, name: Linux }
  - { icon: phone, name: Android phone }
  - { icon: phone, name: iPhone }
  - { icon: tablet, name: iPad and tablets }

features:
  - icon: globe
    title: Works with any browser
    text: The other device can be a computer, tablet or phone. It only needs a browser.
  - icon: qr
    title: Scan and go
    text: Show the QR code or send the link.
  - icon: phones
    title: Phone to phone
    text: With the app on both phones, each one can receive from the other.
  - icon: folder
    title: Folders and ZIP
    text: Share whole folders and download everything as one ZIP.
  - icon: text
    title: Text and code
    text: Write or paste text, choose its type and share it.
  - icon: resume
    title: Continues after a break
    text: If the connection drops, downloads in the app and uploads from the browser can continue.

steps:
  - Connect both devices to the same Wi-Fi, or turn on the phone's hotspot and join it.
  - Tap **Start sharing**. You can add files before or after.
  - Scan the QR code or open the link on the other device.
  - Download the files, or send files back to the phone.

notes:
  - icon: wifi
    text: Both devices must be on the same network.
  - icon: unlock
    text: Transfers are not encrypted. Use a network you trust and stop sharing when you finish.
---
