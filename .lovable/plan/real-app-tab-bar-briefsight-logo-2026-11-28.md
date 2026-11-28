# Real app tab bar + Briefsight logo

## 1. Bottom tab bar in every phone mockup
Replace the current dot-style tab bar with the real one from the app:
- Floating rounded "glass" dock (ivory gradient, blur, soft shadow) sitting just above the phone's bottom edge.
- Four equal tabs: Generate (sparkle), Inbox (tray), Chat (speech bubble), Write (pencil on square), each with its line icon above the label.
- Active tab gets a soft grey-blue pill behind it and blue icon and label; others stay dark grey.
- Active tab follows each phone's title (Chat phone highlights Chat, etc.).
- Scaled to fit the 270px mockup.

## 2. Briefsight logo
- Use the uploaded "B" mark (transparent version, no ivory square) in the menu bar and footer, replacing the placeholder dot.
- Use the full app icon (B on ivory) as the browser-tab icon.

## Technical details
- Icons: inline SVG paths copied from Chats_pasted.html; dock styles from its nav#liquid-glass-dock (selection pill #DFE3EB, active #0044C6, inactive #353B46).
- Edit TabBar in src/components/site/Phone.tsx; Logo in src/components/site/Chrome.tsx.
- Logo: upload image-3.png via lovable-assets for an icon; make a transparent cut-out (remove ivory background with Python) for the header mark; generate favicon files into public/ and link in __root.tsx.
