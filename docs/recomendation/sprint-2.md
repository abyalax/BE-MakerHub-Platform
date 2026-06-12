# Sprint 2 — Content Similarity Recommendation

## Goal

Improve recommendation quality using content similarity signals.

This stage moves beyond category-only recommendations.

## Recommendation Strategy

Recommendations should consider:

### Category Similarity

Projects within the same learning domain.

### Tag Similarity

Projects sharing similar technologies, tools, concepts, or skills.

Examples:

- Redis
- Kafka
- Vue
- NestJS
- Arduino
- Robotics

### Access Similarity

Projects with similar learning paths and access models.

### Mentor Similarity

Mentor-created content remains a recommendation signal but should not dominate all recommendations.

---

## User Experience

Introduce a dedicated section:

### Recommended Projects

Projects that appear most relevant to the currently viewed project.

Recommendation quality should feel noticeably more relevant than Sprint 1.

---

## Acceptance Criteria

- Tags can be associated with projects.
- Recommendations use multiple similarity signals.
- Recommendations remain useful when some signals are unavailable.
- Recommendation quality improves compared to Sprint 1.
- Recommendation remains understandable and predictable.

---

## Sprint 2 Checklist

- [ ] Tag management
- [ ] Project tag assignment
- [ ] Recommended Projects section
- [ ] Content similarity scoring
- [ ] Recommendation fallback strategy
- [ ] Project recommendation integration

---
