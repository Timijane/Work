# SPAC Worldwide Media Library

The Media Library is integrated into the existing administrator dashboard. It manages 28 named image positions across the Homepage, About, Scholarship, Contact and Global brand identity.

## Administrator use

1. Open `admin.html` and sign in with an existing authorised Super Admin or Content Admin account.
2. Select **Media Library** in the dashboard navigation.
3. Filter by page or search for a position such as **Hero slide 1**.
4. Upload an image (maximum 10 MB) or paste an image URL.
5. Review the preview, add accessible caption/alt text, set display order where applicable, and select **Save image**.
6. Keep **Publish replacement** checked to show the new image publicly. Unchecking it and saving restores the original image already defined in the page.

## Storage and access

- Image files are uploaded to the existing Cloudinary cloud `dmbjrohtn`, using the existing unsigned upload preset `pelumi`, under the `spac/media-library` folder.
- Image metadata is stored in Firestore collection `mediaLibrary`, using the fixed position ID as the document ID.
- Public pages query only documents where `active == true`; this matches the published Firestore rule for public reads.
- Administrator reads and writes rely on the existing `isAdmin()` role checks and the `mediaLibrary` rule already added to the project's Firestore rules.
- No Cloudinary API secret is used in browser code. Deactivating a replacement does not delete the Cloudinary asset; it restores the original page image. Actual Cloudinary asset deletion requires a trusted server-side function.

## Public page integration

`media-library.js` loads active Firestore replacements and updates the matching `data-media-slot` elements. If Firebase is unavailable or no active replacement exists, each page keeps its original image or reserved Scholarship image placeholder.

The homepage hero carousel supports display ordering through the saved order field. Other positions retain their existing page layout and use the order value as stored metadata.
