<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-newsletter — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-newsletter-v1`
- **Display Name**: Newsletter Issue Archive
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `newsletterArchiveToRepositoryAnchor` -> `gov.RepositoryAnchor`, `newsletterArchiveToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `NewsletterIssue` (PK: `entityId`) — A published newsletter issue (gou) record stored as an AT PDS record, representing one edition of the public newsletter archive.
- `NewsletterSection` (PK: `entityId`) — A single section (setsu) within a newsletter issue, containing editorial content blocks and metadata.
- `ValidationPredicate` (PK: `entityId`) — A rule that governs admission of newsletter content into the archive, binding VALIDATE_ONLY to VALIDATE_AND_EXECUTE modes.
- `AppviewRecord` (PK: `entityId`) — A read-only projection record surfaced by the edge appview, representing the public-facing view of newsletter content.
- `ArchiveCollection` (PK: `entityId`) — A named collection grouping newsletter issues for archival and retrieval purposes.
