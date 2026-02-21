## 2026-02-21 - Redundant Image Alt Text
**Learning:** Using the same text for an image's `alt` attribute and its `figcaption` creates a redundant and potentially annoying experience for screen reader users as the information is read twice.
**Action:** Use `alt=""` for images that are already fully described by an adjacent caption (e.g., in a `figure` tag), unless the image contains additional information not present in the text.
