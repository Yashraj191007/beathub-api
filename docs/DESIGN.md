# BeatHub – Design Document

This document explains the core data modeling choices made in **BeatHub** and defends the design decisions from a professional, production-ready perspective.

---

## 1. Data Relationships

BeatHub models a real-world music platform where artists create albums, albums contain songs, and users curate playlists. The relationships are designed to balance **data consistency**, **query performance**, and **scalability**.

### Entity Overview

* **Artist**

  * Parent entity.
  * Represents a musical artist or band.

* **Album**

  * References **Artist**.
  * Represents a collection of songs released by an artist.

* **Song**

  * References **Album** and **Artist**.
  * Represents an individual track.

* **User**

  * Independent entity.
  * Represents a platform user.

* **Playlist**

  * References **User**.
  * Contains an array of **Song references**.

### Relationship Diagram (Conceptual)

```
Artist ──▶ Album ──▶ Song
   │                 ▲
   └───────────────▶─┘

User ──▶ Playlist ──▶ Song
```

---

## 2. Design Decisions (Defending the Architecture)

This section explains *why* certain modeling choices were made and the trade-offs involved.

---

### Q: Why did you reference Songs in the Playlist instead of embedding them?

**Answer:**

Songs are stored as **references** inside playlists to maintain **data normalization and consistency**.

If a song’s metadata changes (for example, a title correction, artist name update, or duration fix), referencing ensures that:

* The update is reflected **automatically across all playlists** containing that song.
* There is **only one source of truth** for each song.
* Storage is optimized by avoiding repeated copies of the same song data.

If songs were embedded directly inside playlists:

* Every playlist containing that song would need to be updated manually.
* Data duplication would increase database size.
* The risk of **inconsistent data** (different titles for the same song) would grow.

**Conclusion:** Referencing songs improves maintainability, consistency, and scalability—especially as the number of playlists grows.

---

### Q: Why did you reference the Artist in the Song model?

**Answer:**

The Artist is referenced directly in the Song model to enable **efficient and flexible querying**.

This allows common queries such as:

* "Find all songs by Daft Punk"
* "List top songs by a specific artist"

Without a direct artist reference, the system would need to:

1. Fetch all albums by the artist.
2. Then fetch all songs within those albums.

This multi-step approach would be:

* Slower
* More complex to implement
* Less efficient at scale

By referencing the artist directly:

* Queries are faster and simpler.
* The API becomes more intuitive to use.
* Future features (artist-based recommendations, analytics, or search) are easier to implement.

**Conclusion:** This is a deliberate denormalization choice made to improve performance and developer experience.

---

## 3. Summary

The BeatHub data model is designed with real-world scalability in mind:

* **Referencing over embedding** is used where data is shared across multiple entities.
* Relationships reflect actual usage patterns of a music platform.
* Query efficiency, consistency, and maintainability are prioritized.

These decisions ensure BeatHub remains flexible, performant, and easy to evolve as new features are added.
