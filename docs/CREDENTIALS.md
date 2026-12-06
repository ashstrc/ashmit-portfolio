# Credentials gallery

Add each credential to src/certificates-data.js using a unique slug, and place its original PDF and rendered WebP under public/certificates/<slug>.pdf and <slug>.webp. Use only supplied or verified information. Use null for missing dates; do not infer completion dates from filenames. Link only to the issuer URL printed on the certificate or independently confirmed. Do not publish private information without permission.

The initial four documents are supplied in a separate asset ZIP. Extract it at the repository root, then stage public/certificates. The cards handle unavailable previews gracefully, and the PDF viewer checks document availability. Awards and participation filters are intentionally empty until actual certificates arrive.

Verification: npm run check; open /certifications in both themes at desktop and mobile widths. Check filters, modal keyboard focus/Escape, all four previews, original PDF downloads, issuer link, and missing-file behavior. Do not claim independent credential verification.
