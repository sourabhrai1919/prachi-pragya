# Clinic Photographs

Drop the real photographs in this folder using these **exact file names**.
No code changes are needed — the website picks them up automatically.
If a file is missing, a neat placeholder is shown instead of a broken image.

| File name              | Used for                                   | Suggested size / shape     |
| ---------------------- | ------------------------------------------ | -------------------------- |
| `doctor-prachi.jpg`    | Hero photo + gallery ("Doctor's photograph") | Portrait, e.g. 800×1000  |
| `doctor-prachi-about.jpg` | "Meet Your Orthodontist" section photo  | Portrait, e.g. 800×1000  |
| `clinic-exterior.jpg`  | Gallery — clinic exterior (featured tile)  | Landscape, e.g. 1200×900   |
| `clinic-reception.jpg` | Gallery — reception area                   | Landscape, e.g. 1200×900   |
| `treatment-room.jpg`   | Gallery — dental treatment room            | Landscape, e.g. 1200×900   |
| `clinic-additional.jpg`| Gallery — any additional clinic photograph | Landscape, e.g. 1200×900   |

Tips:

- Keep each photo under ~300 KB (compress at https://squoosh.app before adding).
- If you prefer `.png` or `.webp`, just change the extension in `src/config/clinic.js`.
- To add more gallery photos, add a new line to the `gallery` list in `src/config/clinic.js`.
